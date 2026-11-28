// Ficha técnica de cada integrante y la página "Llena tu ficha" (D-085).
// Maqueta: el link todavía no viaja; la página funciona aquí mismo y guarda directo en la ficha.
import { useEffect, useState, type ReactNode } from 'react';
import { BACKLINE, crearParte, GENERICOS, NECESIDADES, nombreParte, PARTES, tx } from './catalog';
import { dosEscenarios, recordatorio } from './calc';
import type { Evento, Integrante, Lang, Ministerio, Parte, TipoNecesidad, TipoParte } from './model';
import { PlotEditor, PlotView } from './Plot';
import { acomodoDe, claveForma, dimsPlot, escenarioMinimo, formasDe, plotAutomatico, sincronizarPlot } from './plotAuto';
import { BacklineEditor, NecesidadesPersona, PersonaBasica } from './Roster';
import { eventoListo } from './seed';
import { Ico, Nota, useApp } from './ui';

/** Pone o quita el micrófono de comunicación interna de una persona (D-086). */
export function alternarTalkback(i: Integrante, lang: Lang) {
  if (i.partes.some((p) => p.tipo === 'comunicacion')) i.partes = i.partes.filter((p) => p.tipo !== 'comunicacion');
  else i.partes.push(crearParte('comunicacion', lang, [0]));
}

/**
 * Un evento de mentira con solo esta persona, para dibujar y editar su pedazo del escenario.
 * Con `clave`, en esa forma de tocar (D-112): cada forma tiene su propio acomodo.
 */
export function eventoDeFicha(min: Ministerio, i: Integrante, clave = claveForma(i)): { m: Ministerio; e: Evento } {
  const m: Ministerio = { ...min, integrantes: [i], eventos: [] };
  const e = eventoListo(m, i.nombre || 'ficha');
  e.id = `ficha_${i.id}`;
  e.monitoreoSinElegir = undefined;
  e.participaciones[0].monitoreo = 'ninguno';
  const forma = formasDe(i).find((f) => f.clave === clave);
  if (forma) e.participaciones[0].variantes = { ...e.participaciones[0].variantes, ...forma.variantes };
  const ac = acomodoDe(i, clave);
  if (ac) {
    e.plot = structuredClone(ac.elementos);
    e.plotOmitidos = [...(ac.omitidos ?? [])];
    if (ac.escenario) e.escenarioReal = { ...ac.escenario };
  }
  // Su pedazo de escenario: el mínimo para lo suyo, con un metro más de ancho para que haya espacio para acomodar.
  if (!e.escenarioReal) {
    const em = escenarioMinimo(m, e);
    if (em) e.escenarioReal = { ancho: em.ancho + 1, fondo: em.fondo };
  }
  // Sin acomodo guardado, se muestra el que arma la app, sin guardarlo: solo se guarda si la persona mueve algo (D-112).
  if (!ac) sincronizarPlot(m, e);
  return { m, e };
}

/**
 * Edita a la persona en vivo; si cambia lo que hace, se reacomodan los plots automáticos de sus eventos.
 * La usan la ficha, Integrantes y el acomodo (D-120: antes había tres copias).
 */
export function useEditar(min: Ministerio, integrante: Integrante) {
  const { update } = useApp();
  return (fn: (i: Integrante) => void) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      const i = m.integrantes.find((x) => x.id === integrante.id);
      if (!i) return;
      fn(i);
      for (const ev of m.eventos) if (plotAutomatico(ev) && ev.participaciones.some((pp) => pp.integranteId === i.id)) sincronizarPlot(m, ev);
    });
}

/** La pregunta del backline, según lo que pone el lugar en cada instrumento. */
const PREGUNTA_BACKLINE: Partial<Record<TipoParte, Record<Lang, string>>> = {
  bateria: { es: 'Si el lugar pone la batería, ¿qué pides?', en: 'If the venue provides the drums, what do you ask for?' },
  bajo: { es: 'Si el lugar pone el amplificador de bajo, ¿qué pides?', en: 'If the venue provides the bass amp, what do you ask for?' },
  guitarra_electrica: { es: 'Si el lugar pone el amplificador de guitarra, ¿qué pides?', en: 'If the venue provides the guitar amp, what do you ask for?' },
  teclado: { es: 'Si el lugar pone el teclado, ¿qué pides?', en: 'If the venue provides the keyboard, what do you ask for?' },
  percusion: { es: 'Si el lugar pone la percusión, ¿qué pides?', en: 'If the venue provides the percussion, what do you ask for?' },
};

