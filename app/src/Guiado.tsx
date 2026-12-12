// El Asistente (D-090): ayuda a llenar el rider con una pregunta por pantalla, sin que se pase nada.
// Llena los mismos datos que se ven en la vista única; empezó como el nivel Básico de D-089.
import { useState, type ReactNode } from 'react';
import { avisos, backlineDelEvento, instrumentoSePide, loQuePedimos } from './calc';
import { BACKLINE } from './catalog';
import { BacklineQuien, CambiarMonitoreo, LoQuePedimos, Lugar, MonitoreoPorPersona, Opciones, PalabraDetalle, Quien, QuienPoneSonido, Viaje } from './Evento';
import { monitoreosCon, monitoreoTodos, monitoreoUnificado, ponerPalabra, ponerSonido, sonidoDe, type EditFn, type Sonido } from './secciones';
import { alternarTalkback } from './personas';
import { esFechaISO, fechasEvento } from './fecha';
import type { Clave } from './i18n';
import type { Evento as Ev, Integrante, Ministerio, Parte } from './model';
import { PlotView } from './Plot';
import { dimsPlot, escenarioPlot } from './plotAuto';
import { BacklineEditor } from './Roster';
import { Ico, useApp } from './ui';

/** En qué paso va (D-149): se recuerda por su nombre, porque hay preguntas que aparecen y desaparecen. Si ya no está, el primero. */
export const indicePaso = (ids: string[], id?: string) => Math.max(0, id ? ids.indexOf(id) : 0);

interface PasoG {
  id: string;
  grupo: Clave;
  titulo: string;
  txt?: string;
  /** No se puede pasar sin contestarlo (decisión 1 de la propuesta). */
  indispensable?: boolean;
  hecho: boolean;
  resumen: string;
  cuerpo: ReactNode;
}

