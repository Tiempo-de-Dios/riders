import { LlenaTuFicha } from './Ficha';
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AyudaPersona } from './Ayuda';
import { ClausulasMinisterio } from './Avanzado';
import { MarcaEditor } from './MarcaEditor';
import { avisos, dePlanta } from './calc';
import { Documento } from './Documento';
import { EventoView } from './Evento';
import { estadosEvento, SECCIONES, TABS, TITULO, type Estado, type Tab } from './secciones';
import { fechasEvento, hoyLocal } from './fecha';
import { makeT } from './i18n';
import type { AppData, Evento, Ministerio } from './model';
import { uid } from './model';
import { sincronizarPlot } from './plotAuto';
import { Roster } from './Roster';
import { ejemplos, eventoListo, ministerioDeEjemplo, type TipoGrupo } from './seed';
import { descargarRescate, descargarRespaldo, leerRespaldo, useStore, useStoreServidor } from './store';
import { avisosDelEvento, hayServidor, subirAlServidor } from './nube';
import { buscarDatosLocales, cambiarNombreNube, elegirModo, modoElegido, salirNube, useSesionNube, type CuentaNube } from './sesion';
import { EntrarNube } from './EntrarNube';
import type { Indice } from './servidor';
import { actualizarUsuario, claveDatos, salir, usuarioActual, type Usuario } from './cuentas';
import { Perfil } from './Perfil';
import { Entrar } from './Entrar';
import { AppCtx, conEm, Desplegable, Field, Hero, Ico, Icono, Pagina, Seg, useApp } from './ui';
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
  const tab = partes[2] === 'plot' ? 'escenario' : TABS.includes(partes[2] as Tab) ? (partes[2] as Tab) : 'resumen';
  if (partes[0] === 'evento' && partes[1]) return { vista: 'inicio', eventoId: partes[1], tab };
  return { vista: VISTAS.includes(partes[0] as Vista) ? (partes[0] as Vista) : 'inicio', tab: 'quien' };
}

function hashDe(r: Ruta): string {
  if (r.fichaId) return `#/ficha/${encodeURIComponent(r.fichaId)}`;
  return r.eventoId ? `#/evento/${encodeURIComponent(r.eventoId)}/${r.tab}` : `#/${r.vista}`;
}

/**
 * Sin Supabase configurado, Riders es el de siempre (modo local). Con Supabase, cada quien elige: su cuenta en línea
 * (modo servidor, Management) o "Usar sin cuenta (en este navegador)", que es el modo local de siempre.
 */
export default function App() {
  const [modo, setModo] = useState(modoElegido);
  if (modo === 'local')
    return (
      <AppLocal
        alUsarCuenta={
          hayServidor
            ? () => {
                elegirModo('servidor');
                setModo('servidor');
              }
            : undefined
        }
      />
    );
  return (
    <AppNube
      alSinCuenta={() => {
        elegirModo('local');
        setModo('local');
      }}
    />
  );
}

/** Sin sesión, se entra; con sesión, la app con los datos de ese usuario (D-093). */
function AppLocal({ alUsarCuenta }: { alUsarCuenta?: () => void }) {
  const [usuario, setUsuario] = useState<Usuario | null>(usuarioActual);
  if (!usuario) return <Entrar onEntrar={setUsuario} alUsarCuenta={alUsarCuenta} />;
  return (
    <AppUsuarioLocal
      key={usuario.id}
      usuario={usuario}
      onSalir={() => {
        salir();
        setUsuario(null);
      }}
    />
  );
}

function AppUsuarioLocal({ usuario, onSalir }: { usuario: Usuario; onSalir: () => void }) {
  const store = useStore(claveDatos(usuario.id));
  return <AppUsuario usuario={usuario} onSalir={onSalir} store={store} />;
}

// ───────────── Modo servidor (Management) ─────────────

function AppNube({ alSinCuenta }: { alSinCuenta: () => void }) {
  const { cargando, cuenta } = useSesionNube(true);
  if (cargando) return <p className="wrap contenido muted">…</p>;
  if (!cuenta) return <EntrarNube alSinCuenta={alSinCuenta} />;
  return <AppServidor key={cuenta.id} cuenta={cuenta} alSinCuenta={alSinCuenta} />;
}

