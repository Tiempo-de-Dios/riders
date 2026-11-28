import { LlenaTuFicha } from './Ficha';
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AyudaPersona } from './Ayuda';
import { ClausulasMinisterio } from './Avanzado';
import { MarcaEditor } from './MarcaEditor';
import { avisos } from './calc';
import { Documento } from './Documento';
import { estadosEvento, EventoView, SECCIONES, TABS, TITULO, type Estado, type Tab } from './Evento';
import { fechasEvento } from './fecha';
import { makeT } from './i18n';
import type { AppData, Evento, Ministerio } from './model';
import { uid } from './model';
import { sincronizarPlot } from './plotAuto';
import { Roster } from './Roster';
import { ejemplos, eventoListo, ministerioDeEjemplo, type TipoGrupo } from './seed';
import { descargarRespaldo, leerRespaldo, useStore } from './store';
import { actualizarUsuario, claveDatos, salir, usuarioActual, type Usuario } from './cuentas';
import { Perfil } from './Perfil';
import { Entrar } from './Entrar';
import { AppCtx, BotonTema, Desplegable, Field, Ico, Icono, Pagina, Seg, useApp } from './ui';
import { cambioDesdeEmision } from './versiones';

type Vista = 'inicio' | 'roster' | 'ministerio' | 'perfil';
const VISTAS: Vista[] = ['inicio', 'roster', 'ministerio', 'perfil'];

/**
 * Cada pantalla tiene su dirección (D-074): #/roster, #/evento/<id>/plot…
 * Así recargar te deja donde estabas y el botón "atrás" del navegador funciona.
 */
interface Ruta {
  vista: Vista;
  eventoId?: string;
  tab: Tab;
  /** "Llena tu ficha" de una persona (D-085): #/ficha/<id>. */
  fichaId?: string;
}

function leerRuta(): Ruta {
  // Una dirección mal escrita ("%E0%A4") no debe dejar la app en blanco: se va a Inicio (D-119).
  let partes: string[];
  try {
    partes = window.location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  } catch {
    return { vista: 'inicio', tab: 'quien' };
  }
  if (partes[0] === 'ficha' && partes[1]) return { vista: 'roster', fichaId: partes[1], tab: 'quien' };
  // D-105: cada sección del evento tiene su dirección; "plot" de antes es ahora "escenario".
  const tab = partes[2] === 'plot' ? 'escenario' : TABS.includes(partes[2] as Tab) ? (partes[2] as Tab) : 'quien';
  if (partes[0] === 'evento' && partes[1]) return { vista: 'inicio', eventoId: partes[1], tab };
  return { vista: VISTAS.includes(partes[0] as Vista) ? (partes[0] as Vista) : 'inicio', tab: 'quien' };
}

function hashDe(r: Ruta): string {
  if (r.fichaId) return `#/ficha/${encodeURIComponent(r.fichaId)}`;
  return r.eventoId ? `#/evento/${encodeURIComponent(r.eventoId)}/${r.tab}` : `#/${r.vista}`;
}

/** Sin sesión, se entra; con sesión, la app con los datos de ese usuario (D-093). */
export default function App() {
  const [usuario, setUsuario] = useState<Usuario | null>(usuarioActual);
  if (!usuario) return <Entrar onEntrar={setUsuario} />;
  return (
    <AppUsuario
      key={usuario.id}
      usuario={usuario}
      onSalir={() => {
        salir();
        setUsuario(null);
      }}
    />
  );
}