export function Guiado({
  min,
  ev,
  edit,
  editP,
  irRoster,
  ajustarEscenario,
  emitir,
  inicio,
  onPaso,
}: {
  min: Ministerio;
  ev: Ev;
  edit: EditFn;
  editP: EditFn;
  irRoster: () => void;
  ajustarEscenario: () => void;
  emitir: () => void;
  /** Dónde se quedó la última vez que se abrió el Asistente (D-090). */
  inicio?: string;
  onPaso?: (id: string) => void;
}) {
  const { t, lang, update } = useApp();
  // En la ventana del Asistente siempre se empieza por una pregunta: donde se quedó.
  const [modo, setModo] = useState<'pregunta' | 'resumen'>('pregunta');
  const [pasoId, setPasoIdInterno] = useState(inicio);
  const setPasoId = (id: string) => {
    setPasoIdInterno(id);
    onPaso?.(id);
  };
  const qp = ev.quienPone;
  const van = min.integrantes.filter((i) => ev.participaciones.some((p) => p.integranteId === i.id));
  const editI = (id: string, fn: (i: Integrante) => void) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      const i = m.integrantes.find((x) => x.id === id);
      if (i) fn(i);
    });
  const sonido = sonidoDe(qp);
  const conBackline = van.filter((i) => i.partes.some((p) => BACKLINE[p.tipo]));
  const conTalkback = van.filter((i) => i.partes.some((p) => p.tipo === 'comunicacion'));
  const horarios = Object.values(ev.horarios).filter((x) => x.trim()).length;
  const esc = escenarioPlot(min, ev);
  const dims = dimsPlot(min, ev);
  const pedimos = loQuePedimos(min, ev, lang);

  const pasos: PasoG[] = [
    {
      id: 'cuando',
      grupo: 'gGrupoCuando',
      titulo: t('gCuando'),
      indispensable: true,
      hecho: !!ev.nombre.trim() && esFechaISO(ev.fecha),
      resumen: [ev.nombre, fechasEvento(ev, lang)].filter(Boolean).join(' · '),
      cuerpo: (
        <div className="stack-sm">
          <div className="field">
            <label htmlFor="g-nombre">{t('nombreEvento')}</label>
            <input id="g-nombre" value={ev.nombre} onChange={(e) => edit((x) => void (x.nombre = e.target.value))} />
          </div>
          <div className="grid2">
            <div className="field">
              <label htmlFor="g-fecha">{t('fecha')}</label>
              <input id="g-fecha" type="date" value={esFechaISO(ev.fecha) ? ev.fecha : ''} onChange={(e) => edit((x) => void (x.fecha = e.target.value))} />
            </div>
            <div className="field">
              <label htmlFor="g-fin">{t('fin')}</label>
              <input id="g-fin" type="date" min={esFechaISO(ev.fecha) ? ev.fecha : undefined} value={ev.fin ?? ''} onChange={(e) => edit((x) => void (x.fin = e.target.value || undefined))} />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'donde',
      grupo: 'gGrupoCuando',
      titulo: t('gDonde'),
      indispensable: true,
      hecho: !!ev.lugar.trim(),
      resumen: ev.lugar,
      cuerpo: <Lugar ev={ev} edit={edit} />,
    },
    {
      id: 'quien',
      grupo: 'gGrupoQuien',
      titulo: t('gQuien'),
      txt: t('gQuienTxt'),
      indispensable: true,
      hecho: ev.participaciones.length > 0,
      resumen: van.map((i) => i.nombre || '—').join(', '),
      cuerpo: <Quien min={min} ev={ev} editP={editP} irRoster={irRoster} />,
    },
    {
      id: 'sonido',
      grupo: 'gGrupoSonido',
      titulo: t('pregSonido'),
      indispensable: true,
      hecho: true,
      resumen: t(sonido === 'lugar' ? 'sonLugar' : sonido === 'nosotros' ? 'sonNosotros' : 'sonMixto'),
      cuerpo: <PasoSonido ev={ev} edit={edit} sonido={sonido} />,
    },
    ...(conBackline.length
      ? [
          {
            id: 'backline',
            grupo: 'gGrupoSonido' as Clave,
            titulo: t('pregBackline'),
            txt: t('gBacklineTxt'),
            hecho: true,
            resumen:
              backlineDelEvento(min, ev, lang)
                .map((b) => `${b.instrumento} (${b.quien})`)
                .join(', ') || t('blNadaSePide'),
            cuerpo: (
              <div className="stack-sm">
                <BacklineQuien ev={ev} edit={edit} />
                {conBackline
                  .filter((i) =>
                    i.partes.some(
                      (p) =>
                        BACKLINE[p.tipo] &&
                        instrumentoSePide(
                          qp,
                          ev.participaciones.find((x) => x.integranteId === i.id),
                          p.id,
                        ),
                    ),
                  )
                  .map((i) => (
                    <div key={i.id} className="stack-xs">
                      <strong>{i.nombre}</strong>
                      {i.partes
                        .filter(
                          (p) =>
                            BACKLINE[p.tipo] &&
                            instrumentoSePide(
                              qp,
                              ev.participaciones.find((x) => x.integranteId === i.id),
                              p.id,
                            ),
                        )
                        .map((p) => (
                          <BacklineEditor
                            key={p.id}
                            parte={p}
                            abierta
                            fijo
                            onToggle={() => undefined}
                            edit={(fn: (x: Parte) => void) => editI(i.id, (ii) => fn(ii.partes.find((x) => x.id === p.id)!))}
                          />
                        ))}
                    </div>
                  ))}
              </div>
            ),
          },
        ]
      : []),
    // Lo que le pedimos al lugar (D-102): una sola lista para las excepciones del evento.
    ...(pedimos.length
      ? [
          {
            id: 'suyo',
            grupo: 'gGrupoSonido' as Clave,
            titulo: t('pedimosTitulo'),
            txt: t('pedimosTxt'),
            hecho: true,
            resumen: (() => {
              const n = pedimos.reduce((k, f) => k + f.items.filter((it) => !it.pide).length, 0);
              return n ? t('pedimosLlevamosN', { n: String(n) }) : t('pedimosNada');
            })(),
            cuerpo: <LoQuePedimos min={min} ev={ev} edit={edit} />,
          },
        ]
      : []),
    {
      id: 'monitoreo',
      grupo: 'gGrupoSonido',
      titulo: t('pregMonitoreo'),
      indispensable: true,
      hecho: !ev.monitoreoSinElegir,
      resumen: ev.monitoreoSinElegir ? '' : ev.monitoreoTodos !== undefined ? t(`mon_${ev.monitoreoTodos}` as Clave) : t('monCadaQuien'),
      cuerpo: <PasoMonitoreo min={min} ev={ev} van={van} editP={editP} />,
    },
    {
      id: 'talkback',
      grupo: 'gGrupoSonido',
      titulo: t('gTalkback'),
      txt: t('gTalkbackTxt'),
      hecho: true,
      resumen: conTalkback.length ? conTalkback.map((i) => i.nombre).join(', ') : t('gNadie'),
      cuerpo: (
        <div className="stack-sm">
          <div className="chips">
            {van.map((i) => {
              const on = i.partes.some((p) => p.tipo === 'comunicacion');
              return (
                <button
                  type="button"
                  key={i.id}
                  className={'chip' + (on ? ' on' : '')}
                  aria-pressed={on}
                  onClick={() =>
                    editI(i.id, (ii) => {
                      alternarTalkback(ii, lang);
                      ii.rol = { ...ii.rol, md: !on || undefined };
                    })
                  }
                >
                  {i.nombre || '—'}
                </button>
              );
            })}
          </div>
          {/* Se guarda en la ficha de la persona (D-149): vale para todos sus eventos, no solo este. */}
          <span className="hint">{t('gTalkbackFicha')}</span>
        </div>
      ),
    },
    ...(qp.consola === 'ministerio'
      ? [
          {
            id: 'palabra',
            grupo: 'gGrupoSonido' as Clave,
            titulo: t('palabraPregunta'),
            txt: t('palabraTxt'),
            hecho: true,
            resumen: ev.palabra?.cantidad ? `${ev.palabra.cantidad} · ${t(ev.palabra.inalambricos ? 'palabraInalambricos' : 'palabraAlambricos').toLowerCase()}` : t('palabraNo'),
            cuerpo: (
              <div className="stack-sm">
                <Opciones<'no' | 'si'>
                  pregunta=""
                  valor={ev.palabra?.cantidad ? 'si' : 'no'}
                  opciones={[
                    {
                      v: 'no',
                      titulo: t('palabraNo'),
                      desc: t('gPalabraNoTxt'),
                    },
                    {
                      v: 'si',
                      titulo: t('palabraSi'),
                      desc: t('gPalabraSiTxt'),
                    },
                  ]}
                  onChange={(v) => ponerPalabra(edit, v)}
                />
                <PalabraDetalle ev={ev} edit={edit} />
              </div>
            ),
          },
        ]
      : []),
    {
      id: 'contacto',
      grupo: 'gGrupoDia',
      titulo: t('gContacto'),
      txt: t('contactoDiaTxt'),
      indispensable: true,
      hecho: !!ev.contactoDia.trim(),
      resumen: ev.contactoDia,
      cuerpo: <input aria-label={t('contactoDia')} placeholder={t('gContactoPh')} value={ev.contactoDia} onChange={(e) => edit((x) => void (x.contactoDia = e.target.value))} />,
    },
    {
      id: 'horarios',
      grupo: 'gGrupoDia',
      titulo: t('gHorarios'),
      txt: t('gHorariosTxt'),
      hecho: horarios > 0,
      resumen: horarios
        ? Object.values(ev.horarios)
            .filter((x) => x.trim())
            .join(' · ')
        : '',
      cuerpo: (
        <div className="grid2">
          {(['llegada', 'montaje', 'prueba', 'participacion'] as const).map((h) => (
            <div key={h} className="field">
              <label htmlFor={`g-h-${h}`}>{t(h)}</label>
              <input id={`g-h-${h}`} type="time" value={ev.horarios[h]} onChange={(e) => edit((x) => void (x.horarios[h] = e.target.value))} />
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'viaje',
      grupo: 'gGrupoViaje',
      titulo: t('secViaje'),
      hecho: true,
      resumen: ev.logistica?.viaja ? t('viajeSi') : t('viajeLocal'),
      cuerpo: <Viaje min={min} ev={ev} edit={edit} />,
    },
    {
      id: 'escenario',
      grupo: 'gGrupoEscenario',
      titulo: t('gEscenario'),
      txt: t('gEscenarioTxt'),
      hecho: ev.plot.length > 0,
      resumen: esc ? `${esc.ancho} × ${esc.fondo} m` : '',
      cuerpo: (
        <div className="stack-sm">
          {ev.plot.length > 0 && (
            <div className="plot-stage doc-plot" style={{ aspectRatio: `${dims.W} / ${dims.H}` }}>
              <PlotView min={min} ev={ev} />
            </div>
          )}
          <button type="button" className="btn ghost alinear-izq" onClick={ajustarEscenario} disabled={!ev.participaciones.length}>
            {t('ajustarEscenario')}
          </button>
        </div>
      ),
    },
  ];

  // La revisión final: lo indispensable sin contestar y los avisos, cada uno lleva a su pregunta.
  const faltan = pasos.filter((p) => p.indispensable && !p.hecho);
  const av = avisos(min, ev, lang);
  const pasoDeAviso = (ir?: string) => (ir === 'plot' ? 'escenario' : ir === 'equipo' ? 'monitoreo' : ir === 'datos' ? 'contacto' : 'quien');
  const ir = (id: string) => {
    if (!pasos.some((p) => p.id === id)) return;
    setPasoId(id);
    setModo('pregunta');
    window.scrollTo(0, 0);
  };
  const revision: PasoG = {
    id: 'revision',
    grupo: 'gGrupoEscenario',
    titulo: t('gRevision'),
    hecho: !faltan.length,
    resumen: '',
    cuerpo: (
      <div className="stack-sm">
        {faltan.length === 0 && av.length === 0 && <p className="aviso-version">{t('gTodoListo')}</p>}
        {faltan.map((p) => (
          <button type="button" key={p.id} className="aviso" onClick={() => ir(p.id)}>
            {t('gFalta')}: {p.titulo}
          </button>
        ))}
        {av.map((a, i) => (
          <button type="button" key={i} className="aviso" onClick={() => ir(pasoDeAviso(a.ir))}>
            {a.texto}
          </button>
        ))}
        <button type="button" className="btn grande" onClick={emitir} disabled={faltan.length > 0}>
          {t('gEmitir')}
        </button>
        {faltan.length > 0 && <span className="hint">{t('gEmitirFalta')}</span>}
      </div>
    ),
  };
  const todos = [...pasos, revision];
  const i = indicePaso(
    todos.map((p) => p.id),
    pasoId,
  );
  const paso = todos[i];
  const mover = (x: number) => {
    setPasoId(todos[Math.max(0, Math.min(todos.length - 1, x))].id);
    window.scrollTo(0, 0);
  };
  const seguir = () => {
    setPasoId((pasos.find((p) => p.indispensable && !p.hecho) ?? revision).id);
    setModo('pregunta');
  };

  if (modo === 'resumen')
    return (
      <div className="guiado stack-sm">
        <div className="row-between flexwrap">
          <span className="label">{t('gResumen')}</span>
          <button type="button" className="btn sm" onClick={seguir}>
            {faltan.length ? t('gSeguir') : t('gRevisar')} <Ico n="flechaDer" />
          </button>
        </div>
        <ol className="g-resumen">
          {pasos.map((p) => (
            <li key={p.id} className={p.hecho ? 'ok' : p.indispensable ? 'falta' : ''}>
              <span className="g-marca" aria-hidden="true">
                {p.hecho ? <Ico n="check" /> : p.indispensable ? '!' : '·'}
              </span>
              <span className="g-linea">
                <strong>{p.titulo}</strong>
                <span className="muted small">{p.resumen || (p.indispensable ? t('gSinContestar') : t('gParaDespues'))}</span>
              </span>
              <button type="button" className="link small" onClick={() => ir(p.id)}>
                {t('gCambiar')}
              </button>
            </li>
          ))}
        </ol>
      </div>
    );

  const bloqueado = !!paso.indispensable && !paso.hecho;
  return (
    <div className="guiado">
      <div className="fx-progreso" aria-hidden="true">
        <span style={{ width: `${((i + 1) / todos.length) * 100}%` }} />
      </div>
      <div className="row-between">
        <span className="label">
          {t('fxPaso', { n: String(i + 1), t: String(todos.length) })} · {t(paso.grupo)}
        </span>
        <button type="button" className="link small" onClick={() => setModo('resumen')}>
          {t('gVerResumen')}
        </button>
      </div>
      <h2 className="g-titulo">{paso.titulo}</h2>
      {paso.txt && <p className="muted">{paso.txt}</p>}
      <div className="g-cuerpo">{paso.cuerpo}</div>
      <div className="g-nav">
        {i > 0 ? (
          <button type="button" className="btn ghost" onClick={() => mover(i - 1)}>
            <Ico n="flechaIzq" /> {t('atras')}
          </button>
        ) : (
          <span />
        )}
        <span className="grow" />
        {i < todos.length - 1 && (
          <button type="button" className="btn" onClick={() => mover(i + 1)} disabled={bloqueado}>
            {!paso.indispensable && !paso.hecho ? (
              t('gDespues')
            ) : (
              <>
                {t('siguiente')} <Ico n="flechaDer" />
              </>
            )}
          </button>
        )}
      </div>
      {bloqueado && <span className="hint">{t('gNoSeSalta')}</span>}
    </div>
  );
}

/** ¿Quién pone el sonido? Las tres respuestas; "parte y parte" abre cada cosa. */
function PasoSonido({ ev, edit, sonido }: { ev: Ev; edit: EditFn; sonido: Sonido }) {
  const { t } = useApp();
  const [mixto, setMixto] = useState(sonido === 'mixto');
  return (
    <div className="stack-sm">
      <Opciones
        pregunta=""
        valor={mixto ? 'mixto' : sonido}
        opciones={[
          { v: 'lugar', titulo: t('sonLugar'), desc: t('sonLugarTxt') },
          {
            v: 'nosotros',
            titulo: t('sonNosotros'),
            desc: t('sonNosotrosTxt'),
          },
          { v: 'mixto', titulo: t('sonMixto'), desc: t('sonMixtoTxt') },
        ]}
        onChange={(v) => {
          setMixto(v === 'mixto');
          ponerSonido(edit, v);
        }}
      />
      {mixto && <QuienPoneSonido ev={ev} edit={edit} />}
    </div>
  );
}

/** ¿Cómo se escuchan? Todos igual, o cada quien distinto. */
function PasoMonitoreo({ min, ev, van, editP }: { min: Ministerio; ev: Ev; van: Integrante[]; editP: EditFn }) {
  const { t } = useApp();
  const unificado = monitoreoUnificado(ev);
  return (
    <div className="stack-sm">
      {unificado ? (
        <Opciones
          pregunta=""
          valor={ev.monitoreoSinElegir ? undefined : ev.monitoreoTodos}
          opciones={monitoreosCon(ev.monitoreoSinElegir ? undefined : ev.monitoreoTodos).map((m) => ({
            v: m,
            titulo: t(`mon_${m}` as Clave),
            desc: t(`mon_${m}_txt` as Clave),
          }))}
          onChange={(m) => monitoreoTodos(editP, m)}
        />
      ) : (
        <MonitoreoPorPersona ev={ev} van={van} editP={editP} />
      )}
      <CambiarMonitoreo min={min} ev={ev} editP={editP} />
    </div>
  );
}