/** La pregunta de cada instrumento, como se la haría un músico a otro. */
const PREGUNTA_FORMA: Record<TipoParte, Record<Lang, string>> = {
  voz: { es: '¿Cómo cantas?', en: 'How do you sing?' },
  guitarra_acustica: { es: '¿Cómo tocas la guitarra acústica?', en: 'How do you play acoustic guitar?' },
  guitarra_electrica: { es: '¿Cómo tocas la guitarra eléctrica?', en: 'How do you play electric guitar?' },
  bajo: { es: '¿Cómo tocas el bajo?', en: 'How do you play bass?' },
  teclado: { es: '¿Cómo tocas el teclado?', en: 'How do you play keys?' },
  bateria: { es: '¿Cómo tocas la batería?', en: 'How do you play drums?' },
  percusion: { es: '¿Qué percusión tocas?', en: 'What percussion do you play?' },
  pistas: { es: '¿Cómo lanzas las pistas?', en: 'How do you run tracks?' },
  click: { es: '¿Tú lanzas el click?', en: 'Do you run the click?' },
  comunicacion: { es: '¿Cómo hablas con la banda?', en: 'How do you talk to the band?' },
  otro: { es: '¿Cómo tocas tu instrumento?', en: 'How do you play your instrument?' },
};

interface Paso {
  id: string;
  titulo: string;
  txt?: string;
  cuerpo: ReactNode;
  opcional?: boolean;
  ancho?: boolean;
}