function AppUsuario({ usuario: inicial, onSalir }: { usuario: Usuario; onSalir: () => void }) {
  const [usuario, setUsuario] = useState(inicial);
  const { data, setData, update, choque, resolverChoque, guardado, fallo } = useStore(claveDatos(usuario.id));
  const t = useMemo(() => makeT(data.idioma), [data.idioma]);
  const [ruta, setRuta] = useState<Ruta>(leerRuta);
  useEffect(() => {
    const onHash = () => setRuta(leerRuta());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  /** Cambia de pantalla dejando rastro en el historial (para "atrás"). Entrar y salir del plano no deja rastro. */
  const navegar = (r: Ruta, rastro = true) => {
    const h = hashDe(r);
    if (window.location.hash !== h) {
      if (rastro) window.history.pushState(null, '', h);
      else window.history.replaceState(null, '', h);
    }
    setRuta(r);
    window.scrollTo(0, 0);
  };
  const { vista, eventoId } = ruta;
  const [ayuda, setAyuda] = useState(false);
  const [otro, setOtro] = useState(false);
  const min = data.ministerios.find((m) => m.id === data.actualId) ?? data.ministerios[0];
  const ev = min?.eventos.find((e) => e.id === eventoId);

  const ctx = { t, lang: data.idioma, modo: data.modo, favoritos: data.favoritos ?? [], guardado, update };
  const ir = (v: Vista) => navegar({ vista: v, tab: 'quien' });
  const abrir = (id: string) => navegar({ vista: 'inicio', eventoId: id, tab: 'quien' });
  const [menuSec, setMenuSec] = useState(false);
  const irSeccion = (tab: Tab) => {
    setMenuSec(false);
    navegar({ ...ruta, tab });
  };

  // Los ejemplos de prueba solo aparecen con ?demo en la dirección (D-061).
  const demo = new URLSearchParams(window.location.search).has('demo');
  /** Primer uso, o un ministerio más: nace con un grupo de ejemplo y su primer evento (D-078). */
  const empezar = (tipo: TipoGrupo, nombre: string) => {
    const m = ministerioDeEjemplo(tipo, nombre.trim() || (data.idioma === 'es' ? 'Mi ministerio' : 'My ministry'), data.idioma);
    sincronizarPlot(m, m.eventos[0]);
    update((d) => {
      d.ministerios.push(m);
      d.actualId = m.id;
    });
    setOtro(false);
    abrir(m.eventos[0].id);
  };
  /** Archivar o sacar de archivados un ministerio (D-124). Al archivar el abierto, se abre otro activo. */
  const archivarMinisterio = (id: string, si: boolean) => {
    update((d) => {
      const m = d.ministerios.find((x) => x.id === id);
      if (!m) return;
      m.archivado = si || undefined;
      if (si && d.actualId === id) d.actualId = d.ministerios.find((x) => !x.archivado)?.id ?? id;
    });
    if (si) ir('inicio');
  };
  /** Eliminar un ministerio (D-124): pregunta, y antes descarga un respaldo de todo por si hace falta recuperarlo. */
  const eliminarMinisterio = (id: string) => {
    const m = data.ministerios.find((x) => x.id === id);
    if (!m) return;
    if (!window.confirm(t('eliminarMinSeguro', { n: m.nombre || t('sinNombre'), e: String(m.eventos.length), i: String(m.integrantes.length) }))) return;
    descargarRespaldo(data);
    update((d) => {
      d.ministerios = d.ministerios.filter((x) => x.id !== id);
      if (d.actualId === id) d.actualId = (d.ministerios.find((x) => !x.archivado) ?? d.ministerios[0])?.id;
    });
    ir('inicio');
  };
  const cargarEjemplos = () => {
    update((d) => {
      const ej = ejemplos(d.idioma);
      d.ministerios.push(...ej);
      d.actualId = ej[0].id;
    });
    setOtro(false);
    ir('inicio');
  };
  const idioma = (
    <Seg
      label="Idioma"
      value={data.idioma}
      options={[
        { v: 'es', label: 'ES' },
        { v: 'en', label: 'EN' },
      ]}
      onChange={(v) => update((d) => void (d.idioma = v))}
    />
  );

  const sync = (
    <span className={'sync' + (fallo ? ' fallo' : guardado ? '' : ' pend')} role="status" title={fallo ? t('noGuardadoTxt') : undefined}>
      <i aria-hidden="true" />
      {fallo ? t('noGuardado') : guardado ? t('guardado') : `${t('guardando')}…`}
    </span>
  );

  if (!min || otro)
    return (
      <AppCtx.Provider value={ctx}>
        <div className="area-flame primer-pagina">
          <header className="band band-simple no-print">
            <div className="wrap band-in band-top">
              <span className="marca">
                {t('app')} <span className="marca-sub">Tiempo de Dios</span>
              </span>
              <div className="row">
                {otro && (
                  <button type="button" className="btn ghost sm en-banda" onClick={() => setOtro(false)}>
                    {t('cancelar')}
                  </button>
                )}
                {idioma}
                <BotonTema />
              </div>
            </div>
          </header>
          <main className="wrap contenido ancho">
            <PrimerUso empezar={empezar} />
            {!min && (
              <div className="primer-pie">
                <Respaldo data={data} setData={setData} onRestaurado={() => ir('inicio')} soloRestaurar cargarEjemplos={demo ? cargarEjemplos : undefined} />
              </div>
            )}
          </main>
        </div>
      </AppCtx.Provider>
    );

  // La página que abre cada integrante con su link (D-085): sin barra lateral, solo sus preguntas.
  const fichaDe = ruta.fichaId ? min.integrantes.find((i) => i.id === ruta.fichaId) : undefined;
  if (fichaDe)
    return (
      <AppCtx.Provider value={ctx}>
        <div className="area-sea pagina-ficha">
          <header className="band band-simple">
            <div className="wrap band-in band-top">
              <span className="marca">
                {t('app')} <span className="marca-sub">{`${t('fxFichaTecnica')} · ${min.nombre}`}</span>
              </span>
              <div className="row">
                {idioma}
                <BotonTema />
              </div>
            </div>
          </header>
          <main className="wrap contenido">
            <LlenaTuFicha min={min} integrante={fichaDe} onSalir={() => ir('roster')} />
          </main>
        </div>
      </AppCtx.Provider>
    );

  // Navegación (manual TdD 4.2 y 4.15): cada sección con su color de área.
  const secciones: { v: Vista; texto: string; icono: 'eventos' | 'integrantes' | 'ministerio'; color: string; cnt?: number }[] = [
    { v: 'inicio', texto: t('eventos'), icono: 'eventos', color: 'var(--flame)', cnt: min.eventos.filter((e) => !e.archivado).length },
    { v: 'roster', texto: t('roster'), icono: 'integrantes', color: 'var(--sea)', cnt: min.integrantes.length },
    { v: 'ministerio', texto: t('ministerio'), icono: 'ministerio', color: 'var(--rosa)' },
  ];
  const actual = (v: Vista) => (!ev && vista === v) || (!!ev && v === 'inicio');
  // Los archivados (D-124) no salen en el selector, salvo el que esté abierto.
  const enSelector = data.ministerios.filter((m) => !m.archivado || m.id === min.id);
  const selectorMinisterio =
    enSelector.length > 1 ? (
      <Desplegable
        className="sel-min"
        label={t('ministerio')}
        value={min.id}
        opciones={enSelector.map((m) => ({ v: m.id, label: m.nombre + (m.archivado ? ` · ${t('archivadoCorto')}` : '') }))}
        onChange={(v) => {
          update((d) => void (d.actualId = v));
          ir('inicio');
        }}
      />
    ) : (
      <strong className="nombre-min">{min.nombre}</strong>
    );

  // El evento abierto y sus secciones (D-105): en la barra izquierda, y en celular plegado arriba.
  const estados = ev ? estadosEvento(min, ev, data.idioma) : undefined;
  const marcaEstado = (e: Estado) => (e === 'ok' ? <Ico n="check" /> : e === 'opc' ? '' : '!');
  const menuEvento = ev && estados && (
    <div className="side-evento">
      <label className="side-evento-cab">
        <span className="sr-only">{t('cambiarEvento')}</span>
        <Desplegable
          label={t('eventos')}
          value={ev.id}
          opciones={min.eventos
            .filter((x) => !x.archivado || x.id === ev.id)
            .map((x) => ({ v: x.id, label: (x.nombre.trim() || t('eventoSinNombre')) + (x.archivado ? ` · ${t('archivadoCorto')}` : '') }))}
          onChange={(v) => navegar({ ...ruta, eventoId: v })}
        />
        <span className="side-evento-fecha">{[fechasEvento(ev, data.idioma), ev.lugar].filter(Boolean).join(' · ')}</span>
      </label>
      {SECCIONES.map((s) => (
        <button type="button" key={s} className="side-sec" aria-current={ruta.tab === s ? 'page' : undefined} onClick={() => irSeccion(s)}>
          <span className={'pt pt-' + estados[s]} aria-hidden="true">
            {marcaEstado(estados[s])}
          </span>
          {t(TITULO[s])}
        </button>
      ))}
      <button type="button" className="side-sec side-rider" aria-current={ruta.tab === 'rider' ? 'page' : undefined} onClick={() => irSeccion('rider')}>
        <Ico n="flechaDer" /> {t('verYEmitir')}
      </button>
    </div>
  );

  return (
    <AppCtx.Provider value={ctx}>
      <div className="shell">
        <aside className="side no-print" aria-label={t('app')}>
          <button type="button" className="marca" onClick={() => ir('inicio')}>
            {t('app')}
            <span className="marca-sub">Tiempo de Dios</span>
          </button>
          <div className="side-min">
            <span className="side-label">{t('ministerio')}</span>
            {selectorMinisterio}
          </div>
          <nav className="areanav" aria-label="Secciones">
            {secciones.map((x) => (
              <Fragment key={x.v}>
                <button type="button" style={{ '--c': x.color } as React.CSSProperties} aria-current={actual(x.v) && !(x.v === 'inicio' && ev) ? 'page' : undefined} onClick={() => ir(x.v)}>
                  <span className="ic">
                    <Icono nombre={x.icono} />
                  </span>
                  <span className="grow">{x.texto}</span>
                  {x.cnt !== undefined && <span className="cnt">{x.cnt}</span>}
                </button>
                {x.v === 'inicio' && ev && menuEvento}
              </Fragment>
            ))}
          </nav>
          <div className="side-pie">
            {sync}
            <div className="row">
              {idioma}
              <BotonTema />
            </div>
            {/* Mi perfil (D-096): se entra tocando tu nombre. */}
            <button type="button" className="usuario" aria-current={vista === 'perfil' && !ev ? 'page' : undefined} onClick={() => ir('perfil')} title={t('miPerfil')}>
              <span className="avatar" aria-hidden="true">
                {usuario.nombre.trim().charAt(0).toUpperCase()}
              </span>
              <span className="stack-xs min0">
                <span className="usuario-nombre">{usuario.nombre}</span>
                <span className="usuario-correo">{usuario.correo}</span>
              </span>
            </button>
          </div>
        </aside>

        <div className="maincol">
          <div className="movil-top no-print">
            <button type="button" className="marca" onClick={() => ir('inicio')}>
              {t('app')}
            </button>
            {selectorMinisterio}
            {/* El idioma se cambia en Mi perfil: aquí arriba solo estorba al nombre del ministerio (D-110). */}
            <BotonTema />
            <button type="button" className="avatar en-banda" onClick={() => ir('perfil')} title={t('miPerfil')} aria-label={t('miPerfil')}>
              {usuario.nombre.trim().charAt(0).toUpperCase()}
            </button>
          </div>
          {ev && estados && (
            <div className="movil-ctx no-print">
              <button type="button" className="movil-ctx-boton" aria-expanded={menuSec} onClick={() => setMenuSec(!menuSec)}>
                <span className="stack-xs min0">
                  <small>
                    {min.nombre} › {ev.nombre.trim() || t('eventoSinNombre')}
                  </small>
                  <strong>{ruta.tab === 'rider' ? t('secRider') : t(TITULO[ruta.tab])}</strong>
                </span>
                <span aria-hidden="true">{menuSec ? '▴' : '▾'}</span>
              </button>
              {menuSec && <div className="movil-ctx-lista">{menuEvento}</div>}
            </div>
          )}
          {choque && (
            <div className="wrap no-print">
              <div className="choque" role="alert">
                <span>{t('choqueTxt')}</span>
                <span className="row flexwrap">
                  <button type="button" className="btn sm" onClick={() => resolverChoque(true)}>
                    {t('choqueOtra')}
                  </button>
                  <button type="button" className="btn ghost sm" onClick={() => resolverChoque(false)}>
                    {t('choqueEsta')}
                  </button>
                </span>
              </div>
            </div>
          )}
          {ev ? (
            <EventoView key={ev.id} min={min} ev={ev} onBack={() => ir('inicio')} tab={ruta.tab} setTab={irSeccion} irRoster={() => ir('roster')} irMinisterio={() => ir('ministerio')} />
          ) : vista === 'roster' ? (
            <Roster min={min} onAyuda={() => setAyuda(true)} />
          ) : vista === 'perfil' ? (
            <Perfil
              usuario={usuario}
              data={data}
              cambiarNombre={(n) => {
                const u = actualizarUsuario(usuario.id, { nombre: n });
                if (u) setUsuario({ ...u });
              }}
              abrirMinisterio={(id) => {
                update((d) => void (d.actualId = id));
                ir('inicio');
              }}
              desarchivar={(id) => archivarMinisterio(id, false)}
              nuevoMinisterio={() => setOtro(true)}
              idioma={idioma}
              respaldo={<Respaldo data={data} setData={setData} onRestaurado={() => ir('inicio')} nuevoMinisterio={() => setOtro(true)} cargarEjemplos={demo ? cargarEjemplos : undefined} />}
              onSalir={onSalir}
            />
          ) : vista === 'ministerio' ? (
            <DatosMinisterio
              min={min}
              unicoActivo={!data.ministerios.some((m) => m.id !== min.id && !m.archivado)}
              archivar={(si) => archivarMinisterio(min.id, si)}
              eliminar={() => eliminarMinisterio(min.id)}
              respaldo={<Respaldo data={data} setData={setData} onRestaurado={() => ir('inicio')} nuevoMinisterio={() => setOtro(true)} cargarEjemplos={demo ? cargarEjemplos : undefined} />}
            />
          ) : (
            <Inicio min={min} abrir={abrir} />
          )}
        </div>
      </div>

      <nav className="barramovil no-print" aria-label="Secciones">
        {secciones.map((x) => (
          <button type="button" key={x.v} style={{ '--c': x.color } as React.CSSProperties} aria-current={actual(x.v) ? 'page' : undefined} onClick={() => ir(x.v)}>
            <span className="ic">
              <Icono nombre={x.icono} />
            </span>
            {x.texto}
          </button>
        ))}
      </nav>

      {ayuda && <AyudaPersona min={min} onClose={() => setAyuda(false)} />}
    </AppCtx.Provider>
  );
}

const GRUPOS: TipoGrupo[] = ['solista', 'duo', 'banda', 'cero'];

/**
 * Primer uso (D-078): no se pide nada antes de mostrar para qué sirve.
 * Eliges cómo es tu grupo, ves cómo quedaría tu rider y empiezas desde ese ejemplo.
 */
function PrimerUso({ empezar }: { empezar: (tipo: TipoGrupo, nombre: string) => void }) {
  const { t, lang } = useApp();
  const [tipo, setTipo] = useState<TipoGrupo>('duo');
  const [nombre, setNombre] = useState('');
  // La muestra es un rider de verdad, armado con el mismo motor.
  const muestra = useMemo(() => {
    const m = ministerioDeEjemplo(tipo === 'cero' ? 'duo' : tipo, nombre.trim() || t('tuGrupo'), lang);
    sincronizarPlot(m, m.eventos[0]);
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tipo, nombre, lang]);
  return (
    <div className="primer">
      <div className="primer-texto">
        <span className="eyebrow">{t('app')}</span>
        <h1>{t('primerTitulo')}</h1>
        <p className="lead">{t('primerTxt')}</p>
        <fieldset className="opciones">
          <legend>{t('pregGrupo')}</legend>
          <div className="opciones-grid n2">
            {GRUPOS.map((g) => (
              <button type="button" key={g} className={'opcion-grande' + (tipo === g ? ' on' : '')} aria-pressed={tipo === g} onClick={() => setTipo(g)}>
                <strong>{t(`grupo_${g}`)}</strong>
                <span className="muted small">{t(`grupo_${g}_txt`)}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <Field id="pu-nombre" label={t('nombreGrupoOpc')}>
          <input id="pu-nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder={t('nombreGrupoEj')} />
        </Field>
        <button type="button" className="btn grande" onClick={() => empezar(tipo, nombre)}>
          {tipo === 'cero' ? t('empezarCero') : t('empezarEjemplo')} <Ico n="flechaDer" />
        </button>
        <p className="muted small">{t('primerNota')}</p>
      </div>
      <div className="primer-muestra" aria-hidden="true">
        <span className="label">{t('asiQueda')}</span>
        <div className="papel mini">
          <Documento min={muestra} ev={muestra.eventos[0]} />
        </div>
      </div>
    </div>
  );
}

/** Inicio: tus eventos. El próximo arriba, con lo que le falta; los demás debajo. */
function Inicio({ min, abrir }: { min: Ministerio; abrir: (id: string) => void }) {
  const { t, lang, update } = useApp();
  const [creando, setCreando] = useState(false);
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [desde, setDesde] = useState<string>(min.eventos[0]?.id ?? '');
  const hoy = new Date().toISOString().slice(0, 10);
  // Los archivados (D-111) no estorban: van aparte, al final y cerrados.
  const activos = min.eventos.filter((e) => !e.archivado);
  const archivados = min.eventos.filter((e) => e.archivado);
  const proximos = activos.filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.fecha) && e.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const proximo = proximos[0] ?? activos[0];
  const otros = activos.filter((e) => e.id !== proximo?.id);
  const archivar = (id: string, si: boolean) =>
    update((d) => {
      const e = d.ministerios.find((x) => x.id === min.id)!.eventos.find((x) => x.id === id);
      if (e) e.archivado = si || undefined;
    });

  const crear = () => {
    const id = uid('ev');
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      const base = m.eventos.find((e) => e.id === desde);
      const nom = nombre.trim() || (lang === 'es' ? 'Nuevo evento' : 'New event');
      let ev: Evento;
      if (base) {
        // Igual que la última vez: quién va, quién pone el sonido, cómo se escuchan y el escenario. Lo del día empieza limpio.
        ev = {
          ...structuredClone(base),
          id,
          partioDe: base.id,
          versiones: [],
          nombre: nom,
          fecha,
          fin: undefined,
          lugar: '',
          lugarMapsUrl: undefined,
          contactoDia: '',
          notas: '',
          archivado: undefined,
        };
        ev.horarios = { llegada: '', montaje: '', prueba: '', participacion: '' };
        ev.escenarioReal = undefined;
        ev.plot = ev.plot.map((p) => ({ ...p, id: uid('el') }));
      } else {
        ev = { ...eventoListo(m, nom), id, fecha };
        sincronizarPlot(m, ev);
      }
      m.eventos.unshift(ev);
    });
    setCreando(false);
    setNombre('');
    setFecha('');
    abrir(id);
  };

  const nuevo = () => {
    setDesde(min.eventos[0]?.id ?? '');
    setCreando(true);
  };
  return (
    <Pagina
      area="flame"
      tag={t('eventos')}
      titulo={min.nombre}
      sub={[
        t('eventosCorto', { n: String(activos.length) }),
        archivados.length ? t('archivadosCorto', { n: String(archivados.length) }) : '',
        t('personasCorto', { n: String(min.integrantes.length) }),
      ]
        .filter(Boolean)
        .join(' · ')}
      acciones={
        !creando && (
          <button type="button" className="btn" onClick={nuevo}>
            + {t('nuevoEvento')}
          </button>
        )
      }
    >
      <section className="stack angosto">
        {creando && (
          <form
            className="card stack-sm nuevo-evento"
            onSubmit={(e) => {
              e.preventDefault();
              crear();
            }}
          >
            <h2>{t('nuevoEvento')}</h2>
            <div className="grid2">
              <Field id="nuevo-nombre" label={t('nombreEvento')}>
                <input id="nuevo-nombre" autoFocus value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder={t('nombreEventoEj')} />
              </Field>
              <Field id="nuevo-fecha" label={t('fecha')}>
                <input id="nuevo-fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
              </Field>
            </div>
            {min.eventos.length > 0 && (
              <fieldset className="opciones">
                <legend>{t('desdeDonde')}</legend>
                <div className="opciones-grid n2">
                  <div
                    role="button"
                    tabIndex={0}
                    className={'opcion-grande' + (desde ? ' on' : '')}
                    aria-pressed={!!desde}
                    onClick={() => setDesde(desde || min.eventos[0].id)}
                    onKeyDown={(e) => e.key === 'Enter' && setDesde(desde || min.eventos[0].id)}
                  >
                    <strong>{t('igualQue')}</strong>
                    <span className="muted small">{t('igualQueTxt')}</span>
                    {desde && min.eventos.length > 1 && <Desplegable label={t('igualQue')} value={desde} opciones={min.eventos.map((e) => ({ v: e.id, label: e.nombre }))} onChange={setDesde} />}
                    {desde && min.eventos.length === 1 && <span className="small">«{min.eventos[0].nombre}»</span>}
                  </div>
                  <button type="button" className={'opcion-grande' + (!desde ? ' on' : '')} aria-pressed={!desde} onClick={() => setDesde('')}>
                    <strong>{t('deCero')}</strong>
                    <span className="muted small">{t('deCeroTxt')}</span>
                  </button>
                </div>
              </fieldset>
            )}
            <div className="row">
              <button type="submit" className="btn">
                {t('crear')}
              </button>
              <button type="button" className="btn" onClick={() => setCreando(false)}>
                {t('cancelar')}
              </button>
            </div>
          </form>
        )}

        {activos.length === 0 && !creando && (
          <div className="empty">
            <span className="eic">
              <Icono nombre="eventos" />
            </span>
            <strong>{t('sinEventos')}</strong>
            <button type="button" className="btn" onClick={nuevo}>
              + {t('nuevoEvento')}
            </button>
          </div>
        )}
        {proximo && <ProximoEvento min={min} ev={proximo} esProximo={proximos.length > 0} abrir={abrir} />}
        {otros.length > 0 && (
          <section className="stack-sm">
            <h2>{t('otrosEventos')}</h2>
            {otros.map((e) => (
              <EventoItem key={e.id} min={min} e={e} abrir={abrir} accion={{ texto: t('archivar'), onClick: () => archivar(e.id, true) }} />
            ))}
          </section>
        )}
        {archivados.length > 0 && (
          <details className="avanzado archivados">
            <summary>{t('archivadosT', { n: String(archivados.length) })}</summary>
            <div className="stack-sm avanzado-body">
              <span className="hint">{t('archivadosTxt')}</span>
              {archivados.map((e) => (
                <EventoItem key={e.id} min={min} e={e} abrir={abrir} accion={{ texto: t('desarchivar'), onClick: () => archivar(e.id, false) }} />
              ))}
            </div>
          </details>
        )}
      </section>
    </Pagina>
  );
}

function ProximoEvento({ min, ev, esProximo, abrir }: { min: Ministerio; ev: Evento; esProximo: boolean; abrir: (id: string) => void }) {
  const { t, lang } = useApp();
  const av = avisos(min, ev, lang);
  const v = ev.versiones[ev.versiones.length - 1];
  const cambio = cambioDesdeEmision(min, ev);
  const van = ev.participaciones.length;
  return (
    <button type="button" className="card tablero-proximo" onClick={() => abrir(ev.id)}>
      <span className="label">{esProximo ? t('proximoEvento') : t('ultimoEvento')}</span>
      <span className="row-between flexwrap">
        <span className="stack-xs">
          <strong className="titulo-card">{ev.nombre || t('eventoSinNombre')}</strong>
          <span className="muted small">{[fechasEvento(ev, lang), ev.lugar].filter(Boolean).join(' · ') || t('faltaDia')}</span>
        </span>
        <span className="btn">
          {t('abrirEvento')} <Ico n="flechaDer" />
        </span>
      </span>
      <span className="tablero-estado">
        <span className={van ? 'ok' : 'falta'}>{van ? t('vanN', { n: String(van) }) : t('nadieVa')}</span>
        <span className={av.length ? 'falta' : 'ok'}>{av.length ? t('avisosN', { n: String(av.length) }) : t('sinAvisosCorto')}</span>
        <span className={v && !cambio ? 'ok' : 'falta'}>{v ? `v${v.numero} ${cambio ? t('cambio') : t('emitida')}` : t('sinEmitir')}</span>
      </span>
    </button>
  );
}

function EventoItem({ min, e, abrir, accion }: { min: Ministerio; e: Evento; abrir: (id: string) => void; accion?: { texto: string; onClick: () => void } }) {
  const { t, lang } = useApp();
  const v = e.versiones[e.versiones.length - 1];
  const cambio = cambioDesdeEmision(min, e);
  return (
    <div className="card evento-item">
      <button type="button" className="evento-item-abrir" onClick={() => abrir(e.id)}>
        <span className="stack-xs min0">
          <strong>{e.nombre || t('eventoSinNombre')}</strong>
          <span className="muted small">{[fechasEvento(e, lang), e.lugar].filter(Boolean).join(' · ')}</span>
        </span>
        <span className={'badge' + (v && !cambio ? ' on' : '') + (cambio ? ' cambio' : '')}>{v ? `v${v.numero} ${cambio ? t('cambio') : t('emitida')}` : t('sinEmitir')}</span>
      </button>
      {accion && (
        <button type="button" className="btn ghost xs discreto evento-item-accion" onClick={accion.onClick}>
          {accion.texto}
        </button>
      )}
    </div>
  );
}

function DatosMinisterio({ min, respaldo, unicoActivo, archivar, eliminar }: { min: Ministerio; respaldo: ReactNode; unicoActivo: boolean; archivar: (si: boolean) => void; eliminar: () => void }) {
  const { t, update } = useApp();
  const edit = (fn: (m: Ministerio) => void) => update((d) => fn(d.ministerios.find((x) => x.id === min.id)!));
  return (
    <Pagina area="rosa" tag={t('ministerio')} titulo={min.nombre || t('ministerio')} sub={min.contacto || t('datosMinisterioTxt')}>
      <div className="stack angosto">
        {min.archivado && (
          <p className="aviso archivado-aviso row-between flexwrap" role="status">
            <span>{t('minArchivadoTxt')}</span>
            <button type="button" className="btn sm" onClick={() => archivar(false)}>
              {t('desarchivar')}
            </button>
          </p>
        )}
        <section className="card stack-sm">
          <h2>{t('datosMinisterio')}</h2>
          <p className="muted small">{t('datosMinisterioTxt')}</p>
          <Field id="min-nombre" label={t('nombre')}>
            <input id="min-nombre" value={min.nombre} onChange={(e) => edit((m) => void (m.nombre = e.target.value))} />
          </Field>
          <Field id="min-contacto" label={t('contacto')} hint={t('contactoHint')}>
            <input id="min-contacto" value={min.contacto} onChange={(e) => edit((m) => void (m.contacto = e.target.value))} />
          </Field>
          <Field id="min-desc" label={t('descripcion')}>
            <input id="min-desc" value={min.descripcion} onChange={(e) => edit((m) => void (m.descripcion = e.target.value))} />
          </Field>
          <Field id="min-alc" label={t('alcance')}>
            <textarea id="min-alc" rows={3} value={min.alcance} onChange={(e) => edit((m) => void (m.alcance = e.target.value))} />
          </Field>
        </section>
        {/* Logo y colores de sus riders (D-116). */}
        <section className="card stack-sm">
          <h2>{t('marcaT')}</h2>
          <p className="muted small">{t('marcaTxt')}</p>
          <MarcaEditor min={min} />
        </section>
        {/* Las condiciones tienen su propia tarjeta (D-110): ya no van escondidas como "opciones avanzadas". */}
        <section className="card stack-sm">
          <h2>{t('clausulasMinisterio')}</h2>
          <p className="muted small">{t('clausulasTxt')}</p>
          <ClausulasMinisterio min={min} />
        </section>
        {respaldo}
        {/* Archivar o eliminar (D-124): al final y aparte, para no picarlo por error. */}
        <section className="card stack-sm zona-baja">
          <h2>{t('archivarEliminarT')}</h2>
          <p className="muted small">{t('archivarEliminarTxt')}</p>
          <div className="row flexwrap">
            {min.archivado ? (
              <button type="button" className="btn ghost sm" onClick={() => archivar(false)}>
                {t('desarchivar')}
              </button>
            ) : (
              <button type="button" className="btn ghost sm" onClick={() => archivar(true)} disabled={unicoActivo} title={unicoActivo ? t('unicoActivoTxt') : undefined}>
                {t('archivarMinisterio')}
              </button>
            )}
            <button type="button" className="btn ghost sm peligro" onClick={eliminar}>
              {t('eliminarMinisterio')}
            </button>
          </div>
          {unicoActivo && !min.archivado && <span className="hint">{t('unicoActivoTxt')}</span>}
        </section>
      </div>
    </Pagina>
  );
}

/** Respaldo de los datos y otros ministerios: vive en la sección Ministerio (D-073). */
function Respaldo({
  data,
  setData,
  onRestaurado,
  nuevoMinisterio,
  cargarEjemplos,
  soloRestaurar,
}: {
  data: AppData;
  setData: (d: AppData) => void;
  onRestaurado: () => void;
  nuevoMinisterio?: () => void;
  cargarEjemplos?: () => void;
  soloRestaurar?: boolean;
}) {
  const { t } = useApp();
  const [error, setError] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const archivo = (
    <input
      ref={fileRef}
      type="file"
      accept="application/json"
      hidden
      onChange={async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const d = await leerRespaldo(f);
        e.target.value = '';
        if (d) {
          // Restaurar reemplaza todo (D-119): se pregunta y antes se descarga un respaldo de lo de ahora.
          if (data.ministerios.length) {
            if (!window.confirm(t('restaurarSeguro', { n: f.name }))) return;
            descargarRespaldo(data);
          }
          setData(d);
          onRestaurado();
          setError(false);
        } else setError(true);
        e.target.value = '';
      }}
    />
  );
  if (soloRestaurar)
    return (
      <p className="muted small no-print">
        {t('yaTengoRespaldo')}{' '}
        <button type="button" className="link" onClick={() => fileRef.current?.click()}>
          {t('restaurar')}
        </button>
        {cargarEjemplos && (
          <>
            {' · '}
            <button type="button" className="link" onClick={cargarEjemplos}>
              {t('cargarEjemplos')}
            </button>
          </>
        )}
        {archivo}
        {error && <span> {t('respaldoMalo')}</span>}
      </p>
    );
  return (
    <section className="card stack-sm no-print">
      <h2>{t('respaldoTitulo')}</h2>
      <p className="muted small">{t('respaldoTxt')}</p>
      <div className="row flexwrap">
        <button type="button" className="btn ghost sm" onClick={() => descargarRespaldo(data)}>
          {t('respaldo')}
        </button>
        <button type="button" className="btn ghost sm" onClick={() => fileRef.current?.click()}>
          {t('restaurar')}
        </button>
        {nuevoMinisterio && (
          <button type="button" className="btn ghost sm" onClick={nuevoMinisterio}>
            {t('nuevoMinisterio')}
          </button>
        )}
        {cargarEjemplos && (
          <button type="button" className="btn ghost sm" onClick={cargarEjemplos}>
            {t('cargarEjemplos')}
          </button>
        )}
      </div>
      {archivo}
      {error && <span className="muted small">{t('respaldoMalo')}</span>}
    </section>
  );
}
