import { useRef, useState } from 'react';
import { PedidosEditor } from './Avanzado';
import {
  BACKLINE,
  BASES,
  FUNCIONES_EQUIPO,
  NECESIDADES_PUESTO,
  TIPICO_PUESTO,
  cambiarGenerico,
  CONDICIONES_LISTA,
  MARCAS_LISTA,
  PIEZAS_LISTA,
  canalesDePreset,
  canalNuevo,
  crearParte,
  GENERICOS,
  GENERICOS_ORDEN,
  NECESIDADES,
  nombreParte,
  PARTES,
  piezasTipicas,
  presetsDe,
  TIPOS_PARTE,
  tx,
  variantePersonalizada,
} from './catalog';
import { cantaYToca, esCantante, recordatorio, dePlanta } from './calc';
import { opciones as opcionesEquipo } from './equipo';
import type { Ancho, BacklineParte, Canal, Integrante, MiembroEquipo, Ministerio, Parte, TipoNecesidad, TipoParte, Variante } from './model';
import { uid } from './model';
import { acomodoDe, formasDe } from './plotAuto';
import { ConSugerencias, Desplegable, enSuLugar, FichasOtro, Ico, Icono, Nota, Pagina, Seg, SelectOtro, useApp } from './ui';
import { FichaTecnica, PasoEscenario, PedirFicha, QuienLoPone } from './Ficha';
import { alternarTalkback, nuevaPersona, useEditar } from './personas';
import { useOrdenar } from './ordenar';

/** Lo que casi todos hacen va a la vista; lo demás, tras "Más". */
const PARTES_COMUNES: TipoParte[] = ['voz', 'guitarra_acustica', 'guitarra_electrica', 'bajo', 'teclado', 'bateria', 'percusion', 'pistas', 'click', 'otro'];

/**
 * Lo básico de una persona (D-078): cómo se llama y qué hace, sin tecnicismos.
 * Se usa en Integrantes y también dentro del rider, para corregir a alguien sin salir de ahí.
 */
export function PersonaBasica({ min, integrante, autoFocus }: { min: Ministerio; integrante: Integrante; autoFocus?: boolean }) {
  const { t, lang } = useApp();
  const [mas, setMas] = useState(false);
  // Si cambia lo que hace, los plots que lleva la app se vuelven a acomodar.
  const edit = useEditar(min, integrante);
  const tiene = (tipo: TipoParte) => integrante.partes.some((p) => p.tipo === tipo);
  const toggle = (tipo: TipoParte) =>
    edit((i) => {
      if (i.partes.some((p) => p.tipo === tipo)) i.partes = i.partes.filter((p) => p.tipo !== tipo);
      else i.partes.push(crearParte(tipo, lang, [0]));
    });
  const tipos = TIPOS_PARTE.filter((tp) => mas || PARTES_COMUNES.includes(tp) || tiene(tp));
  return (
    <div className="persona-basica">
      <input
        className="persona-nombre"
        autoFocus={autoFocus}
        onFocus={(e) => e.target.select()}
        aria-label={t('nombre')}
        placeholder={t('nombrePersona')}
        value={integrante.nombre}
        onChange={(e) => edit((i) => void (i.nombre = e.target.value))}
      />
      <div className="chips" role="group" aria-label={t('queHace')}>
        {tipos.map((tipo) => (
          <button type="button" key={tipo} className={'chip' + (tiene(tipo) ? ' on' : '')} aria-pressed={tiene(tipo)} onClick={() => toggle(tipo)}>
            {tx(PARTES[tipo].nombre, lang)}
          </button>
        ))}
        {!mas && tipos.length < TIPOS_PARTE.length && (
          <button type="button" className="chip mas" onClick={() => setMas(true)}>
            {t('mas')}…
          </button>
        )}
      </div>
      {/* Si canta y toca (D-125): ¿cantante, o músico que también canta? Decide con quién va en las mezclas. */}
      {cantaYToca(integrante) && (
        <div className="row-between flexwrap es-cantante">
          <span className="small">
            <strong>{t('esCantanteT')}</strong> <span className="muted">{t('esCantanteTxt')}</span>
          </span>
          <Seg<'si' | 'no'>
            label={t('esCantanteT')}
            value={esCantante(integrante) ? 'si' : 'no'}
            options={[
              { v: 'si', label: t('esCantanteSi') },
              { v: 'no', label: t('esCantanteNo') },
            ]}
            onChange={(v) => edit((i) => void (i.esCantante = v === 'si'))}
          />
        </div>
      )}
    </div>
  );
}