/** La página que abre cada integrante con su link: una pregunta por pantalla, en palabras de músico. */
export function LlenaTuFicha({ min, integrante, onSalir }: { min: Ministerio; integrante: Integrante; onSalir: () => void }) {
  const { t, lang } = useApp();
  const editar = useEditar(min, integrante);
  const [n, setN] = useState(0);
  const [enviado, setEnviado] = useState(false);
  const editParte = (id: string, fn: (p: Parte) => void) => editar((i) => fn(i.partes.find((p) => p.id === id)!));
  const nombre = integrante.nombre.trim();
  const conBackline = integrante.partes.filter((p) => BACKLINE[p.tipo]);

  const pasos: Paso[] = [
    {
      id: 'hola',
      titulo: t('fxHola', { n: nombre ? `, ${nombre}` : '', m: min.nombre }),
      txt: t('fxHolaTxt'),
      cuerpo: (
        <ul className="fx-lista">
          <li>{t('fxHola1')}</li>
          <li>{t('fxHola2')}</li>
          <li>{t('fxHola3')}</li>
        </ul>
      ),
    },
    { id: 'quien', titulo: t('fxQuien'), txt: t('fxQuienTxt'), cuerpo: <PersonaBasica min={min} integrante={integrante} /> },
    ...integrante.partes
      .filter((p) => PARTES[p.tipo].variantes.length > 1 && p.tipo !== 'click')
      .map(
        (p): Paso => ({
          id: `forma_${p.id}`,
          titulo: PREGUNTA_FORMA[p.tipo][lang],
          txt: t('fxFormaTxt'),
          cuerpo: <PasoForma parte={p} edit={(fn) => editParte(p.id, fn)} />,
        }),
      ),
    { id: 'lugar', titulo: t('fxLugar'), txt: t('fxLugarTxt'), opcional: true, cuerpo: <NecesidadesPersona integrante={integrante} edit={editar} /> },
    ...conBackline.map(
      (p): Paso => ({
        id: `bl_${p.id}`,
        titulo: PREGUNTA_BACKLINE[p.tipo]?.[lang] ?? t('blTitulo'),
        txt: t('fxBacklineTxt'),
        opcional: true,
        cuerpo: <BacklineEditor parte={p} abierta fijo onToggle={() => undefined} edit={(fn) => editParte(p.id, fn)} />,
      }),
    ),
    {
      id: 'equipaje',
      titulo: t('fxEquipaje'),
      txt: t('fxEquipajeTxt'),
      opcional: true,
      cuerpo: <Equipaje integrante={integrante} editar={editar} />,
    },
    { id: 'escenario', titulo: t('fxEscenario'), txt: t('fxEscenarioTxt'), opcional: true, ancho: true, cuerpo: <PasoEscenario min={min} integrante={integrante} editar={editar} /> },
    {
      id: 'rol',
      titulo: t('fxRol'),
      opcional: true,
      cuerpo: (
        <div className="opciones-grid n2">
          <Toggle on={!!integrante.rol?.md} titulo={t('fxRolSi')} desc={t('fxRolSiTxt')} onClick={() => editar((i) => void (i.rol = { ...i.rol, md: true }))} />
          <Toggle on={!integrante.rol?.md} titulo={t('fxRolNo')} onClick={() => editar((i) => void (i.rol = { ...i.rol, md: undefined }))} />
          <Toggle on={integrante.partes.some((p) => p.tipo === 'comunicacion')} titulo={t('fichaTalkback')} desc={t('fichaTalkbackTxt')} onClick={() => editar((i) => alternarTalkback(i, lang))} />
        </div>
      ),
    },
    { id: 'fin', titulo: t('fxFin'), txt: t('fxFinTxt'), ancho: true, cuerpo: <FichaTecnica min={min} integrante={integrante} /> },
  ];

  const k = Math.min(n, pasos.length - 1);
  const paso = pasos[k];
  const ir = (x: number) => {
    setN(Math.max(0, Math.min(pasos.length - 1, x)));
    window.scrollTo(0, 0);
  };

  if (enviado)
    return (
      <div className="fx">
        <div className="empty">
          <span className="eic">
            <Ico n="check" />
          </span>
          <strong>{t('fxEnviado')}</strong>
          <p>{t('fxEnviadoTxt', { m: min.nombre })}</p>
          <div className="row flexwrap">
            <button type="button" className="btn ghost" onClick={() => setEnviado(false)}>
              {t('fxVerDeNuevo')}
            </button>
            <button type="button" className="btn" onClick={onSalir}>
              {t('fxSalir')}
            </button>
          </div>
        </div>
      </div>
    );

  return (
    <div className={'fx' + (paso.ancho ? ' ancho' : '')}>
      <div className="fx-progreso" aria-hidden="true">
        <span style={{ width: `${((k + 1) / pasos.length) * 100}%` }} />
      </div>
      <span className="label">{t('fxPaso', { n: String(k + 1), t: String(pasos.length) })}</span>
      <h1 className="fx-titulo">{paso.titulo}</h1>
      {paso.txt && <p className="lead">{paso.txt}</p>}
      <div className="fx-cuerpo">{paso.cuerpo}</div>
      <div className="fx-nav">
        {k > 0 ? (
          <button type="button" className="btn ghost" onClick={() => ir(k - 1)}>
            <Ico n="flechaIzq" /> {t('atras')}
          </button>
        ) : (
          <span />
        )}
        <span className="grow" />
        {paso.opcional && k < pasos.length - 1 && (
          <button type="button" className="link" onClick={() => ir(k + 1)}>
            {t('fxSaltar')}
          </button>
        )}
        {k < pasos.length - 1 ? (
          <button type="button" className="btn" onClick={() => ir(k + 1)} disabled={paso.id === 'quien' && (!nombre || !integrante.partes.length)}>
            {k === 0 ? (
              t('fxEmpezar')
            ) : (
              <>
                {t('siguiente')} <Ico n="flechaDer" />
              </>
            )}
          </button>
        ) : (
          <button type="button" className="btn" onClick={() => setEnviado(true)}>
            {t('fxEnviar', { m: min.nombre })}
          </button>
        )}
      </div>
    </div>
  );
}

function Equipaje({ integrante, editar }: { integrante: Integrante; editar: (fn: (i: Integrante) => void) => void }) {
  const { t } = useApp();
  const num = (k: 'documentadas' | 'mano', label: string) => (
    <div className="field">
      <label htmlFor={`eq-${k}`}>{label}</label>
      <input
        id={`eq-${k}`}
        type="number"
        min={0}
        inputMode="numeric"
        value={integrante.equipaje?.[k] ?? ''}
        onChange={(e) => editar((i) => void (i.equipaje = { ...i.equipaje, [k]: e.target.value === '' ? undefined : Math.max(0, Number(e.target.value) || 0) }))}
      />
    </div>
  );
  return (
    <div className="stack-sm">
      <div className="grid2">
        {num('documentadas', t('documentadas'))}
        {num('mano', t('deMano'))}
      </div>
      <div className="field">
        <label htmlFor="eq-inst">{t('instrumentosDoc')}</label>
        <input
          id="eq-inst"
          placeholder={t('instrumentosPh')}
          value={integrante.equipaje?.instrumentos ?? ''}
          onChange={(e) => editar((i) => void (i.equipaje = { ...i.equipaje, instrumentos: e.target.value || undefined }))}
        />
      </div>
    </div>
  );
}

