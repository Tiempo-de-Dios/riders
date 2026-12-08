// Imágenes del stage plot (D-068): biblioteca de Ridermaker, usada con permiso del creador según Memo.
// Las imágenes viven en public/plot/biblioteca/<id>.png; su índice, en biblioteca.json.
// Todo va a escala real (D-069): el tamaño de cada imagen sale de scripts/medidas.py, sobre un
// escenario de ESCENARIO_M metros de ancho. Tamaños en % del escenario 16:9.
// Lo que se mide es el dibujo, sin el borde transparente del archivo (D-140).
import type { CSSProperties } from 'react';
import BIBLIOTECA from './biblioteca.json';
import { nombreImagen } from './bibliotecaNombres';
import type { ElementoPlot, Lang } from './model';

type T = Record<Lang, string>;

/** Ancho de escenario con el que están medidas las imágenes de biblioteca.json. */
export const ESCENARIO_M = 10;

export interface ItemBiblioteca {
  id: string;
  cat: string;
  /** Tamaño del dibujo, en % de un escenario de ESCENARIO_M m (16:9). */
  w: number;
  h: number;
  /** Lo que mide de verdad su lado más largo, en metros. */
  m: number;
  /** Cómo va el archivo dentro de la caja del dibujo: ancho, alto y corrimiento en %, para dejar fuera el borde transparente. */
  img?: number[];
  /** Su tamaño antes de D-140 (w, h), para recolocar una vez lo que ya estaba puesto. */
  antes?: number[];
  /** Su tamaño con las primeras medidas de D-140, si D-141 lo cambió: de ahí parten los datos que ya se recolocaron una vez. */
  v1?: number[];
  /** Tamaño de antes de D-143 (pedestales a su altura). */
  v2?: number[];
  /** Tamaño de antes de D-144 (antena en pedestal a su altura). */
  v3?: number[];
}

export const BIB: ItemBiblioteca[] = BIBLIOTECA as ItemBiblioteca[];
const porId = new Map(BIB.map((i) => [i.id, i]));

export const CATEGORIAS_BIB: { id: string; nombre: T }[] = [
  { id: 'bateria', nombre: { es: 'Batería y percusión', en: 'Drums and percussion' } },
  { id: 'cuerdas', nombre: { es: 'Guitarras y cuerdas', en: 'Guitars and strings' } },
  { id: 'teclados', nombre: { es: 'Teclados', en: 'Keys' } },
  { id: 'vientos', nombre: { es: 'Vientos', en: 'Winds' } },
  { id: 'microfonos', nombre: { es: 'Micrófonos', en: 'Microphones' } },
  { id: 'audio', nombre: { es: 'Audio y monitoreo', en: 'Audio and monitoring' } },
  { id: 'escenario', nombre: { es: 'Escenario e iluminación', en: 'Stage and lighting' } },
];

export const urlImagen = (id: string) => `/plot/biblioteca/${id}.png`;

