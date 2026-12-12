import type { AvisoRider } from './nube';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { nombreParte } from './catalog';
import { avisos, clausulasDelEvento, comitiva, loQuePedimos, type ItemLugar, conteos, monitoreoInicial, quienesVan, varianteElegida, visiblesEn } from './calc';
import { Guiado } from './Guiado';
import { Documento } from './Documento';
import type { Categoria, Cubre, Evento as Ev, Integrante, Logistica, Ministerio, Monitoreo, Participacion, QuienPone } from './model';
import { PlotEditor, PlotView } from './Plot';
import { specEl, urlImagen } from './plotIconos';
import { dimsPlot, escenarioMinimo, escenarioPlot, plotAutomatico, sincronizarPlot } from './plotAuto';
import { opciones as opcionesEquipo } from './equipo';
import { embedMaps, esFechaISO, fechasEvento, linkMaps, urlSegura } from './fecha';
import { detalleLugar, MAPS_KEY, nuevoToken, sugerencias, type Sugerencia } from './mapsLugar';
import { ClausulasEvento, EventoAvanzado, SalidasEvento } from './Avanzado';
import { PersonaBasica } from './Roster';
import { nuevaPersona } from './personas';
import {
  DE_SONIDO,
  estadosEvento,
  cambiarModoMonitoreo,
  faltaElegir,
  MONITOREOS,
  monitoreosCon,
  ponerMonitoreoPersona,
  monitoreoTodos,
  monitoreoUnificado,
  ponerPalabra,
  ponerSonido,
  sonidoDe,
  TITULO,
  type EditFn,
  SECCIONES,
  type Seccion,
  type Sonido,
  type Tab,
} from './secciones';
import { cambioDesdeEmision, comoSeEmitio, nuevaVersion } from './versiones';
import { ConSugerencias, Desplegable, Field, Ico, Pagina, Seg, useApp, useCerrar } from './ui';
import type { Clave } from './i18n';