function Toggle({ on, titulo, desc, onClick }: { on: boolean; titulo: string; desc?: string; onClick: () => void }) {
  return (
    <button type="button" className={'opcion-grande' + (on ? ' on' : '')} aria-pressed={on} onClick={onClick}>
      <strong>{titulo}</strong>
      {desc && <span className="muted small">{desc}</span>}
    </button>
  );
}

/** ¿Cómo tocas X? Las formas del catálogo como respuestas grandes; se pueden marcar varias. */
function PasoForma({ parte, edit }: { parte: Parte; edit: (fn: (p: Parte) => void) => void }) {
  const { lang } = useApp();
  const opciones = PARTES[parte.tipo].variantes.map((_, idx) => crearParte(parte.tipo, lang, [idx]).variantes[0]);
  const propias = parte.variantes.filter((v) => !opciones.some((o) => o.nombre === v.nombre));
  return (
    <div className="stack-sm">
      <div className="opciones-grid n2">
        {opciones.map((o, idx) => {
          const on = parte.variantes.some((v) => v.nombre === o.nombre);
          return (
            <Toggle
              key={idx}
              on={on}
              titulo={o.nombre}
              desc={o.canales.length ? o.canales.map((c) => c.nombre).join(', ') : undefined}
              onClick={() =>
                edit((p) => {
                  if (on) {
                    if (p.variantes.length > 1) p.variantes = p.variantes.filter((v) => v.nombre !== o.nombre);
                  } else p.variantes.push(crearParte(p.tipo, lang, [idx]).variantes[0]);
                })
              }
            />
          );
        })}
      </div>
      {propias.length > 0 && (
        <div className="formas">
          {propias.map((v) => (
            <span key={v.id} className="tag">
              {v.nombre}
            </span>
          ))}
        </div>
      )}
      <Nota>{recordatorio(parte, lang)}</Nota>
    </div>
  );
}

/**
 * ¿Cómo acomodas tus cosas? El editor del stage plot, con un escenario solo para esta persona.
 * Si toca de varias formas (batería acústica u Octapad…), se acomoda cada una por separado (D-112).
 */