/** Subcategorías de cada categoría (D-072), en orden: la primera regla que coincide se queda con la imagen. */
const SUBCATS: Record<string, { id: string; nombre: T; rx: RegExp }[]> = {
  bateria: [
    { id: 'sets', nombre: { es: 'Sets', en: 'Kits' }, rx: /^(drumset|electronic_drumset|drumpad|onepad|sampler)/ },
    { id: 'partes', nombre: { es: 'Partes', en: 'Parts' }, rx: /^(bass_drum|snare|tom\d|hihat|cymbal|drum_throne|platillos)/ },
    { id: 'percusion', nombre: { es: 'Percusión', en: 'Percussion' }, rx: /./ },
  ],
  cuerdas: [
    { id: 'amplis', nombre: { es: 'Amplis y pedales', en: 'Amps and pedals' }, rx: /(amp|pedal(_multi)?_\d|^pedal_\d|guitar_stand)/ },
    { id: 'bajos', nombre: { es: 'Bajos', en: 'Basses' }, rx: /(bass|babybass)/ },
    { id: 'orquesta', nombre: { es: 'Orquesta', en: 'Orchestra' }, rx: /^(violin|viola|cello|harp|zanfona)/ },
    { id: 'guitarras', nombre: { es: 'Guitarras', en: 'Guitars' }, rx: /./ },
  ],
  teclados: [
    { id: 'pianos', nombre: { es: 'Pianos y órganos', en: 'Pianos and organs' }, rx: /^(piano|hammond|leslie|harpsichord)/ },
    { id: 'teclados', nombre: { es: 'Teclados', en: 'Keyboards' }, rx: /^(keyboard|keytar|midi|synth|digital_piano|keys_stand)/ },
    { id: 'otros', nombre: { es: 'Otros', en: 'Other' }, rx: /./ },
  ],
  vientos: [
    { id: 'metales', nombre: { es: 'Metales', en: 'Brass' }, rx: /^(trumpet|trombone|tuba|sousaphone|euphonium|cornet|french_horn)/ },
    { id: 'maderas', nombre: { es: 'Maderas', en: 'Woodwinds' }, rx: /^(sax|clarinet|flute|piccolo|oboe|bassoon|contrabassoon|english_horn|recorder)/ },
    { id: 'otros', nombre: { es: 'Otros', en: 'Other' }, rx: /./ },
  ],
  microfonos: [
    { id: 'base', nombre: { es: 'Con base', en: 'On stands' }, rx: /^microphone_/ },
    { id: 'sueltos', nombre: { es: 'Sueltos', en: 'Handheld' }, rx: /./ },
  ],
  audio: [
    { id: 'monitoreo', nombre: { es: 'Monitoreo', en: 'Monitoring' }, rx: /^(stage_monitor|sidefill|in_ear|monitors_mixer|wireless_rack|paddle)/ },
    { id: 'pa', nombre: { es: 'PA', en: 'PA' }, rx: /^(pa_front|line_array|speaker|subw)/ },
    { id: 'amplis', nombre: { es: 'Amplis', en: 'Amps' }, rx: /^(amp|cabinet|head_amp|stack_amp)/ },
    { id: 'dj', nombre: { es: 'DJ y pistas', en: 'DJ and tracks' }, rx: /^(cdj|dj|vinyl|laptop|tablet)/ },
    { id: 'conexiones', nombre: { es: 'Corriente y conexiones', en: 'Power and connections' }, rx: /./ },
  ],
  escenario: [
    { id: 'tarimas', nombre: { es: 'Tarimas', en: 'Risers' }, rx: /^(plattform|stage_edge)/ },
    { id: 'luces', nombre: { es: 'Luces', en: 'Lights' }, rx: /^(moving|par|blinder|spot|profile|led|laser|smoke|batten|light_desk|windup)/ },
    { id: 'estructura', nombre: { es: 'Estructura', en: 'Structure' }, rx: /^(truss|tower|circle_truss)/ },
    { id: 'muebles', nombre: { es: 'Muebles', en: 'Furniture' }, rx: /^(chair|stool|bench|sofa|table|atril|fan)/ },
    { id: 'pantallas', nombre: { es: 'Pantallas y telones', en: 'Screens and curtains' }, rx: /^(screen|normal_curtain|small_curtain|projector|camera)/ },
    { id: 'numeros', nombre: { es: 'Números', en: 'Numbers' }, rx: /^num_/ },
    { id: 'otros', nombre: { es: 'Otros', en: 'Other' }, rx: /./ },
  ],
};

export function subcategorias(cat: string) {
  return SUBCATS[cat] ?? [];
}

export function subcategoriaDe(item: ItemBiblioteca): string | undefined {
  return SUBCATS[item.cat]?.find((s) => s.rx.test(item.id))?.id;
}

interface Esencial {
  nombre: T;
  opciones: string[];
  /** Dos imágenes una sobre otra (dos teclados) o encimadas (laptop sobre la mesa). */
  capas?: { ids: string[]; modo: 'apilado' | 'encima' };
}

