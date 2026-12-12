import { useEffect, useMemo, useRef, useState } from 'react';
import { quienesVan } from './calc';
import { normalizar, textoBusqueda } from './bibliotecaNombres';
import type { ElementoPlot, Evento, Ministerio } from './model';
import { uid } from './model';
import { dimsPlot, escenarioChico, escenarioMinimo, escenarioPlot, ladoNombre, plotAutomatico, sincronizarPlot } from './plotAuto';
import { BIB, CATEGORIAS_BIB, ESENCIALES, IconoPlot, nombreDe, specDe, specEl, subcategoriaDe, subcategorias, TIPOS_ESENCIALES, urlImagen } from './plotIconos';
import { Desplegable, Field, Ico, useApp } from './ui';

const num = (x: number, lang: string) => x.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US');

/** Tope de tamaño a mano (D-111): 40 % y 400 %, o el que ya trae la imagen si D-141 la dejó fuera de ahí. */
const tope = (el: ElementoPlot, lim: number) => (lim < 1 ? Math.min(lim, el.escala ?? 1) : Math.max(lim, el.escala ?? 1));

/**
 * Vista del plot (D-067 a D-072): el escenario a escala con su cuadrícula en metros, y las imágenes.
 * También se usa, sin edición, en el documento.
 */
export function PlotView({
  min,
  ev,
  onPointerDown,
  onDoubleClick,
  seleccion,
  enGrupo,
  moviendo,
  editando,
  onTexto,
  onFinTexto,
}: {
  min: Ministerio;
  ev: Evento;
  onPointerDown?: (e: React.PointerEvent, el: ElementoPlot) => void;
  onDoubleClick?: (el: ElementoPlot) => void;
  /** Lo elegido; pueden ser varias a la vez (D-117). */
  seleccion?: string[];
  /** Con varias elegidas, cada una lleva un marco más discreto y el grupo, uno propio. */
  enGrupo?: boolean;
  /** Mientras se arrastra, las posiciones se muestran aquí y se guardan una sola vez al soltar (D-074, D-117). */
  moviendo?: Record<string, { x: number; y: number }>;
  editando?: string;
  onTexto?: (id: string, valor: string) => void;
  onFinTexto?: () => void;
}) {
  const { t, lang } = useApp();
  const { W, H: altoM } = dimsPlot(min, ev);
  const esc = escenarioPlot(min, ev);
  // La tarima va debajo de todo; lo demás, en el orden de sus capas.
  const orden = [...ev.plot].sort((a, b) => (a.tipo === 'tarima' ? -1 : 0) - (b.tipo === 'tarima' ? -1 : 0));
  const paso = esc && esc.ancho > 12 ? 2 : 1;

  return (
    <>
      {esc && (
        <div
          className="plot-minimo"
          style={{
            left: `${((W - esc.ancho) / W) * 50}%`,
            width: `${(esc.ancho / W) * 100}%`,
            top: `${92 - (esc.fondo / altoM) * 100}%`,
            height: `${(esc.fondo / altoM) * 100}%`,
            backgroundSize: `${100 / esc.ancho}% ${100 / esc.fondo}%`,
          }}
        >
          <span className="plot-eje v" />
          <span className="plot-eje h" />
          {Array.from({ length: Math.floor(esc.ancho / paso) + 1 }, (_, k) => (
            <span key={`x${k}`} className={'plot-medida x' + (k === 0 ? ' primera' : k * paso >= esc.ancho ? ' ultima' : '')} style={{ left: `${((k * paso) / esc.ancho) * 100}%` }}>
              {k * paso}
            </span>
          ))}
          {Array.from({ length: Math.floor(esc.fondo) + 1 }, (_, k) =>
            k === 0 ? null : (
              <span key={`y${k}`} className="plot-medida y" style={{ bottom: `${(k / esc.fondo) * 100}%` }}>
                {k}
              </span>
            ),
          )}
        </div>
      )}
      {orden.map((original) => {
        const el = moviendo?.[original.id] ? { ...original, ...moviendo[original.id] } : original;
        const s = specEl(el, W, altoM);
        const editandoEste = editando === el.id;
        const estiloEtiqueta = { color: el.invertida ? '#FFFFFF' : el.colorEtiqueta, background: el.invertida ? el.colorEtiqueta || 'var(--night)' : undefined };
        const entrada = (
          <input
            className="plot-entrada"
            autoFocus
            value={el.etiqueta}
            placeholder={t('etiqueta')}
            onChange={(e) => onTexto?.(el.id, e.target.value)}
            onBlur={onFinTexto}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === 'Escape') && onFinTexto?.()}
            onPointerDown={(e) => e.stopPropagation()}
          />
        );
        return (
          <div
            key={el.id}
            className={'plot-el' + (seleccion?.includes(el.id) ? (enGrupo ? ' sel en-grupo' : ' sel') : '') + (onPointerDown ? ' movible' : '') + (el.tipo === 'texto' ? ' es-texto' : '')}
            style={{ left: `${el.x}%`, top: `${el.y}%`, width: `${s.w}%`, height: `${s.h}%` }}
            onPointerDown={onPointerDown ? (e) => onPointerDown(e, el) : undefined}
            onDoubleClick={onDoubleClick ? () => onDoubleClick(el) : undefined}
            title={el.etiqueta || undefined}
          >
            {el.tipo === 'texto' ? (
              editandoEste ? (
                entrada
              ) : (
                <span className="plot-texto" style={estiloEtiqueta}>
                  {el.etiqueta || t('texto')}
                </span>
              )
            ) : (
              <>
                <span className="plot-img" style={{ transform: `rotate(${el.rot ?? 0}deg) scaleX(${el.voltear ? -1 : 1})` }}>
                  <IconoPlot spec={s} />
                </span>
                {editandoEste ? (
                  <span className="plot-etiqueta editando">{entrada}</span>
                ) : (
                  el.etiqueta && (
                    <span className={'plot-etiqueta' + ladoNombre(el.etiqueta, el.x, s.w, W)} style={estiloEtiqueta}>
                      {el.etiqueta}
                    </span>
                  )
                )}
              </>
            )}
          </div>
        );
      })}
      <div className="plot-publico">
        {/* La medida del escenario va aquí abajo, donde ninguna imagen la tapa (D-140). */}
        {esc && (
          <span className="plot-minimo-titulo">
            {t(esc.real ? 'escenarioLugar' : 'escenarioMinimo')}: {num(esc.ancho, lang)} × {num(esc.fondo, lang)} m
          </span>
        )}
        {t('publico')}
      </div>
    </>
  );
}