function AppServidor({ cuenta, alSinCuenta }: { cuenta: CuentaNube; alSinCuenta: () => void }) {
  const prefs = (() => {
    try {
      return JSON.parse(localStorage.getItem(`riders-prefs:${cuenta.id}`) ?? 'null') as { idioma?: 'es' | 'en' } | null;
    } catch {
      return null;
    }
  })();
  const t = makeT(prefs?.idioma ?? 'es');
  const st = useStoreServidor(cuenta.id, (n) => window.confirm(t('nubeReconfirmar', { n: String(n) })));
  const [subiendo, setSubiendo] = useState(false);
  const [msgSubida, setMsgSubida] = useState('');
  const [sinSubir, setSinSubir] = useState(false);
  const salirDeLaCuenta = async () => {
    await salirNube();
    location.reload();
  };
  if (st.cargando) return <p className="wrap contenido muted">{t('nubeCargando')}</p>;
  if (!st.data)
    return (
      <div className="wrap contenido stack-sm">
        <p className="aviso">{t('nubeErrorCarga', { m: st.errorCarga })}</p>
        <button type="button" className="btn alinear-izq" onClick={st.reintentar}>
          {t('nubeReintentar')}
        </button>
      </div>
    );
  // Nunca parece que se perdieron los datos: si el servidor está vacío y este navegador tiene datos, se dice.
  const locales = st.data.ministerios.length || sinSubir ? [] : buscarDatosLocales();
  if (locales.length)
    return (
      <div className="wrap contenido stack angosto">
        <h1>{t('nubeDatosAqui')}</h1>
        <p className="muted">{t('nubeDatosAquiTxt')}</p>
        {locales.map((l) => (
          <div key={l.clave} className="card row-between flexwrap">
            <span>
              <strong>{l.etiqueta}</strong>
              <span className="muted small"> · {l.data.ministerios.map((m) => m.nombre).join(', ')}</span>
            </span>
            <button
              type="button"
              className="btn sm"
              disabled={subiendo}
              onClick={async () => {
                setSubiendo(true);
                try {
                  setMsgSubida(textoSubida(t, await subirAlServidor(l.data)));
                  st.reintentar();
                } catch (e) {
                  setMsgSubida(t('nubeErrorCarga', { m: (e as Error).message }));
                } finally {
                  setSubiendo(false);
                }
              }}
            >
              {t('nubeSubir')}
            </button>
          </div>
        ))}
        {msgSubida && <p className="aviso-version">{msgSubida}</p>}
        {/* Empezar la cuenta vacía (D-151): lo de este navegador se queda ahí y se puede subir después desde Mi perfil. */}
        <div className="stack-xs">
          <button type="button" className="btn alinear-izq" disabled={subiendo} onClick={() => setSinSubir(true)}>
            {t('nubeEmpezarSinSubir')}
          </button>
          <span className="hint">{t('nubeEmpezarSinSubirTxt')}</span>
        </div>
        <button type="button" className="btn ghost alinear-izq" onClick={alSinCuenta}>
          {t('nubeSinCuenta')}
        </button>
      </div>
    );
  return (
    <AppUsuario
      usuario={{ id: cuenta.id, nombre: cuenta.nombre, correo: cuenta.correo, creado: cuenta.creado }}
      onSalir={salirDeLaCuenta}
      store={{ ...st, data: st.data, rescate: null }}
      nube={{
        indice: st.indice,
        choqueDe: st.choqueDe,
        aviso: st.aviso,
        quitarAviso: st.quitarAviso,
        borradoPorOtro: st.borradoPorOtro,
        quitarBorradoPorOtro: st.quitarBorradoPorOtro,
        cambiarNombre: cambiarNombreNube,
        subir: async (d) => {
          const r = await subirAlServidor(d);
          st.reintentar();
          return r;
        },
      }}
    />
  );
}

/** Lo que solo existe en modo servidor. Sin esto, AppUsuario es el de siempre. */
interface Nube {
  indice: Indice;
  choqueDe: string;
  aviso: string;
  quitarAviso: () => void;
  borradoPorOtro: boolean;
  quitarBorradoPorOtro: () => void;
  cambiarNombre: (n: string) => Promise<void>;
  subir: (d: AppData) => Promise<ResultadoSubida>;
}
type ResultadoSubida = { subidos: string[]; ya_estaban: string[] };
/** "Se subieron: X. Ya estaban en el servidor: Y." */
const textoSubida = (t: ReturnType<typeof makeT>, r: ResultadoSubida) =>
  [r.subidos.length ? t('nubeSubidos', { s: r.subidos.join(', ') }) : '', r.ya_estaban.length ? t('nubeYaEstaban', { s: r.ya_estaban.join(', ') }) : ''].filter(Boolean).join(' ');