export function EventoView({
  min,
  ev,
  onBack,
  tab,
  setTab,
  irRoster,
  irMinisterio,
}: {
  min: Ministerio;
  ev: Ev;
  onBack: () => void;
  tab: Tab;
  setTab: (t: Tab) => void;
  irRoster: () => void;
  irMinisterio: () => void;
}) {
  const { t, update, lang, guardado } = useApp();
  const [borrando, setBorrando] = useState(false);
  const [menu, setMenu] = useState(false);
  // El Asistente se abre en su ventana (D-090); el rider es su propia sección (D-105).
  const [asistente, setAsistente] = useState(false);
  const [invitacion, setInvitacion] = useState(true);
  const pasoAsistente = useRef<string>();
  const cajaMenu = useRef<HTMLDivElement>(null);
  useCerrar(
    menu,
    () => {
      setMenu(false);
      setBorrando(false);
    },
    cajaMenu,
  );
  useCerrar(asistente, () => setAsistente(false));
  // El rider impreso sale completo desde cualquier sección (D-090), pero fuera de "Ver el rider" solo se arma al imprimir:
  // armarlo con cada tecla hacía lenta la edición (D-150).
  const [imprimiendo, setImprimiendo] = useState(false);
  // Los dibujos del escenario se cargan desde antes: al imprimir no da tiempo de bajarlos y saldrían vacíos.
  const precargadas = useRef<HTMLImageElement[]>([]);
  useEffect(() => {
    if (tab === 'rider') return;
    const ids = new Set(ev.plot.flatMap((el) => specEl(el).ids));
    precargadas.current = [...ids].map((id) => Object.assign(new Image(), { src: urlImagen(id) }));
    const antes = () => flushSync(() => setImprimiendo(true));
    const despues = () => setImprimiendo(false);
    window.addEventListener('beforeprint', antes);
    window.addEventListener('afterprint', despues);
    return () => {
      window.removeEventListener('beforeprint', antes);
      window.removeEventListener('afterprint', despues);
    };
  }, [tab, ev.plot]);
  const [viendo, setViendo] = useState<number | undefined>();
  // Qué hoja se lee en pantalla (D-153). Al imprimir salen las dos siempre: el filtro es solo de pantalla (styles.css).
  const [hojas, setHojas] = useState<'ambas' | 'h1' | 'h2'>('ambas');
  // "Parte y parte" elegido en el resumen: El sonido abre con la lista de qué pone cada quien.
  const [mixtoPedido, setMixtoPedido] = useState(false);
  useEffect(() => {
    if (tab !== 'sonido') setMixtoPedido(false);
  }, [tab]);
  const edit: EditFn = (fn) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      fn(m.eventos.find((x) => x.id === ev.id)!);
    });
  /** Cambios que mueven el escenario: el plot que lleva la app se reacomoda solo (D-067). */
  const editP: EditFn = (fn) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      const e = m.eventos.find((x) => x.id === ev.id)!;
      fn(e);
      if (plotAutomatico(e)) sincronizarPlot(m, e);
    });

  const av = avisos(min, ev, lang);
  const ultima = ev.versiones[ev.versiones.length - 1];
  const cambio = cambioDesdeEmision(min, ev);
  const vieja = viendo ? comoSeEmitio(min, ev, viendo) : null;
  const esc = escenarioPlot(min, ev);
  const n = (x: number) => x.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US');

  // El plot se arma solo en cuanto hay quién va, aunque nunca se abra el editor.
  // Y al abrir el evento se reacomoda lo que lleva la app (D-113): si cambió el acomodo de alguien, nada queda encimado.
  // Lo que se movió a mano se respeta.
  useEffect(() => {
    if (ev.participaciones.length === 0 || !plotAutomatico(ev)) return;
    // Solo se guarda si el reacomodo cambia algo (D-120): abrir un evento no debe escribir ni marcar "Guardando".
    const prueba = structuredClone(ev);
    sincronizarPlot(min, prueba);
    if (JSON.stringify(prueba.plot) !== JSON.stringify(ev.plot)) editP(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ev.id]);

  const nuevo = !ev.fecha && !ev.lugar && !ev.versiones.length;

  const emitir = () => {
    // Sin cambios desde la última versión no se emite otra igual, venga del botón de arriba o del Asistente (D-119).
    if (ultima && !cambio) return;
    edit((e) => void e.versiones.push(nuevaVersion(min, e, lang)));
    setViendo(undefined);
  };
  const borrar = () => {
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      m.eventos = m.eventos.filter((x) => x.id !== ev.id);
    });
    onBack();
  };

  const qp = ev.quienPone;
  const sonido = sonidoDe(qp);

  // La banda del evento (manual TdD 4.1): nombre editable, estado en monoespaciada y las acciones del rider.
  const sub = (
    <>
      <span className={'estado' + (ultima && !cambio ? ' ok' : ' pend')}>{ultima ? `v${ultima.numero} ${cambio ? t('cambio') : t('emitida')}` : t('sinEmitir')}</span>
      {/* En computadora esto ya está en la barra izquierda (D-110): aquí solo en celular. */}
      <span className={'sync solo-movil' + (guardado ? '' : ' pend')} role="status">
        <i aria-hidden="true" />
        {guardado ? t('guardado') : `${t('guardando')}…`}
      </span>
      {[fechasEvento(ev, lang), ev.lugar].filter(Boolean).map((x, k) => (
        <span key={k} className="solo-movil">
          {x}
        </span>
      ))}
    </>
  );
  const acciones = (
    <>
      {/* Menos botones a la vez (D-110): en las secciones, ayudar y ver; emitir e imprimir viven en la página del rider. */}
      {tab !== 'rider' ? (
        <>
          {/* Una sola entrada al Asistente (D-153); "Ver el rider" vive en la barra de abajo. */}
          <button type="button" className="btn ghost" onClick={() => setAsistente(true)} title={t('aAbrirTxt')}>
            <Ico n="asistente" /> {t('aModoPaso')}
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            className="btn"
            onClick={emitir}
            disabled={!!vieja || (!!ultima && !cambio)}
            title={ultima && !cambio ? t('sinCambiosTxt', { n: String(ultima.numero) }) : t('emitirTxt')}
          >
            {ultima && !cambio ? t('sinCambios', { n: String(ultima.numero) }) : `${t('emitir')} ${ev.versiones.length + 1}`}
          </button>
          <ImprimirBoton titulo={[min.nombre, ev.nombre, 'Rider'].filter(Boolean).join(' · ')} />
        </>
      )}
      <div className="menu-evento" ref={cajaMenu}>
        <button type="button" className="btn ghost" aria-haspopup="menu" aria-expanded={menu} aria-label={t('masOpciones')} title={t('masOpciones')} onClick={() => setMenu(!menu)}>
          <Ico n="mas" />
        </button>
        {menu && (
          <div className="menu-evento-lista" role="menu">
            {borrando ? (
              <div className="stack-sm">
                <span className="small">{t('confirmarBorrarTxt')}</span>
                <div className="row">
                  <button type="button" className="btn sm peligro-lleno" onClick={borrar}>
                    {t('confirmarBorrar')}
                  </button>
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={() => {
                      setBorrando(false);
                      setMenu(false);
                    }}
                  >
                    {t('cancelar')}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  role="menuitem"
                  className="btn ghost sm"
                  onClick={() => {
                    edit((e) => void (e.archivado = !e.archivado || undefined));
                    setMenu(false);
                    if (!ev.archivado) onBack();
                  }}
                >
                  {ev.archivado ? t('desarchivar') : t('archivarEvento')}
                </button>
                <button type="button" role="menuitem" className="btn ghost sm peligro" onClick={() => setBorrando(true)}>
                  {t('borrarEvento')}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
  const pagina = (children: ReactNode) => (
    <Pagina
      tag={ev.nombre.trim() || t('eventoSinNombre')}
      titulo={tab === 'rider' ? t('secRider') : t(TITULO[tab])}
      sub={sub}
      acciones={acciones}
      volver={{ texto: t('eventos'), onClick: onBack }}
      ancho
      compactaMovil
    >
      {children}
    </Pagina>
  );

  const estados = estadosEvento(min, ev, lang);
  const c = conteos(min, ev);
  const minimo = escenarioMinimo(min, ev);
  const cuerpo: Record<Seccion, ReactNode> = {
    resumen: (
      <Resumen
        min={min}
        ev={ev}
        edit={edit}
        editP={editP}
        ir={setTab}
        pedirMixto={() => {
          setMixtoPedido(true);
          setTab('sonido');
        }}
      />
    ),
    quien: <Quien min={min} ev={ev} editP={editP} irRoster={irRoster} />,
    escenario: (
      <div className="stack-sm">
        <p className="muted small">{esc ? `${n(esc.ancho)} × ${n(esc.fondo)} m · ${t('escenarioConteo', { c: String(c.entradas), m: String(c.mezclas) })}` : t('escenarioSinGente')}</p>
        {ev.participaciones.length > 0 && <PlotEditor min={min} ev={ev} edit={edit} />}
      </div>
    ),
    sonido: <Sonido min={min} ev={ev} edit={edit} editP={editP} sonido={sonido} mixtoInicial={mixtoPedido} />,
    dia: <Dia ev={ev} edit={edit} />,
    viaje: <Viaje min={min} ev={ev} edit={edit} />,
    clausulas: <ClausulasEvento min={min} ev={ev} edit={edit} irMinisterio={irMinisterio} />,
  };

  // "Le falta" (D-090): lo indispensable sin contestar y los avisos; cada uno lleva a su sección.
  const zonaDeAviso = (ir?: string): Seccion => (ir === 'plot' ? 'escenario' : ir === 'equipo' ? 'sonido' : ir === 'datos' ? 'dia' : 'quien');
  const faltan: { texto: string; ir: Seccion }[] = [
    ...(!ev.fecha ? [{ texto: t('fFecha'), ir: 'dia' as Seccion }] : []),
    ...(!ev.lugar.trim() ? [{ texto: t('fLugar'), ir: 'dia' as Seccion }] : []),
    ...av.map((a) => ({ texto: a.texto, ir: zonaDeAviso(a.ir) })),
  ];
  const irA = (s: Tab) => {
    setAsistente(false);
    setTab(s);
  };
  // Anterior y siguiente (D-105): se puede llenar todo en orden sin el Asistente.
  const orden: Tab[] = [...SECCIONES, 'rider'];
  const k = orden.indexOf(tab);
  const nombreTab = (x: Tab) => (x === 'rider' ? t('secRider') : t(TITULO[x]));
  const documento = (
    <div className={'rider-papel ver-' + hojas}>
      <div className="row flexwrap no-print papel-barra">
        <Seg
          label={t('hojaVer')}
          value={hojas}
          options={[
            { v: 'ambas', label: t('hojaAmbas') },
            { v: 'h1', label: t('hojaUno') },
            { v: 'h2', label: t('hojaDos') },
          ]}
          onChange={setHojas}
        />
        {hojas !== 'ambas' && <span className="muted small">{t('hojaImprime')}</span>}
        {ev.versiones.length > 0 && (
          <label className="row small">
            {t('verVersion')}
            <Desplegable
              value={viendo ? String(viendo) : ''}
              opciones={[
                { v: '', label: cambio || !ultima ? t('borradorActual') : t('versionActual', { n: String(ultima.numero) }) },
                ...[...ev.versiones].reverse().map((v) => ({
                  v: String(v.numero),
                  label: `${t('versionN', { n: String(v.numero) })} · ${new Date(v.fecha).toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })}`,
                })),
              ]}
              onChange={(v) => setViendo(v ? Number(v) : undefined)}
            />
          </label>
        )}
      </div>
      {vieja ? (
        <>
          <p className="aviso-version no-print" role="status">
            {t('viendoVersion', { n: String(viendo) })}
            {vieja.conRosterActual ? ` ${t('versionSinRoster')}` : ''}
            <button type="button" className="link" onClick={() => setViendo(undefined)}>
              {t('volverActual')}
            </button>
          </p>
          <Documento min={vieja.min} ev={vieja.ev} />
        </>
      ) : (
        <Documento min={min} ev={ev} cambios={cambio} />
      )}
    </div>
  );

  return pagina(
    <div className={'stack vista-seccion' + (tab === 'escenario' ? ' ancha' : tab === 'rider' ? ' de-rider' : '')}>
      {nuevo && invitacion && (
        <div className="invita-asistente no-print">
          <span className="invita-ic" aria-hidden="true">
            <Ico n="asistente" />
          </span>
          <span className="grow">
            <strong>{t('aInvita')}</strong> <span className="muted">{t('aInvitaTxt')}</span>
          </span>
          <button type="button" className="btn asistente" onClick={() => setAsistente(true)}>
            {t('aInvitaBtn')}
          </button>
          <button type="button" className="btn ghost sm" onClick={() => setInvitacion(false)}>
            {t('aInvitaNo')}
          </button>
        </div>
      )}

      <AvisosNube min={min} ev={ev} editP={editP} />
      {ev.archivado && (
        <div className="aviso-archivado no-print" role="status">
          <span>{t('eventoArchivado')}</span>
          <button type="button" className="btn ghost sm" onClick={() => edit((e) => void (e.archivado = undefined))}>
            {t('desarchivar')}
          </button>
        </div>
      )}
      {tab !== 'rider' && (
        <div className="impacto no-print" role="status">
          <span className="impacto-datos">
            {[
              ev.participaciones.length === 1 ? t('impMusico') : t('impMusicos', { n: n(ev.participaciones.length) }),
              t('impCanales', { n: n(c.entradas) }),
              t('impMezclas', { n: n(c.mezclas) }),
              minimo && t('impEscenario', { a: n(minimo.ancho), b: n(minimo.fondo) }),
            ]
              .filter(Boolean)
              .join(' · ')}
          </span>
          <span className={'impacto-estado' + (faltan.length ? ' pend' : ' ok')}>
            {faltan.length === 1 ? t('impPendiente') : faltan.length ? t('impPendientes', { n: String(faltan.length) }) : t('impListo')}
          </span>
          <button type="button" className="link-fuerte" onClick={() => setTab('rider')}>
            {t('verYEmitir')} <Ico n="flechaDer" />
          </button>
        </div>
      )}
      {(faltan.length > 0 || tab === 'rider') && (
        <div className={'le-falta no-print' + (faltan.length ? '' : ' ok')} role="status">
          {faltan.length ? (
            <>
              <span className="label">{t('leFalta')}</span>
              {faltan.map((f, i) => (
                <button type="button" key={i} className="falta-chip" onClick={() => irA(f.ir)}>
                  {f.texto}
                </button>
              ))}
            </>
          ) : (
            <span>
              <Ico n="check" /> {t('nadaFalta')}
            </span>
          )}
        </div>
      )}

      {/* La sección abierta, a lo ancho. El rider impreso siempre sale completo (D-090). */}
      {tab === 'rider' ? (
        <div className="rider-hoja-panel en-pagina">{documento}</div>
      ) : (
        <>
          <section className={'seccion-cuerpo no-print est-' + estados[tab] + (tab === 'resumen' ? ' sin-marco' : '')}>{cuerpo[tab]}</section>
          {imprimiendo && (
            <div className="rider-hoja-panel" aria-hidden="true">
              {documento}
            </div>
          )}
        </>
      )}

      <nav className="seccion-pie no-print" aria-label={t('secciones')}>
        {k > 0 ? (
          <button type="button" className="link-fuerte" onClick={() => setTab(orden[k - 1])}>
            <Ico n="flechaIzq" /> {nombreTab(orden[k - 1])}
          </button>
        ) : (
          <span />
        )}
        {k < orden.length - 1 && (
          <button type="button" className="link-fuerte siguiente" onClick={() => setTab(orden[k + 1])}>
            {t('siguienteSeccion', { x: nombreTab(orden[k + 1]) })} <Ico n="flechaDer" />
          </button>
        )}
      </nav>

      {asistente && (
        <div className="modal-fondo asistente-fondo no-print" onClick={() => setAsistente(false)}>
          <div className="modal asistente-modal" role="dialog" aria-modal="true" aria-label={t('aAbrir')} onClick={(e) => e.stopPropagation()}>
            <div className="row-between asistente-cabeza">
              <span className="area-tag">{t('aAbrir')}</span>
              <button type="button" className="btn ghost sm" onClick={() => setAsistente(false)}>
                {t('cerrar')}
              </button>
            </div>
            <Guiado
              min={min}
              ev={ev}
              edit={edit}
              editP={editP}
              irRoster={irRoster}
              ajustarEscenario={() => irA('escenario')}
              emitir={() => {
                emitir();
                setAsistente(false);
                setTab('rider');
              }}
              inicio={pasoAsistente.current}
              onPaso={(id) => (pasoAsistente.current = id)}
            />
          </div>
        </div>
      )}
    </div>,
  );
}

/** Marca o quita a alguien del evento; quien llega toma cómo se escucha el evento (D-080). */
const alternarVa = (min: Ministerio, e: Ev, id: string) => {
  if (e.participaciones.some((p) => p.integranteId === id)) e.participaciones = e.participaciones.filter((p) => p.integranteId !== id);
  else e.participaciones.push({ integranteId: id, variantes: {}, monitoreo: monitoreoInicial(min, e) });
};

/**
 * Resumen rápido (D-153): lo que más cambia de una fecha a otra, en cuatro tarjetas, para ajustar un evento copiado
 * sin recorrer todas las secciones. Usa las mismas piezas y cálculos que cada sección.
 */
function Resumen({ min, ev, edit, editP, ir, pedirMixto }: { min: Ministerio; ev: Ev; edit: EditFn; editP: EditFn; ir: (s: Tab) => void; pedirMixto: () => void }) {
  const { t, lang } = useApp();
  const [mixto, setMixto] = useState(false);
  const integrantes = visiblesEn(min.integrantes, ev.id);
  const sonido = sonidoDe(ev.quienPone);
  const sinElegir = !!ev.monitoreoSinElegir;
  const minimo = escenarioMinimo(min, ev);
  const dims = dimsPlot(min, ev);
  const cond = clausulasDelEvento(min, ev).activas.length;
  const n = (x: number) => x.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US');
  const mas = (texto: string, s: Tab, antes?: () => void) => (
    <button type="button" className="link-fuerte alinear-izq" onClick={antes ?? (() => ir(s))}>
      {texto} <Ico n="flechaDer" />
    </button>
  );
  return (
    <div className="stack">
      <div className="resumen-grid">
        <section className="card stack-sm">
          <span className="ficha-titulo">{t('rDia')}</span>
          <Field id="r-fecha" label={t('fecha')}>
            <input id="r-fecha" type="date" value={esFechaISO(ev.fecha) ? ev.fecha : ''} onChange={(e) => edit((x) => void (x.fecha = e.target.value))} />
          </Field>
          <Lugar ev={ev} edit={edit} />
          {mas(t('rHorarios'), 'dia')}
        </section>

        <section className="card stack-sm">
          <span className="ficha-titulo">{t('secQuien')}</span>
          {integrantes.length ? (
            <div className="chips">
              {integrantes.map((i) => {
                const va = ev.participaciones.some((p) => p.integranteId === i.id);
                return (
                  <button type="button" key={i.id} className={'chip' + (va ? ' on' : '')} aria-pressed={va} onClick={() => editP((e) => alternarVa(min, e, i.id))}>
                    {i.nombre || t('sinNombre')}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="muted small">{t('quienTxt')}</span>
          )}
          {mas(t('rDetalles'), 'quien')}
        </section>

        <section className="card stack-sm">
          <span className="ficha-titulo">{t('rSonido')}</span>
          <span className="label">{t('pregSonido')}</span>
          <Seg<Sonido>
            label={t('pregSonido')}
            value={mixto || sonido === 'mixto' ? 'mixto' : sonido}
            options={[
              { v: 'lugar', label: t('sonCortoLugar') },
              { v: 'nosotros', label: t('sonCortoNosotros') },
              { v: 'mixto', label: t('sonMixto') },
            ]}
            onChange={(v) => {
              setMixto(v === 'mixto');
              ponerSonido(edit, v);
            }}
          />
          {(mixto || sonido === 'mixto') && mas(t('rCadaQuienPone'), 'sonido', pedirMixto)}
          <span className="label">{t('pregMonitoreo')}</span>
          {monitoreoUnificado(ev) ? (
            <Seg<Monitoreo>
              label={t('pregMonitoreo')}
              value={sinElegir ? undefined : ev.monitoreoTodos}
              options={monitoreosCon(sinElegir ? undefined : ev.monitoreoTodos).map((m) => ({ v: m, label: t(`monCorto_${m}` as Clave) }))}
              onChange={(m) => monitoreoTodos(editP, m)}
            />
          ) : (
            <>
              <span className="muted small">{t('rMonCadaQuien')}</span>
              {mas(t('rMonElegir'), 'sonido')}
            </>
          )}
        </section>

        <section className="card stack-sm">
          <span className="ficha-titulo">{t('secEscenario')}</span>
          {ev.plot.length > 0 ? (
            <div className="plot-stage doc-plot" style={{ aspectRatio: `${dims.W} / ${dims.H}` }}>
              <PlotView min={min} ev={ev} />
            </div>
          ) : (
            <span className="muted small">{t('escenarioSinGente')}</span>
          )}
          {minimo && (
            <span className="muted small">
              {t('escenarioMinimo')}: {n(minimo.ancho)} × {n(minimo.fondo)} m
            </span>
          )}
          {mas(t('rMover'), 'escenario')}
        </section>
      </div>

      <div className="resumen-opc">
        <span className="label">{t('rOpcionales')}</span>
        <span className="muted small grow">
          {t('secViaje')}: {ev.logistica?.viaja ? t('viajeSi') : t('viajeLocal')} · {t('secClausulas')}: {cond === 1 ? t('rCondUna') : cond ? t('rCondN', { n: String(cond) }) : t('rCondNinguna')}
        </span>
        <span className="row">
          <button type="button" className="btn ghost sm" onClick={() => ir('viaje')}>
            {t('secViaje')}
          </button>
          <button type="button" className="btn ghost sm" onClick={() => ir('clausulas')}>
            {t('secClausulas')}
          </button>
        </span>
      </div>
    </div>
  );
}

/** 1 · ¿Quiénes van? Casillas, y lo básico de cada persona se corrige aquí mismo. */
export function Quien({ min, ev, editP, irRoster }: { min: Ministerio; ev: Ev; editP: EditFn; irRoster: () => void }) {
  const { t, lang, update } = useApp();
  const [editando, setEditando] = useState<string | undefined>();
  const part = (id: string) => ev.participaciones.find((p) => p.integranteId === id);
  const nueva = (id: string, e: Ev): Participacion => ({
    integranteId: id,
    variantes: {},
    monitoreo: monitoreoInicial(min, e),
  });
  const toggle = (id: string) => editP((e) => alternarVa(min, e, id));
  const todos = (van: boolean) =>
    editP((e) => {
      if (!van) e.participaciones = [];
      else for (const i of integrantes) if (!e.participaciones.some((p) => p.integranteId === i.id)) e.participaciones.push(nueva(i.id, e));
      e.logistica = { ...e.logistica, equipo: van && equipo.length ? equipo.map((m) => m.id) : undefined };
    });
  // El equipo que no toca (D-103): se elige aquí, como los músicos, viajen o no.
  // Los invitados de un solo evento (Management) solo salen en su evento.
  const integrantes = visiblesEn(min.integrantes, ev.id);
  const equipo = visiblesEn(min.equipo ?? [], ev.id);
  const vaEq = (id: string) => (ev.logistica?.equipo ?? []).includes(id);
  const toggleEq = (id: string) =>
    editP((e) => {
      const l = (e.logistica ??= {});
      l.equipo = vaEq(id) ? (l.equipo ?? []).filter((x) => x !== id) : [...(l.equipo ?? []), id];
      if (!l.equipo.length) l.equipo = undefined;
    });
  const setP = (id: string, fn: (p: Participacion) => void) => editP((e) => fn(e.participaciones.find((p) => p.integranteId === id)!));
  const agregar = () => {
    const id = nuevaPersona(update, min.id, lang);
    editP((e) => void e.participaciones.push(nueva(id, e)));
    setEditando(id);
  };
  return (
    <div className="stack-sm">
      <div className="row-between flexwrap">
        <span className="muted small">{t('quienTxt')}</span>
        {integrantes.length + equipo.length > 1 && (
          <span className="row">
            <button type="button" className="btn ghost sm" onClick={() => todos(true)}>
              {t('todos')}
            </button>
            <button type="button" className="btn ghost sm" onClick={() => todos(false)}>
              {t('ninguno')}
            </button>
          </span>
        )}
      </div>
      <div className="quien-lista">
        {integrantes.map((i) => {
          const p = part(i.id);
          const abierto = editando === i.id;
          return (
            <div key={i.id} className={'quien-fila' + (p ? '' : ' off') + (abierto ? ' editando' : '')}>
              <label className="check strong">
                <input type="checkbox" checked={!!p} onChange={() => toggle(i.id)} />
                <span>
                  {i.nombre || t('sinNombre')}
                  {i.invitado && <span className="muted small"> · {t('invitado')}</span>}
                  {i.rol?.md && <span className="muted small"> · MD</span>}
                </span>
              </label>
              <div className="quien-formas">
                {p && i.partes.some((x) => x.variantes.length > 1) ? (
                  <>
                    {i.partes
                      .filter((parte) => parte.variantes.length > 1)
                      .map((parte) => (
                        <label key={parte.id} className="quien-forma">
                          <span className="muted small">{nombreParte(parte, lang)}</span>
                          <Desplegable
                            label={nombreParte(parte, lang)}
                            value={varianteElegida(parte, p)?.id ?? ''}
                            opciones={parte.variantes.map((v) => ({ v: v.id, label: v.nombre }))}
                            onChange={(v) => setP(i.id, (x) => void (x.variantes[parte.id] = v))}
                          />
                        </label>
                      ))}
                    {/* Lo que no tiene formas para elegir también se ve (D-129): Gabo es voz y guitarra acústica. */}
                    {i.partes.some((parte) => parte.variantes.length <= 1) && (
                      <span className="muted small quien-sin-forma">
                        {i.partes
                          .filter((parte) => parte.variantes.length <= 1)
                          .map((parte) => nombreParte(parte, lang))
                          .join(' · ')}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="muted small">{i.partes.map((parte) => nombreParte(parte, lang)).join(' · ') || t('sinPartes')}</span>
                )}
              </div>
              <button type="button" className="btn ghost sm discreto" aria-expanded={abierto} onClick={() => setEditando(abierto ? undefined : i.id)}>
                {abierto ? t('listo') : t('editar')}
              </button>
              {abierto && (
                <div className="quien-editor">
                  <PersonaBasica min={min} integrante={i} autoFocus />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {equipo.length > 0 && (
        <>
          <span className="label">{t('equipoVanT')}</span>
          <div className="quien-lista">
            {equipo.map((m) => (
              <div key={m.id} className={'quien-fila' + (vaEq(m.id) ? '' : ' off')}>
                <label className="check strong">
                  <input type="checkbox" checked={vaEq(m.id)} onChange={() => toggleEq(m.id)} />
                  <span>{m.nombre || t('sinNombre')}</span>
                </label>
                <div className="quien-formas">
                  <span className="muted small">{m.funcion || '—'}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      <div className="row-between flexwrap">
        <button type="button" className="btn ghost sm dashed" onClick={agregar}>
          + {t('agregarPersona')}
        </button>
        <button type="button" className="link small" onClick={irRoster}>
          {t('verDetallePersonas')}
        </button>
      </div>
    </div>
  );
}

/** Una pregunta con respuestas grandes, de las que se elige una. */
export function Opciones<V extends string>({
  pregunta,
  valor,
  opciones,
  onChange,
}: {
  pregunta: string;
  valor: V | undefined;
  opciones: { v: V; titulo: string; desc?: string }[];
  onChange: (v: V) => void;
}) {
  return (
    <fieldset className="opciones">
      {pregunta && <legend>{pregunta}</legend>}
      <div className={'opciones-grid n' + opciones.length}>
        {opciones.map((o) => (
          <button type="button" key={o.v} className={'opcion-grande' + (valor === o.v ? ' on' : '')} aria-pressed={valor === o.v} onClick={() => onChange(o.v)}>
            <strong>{o.titulo}</strong>
            {o.desc && <span className="muted small">{o.desc}</span>}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Una pregunta en una línea: la pregunta, sus opciones y, debajo, qué significa lo elegido (D-100). */
export function Pregunta<V extends string>({
  pregunta,
  valor,
  opciones,
  onChange,
}: {
  pregunta: string;
  valor: V | undefined;
  opciones: { v: V; titulo: string; desc?: string }[];
  onChange: (v: V) => void;
}) {
  const elegida = opciones.find((o) => o.v === valor);
  return (
    <div className="stack-xs">
      <div className="row-between flexwrap pregunta-chica">
        <strong>{pregunta}</strong>
        <Seg<V> label={pregunta} value={valor} options={opciones.map((o) => ({ v: o.v, label: o.titulo }))} onChange={onChange} />
      </div>
      {elegida?.desc && <span className="hint">{elegida.desc}</span>}
    </div>
  );
}

/**
 * Quién pone el backline (D-102): es solo lo de entrada. Las excepciones de cada evento
 * (un instrumento que llevamos, unas bases que sí pone el lugar) se cambian en "Lo que le pedimos al lugar".
 */
export function BacklineQuien({ ev, edit }: { ev: Ev; edit: EditFn }) {
  const { t } = useApp();
  const elegir = (v: QuienPone) =>
    edit((e) => {
      if (e.quienPone.backline === v) return;
      e.quienPone.backline = v;
      // Al cambiar lo de entrada, las excepciones de instrumentos de antes ya no aplican.
      for (const p of e.participaciones) {
        if (p.llevaSuyo) p.llevaSuyo = { ...p.llevaSuyo, backline: undefined, instrumentos: undefined, piezas: undefined };
        if (p.pide) p.pide = { ...p.pide, instrumentos: undefined };
      }
    });
  return (
    <Pregunta
      pregunta={t('pregBackline')}
      valor={ev.quienPone.backline === 'lugar' ? 'lugar' : 'ministerio'}
      opciones={[
        { v: 'ministerio' as QuienPone, titulo: t('nosotros'), desc: t('blNosotrosTxt') },
        { v: 'lugar' as QuienPone, titulo: t('elLugar'), desc: t('blLugarTxt') },
      ]}
      onChange={elegir}
    />
  );
}

/** "Lo que le pedimos al lugar" (D-102): una sola lista para todas las excepciones del evento. */
export function LoQuePedimos({ min, ev, edit }: { min: Ministerio; ev: Ev; edit: EditFn }) {
  const { t, lang } = useApp();
  const filas = loQuePedimos(min, ev, lang);
  if (!filas.length) return null;
  const chip = (it: ItemLugar, chica?: boolean) => (
    <button
      type="button"
      key={it.clave}
      className={'chip' + (it.pide ? ' on' : ' llevamos') + (chica ? ' chica' : '')}
      aria-pressed={it.pide}
      title={it.pide ? t('pedimosQuitar') : t('pedimosPoner')}
      onClick={() => edit((e) => it.cambiar(e, !it.pide))}
    >
      {it.pide && <Ico n="check" />}
      {it.texto}
      {!it.pide && <span className="chip-nota"> · {t('loLlevamos')}</span>}
    </button>
  );
  return (
    <fieldset className="opciones lo-que-pedimos">
      <legend>{t('pedimosTitulo')}</legend>
      <span className="hint">{t('pedimosTxt')}</span>
      <div className="quien-pone">
        {filas.map(({ integrante, items }) => (
          <div key={integrante.id} className="suyo-fila">
            <span className="suyo-nombre">{integrante.nombre || '—'}</span>
            <div className="stack-xs">
              <div className="chips">{items.map((it) => chip(it))}</div>
              {items
                .filter((it) => it.piezas)
                .map((it) => (
                  <div key={it.clave} className="chips chips-sub">
                    <span className="muted small">{t('pedimosPiezas', { x: it.texto })}</span>
                    {it.piezas!.map((pz) => chip(pz, true))}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

/** 2 · El sonido (D-100, D-102): pocas preguntas de una línea y una sola lista de lo que se le pide al lugar. */

/** "Parte y parte": quién pone cada cosa del sonido. */
export function QuienPoneSonido({ ev, edit }: { ev: Ev; edit: EditFn }) {
  const { t } = useApp();
  const qp = ev.quienPone;
  return (
    <div className="quien-pone">
      {DE_SONIDO.map((cat: Categoria) => (
        <div key={cat} className="row-between flexwrap">
          <span>{t(`cat_${cat}` as Clave)}</span>
          <Seg<QuienPone>
            label={t(`cat_${cat}` as Clave)}
            value={qp[cat] === 'lugar' ? 'lugar' : 'ministerio'}
            options={[
              { v: 'ministerio', label: t('nosotros') },
              { v: 'lugar', label: t('elLugar') },
            ]}
            onChange={(v) => edit((e) => void (e.quienPone[cat] = v))}
          />
        </div>
      ))}
    </div>
  );
}

/** Cuántos micrófonos de palabra y de qué tipo. */
export function PalabraDetalle({ ev, edit }: { ev: Ev; edit: EditFn }) {
  const { t } = useApp();
  if (!ev.palabra?.cantidad) return null;
  const palabra = ev.palabra;
  return (
    <div className="row flexwrap">
      <label className="row small">
        {t('palabraCuantos')}
        <input
          type="number"
          min={1}
          max={12}
          className="corto"
          value={palabra.cantidad}
          onChange={(e) =>
            edit(
              (x) =>
                void (x.palabra = {
                  ...x.palabra!,
                  cantidad: Math.max(1, Number(e.target.value) || 1),
                }),
            )
          }
        />
      </label>
      <Seg<'i' | 'a'>
        label={t('palabraCuantos')}
        value={palabra.inalambricos ? 'i' : 'a'}
        options={[
          { v: 'i', label: t('palabraInalambricos') },
          { v: 'a', label: t('palabraAlambricos') },
        ]}
        onChange={(v) =>
          edit(
            (x) =>
              void (x.palabra = {
                ...x.palabra!,
                inalambricos: v === 'i',
              }),
          )
        }
      />
    </div>
  );
}

/** Cómo se escucha cada quien, uno por uno. */
export function MonitoreoPorPersona({ ev, van, editP }: { ev: Ev; van: Integrante[]; editP: EditFn }) {
  const { t } = useApp();
  return (
    <div className="quien-pone">
      {van.map((i) => {
        const p = ev.participaciones.find((x) => x.integranteId === i.id)!;
        return (
          <label key={i.id} className="row-between flexwrap">
            <span>{i.nombre || '—'}</span>
            <Desplegable<Monitoreo>
              className="corto-select"
              label={i.nombre || '—'}
              value={p.monitoreo}
              opciones={
                faltaElegir(ev, p.monitoreo)
                  ? [{ v: 'ninguno' as Monitoreo, label: t('monFaltaElegir') }, ...MONITOREOS.map((m) => ({ v: m, label: t(`mon_${m}` as Clave) }))]
                  : monitoreosCon(p.monitoreo).map((m) => ({ v: m, label: t(`mon_${m}` as Clave) }))
              }
              onChange={(v) => v !== 'ninguno' && editP((ev2) => ponerMonitoreoPersona(ev2, i.id, v))}
            />
          </label>
        );
      })}
    </div>
  );
}

/** Pasar de "todos igual" a "cada quien distinto", y de regreso. */
export function CambiarMonitoreo({ min, ev, editP }: { min: Ministerio; ev: Ev; editP: EditFn }) {
  const { t } = useApp();
  const unificado = monitoreoUnificado(ev);
  return (
    <button type="button" className="link small alinear-izq" onClick={() => cambiarModoMonitoreo(editP, ev, quienesVan(min, ev)[0]?.part.monitoreo)}>
      {unificado ? t('monDistinto') : t('monTodosIgual')}
    </button>
  );
}

function Sonido({ min, ev, edit, editP, sonido, mixtoInicial }: { min: Ministerio; ev: Ev; edit: EditFn; editP: EditFn; sonido: Sonido; mixtoInicial?: boolean }) {
  const { t } = useApp();
  const [mixto, setMixto] = useState(sonido === 'mixto' || !!mixtoInicial);
  const sinElegir = !!ev.monitoreoSinElegir;
  const unificado = monitoreoUnificado(ev);
  const elegir = (v: Sonido) => {
    setMixto(v === 'mixto');
    ponerSonido(edit, v);
  };
  const setTodos = (m: Monitoreo) => monitoreoTodos(editP, m);
  const van = min.integrantes.filter((i) => ev.participaciones.some((p) => p.integranteId === i.id));
  const qp = ev.quienPone;
  const tecnico = [qp.pa === 'lugar' && 'PA', qp.consola === 'lugar' && t('consolaCorto'), t('detalleExtras')].filter(Boolean).join(', ');
  return (
    <div className="stack">
      <Pregunta
        pregunta={t('pregSonido')}
        valor={mixto || sonido === 'mixto' ? 'mixto' : sonido}
        opciones={[
          { v: 'lugar', titulo: t('sonCortoLugar'), desc: t('sonLugarTxt') },
          {
            v: 'nosotros',
            titulo: t('sonCortoNosotros'),
            desc: t('sonNosotrosTxt'),
          },
          { v: 'mixto', titulo: t('sonMixto'), desc: t('sonMixtoTxt') },
        ]}
        onChange={elegir}
      />
      {(mixto || sonido === 'mixto') && <QuienPoneSonido ev={ev} edit={edit} />}

      <BacklineQuien ev={ev} edit={edit} />
      <LoQuePedimos min={min} ev={ev} edit={edit} />

      {/* Micrófonos de palabra (D-087): solo se decide si la consola es nuestra; si es del lugar, son del lugar. */}
      {qp.consola === 'ministerio' && (
        <div className="stack-xs">
          <Pregunta
            pregunta={t('palabraPregunta')}
            valor={ev.palabra?.cantidad ? 'si' : 'no'}
            opciones={[
              { v: 'no', titulo: t('palabraNo') },
              { v: 'si', titulo: t('palabraSi'), desc: t('palabraTxt') },
            ]}
            onChange={(v) => ponerPalabra(edit, v)}
          />
          <PalabraDetalle ev={ev} edit={edit} />
        </div>
      )}

      {unificado ? (
        <Pregunta
          pregunta={t('pregMonitoreo')}
          valor={sinElegir ? undefined : ev.monitoreoTodos}
          opciones={monitoreosCon(sinElegir ? undefined : ev.monitoreoTodos).map((m) => ({
            v: m,
            titulo: t(`monCorto_${m}` as Clave),
            desc: t(`mon_${m}_txt` as Clave),
          }))}
          onChange={setTodos}
        />
      ) : (
        <fieldset className="opciones">
          <legend>{t('pregMonitoreo')}</legend>
          <MonitoreoPorPersona ev={ev} van={van} editP={editP} />
        </fieldset>
      )}
      <CambiarMonitoreo min={min} ev={ev} editP={editP} />

      <SalidasEvento ev={ev} edit={edit} />

      <details className="avanzado">
        <summary>
          {t('detalleTecnico')} <span className="muted small">{tecnico}</span>
        </summary>
        <div className="stack-sm avanzado-body">
          {/* Lo que pone el ministerio no se pide ni se describe (D-064): cada bloque aparece solo si lo pone el lugar. */}
          {qp.pa === 'lugar' && (
            <Field id="pro-pa" label={t('proPA')}>
              <ConSugerencias id="pro-pa" sugerencias={opcionesEquipo('pa')} value={ev.pro.pa} onChange={(v) => edit((x) => void (x.pro.pa = v))} />
            </Field>
          )}
          {qp.consola === 'lugar' && (
            <>
              <span className="label">{t('proConsolas')}</span>
              <label className="check">
                <input type="checkbox" checked={ev.pro.consolaSeparadas} onChange={(e) => edit((x) => void (x.pro.consolaSeparadas = e.target.checked))} />
                {t('consolaSeparadas')}
              </label>
              <label className="check">
                <input type="checkbox" checked={ev.pro.consolaUna} onChange={(e) => edit((x) => void (x.pro.consolaUna = e.target.checked))} />
                {t('consolaUna')}
              </label>
              <Field id="pro-cm" label={t('consolaModelos')}>
                <ConSugerencias id="pro-cm" sugerencias={opcionesEquipo('consola')} value={ev.pro.consolaModelos ?? ''} onChange={(v) => edit((x) => void (x.pro.consolaModelos = v))} />
              </Field>
            </>
          )}
          {qp.backline === 'lugar' && (
            <Field id="pro-bl" label={t('proBackline')}>
              <textarea id="pro-bl" rows={3} value={ev.pro.backline} onChange={(e) => edit((x) => void (x.pro.backline = e.target.value))} />
            </Field>
          )}
          <EventoAvanzado ev={ev} edit={edit} plano />
        </div>
      </details>
    </div>
  );
}

/** 3 · El día del evento: cuándo, dónde, a quién llamar y los horarios. */
function Dia({ ev, edit }: { ev: Ev; edit: EditFn }) {
  const { t } = useApp();
  const h = (k: keyof Ev['horarios'], label: Clave) => (
    <Field id={`h-${k}`} label={t(label)}>
      <input id={`h-${k}`} value={ev.horarios[k]} placeholder="00:00" onChange={(e) => edit((x) => void (x.horarios[k] = e.target.value))} />
    </Field>
  );
  return (
    <div className="stack-sm">
      <Field id="ev-nombre" label={t('nombreEvento')}>
        <input id="ev-nombre" value={ev.nombre} onChange={(e) => edit((x) => void (x.nombre = e.target.value))} />
      </Field>
      <div className="grid3">
        <Field id="ev-fecha" label={t('fecha')} hint={ev.fecha && !esFechaISO(ev.fecha) ? `${t('antes')}: ${ev.fecha}` : undefined}>
          <input id="ev-fecha" type="date" value={esFechaISO(ev.fecha) ? ev.fecha : ''} onChange={(e) => edit((x) => void (x.fecha = e.target.value))} />
        </Field>
        <Field id="ev-fin" label={t('fin')}>
          <input id="ev-fin" type="date" min={esFechaISO(ev.fecha) ? ev.fecha : undefined} value={ev.fin ?? ''} onChange={(e) => edit((x) => void (x.fin = e.target.value || undefined))} />
        </Field>
        <Field id="ev-aforo" label={t('aforo')}>
          <input id="ev-aforo" value={ev.aforo} onChange={(e) => edit((x) => void (x.aforo = e.target.value))} />
        </Field>
      </div>
      <Lugar ev={ev} edit={edit} />
      <Field id="ev-contacto" label={t('contactoDia')} hint={t('contactoDiaTxt')}>
        <input id="ev-contacto" value={ev.contactoDia} onChange={(e) => edit((x) => void (x.contactoDia = e.target.value))} />
      </Field>
      <span className="label">{t('horariosOpc')}</span>
      <div className="grid2">
        {h('llegada', 'llegada')}
        {h('montaje', 'montaje')}
        {h('prueba', 'prueba')}
        {h('participacion', 'participacion')}
      </div>
      <Field id="notas" label={t('notasOpc')} hint={t('notasOpcTxt')}>
        <textarea id="notas" rows={Math.min(8, Math.max(2, ev.notas.split('\n').length + 1))} value={ev.notas} onChange={(e) => edit((x) => void (x.notas = e.target.value))} />
      </Field>
      <Field id="notas-internas" label={t('notasInternas')} hint={t('notasInternasTxt')}>
        <textarea
          id="notas-internas"
          rows={Math.min(10, Math.max(2, (ev.notasInternas ?? '').split('\n').length + 1))}
          value={ev.notasInternas ?? ''}
          onChange={(e) => edit((x) => void (x.notasInternas = e.target.value || undefined))}
        />
      </Field>
    </div>
  );
}

/** 4 · Viaje y hospedaje (D-088): comitiva, hospedaje, avión, traslados, comidas y green room, como la carta de Live Planner. */
export function Viaje({ min, ev, edit }: { min: Ministerio; ev: Ev; edit: EditFn }) {
  const { t, lang } = useApp();
  const l = ev.logistica ?? {};
  const setL = (fn: (l: Logistica) => void) => edit((e) => fn((e.logistica ??= {})));
  const comi = comitiva(min, ev, lang);
  const cubre = (valor: Cubre | undefined, set: (v: Cubre) => void, label: string) => (
    <Seg<Cubre>
      label={label}
      value={valor ?? ('' as Cubre)}
      options={[
        { v: 'organizador', label: t('cubreOrganizador') },
        { v: 'ministerio', label: t('cubreNosotros') },
      ]}
      onChange={set}
    />
  );
  const num = (id: string, label: string, valor: number | undefined, set: (n: number | undefined) => void, ph?: string) => (
    <label className="row small" htmlFor={id}>
      {label}
      <input id={id} type="number" min={0} className="corto" placeholder={ph} value={valor ?? ''} onChange={(e) => set(e.target.value === '' ? undefined : Math.max(0, Number(e.target.value) || 0))} />
    </label>
  );
  return (
    <div className="stack-sm">
      <Pregunta<'no' | 'si'>
        pregunta={t('viajePregunta')}
        valor={l.viaja ? 'si' : 'no'}
        opciones={[
          { v: 'no', titulo: t('viajeNo'), desc: t('viajeNoTxt') },
          { v: 'si', titulo: t('viajeSi'), desc: t('viajeSiTxt') },
        ]}
        onChange={(v) => setL((x) => void (x.viaja = v === 'si' || undefined))}
      />

      {l.viaja && (
        <>
          <span className="label">{t('comitivaT')}</span>
          <p className="small">
            {t('comitivaN', {
              n: String(comi.length),
              m: String(comi.filter((c) => !c.equipo).length),
              e: String(comi.filter((c) => c.equipo).length),
            })}
          </p>
          <span className="hint">{t('comitivaEquipoAqui')}</span>

          <div className="row-between flexwrap grupo-fila">
            <span className="label">{t('hospedajeT')}</span>
            {cubre(l.hospedaje?.cubre, (v) => setL((x) => void (x.hospedaje = { ...x.hospedaje, cubre: v })), t('hospedajeT'))}
          </div>
          {l.hospedaje?.cubre === 'organizador' && (
            <div className="stack-xs">
              {num('log-cuartos', t('cuartos'), l.hospedaje.cuartos, (n) => setL((x) => void (x.hospedaje = { ...x.hospedaje, cuartos: n })))}
              <input
                aria-label={t('acomodoCuartos')}
                placeholder={t('acomodoCuartosPh')}
                value={l.hospedaje.acomodo ?? ''}
                onChange={(e) =>
                  setL(
                    (x) =>
                      void (x.hospedaje = {
                        ...x.hospedaje,
                        acomodo: e.target.value || undefined,
                      }),
                  )
                }
              />
            </div>
          )}

          <div className="row-between flexwrap grupo-fila">
            <span className="label">{t('aereoT')}</span>
            <Seg<'no' | Cubre>
              label={t('aereoT')}
              value={l.aereo?.cubre ?? 'no'}
              options={[
                { v: 'no', label: t('sinVuelo') },
                { v: 'organizador', label: t('cubreOrganizador') },
                { v: 'ministerio', label: t('cubreNosotros') },
              ]}
              onChange={(v) => setL((x) => void (x.aereo = v === 'no' ? undefined : { ...x.aereo, cubre: v }))}
            />
          </div>
          {l.aereo?.cubre === 'organizador' && (
            <div className="stack-xs">
              {num('log-boletos', t('boletos'), l.aereo.boletos, (n) => setL((x) => void (x.aereo = { ...x.aereo, boletos: n })), String(comi.length))}
              <input
                aria-label={t('notasPh')}
                placeholder={t('aereoNotasPh')}
                value={l.aereo.notas ?? ''}
                onChange={(e) =>
                  setL(
                    (x) =>
                      void (x.aereo = {
                        ...x.aereo,
                        notas: e.target.value || undefined,
                      }),
                  )
                }
              />
            </div>
          )}

          <span className="label">{t('terrestreT')}</span>
          <label className="check">
            <input
              type="checkbox"
              checked={!!l.terrestre?.aeropuerto}
              onChange={(e) =>
                setL(
                  (x) =>
                    void (x.terrestre = {
                      ...x.terrestre,
                      aeropuerto: e.target.checked || undefined,
                    }),
                )
              }
            />
            {t('trasladoAeropuerto')}
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={!!l.terrestre?.alLugar}
              onChange={(e) =>
                setL(
                  (x) =>
                    void (x.terrestre = {
                      ...x.terrestre,
                      alLugar: e.target.checked || undefined,
                    }),
                )
              }
            />
            {t('trasladoLugar')}
          </label>
          <input
            aria-label={t('notasPh')}
            placeholder={t('notasPh')}
            value={l.terrestre?.notas ?? ''}
            onChange={(e) =>
              setL(
                (x) =>
                  void (x.terrestre = {
                    ...x.terrestre,
                    notas: e.target.value || undefined,
                  }),
              )
            }
          />

          <Field id="log-contacto" label={t('contactoLogistica')} hint={t('contactoLogisticaTxt')}>
            <input id="log-contacto" value={l.contacto ?? ''} onChange={(e) => setL((x) => void (x.contacto = e.target.value || undefined))} />
          </Field>
        </>
      )}

      <span className="label">{t('comidasT')}</span>
      <div className="stack-xs">
        {num('log-comidas', t('comidasPorDia'), l.comidas?.porDia, (n) => setL((x) => void (x.comidas = { ...x.comidas, porDia: n })))}
        <input
          aria-label={t('restricciones')}
          placeholder={t('restricciones')}
          value={l.comidas?.restricciones ?? ''}
          onChange={(e) =>
            setL(
              (x) =>
                void (x.comidas = {
                  ...x.comidas,
                  restricciones: e.target.value || undefined,
                }),
            )
          }
        />
      </div>
      <span className="label">{t('greenRoomT')}</span>
      <label className="check">
        <input
          type="checkbox"
          checked={!!l.greenRoom?.requerido}
          onChange={(e) =>
            setL(
              (x) =>
                void (x.greenRoom = {
                  ...x.greenRoom,
                  requerido: e.target.checked || undefined,
                }),
            )
          }
        />
        {t('greenRoomSi')}
      </label>
      {l.greenRoom?.requerido && (
        <input
          aria-label={t('notasPh')}
          placeholder={t('greenRoomPh')}
          value={l.greenRoom.notas ?? ''}
          onChange={(e) =>
            setL(
              (x) =>
                void (x.greenRoom = {
                  ...x.greenRoom,
                  notas: e.target.value || undefined,
                }),
            )
          }
        />
      )}
      <Field id="hosp" label={t('hospitalidadOpc')} hint={t('hospTxt')}>
        <textarea id="hosp" rows={2} value={ev.hospitalidad} onChange={(e) => edit((x) => void (x.hospitalidad = e.target.value))} />
      </Field>
    </div>
  );
}

/** Lugar con búsqueda en Google Maps y vista previa (D-065). */
export function Lugar({ ev, edit }: { ev: Ev; edit: EditFn }) {
  const { t, lang } = useApp();
  const [mapa, setMapa] = useState(ev.lugar);
  const [verMapa, setVerMapa] = useState(false);
  const [sugs, setSugs] = useState<Sugerencia[]>([]);
  const [activa, setActiva] = useState(-1);
  const [error, setError] = useState(false);
  const token = useRef<unknown>(null);
  const escribiendo = useRef(false);
  // Espera a que se deje de escribir para no recargar el mapa con cada letra.
  useEffect(() => {
    const id = setTimeout(() => setMapa(ev.lugar), 800);
    return () => clearTimeout(id);
  }, [ev.lugar]);
  // Sugerencias de Google mientras se escribe (D-066). Sin llave no hace nada.
  useEffect(() => {
    if (!MAPS_KEY || !escribiendo.current || ev.lugar.trim().length < 3) {
      setSugs([]);
      return;
    }
    let vigente = true;
    const id = setTimeout(async () => {
      try {
        token.current ??= await nuevoToken();
        const r = await sugerencias(ev.lugar, token.current, lang);
        if (vigente) {
          setSugs(r.slice(0, 5));
          setActiva(-1);
          setError(false);
        }
      } catch {
        if (vigente) setError(true);
      }
    }, 300);
    return () => {
      vigente = false;
      clearTimeout(id);
    };
  }, [ev.lugar, lang]);

  const elegir = async (s: Sugerencia) => {
    escribiendo.current = false;
    setSugs([]);
    try {
      const l = await detalleLugar(s);
      const texto = l.direccion && !l.direccion.startsWith(l.nombre) ? `${l.nombre}, ${l.direccion}` : l.direccion || l.nombre;
      edit((x) => {
        x.lugar = texto;
        x.lugarMapsUrl = l.url;
      });
    } catch {
      edit((x) => void (x.lugar = s.texto));
    }
    token.current = null;
  };

  const link = urlSegura(ev.lugarMapsUrl) ?? (ev.lugar.trim() ? linkMaps(ev.lugar) : undefined);
  return (
    <div className="stack-sm">
      <Field id="ev-lugar" label={t('lugar')} hint={MAPS_KEY && error ? t('mapsError') : undefined}>
        <div className="lugar-row">
          <div className="lugar-input">
            <input
              id="ev-lugar"
              role="combobox"
              aria-expanded={sugs.length > 0}
              aria-controls="lugar-sugs"
              aria-autocomplete="list"
              autoComplete="off"
              placeholder={MAPS_KEY ? t('lugarBuscar') : t('lugarPlaceholder')}
              value={ev.lugar}
              onChange={(e) => {
                escribiendo.current = true;
                edit((x) => {
                  x.lugar = e.target.value;
                  x.lugarMapsUrl = undefined;
                });
              }}
              onKeyDown={(e) => {
                if (!sugs.length) return;
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiva((a) => Math.min(a + 1, sugs.length - 1));
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiva((a) => Math.max(a - 1, 0));
                } else if (e.key === 'Enter' && activa >= 0) {
                  e.preventDefault();
                  void elegir(sugs[activa]);
                } else if (e.key === 'Escape') {
                  e.preventDefault(); // cierra las sugerencias, no el Asistente
                  setSugs([]);
                }
              }}
              onBlur={() => setTimeout(() => setSugs([]), 150)}
            />
            {sugs.length > 0 && (
              <ul id="lugar-sugs" role="listbox" className="sugerencias">
                {sugs.map((s, i) => (
                  <li key={i} role="option" aria-selected={i === activa}>
                    <button type="button" className={i === activa ? 'on' : ''} onMouseDown={(e) => e.preventDefault()} onClick={() => void elegir(s)}>
                      {s.texto}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <a className={'btn' + (link ? '' : ' deshabilitado')} href={link} target="_blank" rel="noreferrer" aria-disabled={!link}>
            {ev.lugarMapsUrl ? t('verMaps') : t('buscarMaps')}
          </a>
        </div>
      </Field>
      {mapa.trim() && (
        <button type="button" className="link small alinear-izq" aria-expanded={verMapa} onClick={() => setVerMapa(!verMapa)}>
          {verMapa ? t('ocultarMapa') : t('mostrarMapa')}
        </button>
      )}
      {mapa.trim() && verMapa && <iframe className="mapa" title={t('mapa')} src={embedMaps(mapa)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
    </div>
  );
}

/** Imprimir o guardar PDF: todo, la hoja de quien organiza o la hoja técnica (D-078). */
function ImprimirBoton({ titulo }: { titulo: string }) {
  const { t } = useApp();
  const [que, setQue] = useState<'todo' | 'anfitrion' | 'tecnica'>('todo');
  const CLASES = ['imprimir-anfitrion', 'imprimir-tecnica'];
  const imprimir = () => {
    const html = document.documentElement;
    html.classList.remove(...CLASES);
    if (que !== 'todo') html.classList.add(`imprimir-${que}`);
    // El PDF se guarda con el nombre del ministerio y del evento, no con el de la app (D-140).
    const antes = document.title;
    document.title = titulo;
    const limpiar = () => {
      document.title = antes;
      html.classList.remove(...CLASES);
      window.removeEventListener('afterprint', limpiar);
    };
    window.addEventListener('afterprint', limpiar);
    window.print();
  };
  return (
    <span className="row imprimir">
      <Desplegable<typeof que>
        label={t('queImprimir')}
        value={que}
        opciones={[
          { v: 'todo', label: t('imprimirTodo') },
          { v: 'anfitrion', label: t('imprimirAnfitrion') },
          { v: 'tecnica', label: t('imprimirTecnica') },
        ]}
        onChange={setQue}
      />
      <button type="button" className="btn ghost" onClick={imprimir}>
        {t('imprimir')}
      </button>
    </span>
  );
}

/**
 * Avisos del rider (modo servidor, Management): cuando "¿Quiénes van?" no coincide con lo que contestó la gente.
 * El rider nunca cambia solo; el botón hace lo mismo que la casilla. Sin servidor, no se muestra nada.
 */
function AvisosNube({ min, ev, editP }: { min: Ministerio; ev: Ev; editP: EditFn }) {
  const { t, nube, guardado } = useApp();
  const [lista, setLista] = useState<AvisoRider[]>([]);
  useEffect(() => {
    if (!nube || !guardado) return;
    let vivo = true;
    nube.avisos(min.id, ev.id).then(
      (a) => vivo && setLista(a),
      () => vivo && setLista([]),
    );
    return () => {
      vivo = false;
    };
  }, [nube, guardado, min.id, ev.id]);
  if (!lista.length) return null;
  const corregir = (a: AvisoRider) =>
    editP((e) => {
      const agregar = a.aviso === 'confirmo_y_no_esta';
      if (a.tipo === 'equipo') {
        const l = (e.logistica ??= {});
        const ids = (l.equipo ?? []).filter((x) => x !== a.ref_riders_persona);
        l.equipo = agregar ? [...ids, a.ref_riders_persona] : ids.length ? ids : undefined;
      } else if (agregar) {
        if (!e.participaciones.some((p) => p.integranteId === a.ref_riders_persona)) e.participaciones.push({ integranteId: a.ref_riders_persona, variantes: {}, monitoreo: monitoreoInicial(min, e) });
      } else e.participaciones = e.participaciones.filter((p) => p.integranteId !== a.ref_riders_persona);
    });
  return (
    <div className="aviso-version stack-xs no-print" role="status" style={{ alignItems: 'flex-start', flexDirection: 'column' }}>
      {lista.map((a) => (
        <span key={a.ref_riders_persona} className="row flexwrap">
          <span>{t(a.aviso === 'declino_y_sigue' ? 'nubeDeclino' : a.aviso === 'retirada_y_sigue' ? 'nubeRetirada' : 'nubeConfirmo', { n: a.nombre })}</span>
          <button type="button" className="btn xs" onClick={() => corregir(a)}>
            {a.aviso === 'confirmo_y_no_esta' ? t('nubeAgregar') : t('nubeQuitar')}
          </button>
        </span>
      ))}
    </div>
  );
}