export function Roster({ min, onAyuda }: { min: Ministerio; onAyuda?: () => void }) {
  const { t, update, lang } = useApp();
  const [abierta, setAbierta] = useState<string | undefined>();
  const add = () => setAbierta(nuevaPersona(update, min.id, lang));

  // Ordenar a las personas (D-127, D-128): este orden manda en las mezclas, el input list y el escenario (D-125).
  const lista = useRef<HTMLDivElement>(null);
  const guardarOrden = (ids: string[]) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      const porId = new Map(m.integrantes.map((i) => [i.id, i]));
      const ordenados = ids.flatMap((id) => (porId.has(id) ? [porId.get(id)!] : []));
      m.integrantes = [...ordenados, ...m.integrantes.filter((i) => !ids.includes(i.id))];
    });
  // Los invitados de un solo evento (Management) no son del ministerio: no salen en esta lista.
  const planta = dePlanta(min);
  const equipoPlanta = (min.equipo ?? []).filter((e) => !e.soloEventoId);
  const { arrastrando, asa, aviso } = useOrdenar(
    lista,
    planta.map((i) => i.id),
    guardarOrden,
    (id) => planta.find((i) => i.id === id)?.nombre || t('sinNombre'),
  );
  return (
    <Pagina
      tag={t('roster')}
      titulo={t('roster')}
      sub={[t('personasCorto', { n: String(planta.length) }), equipoPlanta.length ? t('equipoCorto', { n: String(equipoPlanta.length) }) : ''].filter(Boolean).join(' · ')}
      acciones={
        <button type="button" className="btn" onClick={add}>
          + {t('agregarPersona')}
        </button>
      }
    >
      <section className="stack angosto">
        <p className="muted">{t('rosterTxt')}</p>
        <h2 className="seccion-titulo">{t('musicos')}</h2>
        {planta.length === 0 && (
          <div className="empty">
            <span className="eic">
              <Icono nombre="integrantes" />
            </span>
            <strong>{t('sinPersonas')}</strong>
            <button type="button" className="btn" onClick={add}>
              + {t('agregarPersona')}
            </button>
          </div>
        )}
        {planta.length > 1 && <p className="hint">{t('ordenarTxt')}</p>}
        <span className="sr-only" aria-live="polite">
          {aviso}
        </span>
        <div className="lista-personas" ref={lista}>
          {planta.map((i) =>
            abierta === i.id ? (
              <PersonaCard key={i.id} min={min} integrante={i} onClose={() => enSuLugar(i.id, () => setAbierta(undefined))} onDuplicada={setAbierta} />
            ) : (
              <div key={i.id} className={'card persona-resumen' + (arrastrando === i.id ? ' arrastrando' : '')} data-tarjeta={i.id}>
                <span className="persona-resumen-cabeza">
                  {planta.length > 1 && (
                    <button
                      type="button"
                      className="asa"
                      data-asa={i.id}
                      aria-label={t('moverPersona', { n: i.nombre || t('sinNombre') })}
                      title={t('moverPersona', { n: i.nombre || t('sinNombre') })}
                      {...asa(i.id)}
                    >
                      <svg viewBox="0 0 10 16" aria-hidden="true">
                        {[3, 8, 13].flatMap((y) => [<circle key={`a${y}`} cx="2.5" cy={y} r="1.4" />, <circle key={`b${y}`} cx="7.5" cy={y} r="1.4" />])}
                      </svg>
                    </button>
                  )}
                  <button type="button" className="persona-resumen-abrir" onClick={() => enSuLugar(i.id, () => setAbierta(i.id))}>
                    <strong>
                      {i.nombre || t('sinNombre')}
                      {i.invitado ? ` · ${t('invitado')}` : ''}
                    </strong>
                    <span className="muted small">{i.partes.length ? i.partes.map((p) => nombreParte(p, lang)).join(' · ') : t('sinPartes')}</span>
                  </button>
                </span>
                {/* Su ficha se edita completa, o con el Asistente de preguntas (D-090). */}
                <span className="row persona-resumen-acciones">
                  <button type="button" className="btn ghost sm" onClick={() => enSuLugar(i.id, () => setAbierta(i.id))} title={t('editarTodoTxt')}>
                    {t('editarTodo')}
                  </button>
                  <a className="btn ghost sm" href={`#/ficha/${i.id}`} title={t('fxAsistenteTxt')}>
                    <Ico n="asistente" /> {t('aAbrir')}
                  </a>
                </span>
              </div>
            ),
          )}
        </div>
        <EquipoMinisterio min={min} />
        {onAyuda && (
          <p className="ayuda-link">
            <button type="button" className="link" onClick={onAyuda}>
              {t('ayuda')}
            </button>
          </p>
        )}
      </section>
    </Pagina>
  );
}

/** Lo que necesita alguien del equipo técnico en su puesto (D-115), con lo típico de su función como sugerencia. */
function PuestoEquipo({ m, edit }: { m: MiembroEquipo; edit: (fn: (m: MiembroEquipo) => void) => void }) {
  const { t, lang } = useApp();
  const propias = m.necesidades ?? [];
  const cant = (tipo: TipoNecesidad) => propias.find((n) => n.tipo === tipo)?.cantidad ?? 0;
  const poner = (tipo: TipoNecesidad, n: number) =>
    edit((x) => {
      const l = (x.necesidades ?? []).filter((y) => y.tipo !== tipo);
      if (n > 0) l.push({ tipo, cantidad: n });
      x.necesidades = l.length ? l : undefined;
    });
  // Lo típico de su función: se ofrece, no se agrega solo (no suponer).
  const tipico = TIPICO_PUESTO.find((p) => p.rx.test(m.funcion));
  const faltan = tipico ? tipico.items.filter(([tipo, n]) => cant(tipo) < n) : [];
  return (
    <div className="stack-sm">
      {tipico && faltan.length > 0 && (
        <button
          type="button"
          className="btn ghost sm dashed alinear-izq"
          onClick={() =>
            edit((x) => {
              const l = [...(x.necesidades ?? [])];
              for (const [tipo, n] of faltan) {
                const ya = l.find((y) => y.tipo === tipo);
                if (ya) ya.cantidad = Math.max(ya.cantidad, n);
                else l.push({ tipo, cantidad: n });
              }
              x.necesidades = l;
            })
          }
        >
          + {t('puestoTipico', { x: tx(tipico.nombre, lang) })}
          <span className="chip-nota"> · {faltan.map(([tipo, n]) => `${n} ${tx(NECESIDADES[tipo].nombre, lang)}`).join(' · ')}</span>
        </button>
      )}
      <div className="chips">
        {NECESIDADES_PUESTO.map((tipo) => {
          const n = cant(tipo);
          return n > 0 ? (
            <span key={tipo} className="chip on contador">
              <button type="button" aria-label={`${t('menos')} ${tx(NECESIDADES[tipo].nombre, lang)}`} onClick={() => poner(tipo, n - 1)}>
                −
              </button>
              {n} {tx(NECESIDADES[tipo].nombre, lang)}
              <button type="button" aria-label={`${t('mas')} ${tx(NECESIDADES[tipo].nombre, lang)}`} onClick={() => poner(tipo, n + 1)}>
                +
              </button>
            </span>
          ) : (
            <button type="button" key={tipo} className="chip" onClick={() => poner(tipo, 1)}>
              + {tx(NECESIDADES[tipo].nombre, lang)}
            </button>
          );
        })}
      </div>
      <PedidosEditor pedidos={m.pedidos ?? []} onChange={(fn) => edit((x) => fn((x.pedidos ??= [])))} soloEscenario />
    </div>
  );
}