/** Las imágenes que usa el armado automático (D-067). Varias opciones para elegir. */
export const ESENCIALES: Record<string, Esencial> = {
  mic: {
    nombre: { es: 'Micrófono con base', en: 'Mic on stand' },
    opciones: ['microphone_straight_tripod_stand_58', 'microphone_straight_tripod_stand_wireless', 'microphone_jiraffe_large_stand_58', 'microphone_straight_stand_58'],
  },
  monitor: { nombre: { es: 'Monitor de piso', en: 'Floor wedge' }, opciones: ['stage_monitor_1', 'stage_monitor_2', 'stage_monitor_6', 'stage_monitor_4'] },
  guitarra_acustica: { nombre: { es: 'Guitarra acústica', en: 'Acoustic guitar' }, opciones: ['acoustic_guitar_1', 'classic_guitar_1', '12_strings_guitar_1'] },
  guitarra_electrica: {
    nombre: { es: 'Guitarra eléctrica', en: 'Electric guitar' },
    opciones: ['electric_guitar_1', 'electric_guitar_2', 'electric_guitar_3', 'electric_guitar_4', 'electric_guitar_5'],
  },
  bajo: { nombre: { es: 'Bajo', en: 'Bass' }, opciones: ['electric_bass_1', 'electric_bass_2', 'electric_bass_3', 'electric_bass_4'] },
  amplificador: { nombre: { es: 'Amplificador', en: 'Amplifier' }, opciones: ['guitar_amp_1', 'guitar_amp_2', 'guitar_amp_3', 'guitar_amp_4', 'guitar_amp_5'] },
  bateria: { nombre: { es: 'Batería', en: 'Drum kit' }, opciones: ['drumset_2', 'drumset_10', 'drumset_1', 'drumset_4', 'drumset_5', 'drumset_11', 'drumset_12'] },
  bateria_e: { nombre: { es: 'Batería electrónica', en: 'Electronic kit' }, opciones: ['electronic_drumset_1', 'electronic_drumset_2'] },
  octapad: { nombre: { es: 'Octapad', en: 'Octapad' }, opciones: ['drumpad_1'] },
  teclado: { nombre: { es: 'Teclado', en: 'Keyboard' }, opciones: ['keyboard_88_2', 'keyboard_88_1', 'keyboard_76_1', 'keyboard_61_1', 'keyboard_61_2'] },
  teclado_doble: { nombre: { es: 'Dos teclados', en: 'Two keyboards' }, opciones: ['keyboard_88_2'], capas: { ids: ['keyboard_61_1', 'keyboard_88_2'], modo: 'apilado' } },
  cajon: { nombre: { es: 'Cajón', en: 'Cajón' }, opciones: ['flamenco_box_1'] },
  percusion: { nombre: { es: 'Percusión', en: 'Percussion' }, opciones: ['congas_1', 'congas_2', 'bongos_1', 'timbales_1'] },
  pads: { nombre: { es: 'Pads de percusión', en: 'Percussion pads' }, opciones: ['sampler_1', 'sampler_2', 'onepad_1'] },
  mesa_laptop: { nombre: { es: 'Mesa con laptop', en: 'Table with laptop' }, opciones: ['table_1'], capas: { ids: ['table_1', 'laptop_1'], modo: 'encima' } },
  di: { nombre: { es: 'Caja directa (DI)', en: 'DI box' }, opciones: ['direct_injection_box_1'] },
  toma: { nombre: { es: 'Toma eléctrica', en: 'Power drop' }, opciones: ['power_120', 'power_110', 'power_without_voltaje'] },
  tarima: { nombre: { es: 'Tarima', en: 'Riser' }, opciones: ['plattform_2', 'plattform_1', 'plattform_14', 'plattform_6', 'plattform_9'] },
  atril: { nombre: { es: 'Atril', en: 'Music stand' }, opciones: ['atril_1', 'atril_2', 'atril_3'] },
  silla: { nombre: { es: 'Silla', en: 'Chair' }, opciones: ['chair_1'] },
  banco: { nombre: { es: 'Banco', en: 'Stool' }, opciones: ['stool_1'] },
  inear: { nombre: { es: 'In-ear', en: 'In-ear' }, opciones: ['in_ear_1', 'in_ear_2'] },
  sidefill: { nombre: { es: 'Sidefill', en: 'Sidefill' }, opciones: ['sidefill_1', 'sidefill_2'] },
};

export const TIPOS_ESENCIALES = Object.keys(ESENCIALES);

export interface Capa {
  id: string;
  /** Ancho y alto de la capa en % de la caja completa. */
  w: number;
  h: number;
}

export interface Spec {
  w: number;
  h: number;
  ids: string[];
  capas: Capa[];
  modo: 'una' | 'apilado' | 'encima';
}

const VACIO: Spec = { w: 6, h: 10, ids: [], capas: [], modo: 'una' };

/** Con qué medidas: las de antes de D-140, las primeras de D-140, o las de antes de D-143 o D-144. Sin decirlo, las de hoy. Solo lo usa la migración. */
export type Medidas = 'antes' | 'v1' | 'v2' | 'v3';