function AppUsuario({ usuario: inicial, onSalir, store, nube }: { usuario: Usuario; onSalir: () => void; store: ReturnType<typeof useStore>; nube?: Nube }) {
  const [usuario, setUsuario] = useState(inicial);
  const { data, setData, update, choque, resolverChoque, guardado, fallo, rescate } = store;
  /** D-135: lo guardado no se abrió; se avisa hasta que la persona lo cierre. */
  const [verRescate, setVerRescate] = useState(!!rescate);
  /** En modo servidor, solo el líder puede eliminar un ministerio (las reglas del servidor lo impiden de todos modos). */
  const puedeEliminar = (refMin: string) => !nube || nube.indice.ministerios[refMin]?.rol === 'lider';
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

  const indiceNube = nube?.indice;
  const ctxNube = useMemo(() => (indiceNube ? { avisos: (refMin: string, refEv: string) => avisosDelEvento(refMin, refEv, indiceNube) } : undefined), [indiceNube]);
  const ctx = {
    t,
    lang: data.idioma,
    favoritos: data.favoritos ?? [],
    guardado,
    update,
    nube: ctxNube,
  };
  const ir = (v: Vista) => navegar({ vista: v, tab: 'quien' });
  const abrir = (id: string) => navegar({ vista: 'inicio', eventoId: id, tab: 'resumen' });
  const [menuSec, setMenuSec] = useState(false);
  const irSeccion = (tab: Tab) => {
    setMenuSec(false);
    navegar({ ...ruta, tab });
  };
  // Escape cierra el menú del evento en celular (lineamientos 10).
  useEffect(() => {
    if (!menuSec) return;
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setMenuSec(false);
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [menuSec]);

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

  /** D-135: lo guardado no se abrió. Sale también en la primera página, que es donde cae quien perdió sus datos. */
  const avisoRescate = rescate && verRescate && (
    <div className="choque" role="alert">
      <span>{t(rescate.clave ? 'rescateTxt' : 'rescateSinCopiaTxt')}</span>
      <span className="row flexwrap">
        <button type="button" className="btn sm" onClick={() => descargarRescate(rescate)}>
          {t('rescateDescargar')}
        </button>
        {rescate.clave && (
          <button type="button" className="btn ghost sm" onClick={() => setVerRescate(false)}>
            OK
          </button>
        )}
      </span>
    </div>
  );

  if (!min || otro)
    return (
      <AppCtx.Provider value={ctx}>
        <div className="primer-pagina">
          {/* Lo que no se pudo abrir (D-135) va antes del hero: tiene que verse al cargar. */}
          {avisoRescate && <div className="wrap no-print">{avisoRescate}</div>}
          <Hero
            app={t('app')}
            eyebrow="Tiempo de Dios"
            titulo={conEm(t('primerTitulo'), data.idioma === 'es' ? 'hoja' : 'sheet')}
            bajada={t('primerTxt')}
            boton={t('pregGrupo')}
            barra={
              <div className="row">
                {otro && (
                  <button type="button" className="btn ghost sm" onClick={() => setOtro(false)}>
                    {t('cancelar')}
                  </button>
                )}
                {idioma}
              </div>
            }
          />
          <main className="wrap contenido ancho tras-hero">
            <PrimerUso empezar={empezar} />
            {!min && (
              <div className="primer-pie">
                <Respaldo data={data} setData={setData} subir={nube?.subir} onRestaurado={() => ir('inicio')} soloRestaurar cargarEjemplos={demo ? cargarEjemplos : undefined} />
              </div>
            )}
          </main>
        </div>
      </AppCtx.Provider>
    );

  // La página que abre cada integrante con su link (D-085): sin barra lateral, solo sus preguntas.
  // Se busca en todos los ministerios: el link sirve aunque el abierto sea otro (D-149).
  const minFicha = ruta.fichaId ? data.ministerios.find((m) => m.integrantes.some((i) => i.id === ruta.fichaId)) : undefined;
  const fichaDe = minFicha?.integrantes.find((i) => i.id === ruta.fichaId);
  const salirFicha = () => {
    if (minFicha && minFicha.id !== min.id) update((d) => void (d.actualId = minFicha.id));
    ir('roster');
  };
  if (ruta.fichaId)
    return (
      <AppCtx.Provider value={ctx}>
        <div className="pagina-ficha">
          <header className="wrap barra-publica">
            <span className="marca">
              {t('app')} <span className="marca-sub">{minFicha ? `${t('fxFichaTecnica')} · ${minFicha.nombre}` : t('fxFichaTecnica')}</span>
            </span>
            {idioma}
          </header>
          <main className="wrap contenido">
            {minFicha && fichaDe ? (
              <LlenaTuFicha min={minFicha} integrante={fichaDe} onSalir={salirFicha} />
            ) : (
              <div className="stack-sm">
                <h1>{t('fichaNoEsta')}</h1>
                <p className="muted">{t('fichaNoEstaTxt')}</p>
                <button type="button" className="btn alinear-izq" onClick={salirFicha}>
                  {t('roster')}
                </button>
              </div>
            )}
          </main>
        </div>
      </AppCtx.Provider>
    );

  // Navegación (lineamientos 5.1): en Night, con Flame en la sección abierta.
  const secciones: { v: Vista; texto: string; icono: 'eventos' | 'integrantes' | 'ministerio'; cnt?: number }[] = [
    { v: 'inicio', texto: t('eventos'), icono: 'eventos', cnt: min.eventos.filter((e) => !e.archivado).length },
    { v: 'roster', texto: t('roster'), icono: 'integrantes', cnt: dePlanta(min).length },
    { v: 'ministerio', texto: t('ministerio'), icono: 'ministerio' },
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
                <button type="button" aria-current={actual(x.v) && !(x.v === 'inicio' && ev) ? 'page' : undefined} onClick={() => ir(x.v)}>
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
            <div className="row">{idioma}</div>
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
            <button type="button" className="avatar" onClick={() => ir('perfil')} title={t('miPerfil')} aria-label={t('miPerfil')}>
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
          {nube?.aviso && (
            <div className="wrap no-print">
              <div className="choque" role="alert">
                <span>{t('nubeSinPermiso', { m: nube.aviso })}</span>
                <button type="button" className="btn ghost sm" onClick={nube.quitarAviso}>
                  OK
                </button>
              </div>
            </div>
          )}
          {nube?.borradoPorOtro && (
            <div className="wrap no-print">
              <div className="choque" role="alert">
                <span>{t('nubeBorradoPorOtro')}</span>
                <button type="button" className="btn ghost sm" onClick={nube.quitarBorradoPorOtro}>
                  OK
                </button>
              </div>
            </div>
          )}
          {avisoRescate && <div className="wrap no-print">{avisoRescate}</div>}
          {choque && (
            <div className="wrap no-print">
              <div className="choque" role="alert">
                <span>
                  {nube?.choqueDe
                    ? t('nubeChoque', { c: t(nube.choqueDe === 'evento' ? 'nubeChoqueEvento' : nube.choqueDe === 'integrante' ? 'nubeChoqueIntegrante' : 'nubeChoqueMinisterio') })
                    : t('choqueTxt')}
                </span>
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
                if (nube)
                  nube
                    .cambiarNombre(n)
                    .then(() => setUsuario({ ...usuario, nombre: n }))
                    .catch((e: Error) => window.alert(t('nombreNoGuardado', { m: e.message })));
                else {
                  const u = actualizarUsuario(usuario.id, { nombre: n });
                  if (u) setUsuario({ ...u });
                }
              }}
              enLinea={!!nube}
              abrirMinisterio={(id) => {
                update((d) => void (d.actualId = id));
                ir('inicio');
              }}
              desarchivar={(id) => archivarMinisterio(id, false)}
              nuevoMinisterio={() => setOtro(true)}
              idioma={idioma}
              respaldo={
                <>
                  <Respaldo
                    data={data}
                    setData={setData}
                    subir={nube?.subir}
                    onRestaurado={() => ir('inicio')}
                    nuevoMinisterio={() => setOtro(true)}
                    cargarEjemplos={demo ? cargarEjemplos : undefined}
                  />
                  {nube && <SubirLocales subir={nube.subir} />}
                </>
              }
              onSalir={onSalir}
            />
          ) : vista === 'ministerio' ? (
            <DatosMinisterio
              min={min}
              unicoActivo={!data.ministerios.some((m) => m.id !== min.id && !m.archivado)}
              archivar={(si) => archivarMinisterio(min.id, si)}
              eliminar={puedeEliminar(min.id) ? () => eliminarMinisterio(min.id) : undefined}
              respaldo={
                <Respaldo
                  data={data}
                  setData={setData}
                  subir={nube?.subir}
                  onRestaurado={() => ir('inicio')}
                  nuevoMinisterio={() => setOtro(true)}
                  cargarEjemplos={demo ? cargarEjemplos : undefined}
                />
              }
            />
          ) : (
            <Inicio min={min} abrir={abrir} />
          )}
        </div>
      </div>

      <nav className="barramovil no-print" aria-label="Secciones">
        {secciones.map((x) => (
          <button type="button" key={x.v} aria-current={actual(x.v) ? 'page' : undefined} onClick={() => ir(x.v)}>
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
  const hoy = hoyLocal();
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
        // Los invitados de un solo evento (Management) se quedan en ese evento: no pasan al nuevo.
        const invitados = new Set([...m.integrantes, ...(m.equipo ?? [])].filter((x) => x.soloEventoId).map((x) => x.id));
        ev.participaciones = ev.participaciones.filter((p) => !invitados.has(p.integranteId));
        if (ev.logistica?.equipo) ev.logistica = { ...ev.logistica, equipo: ev.logistica.equipo.filter((x) => !invitados.has(x)) };
        ev.plot = ev.plot.filter((p) => !p.integranteId || !invitados.has(p.integranteId));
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
      tag={t('eventos')}
      titulo={min.nombre}
      sub={[t('eventosCorto', { n: String(activos.length) }), archivados.length ? t('archivadosCorto', { n: String(archivados.length) }) : '', t('personasCorto', { n: String(dePlanta(min).length) })]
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
              <button type="button" className="btn ghost" onClick={() => setCreando(false)}>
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
            <div className="lista-filas">
              {otros.map((e) => (
                <EventoItem key={e.id} min={min} e={e} abrir={abrir} accion={{ texto: t('archivar'), onClick: () => archivar(e.id, true) }} />
              ))}
            </div>
          </section>
        )}
        {archivados.length > 0 && (
          <details className="avanzado archivados">
            <summary>{t('archivadosT', { n: String(archivados.length) })}</summary>
            <div className="stack-sm avanzado-body">
              <span className="hint">{t('archivadosTxt')}</span>
              <div className="lista-filas">
                {archivados.map((e) => (
                  <EventoItem key={e.id} min={min} e={e} abrir={abrir} accion={{ texto: t('desarchivar'), onClick: () => archivar(e.id, false) }} />
                ))}
              </div>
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
        <span className="btn ghost">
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
    <div className="evento-item">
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

function DatosMinisterio({ min, respaldo, unicoActivo, archivar, eliminar }: { min: Ministerio; respaldo: ReactNode; unicoActivo: boolean; archivar: (si: boolean) => void; eliminar?: () => void }) {
  const { t, update } = useApp();
  const edit = (fn: (m: Ministerio) => void) => update((d) => fn(d.ministerios.find((x) => x.id === min.id)!));
  return (
    <Pagina tag={t('ministerio')} titulo={min.nombre || t('ministerio')} sub={min.contacto || t('datosMinisterioTxt')}>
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
            {eliminar && (
              <button type="button" className="btn ghost sm peligro" onClick={eliminar}>
                {t('eliminarMinisterio')}
              </button>
            )}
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
  subir,
  onRestaurado,
  nuevoMinisterio,
  cargarEjemplos,
  soloRestaurar,
}: {
  data: AppData;
  setData: (d: AppData) => void;
  /** Modo servidor: restaurar un respaldo lo sube como ministerios nuevos (nunca reemplaza). */
  subir?: (d: AppData) => Promise<ResultadoSubida>;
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
        if (d && subir) {
          if (!window.confirm(t('nubeRestaurarSeguro', { n: f.name }))) return;
          try {
            window.alert(textoSubida(t, await subir(d)));
            onRestaurado();
            setError(false);
          } catch (err) {
            window.alert(t('nubeErrorCarga', { m: (err as Error).message }));
          }
        } else if (d) {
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

/** Modo servidor: subir lo que hay en este navegador (cuentas de mentira y datos de antes). Nunca reemplaza ni borra. */
function SubirLocales({ subir }: { subir: (d: AppData) => Promise<ResultadoSubida> }) {
  const { t } = useApp();
  const locales = useMemo(buscarDatosLocales, []);
  const [hecho, setHecho] = useState<string[]>([]);
  const [msg, setMsg] = useState('');
  if (!locales.length) return null;
  return (
    <section className="card stack-sm no-print">
      <h2>{t('nubeSubirT')}</h2>
      <p className="muted small">{t('nubeSubirTxt')}</p>
      {locales.map((l) => (
        <div key={l.clave} className="row-between flexwrap">
          <span className="small">
            <strong>{l.etiqueta}</strong> · {l.data.ministerios.map((m) => m.nombre).join(', ')}
          </span>
          <button
            type="button"
            className="btn ghost sm"
            disabled={hecho.includes(l.clave)}
            onClick={async () => {
              try {
                setMsg(textoSubida(t, await subir(l.data)));
                setHecho((h) => [...h, l.clave]);
              } catch (e) {
                setMsg(t('nubeErrorCarga', { m: (e as Error).message }));
              }
            }}
          >
            {hecho.includes(l.clave) ? '✓' : t('nubeSubir')}
          </button>
        </div>
      ))}
      {msg && <p className="aviso-version">{msg}</p>}
    </section>
  );
}