/**
 * El equipo que no toca (D-103): ingeniero de sala, de monitores, letras, producción…
 * Son integrantes del ministerio: se eligen en "¿Quiénes van?", van en la comitiva y salen en el rider.
 */
export function EquipoMinisterio({ min }: { min: Ministerio }) {
  const { t, update, lang } = useApp();
  const equipo = (min.equipo ?? []).filter((e) => !e.soloEventoId);
  const [abierto, setAbiertoInterno] = useState<string | undefined>();
  /** Quitar a alguien del equipo se confirma, como con los músicos. */
  const [quitando, setQuitando] = useState(false);
  const setAbierto = (id: string | undefined) => {
    setAbiertoInterno(id);
    setQuitando(false);
  };
  const edit = (fn: (eq: NonNullable<Ministerio['equipo']>) => void) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      fn((m.equipo ??= []));
    });
  const set = (id: string, k: 'nombre' | 'funcion' | 'telefono', v: string) =>
    edit((eq) => {
      const m = eq.find((x) => x.id === id)!;
      if (k === 'telefono') m.telefono = v || undefined;
      else m[k] = v;
    });
  return (
    <section className="stack-sm equipo-ministerio">
      <h2 className="seccion-titulo">{t('equipoTecnicoT')}</h2>
      <p className="muted small">{t('equipoTecnicoTxt')}</p>
      {equipo.length > 0 && (
        <div className="lista-personas">
          {equipo.map((m) =>
            abierto === m.id ? (
              <div key={m.id} className="card equipo-fila" data-tarjeta={m.id}>
                <input autoFocus aria-label={t('equipoNombre')} placeholder={t('equipoNombre')} value={m.nombre} onChange={(e) => set(m.id, 'nombre', e.target.value)} />
                <ConSugerencias
                  aria-label={t('equipoFuncionCorta')}
                  placeholder={t('equipoFuncionCorta')}
                  sugerencias={FUNCIONES_EQUIPO.map((f) => tx(f, lang))}
                  value={m.funcion}
                  onChange={(v) => set(m.id, 'funcion', v)}
                />
                <input aria-label={t('equipoTelefono')} placeholder={t('equipoTelefono')} type="tel" value={m.telefono ?? ''} onChange={(e) => set(m.id, 'telefono', e.target.value)} />
                {/* Lo que necesita en su puesto (D-115): mesa de sala o de letras, contactos, silla, luz… */}
                <div className="equipo-puesto stack-xs">
                  <strong className="small">{t('puestoT')}</strong>
                  <span className="hint">{t('puestoTxt')}</span>
                  <PuestoEquipo m={m} edit={(fn) => edit((eq) => fn(eq.find((x) => x.id === m.id)!))} />
                </div>
                <span className="row equipo-acciones">
                  {quitando ? (
                    <>
                      <button
                        type="button"
                        className="btn sm peligro-lleno"
                        onClick={() => {
                          setAbierto(undefined);
                          update((d) => {
                            const mm = d.ministerios.find((x) => x.id === min.id)!;
                            mm.equipo = (mm.equipo ?? []).filter((x) => x.id !== m.id);
                            for (const e of mm.eventos) if (e.logistica?.equipo) e.logistica.equipo = e.logistica.equipo.filter((x) => x !== m.id);
                          });
                        }}
                      >
                        {t('confirmarQuitarPersona', { n: m.nombre || t('sinNombre') })}
                      </button>
                      <button type="button" className="btn ghost sm" onClick={() => setQuitando(false)}>
                        {t('cancelar')}
                      </button>
                    </>
                  ) : (
                    <>
                      <button type="button" className="btn ghost sm" onClick={() => setQuitando(true)}>
                        {t('quitar')}
                      </button>
                      <button type="button" className="btn sm" onClick={() => enSuLugar(m.id, () => setAbierto(undefined))}>
                        {t('listo')}
                      </button>
                    </>
                  )}
                </span>
              </div>
            ) : (
              <div key={m.id} className="card persona-resumen" data-tarjeta={m.id}>
                <button type="button" className="persona-resumen-abrir" onClick={() => enSuLugar(m.id, () => setAbierto(m.id))}>
                  <strong>{m.nombre || t('sinNombre')}</strong>
                  <span className="muted small">{[m.funcion || '—', m.telefono].filter(Boolean).join(' · ')}</span>
                </button>
                <span className="row persona-resumen-acciones">
                  <button type="button" className="btn ghost sm" onClick={() => setAbierto(m.id)}>
                    {t('editar')}
                  </button>
                </span>
              </div>
            ),
          )}
        </div>
      )}
      <button
        type="button"
        className="btn ghost sm dashed alinear-izq"
        onClick={() => {
          const id = uid('eq');
          edit((eq) => void eq.push({ id, nombre: '', funcion: '' }));
          setAbierto(id);
        }}
      >
        {t('equipoAgregar')}
      </button>
    </section>
  );
}