type Item = { tipo: string; imagen?: string };
const claveFav = ({ tipo, imagen }: Item) => (tipo === 'lib' ? `lib:${imagen}` : tipo);
const deFav = (k: string): Item => (k.startsWith('lib:') ? { tipo: 'lib', imagen: k.slice(4) } : { tipo: k });

/**
 * Paleta (D-071, D-072): columna de categorías y, junto a ella, la cuadrícula de la que elijas.
 * Nada de imágenes a la vista hasta que eliges una categoría o buscas.
 */
function Paleta({ agregar }: { agregar: (tipo: string, imagen?: string) => void }) {
  const { t, lang, favoritos, update } = useApp();
  const [cat, setCat] = useState<string | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const palabras = normalizar(q).split(/\s+/).filter(Boolean);
  const items = useMemo((): Item[] => {
    if (palabras.length)
      return [
        ...TIPOS_ESENCIALES.filter((tipo) => palabras.every((p) => normalizar(`${nombreDe(tipo, undefined, 'es')} ${nombreDe(tipo, undefined, 'en')}`).includes(p))).map((tipo) => ({ tipo })),
        ...BIB.filter((i) => palabras.every((p) => textoBusqueda(i.id).includes(p))).map((i) => ({ tipo: 'lib', imagen: i.id })),
      ];
    if (cat === 'favoritos') return favoritos.map(deFav);
    if (cat === 'esenciales') return TIPOS_ESENCIALES.map((tipo) => ({ tipo }));
    if (cat) return BIB.filter((i) => i.cat === cat && (!sub || subcategoriaDe(i) === sub)).map((i) => ({ tipo: 'lib', imagen: i.id }));
    return [];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat, sub, q, favoritos]);
  // Solo colores del manual de Tiempo de Dios.
  const colores = ['var(--deep-sea)', 'var(--baby-blue)', 'var(--lavanda)', 'var(--rosa)', 'var(--sol)', 'var(--flame)', 'var(--night)'];
  const categorias: { id: string; nombre: string; color: string }[] = [
    { id: 'favoritos', nombre: t('favoritos'), color: 'var(--sol)' },
    { id: 'esenciales', nombre: t('esenciales'), color: 'var(--flame)' },
    { id: 'texto', nombre: `+ ${t('texto')}`, color: 'var(--tenue)' },
    ...CATEGORIAS_BIB.map((c, k) => ({ id: c.id, nombre: c.nombre[lang], color: colores[k % colores.length] })),
  ];
  const elegir = (id: string) => {
    if (id === 'texto') {
      agregar('texto');
      return;
    }
    setCat(cat === id ? null : id);
    setSub(null);
  };
  const favorito = (it: Item) => favoritos.includes(claveFav(it));
  const alternarFav = (it: Item) =>
    update((d) => {
      const k = claveFav(it);
      const f = d.favoritos ?? [];
      d.favoritos = f.includes(k) ? f.filter((x) => x !== k) : [...f, k];
    });
  const subs = cat && !palabras.length ? subcategorias(cat) : [];

  return (
    <div className="plot-palette">
      <input type="search" className="paleta-buscar" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('buscarImagen')} aria-label={t('buscarImagen')} />
      <div className="paleta-cuerpo">
        <div className="paleta-cats" role="tablist" aria-label={t('categoria')}>
          {categorias.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={cat === c.id && !palabras.length}
              className={'paleta-cat' + (cat === c.id && !palabras.length ? ' on' : '')}
              style={{ borderLeftColor: c.color }}
              onClick={() => elegir(c.id)}
            >
              {c.nombre}
            </button>
          ))}
        </div>
        {(cat || palabras.length > 0) && (
          <div className="paleta-panel stack-sm">
            {subs.length > 0 && (
              <div className="fichas">
                <button type="button" className={'ficha' + (!sub ? ' on' : '')} onClick={() => setSub(null)}>
                  {t('todas')}
                </button>
                {subs.map((s) => (
                  <button key={s.id} type="button" className={'ficha' + (sub === s.id ? ' on' : '')} onClick={() => setSub(s.id)}>
                    {s.nombre[lang]}
                  </button>
                ))}
              </div>
            )}
            {items.length > 0 ? (
              <div className="paleta">
                {items.map((it) => {
                  const s = specDe(it.tipo, it.imagen);
                  const nombre = nombreDe(it.tipo, it.imagen, lang);
                  const fav = favorito(it);
                  return (
                    <div key={claveFav(it)} className="paleta-celda">
                      <button type="button" className="paleta-item" onClick={() => agregar(it.tipo, it.imagen)} title={nombre} aria-label={`${t('agregar')}: ${nombre}`}>
                        {s.modo === 'una' ? (
                          <img src={urlImagen(s.ids[0])} alt="" loading="lazy" draggable={false} />
                        ) : (
                          <span className="paleta-capas" style={{ aspectRatio: `${s.w * 16} / ${s.h * 9}` }}>
                            <IconoPlot spec={s} />
                          </span>
                        )}
                      </button>
                      <button
                        type="button"
                        className={'estrella' + (fav ? ' on' : '')}
                        onClick={() => alternarFav(it)}
                        aria-pressed={fav}
                        aria-label={t(fav ? 'quitarFavorito' : 'favorito')}
                        title={t(fav ? 'quitarFavorito' : 'favorito')}
                      >
                        <Ico n="estrella" lleno={fav} />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="muted small">{cat === 'favoritos' && !palabras.length ? t('sinFavoritos') : t('sinResultados')}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/** Lo que se guarda en el historial para deshacer y rehacer. */
type Foto = string;

export function PlotEditor({
  min,
  ev,
  edit,
  textoRearmar,
  paletaInicial = true,
}: {
  min: Ministerio;
  ev: Evento;
  edit: (fn: (e: Evento) => void) => void;
  textoRearmar?: string;
  paletaInicial?: boolean;
}) {
  const { t, lang } = useApp();
  const caja = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  /** Lo elegido: una o varias imágenes (D-117). */
  const [sel, setSel] = useState<string[]>([]);
  const [editando, setEditando] = useState<string | undefined>();
  const [mas, setMas] = useState(false);
  const [bloqueado, setBloqueado] = useState(false);
  const [paleta, setPaleta] = useState(paletaInicial);
  const [medidas, setMedidas] = useState(false);
  const [rearmando, setRearmando] = useState(false);
  const [completa, setCompleta] = useState(false);
  const [, setVersion] = useState(0);
  const pasado = useRef<Foto[]>([]);
  const futuro = useRef<Foto[]>([]);
  /** Arrastre de lo elegido: dónde empezó el dedo y dónde estaba cada imagen. */
  const drag = useRef<{ x: number; y: number; origen: Record<string, { x: number; y: number }>; guardado: boolean; movio: boolean; soloEste?: string } | null>(null);
  const [moviendo, setMoviendo] = useState<Record<string, { x: number; y: number }> | undefined>();
  /** Recuadro para elegir varias arrastrando sobre el escenario (D-117). */
  /**
   * Mientras se usa la barra de controles, se queda quieta (D-118): al agrandar o achicar, la imagen cambia de tamaño
   * pero el botón que estás picando no se mueve de debajo del dedo. Se suelta al salir de la barra o al tocar otra cosa.
   */
  const [barraFija, setBarraFija] = useState<{ style: React.CSSProperties; arriba: boolean } | undefined>();
  const [recuadro, setRecuadro] = useState<{ x0: number; y0: number; x1: number; y1: number; sumar: boolean } | undefined>();
  const van = quienesVan(min, ev);
  const { W, H } = dimsPlot(min, ev);
  const elegidos = ev.plot.filter((e) => sel.includes(e.id));
  const elegido = elegidos.length === 1 ? elegidos[0] : undefined;
  const grupo = elegidos.length > 1;
  const minimo = escenarioMinimo(min, ev);
  const chico = escenarioChico(min, ev);
  const elegir = (ids: string[]) => {
    setSel(ids);
    setMas(false);
    setBarraFija(undefined);
  };

  // Si el plot está vacío y ya hay quién va, se arma solo desde el roster (D-067).
  useEffect(() => {
    if (ev.plot.length === 0 && van.length > 0) edit((e) => sincronizarPlot(min, e));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const foto = (): Foto => JSON.stringify({ plot: ev.plot, omitidos: ev.plotOmitidos ?? [] });
  const guardar = () => {
    pasado.current.push(foto());
    if (pasado.current.length > 100) pasado.current.shift();
    futuro.current = [];
    setVersion((v) => v + 1);
  };
  /** Todo cambio al plot pasa por aquí para poder deshacerlo. */
  const cambiar = (fn: (e: Evento) => void) => {
    guardar();
    edit(fn);
  };
  const restaurar = (de: React.MutableRefObject<Foto[]>, a: React.MutableRefObject<Foto[]>) => {
    const f = de.current.pop();
    if (!f) return;
    a.current.push(foto());
    const { plot, omitidos } = JSON.parse(f) as { plot: ElementoPlot[]; omitidos: string[] };
    edit((e) => {
      e.plot = plot;
      e.plotOmitidos = omitidos;
    });
    elegir([]);
    setVersion((v) => v + 1);
  };
  // Al empezar a escribir un nombre se guarda cómo estaba, para poder deshacerlo.
  useEffect(() => {
    if (editando) guardar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editando]);
  const deshacer = () => restaurar(pasado, futuro);
  const rehacer = () => restaurar(futuro, pasado);
  const conElegido = (fn: (el: ElementoPlot, e: Evento) => void) =>
    cambiar((e) => {
      const el = e.plot.find((p) => p.id === sel[0]);
      if (el && sel.length === 1) fn(el, e);
    });

  /** El rectángulo que ocupan unas imágenes, en % del lienzo. */
  const cajaDe = (els: ElementoPlot[]) => {
    let x0 = Infinity,
      y0 = Infinity,
      x1 = -Infinity,
      y1 = -Infinity;
    for (const el of els) {
      const s = specEl(el, W, H);
      x0 = Math.min(x0, el.x);
      y0 = Math.min(y0, el.y);
      x1 = Math.max(x1, el.x + s.w);
      y1 = Math.max(y1, el.y + s.h);
    }
    return { x0, y0, x1, y1 };
  };
  const r1 = (v: number) => Math.round(v * 10) / 10;
  /** Cambia todas las elegidas juntas y las deja dentro del lienzo sin deshacer su acomodo entre ellas. */
  const conElegidas = (fn: (els: ElementoPlot[], e: Evento) => void) =>
    cambiar((e) => {
      const els = e.plot.filter((p) => sel.includes(p.id));
      if (!els.length) return;
      fn(els, e);
      const c = cajaDe(els);
      const dx = c.x0 < 0 ? -c.x0 : c.x1 > 100 ? Math.max(-c.x0, 100 - c.x1) : 0;
      const dy = c.y0 < 0 ? -c.y0 : c.y1 > 92 ? Math.max(-c.y0, 92 - c.y1) : 0;
      for (const el of els) {
        el.x = r1(el.x + dx);
        el.y = r1(el.y + dy);
        el.movido = true;
      }
    });

  /** De quién es una imagen: la persona a la que está ligada. */
  const duenoDe = (el: ElementoPlot) => el.integranteId ?? el.clave?.split(':')[0];
  const duenos = [...new Set(elegidos.map(duenoDe))];
  const persona = duenos.length === 1 && duenos[0] ? min.integrantes.find((i) => i.id === duenos[0]) : undefined;
  const deLaPersona = persona ? ev.plot.filter((e) => duenoDe(e) === persona.id).map((e) => e.id) : [];
  const faltanDeLaPersona = deLaPersona.some((id) => !sel.includes(id));

  const agregar = (tipo: string, imagen?: string) => {
    const id = uid('el');
    const s = specDe(tipo, imagen, W, H);
    cambiar((e) => {
      e.plot.push({ id, tipo, imagen, etiqueta: '', x: Math.round((50 - s.w / 2) * 10) / 10, y: Math.max(0, Math.round((42 - s.h / 2) * 10) / 10) });
    });
    elegir([id]);
    if (tipo === 'texto') setEditando(id);
  };
  const quitar = () => {
    if (!elegidos.length) return;
    const fuera = elegidos.map((x) => x.id);
    const claves = elegidos.flatMap((x) => (x.clave ? [x.clave] : []));
    cambiar((e) => {
      e.plot = e.plot.filter((p) => !fuera.includes(p.id));
      if (claves.length) e.plotOmitidos = [...(e.plotOmitidos ?? []), ...claves];
    });
    elegir([]);
  };
  const duplicar = () => {
    if (!elegidos.length) return;
    const c = cajaDe(elegidos);
    const dx = c.x1 + 2 <= 100 ? 2 : -Math.min(2, c.x0);
    const dy = c.y1 + 2 <= 92 ? 2 : -Math.min(2, c.y0);
    const copias = elegidos.map((el) => {
      const copia: ElementoPlot = { ...el, id: uid('el'), x: r1(el.x + dx), y: r1(el.y + dy) };
      // La copia es tuya: la app no la reacomoda ni la quita con el roster.
      delete copia.clave;
      delete copia.movido;
      return copia;
    });
    cambiar((e) => {
      e.plot.push(...copias);
    });
    elegir(copias.map((x) => x.id));
  };
  /** Más grande o más chica (D-111): entre 40 % y 400 % del tamaño real; cuenta como acomodo propio. */
  const escalarUna = (el: ElementoPlot, factor: number | 'real') => {
    // Crece o se achica desde su centro, para que no se escape de donde estaba (D-118).
    const a = specEl(el, W, H);
    const cx = el.x + a.w / 2,
      cy = el.y + a.h / 2;
    const k = factor === 'real' ? 1 : Math.min(tope(el, 4), Math.max(tope(el, 0.4), (el.escala ?? 1) * factor));
    el.escala = Math.abs(k - 1) < 0.01 ? undefined : Math.round(k * 100) / 100;
    const s = specEl(el, W, H);
    el.x = Math.round(Math.max(0, Math.min(100 - s.w, cx - s.w / 2)) * 10) / 10;
    el.y = Math.round(Math.max(0, Math.min(92 - s.h, cy - s.h / 2)) * 10) / 10;
    el.movido = true;
  };
  const escalar = (factor: number | 'real') => conElegido((el) => escalarUna(el, factor));
  // Cuánto se puede agrandar o achicar el grupo sin que ninguna pase de 40 % o 400 %.
  const conTamano = elegidos.filter((x) => x.tipo !== 'texto');
  const kMax = Math.min(...conTamano.map((x) => tope(x, 4) / (x.escala ?? 1)));
  const kMin = Math.max(...conTamano.map((x) => tope(x, 0.4) / (x.escala ?? 1)));
  /** Cada imagen del grupo a su medida de verdad, desde su centro (D-141). */
  const grupoReal = () => conElegidas((els) => els.forEach((el) => el.tipo !== 'texto' && escalarUna(el, 'real')));
  /** Todo el grupo más grande o más chico, con sus distancias en proporción (D-117). */
  const escalarGrupo = (factor: number) => {
    const k = Math.min(kMax, Math.max(kMin, factor));
    if (Math.abs(k - 1) < 0.005) return;
    conElegidas((els) => {
      const c = cajaDe(els);
      const cx = (c.x0 + c.x1) / 2,
        cy = (c.y0 + c.y1) / 2;
      for (const el of els) {
        const s = specEl(el, W, H);
        const mx = el.x + s.w / 2,
          my = el.y + s.h / 2;
        if (el.tipo !== 'texto') {
          const e2 = (el.escala ?? 1) * k;
          el.escala = Math.abs(e2 - 1) < 0.01 ? undefined : Math.round(e2 * 100) / 100;
        }
        const n = specEl(el, W, H);
        el.x = cx + (mx - cx) * k - n.w / 2;
        el.y = cy + (my - cy) * k - n.h / 2;
      }
    });
  };
  // Girar a mano cuenta como acomodo propio: la app ya no reacomoda esa imagen (D-076).
  const girar = (grados: number) =>
    conElegidas((els) => {
      const solo = els.length === 1;
      const c = cajaDe(els);
      // En metros, para que el grupo gire sin deformarse (D-117).
      const cx = ((c.x0 + c.x1) / 200) * W,
        cy = ((c.y0 + c.y1) / 200) * H;
      const rad = (grados * Math.PI) / 180;
      for (const el of els) {
        if (el.tipo !== 'texto') el.rot = ((el.rot ?? 0) + grados + 360) % 360;
        if (solo) continue;
        const s = specEl(el, W, H);
        const dx = ((el.x + s.w / 2) / 100) * W - cx,
          dy = ((el.y + s.h / 2) / 100) * H - cy;
        el.x = ((cx + dx * Math.cos(rad) - dy * Math.sin(rad)) / W) * 100 - s.w / 2;
        el.y = ((cy + dx * Math.sin(rad) + dy * Math.cos(rad)) / H) * 100 - s.h / 2;
      }
    });
  /** Voltear: una sola imagen se voltea en su lugar; un grupo se voltea completo, como en espejo (D-117). */
  const voltear = () =>
    conElegidas((els) => {
      if (els.length === 1) {
        els[0].voltear = !els[0].voltear;
        return;
      }
      const c = cajaDe(els);
      for (const el of els) {
        const s = specEl(el, W, H);
        el.x = c.x0 + c.x1 - el.x - s.w;
        if (el.tipo === 'texto') continue;
        el.voltear = !el.voltear;
        if (el.rot) el.rot = (360 - el.rot) % 360;
      }
    });
  const capa = (dir: 1 | -1) =>
    cambiar((e) => {
      const i = e.plot.findIndex((p) => p.id === sel[0]);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= e.plot.length) return;
      [e.plot[i], e.plot[j]] = [e.plot[j], e.plot[i]];
    });

  // Teclado: Cmd/Ctrl+Z deshace, Shift+Cmd/Ctrl+Z rehace, Supr/Borrar quita lo elegido, Cmd/Ctrl+A elige todo, Esc suelta.
  // Se escucha una sola vez; `teclas` siempre trae lo de este momento (lo elegido, el plot).
  const teclas = useRef<(e: KeyboardEvent) => void>();
  teclas.current = (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    // Con una lista desplegable enfocada (D-123), las teclas son suyas: Borrar o las flechas no tocan el escenario.
    if ((e.target as HTMLElement).closest?.('.despl, [role="listbox"]')) return;
    const hay = sel.length > 0 && !bloqueado && !editando;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) rehacer();
      else deshacer();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'a' && !bloqueado && !editando) {
      e.preventDefault();
      elegir(ev.plot.map((x) => x.id));
    } else if (e.key === 'Escape' && sel.length) {
      elegir([]);
    } else if ((e.key === '+' || e.key === '=' || e.key === '-' || e.key === '_') && hay) {
      e.preventDefault();
      const f = e.key === '+' || e.key === '=' ? 1.15 : 1 / 1.15;
      if (grupo) escalarGrupo(f);
      else escalar(f);
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && sel.length && !bloqueado) {
      e.preventDefault();
      quitar();
    } else if (e.key.startsWith('Arrow') && hay) {
      // Flechas: mueve lo elegido medio punto; con Shift, dos (D-075).
      e.preventDefault();
      const paso = e.shiftKey ? 2 : 0.5;
      const dx = e.key === 'ArrowLeft' ? -paso : e.key === 'ArrowRight' ? paso : 0;
      const dy = e.key === 'ArrowUp' ? -paso : e.key === 'ArrowDown' ? paso : 0;
      conElegidas((els) => {
        for (const el of els) {
          el.x += dx;
          el.y += dy;
        }
      });
    }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => teclas.current?.(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onFs = () => setCompleta(document.fullscreenElement === caja.current);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);
  const pantallaCompleta = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void caja.current?.requestFullscreen?.();
  };

  /** Dónde está el dedo, en % del lienzo. */
  const punto = (e: React.PointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };
  const onDown = (e: React.PointerEvent, el: ElementoPlot) => {
    if (bloqueado || editando === el.id) return;
    e.stopPropagation();
    let ids: string[];
    let soloEste: string | undefined;
    if (e.shiftKey || e.metaKey || e.ctrlKey) {
      // Shift (o Cmd/Ctrl) + clic: suma o quita esa imagen de lo elegido (D-117).
      if (sel.includes(el.id)) {
        elegir(sel.filter((x) => x !== el.id));
        return;
      }
      ids = [...sel, el.id];
    } else if (sel.includes(el.id)) {
      // Sobre algo ya elegido, se arrastra todo el grupo; si solo fue un toque, queda nada más esa.
      ids = sel;
      if (sel.length > 1) soloEste = el.id;
    } else ids = [el.id];
    if (ids !== sel) elegir(ids);
    const p = punto(e);
    const origen = Object.fromEntries(ev.plot.filter((x) => ids.includes(x.id)).map((x) => [x.id, { x: x.x, y: x.y }]));
    drag.current = { x: p.x, y: p.y, origen, guardado: false, movio: false, soloEste };
    setBarraFija(undefined);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (recuadro) {
      const p = punto(e);
      setRecuadro({ ...recuadro, x1: p.x, y1: p.y });
      return;
    }
    const d = drag.current;
    if (!d) return;
    const p = punto(e);
    let dx = p.x - d.x;
    let dy = p.y - d.y;
    if (!d.movio && Math.abs(dx) < 0.4 && Math.abs(dy) < 0.4) return;
    d.movio = true;
    if (!d.guardado) {
      guardar();
      d.guardado = true;
    }
    // Todo el grupo se detiene junto en las orillas, sin deformarse.
    const els = ev.plot.filter((x) => d.origen[x.id]).map((x) => ({ ...x, ...d.origen[x.id] }));
    const c = cajaDe(els);
    dx = Math.max(-c.x0, Math.min(100 - c.x1, dx));
    dy = Math.max(-c.y0, Math.min(92 - c.y1, dy));
    setMoviendo(Object.fromEntries(Object.entries(d.origen).map(([id, o]) => [id, { x: r1(o.x + dx), y: r1(o.y + dy) }])));
  };
  const onUp = () => {
    if (recuadro) {
      const { x0, y0, x1, y1, sumar } = recuadro;
      const [a, b, c, d] = [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)];
      setRecuadro(undefined);
      if (c - a < 0.6 && d - b < 0.6) {
        // Fue un toque en el escenario: se suelta lo elegido.
        if (!sumar) elegir([]);
        return;
      }
      // Entra toda imagen que el recuadro toque.
      const dentro = ev.plot.filter((el) => {
        const s = specEl(el, W, H);
        return el.x < c && el.x + s.w > a && el.y < d && el.y + s.h > b;
      });
      const ids = dentro.map((x) => x.id);
      elegir(sumar ? [...new Set([...sel, ...ids])] : ids);
      return;
    }
    const d = drag.current;
    drag.current = null;
    if (d && !d.movio && d.soloEste) elegir([d.soloEste]);
    if (!moviendo) return;
    const fin = moviendo;
    edit((ev2) => {
      for (const el of ev2.plot) {
        if (!fin[el.id]) continue;
        el.x = fin[el.id].x;
        el.y = fin[el.id].y;
        el.movido = true;
      }
    });
    setMoviendo(undefined);
  };

  // La barra de controles va sobre lo elegido (una imagen o el grupo) y lo sigue mientras se arrastra.
  const vistos = elegidos.map((x) => (moviendo?.[x.id] ? { ...x, ...moviendo[x.id] } : x));
  const marco = vistos.length ? cajaDe(vistos) : undefined;
  const sEl = elegido ? specEl(elegido, W, H) : undefined;
  const opciones = elegido && !ESENCIALES[elegido.tipo]?.capas ? (ESENCIALES[elegido.tipo]?.opciones ?? []) : [];
  const arribaCalc = !!marco && marco.y0 > 9;
  const estiloCalc: React.CSSProperties = marco
    ? { ...((marco.x0 + marco.x1) / 2 > 50 ? { right: `${Math.max(0, 100 - marco.x1)}%` } : { left: `${marco.x0}%` }), top: `${arribaCalc ? marco.y0 : marco.y1}%` }
    : {};
  const arriba = barraFija ? barraFija.arriba : arribaCalc;
  const estiloBarra = barraFija ? barraFija.style : estiloCalc;
  const soloTexto = elegidos.every((x) => x.tipo === 'texto');
  const medida = (campo: 'ancho' | 'fondo', valor: string) =>
    edit((ev2) => {
      const v = parseFloat(valor);
      const r = ev2.escenarioReal ?? { ancho: minimo?.ancho ?? 0, fondo: minimo?.fondo ?? 0 };
      r[campo] = v > 0 ? v : 0;
      ev2.escenarioReal = r;
      // Con otra medida, lo que armó la app (y no se movió a mano) se reacomoda dentro del escenario.
      if (plotAutomatico(ev2)) sincronizarPlot(min, ev2);
    });

  return (
    <div ref={caja} className={'plot-editor' + (paleta ? '' : ' sin-paleta') + (completa ? ' completa' : '')}>
      {paleta && <Paleta agregar={agregar} />}
      <div className="plot-centro stack-sm min0">
        <div className="plot-barra" role="toolbar" aria-label="Stage plot">
          <button type="button" className="btn ghost sm" onClick={() => setPaleta(!paleta)} aria-pressed={paleta}>
            <Ico n="panel" /> {t(paleta ? 'esconderPaleta' : 'mostrarPaleta')}
          </button>
          <span className="sep" />
          <button type="button" className="btn ghost sm" onClick={deshacer} disabled={!pasado.current.length} title={`${t('deshacer')} (⌘Z)`}>
            <Ico n="deshacer" /> {t('deshacer')}
          </button>
          <button type="button" className="btn ghost sm" onClick={rehacer} disabled={!futuro.current.length} title={`${t('rehacer')} (⇧⌘Z)`}>
            <Ico n="rehacer" /> {t('rehacer')}
          </button>
          <button
            type="button"
            className={'btn ghost sm' + (bloqueado ? ' on' : '')}
            aria-pressed={bloqueado}
            onClick={() => {
              setBloqueado(!bloqueado);
              elegir([]);
            }}
            title={t('bloquearTxt')}
          >
            {bloqueado ? t('bloqueado') : t('bloquear')}
          </button>
          <span className="sep" />
          <button type="button" className={'btn ghost sm' + (medidas ? ' on' : '')} onClick={() => setMedidas(!medidas)} aria-expanded={medidas}>
            {t('medidasEscenario')}
          </button>
          {rearmando ? (
            <span className="row">
              <button
                type="button"
                className="btn sm peligro-lleno"
                onClick={() => {
                  cambiar((e) => sincronizarPlot(min, e, true));
                  setRearmando(false);
                  elegir([]);
                }}
              >
                {t('rearmarSi')}
              </button>
              <button type="button" className="btn ghost sm" onClick={() => setRearmando(false)}>
                {t('cancelar')}
              </button>
            </span>
          ) : (
            <button type="button" className="btn ghost sm" onClick={() => setRearmando(true)} disabled={!van.length}>
              <Ico n="rearmar" /> {textoRearmar ?? t('rearmar')}
            </button>
          )}
          <span className="grow" />
          <button type="button" className="btn ghost sm" onClick={pantallaCompleta}>
            <Ico n="maximizar" /> {t(completa ? 'salirCompleta' : 'pantallaCompleta')}
          </button>
        </div>

        {medidas && (
          <div className="plot-medidas row flexwrap">
            <span className="small">{t('escenarioLugarTxt')}</span>
            <label className="row small">
              {t('ancho')}
              <input
                type="number"
                min={1}
                step={0.5}
                inputMode="decimal"
                value={ev.escenarioReal?.ancho || ''}
                placeholder={minimo ? String(minimo.ancho) : ''}
                onChange={(e) => medida('ancho', e.target.value)}
              />
              m
            </label>
            <label className="row small">
              {t('fondo')}
              <input
                type="number"
                min={1}
                step={0.5}
                inputMode="decimal"
                value={ev.escenarioReal?.fondo || ''}
                placeholder={minimo ? String(minimo.fondo) : ''}
                onChange={(e) => medida('fondo', e.target.value)}
              />
              m
            </label>
            {ev.escenarioReal && (
              <button
                type="button"
                className="btn ghost sm"
                onClick={() =>
                  edit((ev2) => {
                    ev2.escenarioReal = undefined;
                    if (plotAutomatico(ev2)) sincronizarPlot(min, ev2);
                  })
                }
              >
                {t('usarMinimo')}
              </button>
            )}
          </div>
        )}
        {chico && minimo && (
          <p className="aviso small" role="status">
            {t('escenarioChico')} {num(minimo.ancho, lang)} × {num(minimo.fondo, lang)} m.
          </p>
        )}

        <div
          ref={stage}
          className={'plot-stage' + (bloqueado ? ' bloqueado' : '')}
          // En escenarios chicos el lienzo no crece más que la pantalla.
          style={{ aspectRatio: `${W} / ${H}`, maxWidth: `calc(72vh * ${(W / H).toFixed(3)})`, marginInline: 'auto', width: '100%' }}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={onUp}
          onPointerDown={(e) => {
            const c = (e.target as HTMLElement).classList;
            if (bloqueado || editando) return;
            if (e.target === e.currentTarget || c.contains('plot-minimo') || c.contains('plot-publico')) {
              // Arrastrar sobre el escenario vacío dibuja un recuadro para elegir varias (D-117).
              const p = punto(e);
              setRecuadro({ x0: p.x, y0: p.y, x1: p.x, y1: p.y, sumar: e.shiftKey || e.metaKey || e.ctrlKey });
              setMas(false);
              e.currentTarget.setPointerCapture?.(e.pointerId);
            }
          }}
        >
          <PlotView
            min={min}
            ev={ev}
            onPointerDown={onDown}
            onDoubleClick={(el) => {
              if (bloqueado) return;
              elegir([el.id]);
              setEditando(el.id);
            }}
            seleccion={bloqueado ? undefined : sel}
            enGrupo={grupo}
            moviendo={moviendo}
            editando={editando}
            onTexto={(id, valor) =>
              edit((e) => {
                const el = e.plot.find((p) => p.id === id);
                if (el) el.etiqueta = valor;
              })
            }
            onFinTexto={() => setEditando(undefined)}
          />
          {recuadro && (
            <div
              className="plot-recuadro"
              style={{
                left: `${Math.min(recuadro.x0, recuadro.x1)}%`,
                top: `${Math.min(recuadro.y0, recuadro.y1)}%`,
                width: `${Math.abs(recuadro.x1 - recuadro.x0)}%`,
                height: `${Math.abs(recuadro.y1 - recuadro.y0)}%`,
              }}
            />
          )}
          {grupo && marco && !bloqueado && <div className="plot-grupo" style={{ left: `${marco.x0}%`, top: `${marco.y0}%`, width: `${marco.x1 - marco.x0}%`, height: `${marco.y1 - marco.y0}%` }} />}
          {marco && !bloqueado && !editando && (elegido || grupo) && (
            <div
              className={'plot-controles' + (arriba ? '' : ' abajo')}
              // Del lado derecho, la barra se alinea al borde derecho de lo elegido para no salirse del escenario (D-111).
              style={estiloBarra}
              onPointerDown={(e) => {
                e.stopPropagation();
                if (!barraFija) setBarraFija({ style: estiloCalc, arriba: arribaCalc });
              }}
              onPointerEnter={(e) => e.pointerType === 'mouse' && !barraFija && setBarraFija({ style: estiloCalc, arriba: arribaCalc })}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setBarraFija(undefined)}
              role="toolbar"
              aria-label={elegido ? nombreDe(elegido.tipo, elegido.imagen, lang) : t('plotVarias', { n: String(elegidos.length) })}
            >
              {grupo && <span className="ctl-cuenta">{t('plotVarias', { n: String(elegidos.length) })}</span>}
              <button type="button" className="ctl peligro" onClick={quitar} title={t('quitar')} aria-label={t('quitar')}>
                <Ico n="x" />
              </button>
              <button type="button" className="ctl" onClick={duplicar} title={t('duplicar')} aria-label={t('duplicar')}>
                <Ico n="copiar" />
              </button>
              {elegido && (
                <button type="button" className="ctl" onClick={() => setEditando(elegido.id)} title={t('escribirNombre')} aria-label={t('escribirNombre')}>
                  T
                </button>
              )}
              {!soloTexto && (
                <>
                  <button type="button" className="ctl" onClick={(e) => girar(e.metaKey || e.ctrlKey ? -1 : -15)} title={t('girarIzq')} aria-label={t('girarIzq')}>
                    <Ico n="girarIzq" />
                  </button>
                  <button type="button" className="ctl" onClick={(e) => girar(e.metaKey || e.ctrlKey ? 1 : 15)} title={t('girarDer')} aria-label={t('girarDer')}>
                    <Ico n="girarDer" />
                  </button>
                  <button type="button" className="ctl" onClick={voltear} title={t('voltear')} aria-label={t('voltear')}>
                    <Ico n="voltear" />
                  </button>
                  {elegido ? (
                    <>
                      <button type="button" className="ctl" onClick={() => escalar(1 / 1.15)} title={t('achicar')} aria-label={t('achicar')} disabled={(elegido.escala ?? 1) <= 0.4}>
                        −
                      </button>
                      <button type="button" className="ctl" onClick={() => escalar(1.15)} title={t('agrandar')} aria-label={t('agrandar')} disabled={(elegido.escala ?? 1) >= 4}>
                        +
                      </button>
                    </>
                  ) : (
                    <>
                      <button type="button" className="ctl" onClick={() => escalarGrupo(1 / 1.15)} title={t('achicar')} aria-label={t('achicar')} disabled={kMin >= 0.995}>
                        −
                      </button>
                      <button type="button" className="ctl" onClick={() => escalarGrupo(1.15)} title={t('agrandar')} aria-label={t('agrandar')} disabled={kMax <= 1.005}>
                        +
                      </button>
                      {conTamano.some((x) => (x.escala ?? 1) !== 1) && (
                        <button type="button" className="ctl ctl-texto" onClick={grupoReal}>
                          {t('tamanoReal')}
                        </button>
                      )}
                    </>
                  )}
                </>
              )}
              {persona && faltanDeLaPersona && (
                <button type="button" className="ctl ctl-texto" onClick={() => elegir(deLaPersona)} title={t('plotTodoDeTxt')}>
                  {t('plotTodoDe', { n: persona.nombre })}
                </button>
              )}
              {elegido && sEl && (
                <>
                  <button type="button" className="ctl" onClick={() => capa(1)} title={t('capaArriba')} aria-label={t('capaArriba')}>
                    <Ico n="arriba" />
                  </button>
                  <button type="button" className="ctl" onClick={() => capa(-1)} title={t('capaAbajo')} aria-label={t('capaAbajo')}>
                    <Ico n="abajo" />
                  </button>
                  <button type="button" className={'ctl' + (mas ? ' on' : '')} onClick={() => setMas(!mas)} title={t('masOpciones')} aria-label={t('masOpciones')} aria-expanded={mas}>
                    <Ico n="mas" />
                  </button>
                  {mas && (
                    <div className="plot-mas stack-sm">
                      <span className="label">{nombreDe(elegido.tipo, elegido.imagen, lang)}</span>
                      {elegido.tipo !== 'texto' && (
                        <div className="stack-xs">
                          <label className="row-between small" htmlFor="pl-tam">
                            <span>{t('tamano')}</span>
                            <span className="mono">{Math.round((elegido.escala ?? 1) * 100)} %</span>
                          </label>
                          <input
                            id="pl-tam"
                            type="range"
                            min={Math.min(40, Math.round((elegido.escala ?? 1) * 100))}
                            max={Math.max(400, Math.round((elegido.escala ?? 1) * 100))}
                            step={5}
                            value={Math.round((elegido.escala ?? 1) * 100)}
                            onChange={(e) => escalar(Number(e.target.value) / 100 / (elegido.escala ?? 1))}
                          />
                          {(elegido.escala ?? 1) !== 1 && (
                            <button type="button" className="link small alinear-izq" onClick={() => escalar('real')}>
                              {t('tamanoReal')}
                            </button>
                          )}
                        </div>
                      )}
                      {opciones.length > 1 && (
                        <div className="opciones-img">
                          {opciones.map((id) => (
                            <button key={id} type="button" className={'opcion-img' + (sEl.ids[0] === id ? ' on' : '')} onClick={() => conElegido((el) => (el.imagen = id))} aria-label={id}>
                              <img src={urlImagen(id)} alt="" draggable={false} />
                            </button>
                          ))}
                        </div>
                      )}
                      {elegido.tipo !== 'texto' && (
                        <Field id="pl-lig" label={t('ligadoA')}>
                          <Desplegable
                            id="pl-lig"
                            label={t('ligadoA')}
                            value={elegido.integranteId ?? ''}
                            opciones={[{ v: '', label: t('nadie') }, ...van.map(({ integrante }) => ({ v: integrante.id, label: integrante.nombre }))]}
                            onChange={(v) =>
                              conElegido((el) => {
                                el.integranteId = v || undefined;
                                const persona = min.integrantes.find((i) => i.id === v);
                                if (persona && !el.etiqueta) el.etiqueta = persona.nombre;
                              })
                            }
                          />
                        </Field>
                      )}
                      <div className="row flexwrap">
                        <label className="row small">
                          {t('colorTexto')}
                          <input type="color" value={elegido.colorEtiqueta ?? '#1B1C1A'} onChange={(e) => conElegido((el) => (el.colorEtiqueta = e.target.value))} />
                        </label>
                        <label className="check small">
                          <input type="checkbox" checked={!!elegido.invertida} onChange={(e) => conElegido((el) => (el.invertida = e.target.checked))} />
                          {t('invertir')}
                        </label>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
        <p className="muted small no-print">{bloqueado ? t('bloqueadoTxt') : t('plotAyuda')}</p>
      </div>
    </div>
  );
}