/** Tamaño (a escala real) e imágenes de un tipo, o de una imagen de la biblioteca (tipo "lib"). */
export function specDe(tipo: string, imagen?: string, anchoM = ESCENARIO_M, altoM = (anchoM * 9) / 16, de?: Medidas): Spec {
  if (tipo === 'texto') return { w: 16, h: 6, ids: [], capas: [], modo: 'una' }; // texto suelto (D-072): no va a escala
  // La biblioteca está medida para un lienzo de ESCENARIO_M × (ESCENARIO_M · 9/16) m; otro lienzo la escala.
  const medida = (id: string) => {
    const i = porId.get(id);
    const t = de && i?.[de];
    return i && t ? { ...i, w: t[0], h: t[1] } : i;
  };
  const kx = ESCENARIO_M / anchoM;
  const ky = (ESCENARIO_M * 9) / 16 / altoM;
  const e = ESENCIALES[tipo];
  if (e?.capas) {
    const items = e.capas.ids.map((id) => medida(id)).filter((x): x is ItemBiblioteca => !!x);
    if (!items.length) return VACIO;
    const apilado = e.capas.modo === 'apilado';
    const w = Math.max(...items.map((i) => i.w)) * kx;
    const h = (apilado ? items.reduce((s, i) => s + i.h, 0) : items[0].h) * ky;
    const capas = items.map((i) => ({ id: i.id, w: ((i.w * kx) / w) * 100, h: ((i.h * ky) / h) * 100 }));
    return { w, h, ids: items.map((i) => i.id), capas, modo: e.capas.modo };
  }
  const id = e ? (imagen && e.opciones.includes(imagen) ? imagen : e.opciones[0]) : (imagen ?? tipo);
  const item = medida(id);
  if (!item) return VACIO;
  return { w: item.w * kx, h: item.h * ky, ids: [item.id], capas: [{ id: item.id, w: 100, h: 100 }], modo: 'una' };
}

/** Tamaño de una imagen ya puesta: el real, por la escala que le dio la persona (D-111). */
export const specEl = (el: Pick<ElementoPlot, 'tipo' | 'imagen' | 'escala'>, anchoM = ESCENARIO_M, altoM?: number, de?: Medidas) => {
  const s = specDe(el.tipo, el.imagen, anchoM, altoM, de);
  const k = el.tipo === 'texto' ? 1 : (el.escala ?? 1);
  return k === 1 ? s : { ...s, w: s.w * k, h: s.h * k };
};

/**
 * Dónde caía el dibujo dentro de su caja antes de D-140, cuando la caja era el archivo con su borde transparente.
 * En fracciones de la caja. Con dos imágenes, la caja que abarca los dos dibujos. Solo lo usa la migración.
 */
export function dibujoAntes(spec: Spec): { x: number; y: number; w: number; h: number } {
  let x0 = 1,
    y0 = 1,
    x1 = 0,
    y1 = 0,
    arriba = 0;
  spec.capas.forEach((c, k) => {
    const w = c.w / 100,
      h = c.h / 100;
    // Donde iba cada capa: apiladas, una bajo otra y centradas; encimadas, la primera en la esquina y las demás al centro.
    const cx = spec.modo === 'apilado' || (spec.modo === 'encima' && k > 0) ? (1 - w) / 2 : 0;
    const cy = spec.modo === 'apilado' ? arriba : spec.modo === 'encima' && k > 0 ? (1 - h) / 2 : 0;
    arriba += h;
    const r = porId.get(c.id)?.img ?? [100, 100, 0, 0];
    const dx = cx + (w * -r[2]) / 100,
      dy = cy + (h * -r[3]) / 100;
    x0 = Math.min(x0, dx);
    y0 = Math.min(y0, dy);
    x1 = Math.max(x1, dx + (w * 100) / r[0]);
    y1 = Math.max(y1, dy + (h * 100) / r[1]);
  });
  return x1 > x0 ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : { x: 0, y: 0, w: 1, h: 1 };
}

export function nombreDe(tipo: string, imagen: string | undefined, lang: Lang): string {
  if (tipo === 'texto') return lang === 'es' ? 'Texto' : 'Text';
  const e = ESENCIALES[tipo];
  if (e) return e.nombre[lang];
  return nombreImagen(imagen ?? tipo, lang);
}

/** Una imagen en su caja: la caja mide lo que el dibujo, y el borde transparente del archivo queda fuera (D-140). */
function Recorte({ id, className, style }: { id: string; className?: string; style?: CSSProperties }) {
  const r = porId.get(id)?.img;
  return (
    <span className={'plot-recorte' + (className ? ` ${className}` : '')} style={style}>
      <img src={urlImagen(id)} alt="" draggable={false} style={r ? { width: `${r[0]}%`, height: `${r[1]}%`, transform: `translate(${r[2]}%, ${r[3]}%)` } : undefined} />
    </span>
  );
}

export function IconoPlot({ spec }: { spec: Spec }) {
  if (spec.modo === 'una') return spec.ids[0] ? <Recorte id={spec.ids[0]} /> : null;
  return (
    <span className={'plot-capas ' + spec.modo}>
      {spec.capas.map((c, k) => (
        <Recorte key={c.id} id={c.id} className={spec.modo === 'encima' && k > 0 ? 'arriba' : undefined} style={{ width: `${c.w}%`, height: `${c.h}%` }} />
      ))}
    </span>
  );
}