function PersonaCard({ min, integrante, onClose, onDuplicada }: { min: Ministerio; integrante: Integrante; onClose: () => void; onDuplicada: (id: string) => void }) {
  const { t, update, lang } = useApp();
  const [borrando, setBorrando] = useState(false);
  const [formaAbierta, setFormaAbierta] = useState<string | undefined>();
  const [verFicha, setVerFicha] = useState(false);
  const [pidiendo, setPidiendo] = useState(false);
  const [acomodando, setAcomodando] = useState(false);
  const edit = (fn: (i: Integrante) => void) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      fn(m.integrantes.find((x) => x.id === integrante.id)!);
    });
  const quitar = () =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      m.integrantes = m.integrantes.filter((x) => x.id !== integrante.id);
      for (const ev of m.eventos) {
        ev.participaciones = ev.participaciones.filter((p) => p.integranteId !== integrante.id);
        for (const el of ev.plot) if (el.integranteId === integrante.id) el.integranteId = undefined;
      }
    });
  const editParte = (parteId: string, fn: (p: Parte) => void) => edit((i) => fn(i.partes.find((p) => p.id === parteId)!));
  // Al cambiar su acomodo, los plots que lleva la app se vuelven a acomodar con él (D-086).
  const editVivo = useEditar(min, integrante);
  // Copia con ids nuevos para todo (partes, formas y canales), justo debajo de la original (D-075).
  const duplicar = () => {
    const copia: Integrante = structuredClone(integrante);
    // Id viejo → nuevo, para que su acomodo del escenario siga apuntando a sus cosas (D-119).
    const nuevo = new Map<string, string>();
    const cambia = (viejo: string, pre: string) => {
      const id = uid(pre);
      nuevo.set(viejo, id);
      return id;
    };
    copia.id = cambia(integrante.id, 'int');
    copia.nombre = `${integrante.nombre} (${t('copia')})`;
    for (const p of copia.partes) {
      p.id = cambia(p.id, 'parte');
      for (const pz of p.backline?.piezas ?? []) pz.id = uid('pz');
      for (const v of p.variantes) {
        v.id = cambia(v.id, 'var');
        for (const c of v.canales) c.id = uid('canal');
      }
    }
    for (const pe of copia.pedidos ?? []) pe.id = uid('ped');
    // Las claves del acomodo son "parte:forma|parte:forma" y las de sus imágenes "persona:…".
    const remapear = (k: string) =>
      k
        .split('|')
        .map((s) =>
          s
            .split(':')
            .map((x) => nuevo.get(x) ?? x)
            .join(':'),
        )
        .join('|');
    if (copia.acomodos)
      copia.acomodos = Object.fromEntries(
        Object.entries(copia.acomodos).map(([k, ac]) => {
          for (const el of ac.elementos) {
            if (el.clave) el.clave = remapear(el.clave);
            if (el.integranteId === integrante.id) el.integranteId = copia.id;
          }
          return [remapear(k), ac];
        }),
      );
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      const k = m.integrantes.findIndex((x) => x.id === integrante.id);
      m.integrantes.splice(k + 1, 0, copia);
    });
    onDuplicada(copia.id);
  };

  const cabeza = (
    <div className="row-between flexwrap">
      <span className="label">{verFicha ? t('fxFichaTecnica') : t('queHace')}</span>
      <span className="row flexwrap">
        <button type="button" className="btn ghost sm" onClick={() => setVerFicha(!verFicha)}>
          {verFicha ? t('fxEditarFicha') : t('fxVerFicha')}
        </button>
        <button type="button" className="btn ghost sm" onClick={() => setPidiendo(true)} title={t('fxPedirBotonTxt')}>
          {t('fxPedir')} · {t('fxVistaPrevia')}
        </button>
        <button type="button" className="btn sm" onClick={onClose}>
          {t('listo')}
        </button>
      </span>
      {pidiendo && <PedirFicha integrante={integrante} onClose={() => setPidiendo(false)} onAbrir={() => (window.location.hash = `#/ficha/${integrante.id}`)} />}
    </div>
  );
  if (verFicha)
    return (
      <div className="card stack-sm abierta" data-tarjeta={integrante.id}>
        {cabeza}
        <FichaTecnica min={min} integrante={integrante} />
      </div>
    );

  // Un acomodo por forma de tocar (D-112): cuántas formas ya tienen el suyo.
  const formasP = formasDe(integrante);
  const acomodadas = formasP.filter((f) => acomodoDe(integrante, f.clave)?.elementos.length).length;
  const resumenAcomodo =
    formasP.length > 1
      ? t('acomodoFormasN', { n: String(acomodadas), t: String(formasP.length) })
      : acomodadas
        ? t('acomodoGuardado', { n: String(acomodoDe(integrante, formasP[0].clave)!.elementos.length) })
        : t('acomodoVacio');
  const piezasBL = integrante.partes.reduce((a, p) => a + (BACKLINE[p.tipo] ? (p.backline?.piezas?.length ?? 0) : 0), 0);
  const eq = integrante.equipaje;
  const capa2 = [
    integrante.necesidades?.length && `${t('capaLugar')} (${integrante.necesidades.reduce((a, x) => a + x.cantidad, 0)})`,
    piezasBL && `${t('capaBackline')} (${piezasBL})`,
    (eq?.documentadas || eq?.mano || eq?.instrumentos) && t('capaAvion'),
    integrante.pedidos?.length && `${t('capaPedidos')} (${integrante.pedidos.length})`,
  ].filter((x): x is string => !!x);
  return (
    <div className="card stack-sm abierta" data-tarjeta={integrante.id}>
      {cabeza}
      <PersonaBasica min={min} integrante={integrante} autoFocus={!integrante.nombre} />

      <label className="check">
        <input type="checkbox" checked={!!integrante.rol?.md} onChange={(e) => edit((i) => void (i.rol = { ...i.rol, md: e.target.checked || undefined }))} />
        {t('fichaMD')}
      </label>
      <label className="check">
        <input type="checkbox" checked={integrante.partes.some((p) => p.tipo === 'comunicacion')} onChange={() => edit((i) => alternarTalkback(i, lang))} />
        <span className="stack-xs">
          {t('fichaTalkback')}
          <span className="hint">{t('fichaTalkbackTxt')}</span>
        </span>
      </label>

      {/* Su lugar en el escenario (D-086): lo acomoda él con su link o quien arma el rider aquí; cada evento lo usa. */}
      <div className={'canales-forma' + (acomodando ? ' abierta' : '')} data-tarjeta={`acomodo-${integrante.id}`}>
        <div className="canales-cabeza">
          <span>
            <strong>{t('acomodoTitulo')}</strong>
            <span className="muted small"> · {resumenAcomodo}</span>
          </span>
          <span className="row">
            <button type="button" className="btn ghost sm" aria-expanded={acomodando} onClick={() => enSuLugar(`acomodo-${integrante.id}`, () => setAcomodando(!acomodando))}>
              {acomodando ? t('listo') : t('acomodar')}
            </button>
          </span>
        </div>
        <span className="hint">{t('acomodoTxt')}</span>
        {acomodando && <PasoEscenario min={min} integrante={integrante} editar={editVivo} />}
      </div>

      {/* Cómo lo hace y sus canales, a la vista (D-079). */}
      {integrante.partes.map((parte) => (
        <div key={parte.id} className="parte stack-sm">
          <div className="row flexwrap">
            <strong>{nombreParte(parte, lang)}</strong>
            <span className="muted small">{t('comoLoHace')}</span>
          </div>
          <div className="formas">
            {parte.variantes.map((v) => (
              <span key={v.id} className="tag forma">
                {v.nombre}
                {parte.variantes.length > 1 && (
                  <button type="button" aria-label={`${t('quitar')} ${v.nombre}`} onClick={() => editParte(parte.id, (p) => void (p.variantes = p.variantes.filter((x) => x.id !== v.id)))}>
                    <Ico n="x" />
                  </button>
                )}
              </span>
            ))}
            <AgregarForma
              tipo={parte.tipo}
              onAdd={(idx) => {
                const nueva = idx === 'custom' ? variantePersonalizada(parte.tipo, lang) : crearParte(parte.tipo, lang, [idx]).variantes[0];
                editParte(parte.id, (p) => void p.variantes.push(nueva));
                setFormaAbierta(nueva.id);
              }}
            />
          </div>
          <Nota>{recordatorio(parte, lang)}</Nota>
          {parte.variantes.map((v) => {
            const abierta = formaAbierta === v.id;
            const entradas = v.canales.reduce((a, c) => a + (c.ancho === 'estereo' ? 2 : 1), 0);
            return (
              <div key={v.id} className={'canales-forma' + (abierta ? ' abierta' : '')} data-tarjeta={`canales-${v.id}`}>
                <div className="canales-cabeza">
                  <span>
                    <strong>{parte.variantes.length > 1 ? v.nombre : t('fichaCanales')}</strong>
                    <span className="muted small"> · {entradas ? t('canalesN', { n: String(entradas) }) : t('sinCanales')}</span>
                  </span>
                  <button type="button" className="btn ghost sm" aria-expanded={abierta} onClick={() => enSuLugar(`canales-${v.id}`, () => setFormaAbierta(abierta ? undefined : v.id))}>
                    {abierta ? t('listo') : t('editarCanales')}
                  </button>
                </div>
                {!abierta && v.canales.length > 0 && (
                  <ul className="canales-lista">
                    {v.canales.map((c) => (
                      <li key={c.id}>
                        <span>
                          {c.nombre}
                          {c.ancho === 'estereo' ? ' (L/R)' : ''}
                        </span>
                        <span className="muted">{GENERICOS[c.generico] ? tx(GENERICOS[c.generico].nombre, lang) : c.generico}</span>
                        {c.preferido && <span className="muted">{c.preferido}</span>}
                        {c.loPone && <span className="tag">{t(c.loPone === 'lugar' ? 'elLugar' : 'nosotros')}</span>}
                      </li>
                    ))}
                  </ul>
                )}
                {abierta && <VarianteEditor parte={parte} v={v} edit={(fn) => editParte(parte.id, (p) => fn(p.variantes.find((x) => x.id === v.id)!))} />}
              </div>
            );
          })}
        </div>
      ))}

      <label className="check small">
        <input type="checkbox" checked={!!integrante.invitado} onChange={(e) => edit((i) => void (i.invitado = e.target.checked))} />
        {t('invitadoTxt')}
      </label>
      {/* Capa 2 (D-153): lo de gira, el backline que pone el lugar y los dos escenarios, plegado con su resumen. */}
      <details className="avanzado capa-gira">
        <summary>
          {t('capa2')} <span className="muted small">{capa2.length ? capa2.join(' · ') : t('capaNada')}</span>
        </summary>
        <div className="stack-sm avanzado-body">
          <div className="field">
            <span className="ficha-titulo">{t('fichaLugar')}</span>
            <NecesidadesPersona integrante={integrante} edit={edit} />
          </div>
          <div className="field">
            <span className="ficha-titulo">{t('qlpTitulo')}</span>
            <QuienLoPone integrante={integrante} />
          </div>
          {integrante.partes
            .filter((parte) => BACKLINE[parte.tipo])
            .map((parte) => (
              <BacklineEditor
                key={parte.id}
                parte={parte}
                abierta={formaAbierta === `bl_${parte.id}`}
                onToggle={() => setFormaAbierta(formaAbierta === `bl_${parte.id}` ? undefined : `bl_${parte.id}`)}
                edit={(fn) => editParte(parte.id, fn)}
              />
            ))}
          <div className="field">
            <span className="ficha-titulo">{t('fichaEquipaje')}</span>
            <div className="row flexwrap">
              <label className="row small">
                {t('documentadas')}
                <input
                  type="number"
                  min={0}
                  className="corto"
                  value={integrante.equipaje?.documentadas ?? ''}
                  onChange={(e) => edit((i) => void (i.equipaje = { ...i.equipaje, documentadas: e.target.value === '' ? undefined : Math.max(0, Number(e.target.value) || 0) }))}
                />
              </label>
              <label className="row small">
                {t('deMano')}
                <input
                  type="number"
                  min={0}
                  className="corto"
                  value={integrante.equipaje?.mano ?? ''}
                  onChange={(e) => edit((i) => void (i.equipaje = { ...i.equipaje, mano: e.target.value === '' ? undefined : Math.max(0, Number(e.target.value) || 0) }))}
                />
              </label>
              <input
                className="grow"
                aria-label={t('instrumentosDoc')}
                placeholder={t('instrumentosPh')}
                value={integrante.equipaje?.instrumentos ?? ''}
                onChange={(e) => edit((i) => void (i.equipaje = { ...i.equipaje, instrumentos: e.target.value || undefined }))}
              />
            </div>
            <span className="hint">{t('fichaEquipajeTxt')}</span>
          </div>
          <div className="field">
            <span className="ficha-titulo">{t('pedidosExtra')}</span>
            <p className="muted small">{t('avanzadoPersonaTxt')}</p>
            <PedidosEditor deAvion pedidos={integrante.pedidos ?? []} onChange={(fn) => edit((i) => fn((i.pedidos ??= [])))} />
          </div>
        </div>
      </details>
      <div className="row">
        {borrando ? (
          <>
            <button type="button" className="btn sm peligro-lleno" onClick={quitar}>
              {t('confirmarQuitarPersona', { n: integrante.nombre })}
            </button>
            <button type="button" className="btn ghost sm" onClick={() => setBorrando(false)}>
              {t('cancelar')}
            </button>
          </>
        ) : (
          <>
            <button type="button" className="btn ghost sm" onClick={duplicar}>
              {t('duplicarPersona')}
            </button>
            <button type="button" className="btn ghost sm" onClick={() => setBorrando(true)}>
              {t('quitarPersona')}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function VarianteEditor({ parte, v, edit }: { parte: Parte; v: Variante; edit: (fn: (v: Variante) => void) => void }) {
  const { t, lang } = useApp();
  const [abiertos, setAbiertos] = useState<string[]>([]);
  const [antes, setAntes] = useState<Canal[] | null>(null);
  const setC = (id: string, fn: (c: Canal) => void) => edit((vv) => fn(vv.canales.find((c) => c.id === id)!));
  const presets = presetsDe(parte.tipo, lang);
  const usarPreset = (k: number) => {
    setAntes(structuredClone(v.canales));
    edit((vv) => void (vv.canales = canalesDePreset(parte.tipo, k, lang)));
  };
  return (
    <div className="variante stack-sm">
      {presets.length > 0 && (
        <div className="row flexwrap presets">
          <Desplegable
            label={t('usarPreset')}
            value=""
            opciones={[{ v: '', label: `${t('usarPreset')}…` }, ...presets.map((n, k) => ({ v: String(k), label: n }))]}
            onChange={(v) => v !== '' && usarPreset(Number(v))}
          />
          {antes && (
            <span className="small">
              {t('presetAplicado')}{' '}
              <button
                type="button"
                className="link"
                onClick={() => {
                  const prev = antes;
                  edit((vv) => void (vv.canales = prev));
                  setAntes(null);
                }}
              >
                {t('deshacer')}
              </button>
            </span>
          )}
        </div>
      )}
      <div className="row flexwrap">
        <input className="grow" aria-label={t('nombreForma')} value={v.nombre} onChange={(e) => edit((x) => void (x.nombre = e.target.value))} />
      </div>
      {v.canales.length === 0 && <span className="muted small">{v.nota ?? t('sinCanales')}</span>}
      {v.canales.map((c) => (
        <div key={c.id} className="canal-row pro">
          <input aria-label={t('canal')} value={c.nombre} onChange={(e) => setC(c.id, (x) => void (x.nombre = e.target.value))} />
          <Desplegable<Ancho>
            label={t('ancho')}
            value={c.ancho}
            opciones={[
              { v: 'mono', label: t('mono') },
              { v: 'estereo', label: t('estereo') },
            ]}
            onChange={(v) => setC(c.id, (x) => void (x.ancho = v))}
          />
          <Desplegable
            label={t('tipoCanal')}
            value={c.generico}
            opciones={GENERICOS_ORDEN.map((g) => ({ v: g, label: tx(GENERICOS[g].nombre, lang) }))}
            onChange={(v) => setC(c.id, (x) => cambiarGenerico(x, v))}
          />
          <ConSugerencias
            aria-label={t('preferido')}
            sugerencias={opcionesEquipo(c.generico)}
            placeholder={t('preferido')}
            value={c.preferido ?? ''}
            onChange={(v) => setC(c.id, (x) => void (x.preferido = v))}
          />
          <Alternativas canal={c} set={(fn) => setC(c.id, fn)} />
          <label className="check small">
            <input type="checkbox" checked={!!c.phantom} onChange={(e) => setC(c.id, (x) => void (x.phantom = e.target.checked))} />
            48V
          </label>
          <div className="row">
            <button
              type="button"
              className={'btn ghost small' + (abiertos.includes(c.id) || c.base || c.notas ? ' marcado' : '')}
              aria-label={t('masDelCanal')}
              aria-expanded={abiertos.includes(c.id)}
              title={t('masDelCanal')}
              onClick={() => setAbiertos(abiertos.includes(c.id) ? abiertos.filter((x) => x !== c.id) : [...abiertos, c.id])}
            >
              <Ico n="mas" />
            </button>
            <button type="button" className="btn ghost sm" aria-label={`${t('quitar')} ${c.nombre}`} onClick={() => edit((x) => void (x.canales = x.canales.filter((y) => y.id !== c.id)))}>
              <Ico n="x" />
            </button>
          </div>
          {abiertos.includes(c.id) && (
            <div className="canal-extra">
              <ConSugerencias
                sugerencias={BASES.map((b) => tx(b, lang))}
                aria-label={t('baseCanal')}
                placeholder={t('baseCanal')}
                value={c.base ?? ''}
                onChange={(v) => setC(c.id, (x) => void (x.base = v))}
              />
              <input aria-label={t('notasCanal')} placeholder={t('notasCanal')} value={c.notas ?? ''} onChange={(e) => setC(c.id, (x) => void (x.notas = e.target.value))} />
              <Desplegable<'' | NonNullable<Canal['loPone']>>
                label={t('docLoPone')}
                value={c.loPone ?? ''}
                opciones={[
                  { v: '', label: t('loPoneEvento') },
                  { v: 'ministerio', label: t('loPoneNosotros') },
                  { v: 'lugar', label: t('loPoneLugar') },
                ]}
                onChange={(v) => setC(c.id, (x) => void (x.loPone = v || undefined))}
              />
            </div>
          )}
        </div>
      ))}
      <button type="button" className="btn ghost sm dashed" onClick={() => edit((x) => void x.canales.push(canalNuevo(parte.tipo, lang)))}>
        + {t('agregarCanal')}
      </button>
    </div>
  );
}

function Alternativas({ canal, set }: { canal: Canal; set: (fn: (c: Canal) => void) => void }) {
  const { t } = useApp();
  const [nueva, setNueva] = useState('');
  const agregar = () => {
    const v = nueva.trim();
    if (!v) return;
    set((c) => void (c.alternativas = [...(c.alternativas ?? []), v]));
    setNueva('');
  };
  return (
    <div className="alternativas">
      {(canal.alternativas ?? []).map((a, i) => (
        <span key={i} className="tag">
          {a}
          <button type="button" aria-label={`${t('quitar')} ${a}`} onClick={() => set((c) => void (c.alternativas = (c.alternativas ?? []).filter((_, j) => j !== i)))}>
            <Ico n="x" />
          </button>
        </span>
      ))}
      <ConSugerencias
        aria-label={t('agregarAlternativa')}
        sugerencias={opcionesEquipo(canal.generico).filter((o) => !(canal.alternativas ?? []).includes(o))}
        placeholder={`+ ${t('agregarAlternativa')}`}
        value={nueva}
        onChange={setNueva}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            agregar();
          }
        }}
        onBlur={agregar}
      />
    </div>
  );
}