export function PasoEscenario({ min, integrante, editar }: { min: Ministerio; integrante: Integrante; editar: (fn: (i: Integrante) => void) => void }) {
  const { t } = useApp();
  const formas = formasDe(integrante);
  const [clave, setClave] = useState(claveForma(integrante));
  const { m, e } = eventoDeFicha(min, integrante, clave);
  const guardado = !!acomodoDe(integrante, clave)?.elementos.length;
  const editAcomodo = (fn: (e: Evento, m: Ministerio) => void) =>
    editar((i) => {
      const x = eventoDeFicha(min, i, clave);
      fn(x.e, x.m);
      // El acomodo de antes (uno solo) pasa a ser el de su forma de siempre.
      if (i.acomodo) i.acomodos = { [claveForma(i)]: i.acomodo, ...i.acomodos };
      i.acomodo = undefined;
      i.acomodos = { ...i.acomodos, [clave]: { escenario: x.e.escenarioReal, elementos: x.e.plot, omitidos: x.e.plotOmitidos } };
    });
  const borrar = () =>
    editar((i) => {
      if (i.acomodo) i.acomodos = { [claveForma(i)]: i.acomodo, ...i.acomodos };
      i.acomodo = undefined;
      if (i.acomodos) delete i.acomodos[clave];
      if (i.acomodos && !Object.keys(i.acomodos).length) i.acomodos = undefined;
    });
  // Si ya tenía un acomodo y cambió lo que toca, se agrega lo que falta sin mover lo que ya acomodó.
  useEffect(() => {
    if (acomodoDe(integrante, clave)) editAcomodo((ev, mm) => sincronizarPlot(mm, ev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave]);
  return (
    <div className="stack-sm">
      {formas.length > 1 && (
        <div className="stack-xs">
          <span className="small">
            <strong>{t('acomodoParaForma')}</strong> <span className="muted">{t('acomodoParaFormaTxt')}</span>
          </span>
          <div className="chips">
            {formas.map((f) => {
              const tiene = !!acomodoDe(integrante, f.clave)?.elementos.length;
              return (
                <button type="button" key={f.clave} className={'chip' + (f.clave === clave ? ' on' : '')} aria-pressed={f.clave === clave} onClick={() => setClave(f.clave)}>
                  {f.nombre}
                  <span className="chip-nota">{tiene ? <Ico n="check" /> : ` · ${t('acomodoSinGuardar')}`}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      {guardado && (
        <button type="button" className="link small alinear-izq" onClick={borrar}>
          {formas.length > 1 ? t('acomodoBorrarForma') : t('acomodoBorrar')}
        </button>
      )}
      <PlotEditor key={clave} min={m} ev={e} edit={(fn) => editAcomodo((ev) => fn(ev))} textoRearmar={t('fxRearmar')} />
    </div>
  );
}

/** La ficha técnica de una persona: todo lo suyo en una sola vista (D-085). */
export function FichaTecnica({ min, integrante }: { min: Ministerio; integrante: Integrante }) {
  const { t, lang } = useApp();
  const nec = new Map<TipoNecesidad, number>();
  for (const p of integrante.partes) for (const ne of p.variantes[0]?.necesidades ?? []) nec.set(ne.tipo, (nec.get(ne.tipo) ?? 0) + ne.cantidad);
  for (const ne of integrante.necesidades ?? []) nec.set(ne.tipo, (nec.get(ne.tipo) ?? 0) + ne.cantidad);
  const backline = integrante.partes.filter((p) => BACKLINE[p.tipo] && p.backline?.piezas.length);
  return (
    <article className="ficha-tecnica">
      <header className="ft-cabeza">
        <span className="label">
          {t('fxFichaTecnica')} · {min.nombre}
        </span>
        <h2>{integrante.nombre || t('sinNombre')}</h2>
        <div className="chips">
          {integrante.partes.map((p) => (
            <span key={p.id} className="tag">
              {nombreParte(p, lang)}
            </span>
          ))}
          {integrante.rol?.md && <span className="badge on">{t('fxRolSi')}</span>}
        </div>
      </header>

      <section>
        <h3>{t('fxComoToca')}</h3>
        <div className="ft-partes">
          {integrante.partes.map((p) => (
            <div key={p.id} className="ft-parte">
              <strong>{nombreParte(p, lang)}</strong>
              {p.variantes.map((v) => (
                <div key={v.id} className="stack-xs">
                  <span className="muted small">{v.nombre}</span>
                  {v.canales.length > 0 && (
                    <ul className="canales-lista">
                      {v.canales.map((c) => (
                        <li key={c.id}>
                          <span>
                            {c.nombre}
                            {c.ancho === 'estereo' ? ' (L/R)' : ''}
                          </span>
                          <span className="muted">{c.preferido || (GENERICOS[c.generico] ? tx(GENERICOS[c.generico].nombre, lang) : c.generico)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className="ft-grid">
        {integrante.equipaje && (integrante.equipaje.documentadas || integrante.equipaje.mano || integrante.equipaje.instrumentos) && (
          <section>
            <h3>{t('fichaEquipaje')}</h3>
            <p>
              {[
                integrante.equipaje.documentadas ? `${integrante.equipaje.documentadas} ${t('documentadas').toLowerCase()}` : '',
                integrante.equipaje.mano ? `${integrante.equipaje.mano} ${t('deMano').toLowerCase()}` : '',
                integrante.equipaje.instrumentos,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </section>
        )}
        <section>
          <h3>{t('fxNecesita')}</h3>
          {nec.size ? (
            <ul>
              {[...nec].map(([tipo, c]) => (
                <li key={tipo}>
                  {c} {tx(NECESIDADES[tipo].nombre, lang)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">{t('fxNada')}</p>
          )}
        </section>
      </div>

      {backline.length > 0 && (
        <section>
          <h3>{t('fxSiBackline')}</h3>
          {backline.map((p) => (
            <div key={p.id} className="ft-parte">
              <strong>{nombreParte(p, lang)}</strong>
              <ul className="canales-lista">
                {p.backline!.piezas.map((pz) => (
                  <li key={pz.id}>
                    <span>
                      {pz.cantidad > 1 ? `${pz.cantidad} × ` : ''}
                      {pz.nombre}
                    </span>
                    {pz.detalle && <span className="muted">{pz.detalle}</span>}
                  </li>
                ))}
              </ul>
              {p.backline!.marcas && (
                <span className="small">
                  <strong>{t('docPrefiere')}:</strong> {p.backline!.marcas}
                </span>
              )}
              {p.backline!.condiciones && (
                <span className="small">
                  <strong>{t('blCondiciones')}:</strong> {p.backline!.condiciones}
                </span>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Su lugar en el escenario, uno por cada forma de tocar que ya acomodó (D-112). */}
      {formasDe(integrante)
        .filter((f) => acomodoDe(integrante, f.clave)?.elementos.length)
        .map((f, _k, lista) => {
          const x = eventoDeFicha(min, integrante, f.clave);
          const d = dimsPlot(x.m, x.e);
          return (
            <section key={f.clave}>
              <h3>{lista.length > 1 || f.nombre ? `${t('fxSuLugar')} · ${f.nombre}` : t('fxSuLugar')}</h3>
              <div className="plot-stage doc-plot ft-plot" style={{ aspectRatio: `${d.W} / ${d.H}` }}>
                <PlotView min={x.m} ev={x.e} />
              </div>
            </section>
          );
        })}
    </article>
  );
}

/** "Pedir su ficha": el link que se le mandaría a la persona (maqueta). */
export function PedirFicha({ integrante, onClose, onAbrir }: { integrante: Integrante; onClose: () => void; onAbrir: () => void }) {
  const { t } = useApp();
  const [copiado, setCopiado] = useState(false);
  const link = `https://riders.tiempodedios.mx/ficha/${integrante.id}`;
  const nombre = integrante.nombre || t('sinNombre');
  return (
    <div className="modal-fondo" role="dialog" aria-modal="true" aria-label={t('fxPedir')} onClick={onClose}>
      <div className="modal stack-sm" onClick={(e) => e.stopPropagation()}>
        <span className="label">{t('fxPedir')}</span>
        <h2>{t('fxPedirTitulo', { n: nombre })}</h2>
        <p className="muted">{t('fxPedirTxt')}</p>
        <div className="row">
          <input readOnly value={link} aria-label="Link" onFocus={(e) => e.target.select()} />
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              void navigator.clipboard?.writeText(link);
              setCopiado(true);
            }}
          >
            {copiado ? t('fxCopiado') : t('fxCopiar')}
          </button>
        </div>
        <p className="aviso small">{t('fxMaqueta')}</p>
        <div className="row flexwrap">
          <button type="button" className="btn" onClick={onAbrir}>
            {t('fxAbrirComo', { n: nombre })}
          </button>
          <button type="button" className="btn ghost" onClick={onClose}>
            {t('cerrar')}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Cómo se usa su equipo en los eventos (D-091, D-092): solo informa. No hay "siempre":
 * cada evento decide si llevamos el equipo o lo pedimos, y quién lleva algo suyo.
 */
export function QuienLoPone({ integrante }: { integrante: Integrante }) {
  const { t, lang } = useApp();
  const esc = dosEscenarios(integrante, lang);
  const lista = (l: string[]) => (l.length ? l.join(' · ') : t('qlpNada'));
  return (
    <div className="stack-sm qlp">
      <span className="hint">{t('qlpTxt')}</span>
      <div className="qlp-escenarios">
        <div className="qlp-caso">
          <strong>{t('qlpPropio')}</strong>
          <span className="hint">{t('qlpPropioEj')}</span>
          <span className="small">
            <b>{t('qlpLlevamos')}:</b> {lista(esc.propio.llevamos)}
          </span>
          <span className="small">
            <b>{t('qlpSePide')}:</b> {lista(esc.propio.sePide)}
          </span>
        </div>
        <div className="qlp-caso">
          <strong>{t('qlpLugar')}</strong>
          <span className="hint">{t('qlpLugarEj')}</span>
          <span className="small">
            <b>{t('qlpSePide')}:</b> {lista(esc.lugar.sePide)}
          </span>
          <span className="small">
            <b>{t('qlpLleva')}:</b> {lista(esc.lugar.lleva)}
          </span>
        </div>
      </div>
    </div>
  );
}