function AgregarForma({ tipo, onAdd }: { tipo: TipoParte; onAdd: (i: number | 'custom') => void }) {
  const { t, lang } = useApp();
  return (
    <Desplegable
      label={t('agregarVariante')}
      value=""
      opciones={[
        { v: '', label: `+ ${t('agregarVariante')}` },
        ...PARTES[tipo].variantes.map((v, i) => ({ v: String(i), label: tx(v.nombre, lang) })),
        { v: 'custom', label: t('formaPersonalizada') },
      ]}
      onChange={(v) => {
        if (v === 'custom') onAdd('custom');
        else if (v !== '') onAdd(Number(v));
      }}
    />
  );
}

/** Lo que una persona necesita en su lugar (D-079): lo que ya pide su forma de tocar, más lo que se le agregue. */
const NECESIDADES_LUGAR: TipoNecesidad[] = ['soporte_ipad', 'atril', 'silla', 'banco', 'mesa', 'contacto', 'base_mic', 'base_guitarra', 'base_teclado'];

export function NecesidadesPersona({ integrante, edit }: { integrante: Integrante; edit: (fn: (i: Integrante) => void) => void }) {
  const { t, lang } = useApp();
  const propias = integrante.necesidades ?? [];
  const cant = (tipo: TipoNecesidad) => propias.find((n) => n.tipo === tipo)?.cantidad ?? 0;
  const poner = (tipo: TipoNecesidad, n: number) =>
    edit((i) => {
      const l = (i.necesidades ?? []).filter((x) => x.tipo !== tipo);
      if (n > 0) l.push({ tipo, cantidad: n });
      i.necesidades = l;
    });
  // Lo que ya pide cada forma de tocar (la primera de cada parte), para no pedirlo dos veces.
  const yaPide = new Map<TipoNecesidad, number>();
  for (const p of integrante.partes) for (const ne of p.variantes[0]?.necesidades ?? []) yaPide.set(ne.tipo, (yaPide.get(ne.tipo) ?? 0) + ne.cantidad);
  return (
    <div className="stack-xs">
      {yaPide.size > 0 && (
        <span className="hint">
          {t('fichaYaPide')} {[...yaPide].map(([tipo, n]) => `${n} ${tx(NECESIDADES[tipo].nombre, lang)}`).join(', ')}.
        </span>
      )}
      <div className="chips">
        {NECESIDADES_LUGAR.map((tipo) => {
          const n = cant(tipo);
          return n > 0 ? (
            <span key={tipo} className="chip on contador">
              <button type="button" aria-label={`${t('menos')} ${tx(NECESIDADES[tipo].nombre, lang)}`} onClick={() => poner(tipo, n - 1)}>
                −
              </button>
              {n} {tx(NECESIDADES[tipo].nombre, lang)}
              <button type="button" aria-label={`${t('mas')} ${tx(NECESIDADES[tipo].nombre, lang)}`} onClick={() => poner(tipo, n + 1)}>
                +
              </button>
            </span>
          ) : (
            <button type="button" key={tipo} className="chip" onClick={() => poner(tipo, 1)}>
              + {tx(NECESIDADES[tipo].nombre, lang)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Backline que pide al lugar para este instrumento (D-084): piezas con medida, lo que lleva él, marcas y condiciones. */
export function BacklineEditor({ parte, abierta, onToggle, edit, fijo }: { parte: Parte; abierta: boolean; onToggle: () => void; edit: (fn: (p: Parte) => void) => void; fijo?: boolean }) {
  const { t, lang } = useApp();
  const bl = parte.backline;
  const piezas = bl?.piezas ?? [];
  const setBl = (fn: (b: BacklineParte) => void) => edit((p) => fn((p.backline ??= { piezas: [] })));
  const setPieza = (id: string, fn: (x: BacklineParte['piezas'][number]) => void) => setBl((b) => fn(b.piezas.find((x) => x.id === id)!));
  const listaPiezas = PIEZAS_LISTA[parte.tipo] ?? [];
  return (
    <div className={'canales-forma' + (abierta ? ' abierta' : '')}>
      <div className="canales-cabeza">
        <span>
          <strong>{t('blTitulo')}</strong>
          <span className="muted small"> · {piezas.length ? t('blPiezasN', { n: String(piezas.length) }) : t(parte.tipo === 'bateria' ? 'blVacioBateria' : 'blVacio')}</span>
        </span>
        {!fijo && (
          <button type="button" className="btn ghost sm" aria-expanded={abierta} onClick={onToggle}>
            {abierta ? t('listo') : t('editar')}
          </button>
        )}
      </div>
      {!abierta && piezas.length > 0 && (
        <ul className="canales-lista">
          {piezas.map((p) => (
            <li key={p.id}>
              <span>
                {p.cantidad > 1 ? `${p.cantidad} × ` : ''}
                {p.nombre}
              </span>
              {p.detalle && <span className="muted">{p.detalle}</span>}
            </li>
          ))}
          {bl?.marcas && (
            <li>
              <span>{t('blMarcas')}</span>
              <span className="muted">{bl.marcas}</span>
            </li>
          )}
        </ul>
      )}
      {abierta && (
        <div className="stack-sm">
          <p className="hint">{t('blTxt')}</p>
          {!piezas.length && (
            <button type="button" className="btn sm alinear-izq" onClick={() => setBl((b) => void (b.piezas = piezasTipicas(parte.tipo, lang).map((x) => ({ id: uid('pz'), ...x }))))}>
              {t('blTipico')}
            </button>
          )}
          {piezas.map((p) => (
            <div key={p.id} className="pedido-row bl-row">
              <input type="number" min={0} aria-label={t('cantidad')} value={p.cantidad} onChange={(e) => setPieza(p.id, (x) => void (x.cantidad = Math.max(0, Number(e.target.value) || 0)))} />
              <SelectOtro label={t('blPieza')} opciones={listaPiezas.map((x) => tx(x.nombre, lang))} valor={p.nombre} onChange={(v) => setPieza(p.id, (x) => void (x.nombre = v))} />
              <SelectOtro
                key={p.nombre}
                label={t('blDetalle')}
                opciones={(listaPiezas.find((x) => tx(x.nombre, lang) === p.nombre)?.medidas ?? []).map((m) => tx(m, lang))}
                valor={p.detalle ?? ''}
                onChange={(v) => setPieza(p.id, (x) => void (x.detalle = v || undefined))}
              />
              <button type="button" className="btn ghost sm" aria-label={`${t('quitar')} ${p.nombre}`} onClick={() => setBl((b) => void (b.piezas = b.piezas.filter((x) => x.id !== p.id)))}>
                <Ico n="x" />
              </button>
            </div>
          ))}
          <button type="button" className="btn ghost sm dashed alinear-izq" onClick={() => setBl((b) => void b.piezas.push({ id: uid('pz'), cantidad: 1, nombre: '' }))}>
            {t('blAgregar')}
          </button>
          <div className="field">
            <span className="ficha-titulo">{t('blMarcas')}</span>
            <FichasOtro
              label={t('blMarcas')}
              grupos={(MARCAS_LISTA[parte.tipo] ?? []).map((g) => ({ titulo: tx(g.grupo, lang), opciones: g.opciones }))}
              valor={bl?.marcas ?? ''}
              onChange={(v) => setBl((b) => void (b.marcas = v || undefined))}
            />
          </div>
          <div className="field">
            <span className="ficha-titulo">{t('blCondiciones')}</span>
            <FichasOtro
              label={t('blCondiciones')}
              grupos={[{ opciones: (CONDICIONES_LISTA[parte.tipo] ?? []).map((c) => tx(c, lang)) }]}
              valor={bl?.condiciones ?? ''}
              onChange={(v) => setBl((b) => void (b.condiciones = v || undefined))}
            />
          </div>
        </div>
      )}
    </div>
  );
}
