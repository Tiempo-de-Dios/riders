// Stage plot armado desde el roster del evento (D-067).
// La app propone; la persona acomoda. Solo se tocan los elementos que la app armó (los que tienen `clave`).
import { quienesVan, varianteElegida } from './calc';
import type { AcomodoPersona, ElementoPlot, Evento, Integrante, Ministerio, Participacion, TipoParte } from './model';
import { uid } from './model';
import { dibujoAntes, type Medidas, specDe, specEl } from './plotIconos';

interface Pieza {
  clave: string;
  tipo: string;
  etiqueta: string;
  x: number;
  y: number;
  integranteId: string;
  /** Giro sugerido (los teclados van girados hacia el centro). */
  rot?: number;
  /** Del acomodo que la persona guardó (D-086): la imagen que eligió, si la volteó y su tamaño (D-111). */
  imagen?: string;
  voltear?: boolean;
  escala?: number;
  /** Versión del acomodo de donde viene (D-114). */
  firma?: string;
}

// ---------- Un acomodo por forma de tocar (D-112) ----------
/** Partes que no cambian lo que ocupa alguien en el escenario: no cuentan para elegir su acomodo. */
const SIN_LUGAR: TipoParte[] = ['click', 'pistas', 'comunicacion'];
const conForma = (i: Integrante) => i.partes.filter((p) => p.variantes.length > 1 && !SIN_LUGAR.includes(p.tipo));

/** La combinación de formas de tocar de una persona en un evento (o la de siempre, sin evento). */
export function claveForma(i: Integrante, part?: Participacion): string {
  return conForma(i)
    .map((p) => `${p.id}:${(part ? varianteElegida(p, part) : p.variantes[0])?.id ?? ''}`)
    .join('|');
}

/** Todas las combinaciones de formas de tocar de una persona, con su nombre ("Batería acústica + Shakers"). */
export function formasDe(i: Integrante): { clave: string; nombre: string; variantes: Record<string, string> }[] {
  let combos: { partes: [string, string][]; nombres: string[] }[] = [{ partes: [], nombres: [] }];
  for (const p of conForma(i)) combos = combos.flatMap((c) => p.variantes.map((v) => ({ partes: [...c.partes, [p.id, v.id] as [string, string]], nombres: [...c.nombres, v.nombre] })));
  return combos.map((c) => ({ clave: c.partes.map(([a, b]) => `${a}:${b}`).join('|'), nombre: c.nombres.join(' + '), variantes: Object.fromEntries(c.partes) }));
}

/** El acomodo que guardó para esa forma de tocar (el de antes cuenta como el de su forma de siempre). */
export function acomodoDe(i: Integrante, clave: string): AcomodoPersona | undefined {
  return i.acomodos?.[clave] ?? (clave === claveForma(i) ? i.acomodo : undefined);
}

type Zona = 'bateria' | 'bajo' | 'percusion' | 'teclados' | 'electricas' | 'frente';

interface Perfil {
  zona: Zona;
  principal: string; // imagen principal: el instrumento, o el micrófono si solo canta
  /** Necesita un micrófono además de su imagen principal (quien solo canta ya es su micrófono). */
  canta: boolean;
  /** Tiene voz en este evento, toque o no. */
  voz: boolean;
  amp: boolean;
  laptop: boolean;
  toma: boolean;
  piso: boolean;
  /** Su combinación de formas de tocar en este evento: decide qué acomodo suyo se usa (D-112). */
  forma: string;
}

/** Qué necesita cada persona en el escenario según lo que toca en este evento. */
export function perfil(i: Integrante, p: Participacion): Perfil {
  const v = (tipo: string) => {
    const parte = i.partes.find((x) => x.tipo === tipo);
    return parte ? varianteElegida(parte, p) : undefined;
  };
  const tiene = (tipo: string) => i.partes.some((x) => x.tipo === tipo);
  const vb = v('bateria');
  const nombreVar = (x: ReturnType<typeof v>) => (x?.nombre ?? '').toLowerCase();
  const necesitaToma = i.partes.some((parte) => (varianteElegida(parte, p)?.necesidades ?? []).some((n) => n.tipo === 'contacto'));
  const base = {
    canta: tiene('voz'),
    voz: tiene('voz'),
    amp: false,
    laptop: (v('pistas')?.canales.length ?? 0) > 0 && !nombreVar(v('pistas')).includes('tel'),
    toma: necesitaToma,
    piso: p.monitoreo === 'piso',
    forma: claveForma(i, p),
  };
  if (vb) {
    const n = nombreVar(vb);
    const principal = n.includes('octapad') ? 'octapad' : vb.canales.some((c) => c.conexion === 'mic') ? 'bateria' : 'bateria_e';
    return { ...base, zona: 'bateria', principal };
  }
  if (tiene('bajo')) return { ...base, zona: 'bajo', principal: 'bajo', amp: nombreVar(v('bajo')).includes('ampli') };
  if (tiene('percusion')) {
    const n = nombreVar(v('percusion'));
    return { ...base, zona: 'percusion', principal: n.includes('caj') ? 'cajon' : n.includes('pad') ? 'pads' : 'percusion' };
  }
  if (tiene('teclado')) return { ...base, zona: 'teclados', principal: (v('teclado')?.canales.length ?? 1) > 1 ? 'teclado_doble' : 'teclado' };
  if (tiene('guitarra_electrica')) {
    const ve = v('guitarra_electrica');
    return { ...base, zona: 'electricas', principal: 'guitarra_electrica', amp: !!ve?.canales.some((c) => c.conexion === 'mic') };
  }
  if (tiene('guitarra_acustica')) return { ...base, zona: 'frente', principal: 'guitarra_acustica' };
  if (tiene('otro')) return { ...base, zona: 'frente', principal: 'atril' };
  // Quien solo canta es su micrófono (D-069: sin imágenes de personas).
  return { ...base, zona: 'frente', principal: 'mic', canta: false };
}

// --- Escenario mínimo (D-070) ---
// Espacio que ocupa cada quien según lo que toca, en m² (medidas comunes de riders).
const ESPACIO_M2: Record<string, number> = {
  bateria: 6.25, // 2.5 × 2.5: kit, banco y platillos (el 8×8 pies de muchos riders)
  bateria_e: 4,
  octapad: 2,
  percusion: 4,
  cajon: 2,
  pads: 2,
  teclado: 3, // 2 × 1.5, con base y banco
  teclado_doble: 4,
  guitarra_electrica: 3, // 2 × 1.5, con amplificador y pedalera
  bajo: 3,
  guitarra_acustica: 2.25,
  atril: 2,
  mic: 2, // solo voz
};
const M2_MONITOR = 0.5;
const M2_LAPTOP = 1;
const PASILLOS = 1.25;
const MINIMO = { ancho: 3, fondo: 2 };

export interface EscenarioMinimo {
  /** m² que hacen falta (con pasillos). */
  m2: number;
  ancho: number;
  fondo: number;
  detalle: { nombre: string; m2: number }[];
}

/** Lo que se pedía antes de D-148: lo del área (D-070), y nunca menos fondo ni menos ancho que el acomodo que alguien guardó (D-113, D-120). */
function medidaBase(min: Ministerio, ev: Evento) {
  const van = quienesVan(min, ev);
  if (!van.length) return null;
  // En el escenario de la ficha de una persona no cuenta su acomodo: ahí se está acomodando.
  const deFicha = ev.id.startsWith('ficha_');
  let atras = false;
  let fondoAcomodo = 0;
  let anchoAcomodo = 0;
  const detalle = van.map(({ integrante, part }) => {
    const pf = perfil(integrante, part);
    if (pf.zona === 'bateria' || pf.zona === 'percusion') atras = true;
    let m2 = (ESPACIO_M2[pf.principal] ?? 2) + (pf.piso ? M2_MONITOR : 0) + (pf.laptop ? M2_LAPTOP : 0);
    // D-113: si la persona guardó su acomodo y ocupa más (cosas abiertas o agrandadas), cuenta lo que de verdad ocupa.
    const ac = deFicha ? null : partesDeAcomodo(integrante, pf.forma);
    if (ac?.length) {
      const { x1: w, y1: h } = extremos(ac);
      m2 = Math.max(m2, Math.round(w * h * 100) / 100);
      fondoAcomodo = Math.max(fondoAcomodo, Math.ceil(h * 2) / 2);
      // Y lo ancho: un acomodo abierto no cabe en un escenario más angosto que él (D-120).
      anchoAcomodo = Math.max(anchoAcomodo, Math.ceil(w * 2) / 2);
    }
    return { nombre: integrante.nombre, m2 };
  });
  const m2 = Math.round(detalle.reduce((s, d) => s + d.m2, 0) * PASILLOS * 10) / 10;
  if (m2 <= MINIMO.ancho * MINIMO.fondo && fondoAcomodo <= MINIMO.fondo && anchoAcomodo <= MINIMO.ancho) return { m2, detalle, deFicha, ...MINIMO };
  const fondo = Math.max(atras ? 4 : 2.5, fondoAcomodo);
  return { m2, detalle, deFicha, ancho: Math.max(MINIMO.ancho, anchoAcomodo, Math.ceil(m2 / fondo)), fondo };
}

/**
 * Lo que mide el plano sobre el papel, como lo arma la app (D-148): de ancho, lo que no se puede acomodar de otra forma; de fondo,
 * lo de atrás más lo que le queda delante. Cuenta los nombres, así que pide de más: solo es la salida de `escenarioMinimo`
 * cuando en su búsqueda ningún escenario sale limpio.
 */
function segunElPlano(min: Ministerio, ev: Evento, base: { ancho: number; fondo: number }): { ancho: number; fondo: number } {
  const medio = (v: number) => Math.ceil(v * 2 - 1e-6) / 2;
  const planEn = (ancho: number, fondo: number) => {
    const { W, H } = lienzo(ancho, fondo);
    return planear(min, ev, W, H).necesita;
  };
  /** El fondo que hace falta con `ancho` m. Más fondo agranda el lienzo, y con él los nombres: se repite hasta que se asienta (solo crece). */
  const medir = (ancho: number) => {
    let fondo = base.fondo;
    let n = planEn(ancho, fondo);
    for (let k = 0; k < 6; k++) {
      const f = Math.max(fondo, medio(n.fondoPara(ancho)));
      if (f === fondo) break;
      fondo = f;
      n = planEn(ancho, fondo);
    }
    return { n, fondo };
  };
  let ancho = base.ancho;
  let m = medir(ancho);
  for (let k = 0; k < 4; k++) {
    const a = Math.max(ancho, medio(m.n.ancho));
    if (a === ancho) break;
    ancho = a;
    m = medir(ancho);
  }
  return { ancho, fondo: m.fondo };
}

/**
 * Lo que está mal en un plot (D-148): una imagen fuera del escenario, algo de una persona encima de algo de otra
 * (imágenes y nombres; lo de una misma persona es su acomodo), o alguien del frente detrás de alguien de la línea de atrás.
 */
export function malPuesto(min: Ministerio, ev: Evento): string[] {
  const esc = escenarioPlot(min, ev);
  if (!esc) return [];
  const zona = new Map(quienesVan(min, ev).map(({ integrante, part }) => [integrante.id, perfil(integrante, part).zona]));
  const de = (el: ElementoPlot) => `${zona.get(el.integranteId ?? '') ?? 'suelto'}/${el.tipo}`;
  const cajas = cajasPuestas(min, ev);
  const mal: string[] = [];
  for (const { el, img } of cajas) if (img.x < -0.02 || img.y < -0.02 || img.x + img.w > esc.ancho + 0.02 || img.y + img.h > esc.fondo + 0.02) mal.push(`fuera: ${de(el)}`);
  const todas = cajas.flatMap(({ el, img, nombre }) => [{ el, c: img }, ...(nombre ? [{ el, c: nombre }] : [])]);
  for (let a = 0; a < todas.length; a++)
    for (let b = a + 1; b < todas.length; b++)
      if (todas[a].el.integranteId !== todas[b].el.integranteId && seEnciman(todas[a].c, todas[b].c, -0.03)) mal.push(`encimado: ${de(todas[a].el)} × ${de(todas[b].el)}`);
  const atras = (el: ElementoPlot) => ['bateria', 'percusion', 'bajo', 'teclados'].includes(zona.get(el.integranteId ?? '') ?? '');
  const principales = cajas.filter(({ el }) => el.clave?.endsWith(':main'));
  for (const f of principales)
    for (const a of principales)
      if (!atras(f.el) && atras(a.el) && f.img.x < a.img.x + a.img.w && a.img.x < f.img.x + f.img.w && f.img.y + f.img.h / 2 < a.img.y + a.img.h / 2)
        mal.push(`detrás: ${de(f.el)} detrás de ${de(a.el)}`);
  return mal;
}

/**
 * Lo ya revisado de cada plano, para no armarlo en cada dibujo. La llave es todo lo que el plano lee: el evento y quienes van,
 * con lo que tocan y su acomodo. Así, si algo de eso cambia, se revisa de nuevo.
 */
const REVISADO = new Map<string, { minimo?: { ancho: number; fondo: number }; cabe: Map<string, boolean> }>();
function revisado(min: Ministerio, ev: Evento) {
  const llave = ev.id + JSON.stringify(quienesVan(min, ev));
  let r = REVISADO.get(llave);
  if (!r) {
    if (REVISADO.size >= 40) REVISADO.clear();
    REVISADO.set(llave, (r = { cabe: new Map() }));
  }
  return r;
}

/** Mientras `cabe` revisa una medida: el armado se corta en cuanto una pieza tiene que quedar muy encima de algo de otra persona. */
let soloSiCabe = false;
const NO_CUPO = new Error('no cupo');

/**
 * ¿Cabe el plano que arma la app, desde cero, en un escenario de ancho × fondo m? Nada de lo que la app acomoda tiene que
 * quedar encima de otra cosa, y nada queda mal puesto (`malPuesto`).
 */
function cabe(min: Ministerio, ev: Evento, ancho: number, fondo: number): boolean {
  const { cabe } = revisado(min, ev);
  const k = `${ancho}×${fondo}`;
  let ok = cabe.get(k);
  if (ok === undefined) {
    const copia: Evento = { ...ev, escenarioReal: { ancho, fondo }, plot: [], plotOmitidos: [] };
    soloSiCabe = true;
    try {
      sincronizarPlot(min, copia, true);
      ok = !malPuesto(min, copia).length;
    } catch (e) {
      if (e !== NO_CUPO) throw e;
      ok = false;
    } finally {
      soloSiCabe = false;
    }
    cabe.set(k, ok);
  }
  return ok;
}

/** Hasta cuántos medios metros se prueba agregar de fondo, o de ancho, antes de medir el plano sobre el papel. */
const PASOS_MAS = 8;

/** El menor valor, de medio en medio metro, de `desde` a `hasta`, con el que `sirve`. Parte a la mitad: `hasta` tiene que servir. */
// shortcut: partir a la mitad puede dejar una medida mayor que la menor que sirve (caber no crece parejo con la medida); solo se usa
// en la salida sobre el papel, con escenarios ya enormes. Si ahí se ve que pide de más, recorrer de menor a mayor como en la búsqueda.
function recortar(desde: number, hasta: number, sirve: (v: number) => boolean): number {
  let no = Math.round(desde * 2) - 1;
  let si = Math.round(hasta * 2);
  while (si - no > 1) {
    const mitad = (no + si) >> 1;
    if (sirve(mitad / 2)) si = mitad;
    else no = mitad;
  }
  return si / 2;
}

/**
 * Escenario mínimo para quien va a este evento: lo que se pide al lugar.
 * - De base, lo del área según lo que toca cada quien (D-070) y el acomodo que guardó (D-113, D-120).
 * - Si ahí el plano que arma la app no cabe (`cabe`), crece lo menos posible (D-148): se prueba solo más fondo,
 *   de medio en medio metro, y solo más ancho; se queda lo que agregue menos m², y si empatan, el fondo.
 * - Si ni con 4 m más cabe, se parte de lo que mide el plano sobre el papel; y si ni así, se pide lo de base.
 */
export function escenarioMinimo(min: Ministerio, ev: Evento): EscenarioMinimo | null {
  const area = medidaBase(min, ev);
  if (!area) return null;
  const { m2, detalle } = area;
  const base = { ancho: area.ancho, fondo: area.fondo };
  if (area.deFicha) return { m2, ...base, detalle };
  // Una versión emitida se ve con el escenario con que se emitió (D-075).
  if (ev.minimoEmitido) return { m2, ...ev.minimoEmitido, detalle };
  const r = revisado(min, ev);
  if (!r.minimo) {
    let mejor = cabe(min, ev, base.ancho, base.fondo) ? base : null;
    // De menor a mayor, y se queda el primero limpio: que quepa en una medida no asegura que quepa en una mayor.
    for (let k = 1; k <= PASOS_MAS && !mejor; k++) if (cabe(min, ev, base.ancho, base.fondo + k / 2)) mejor = { ancho: base.ancho, fondo: base.fondo + k / 2 };
    // Solo más ancho, si así se agregan menos m² que con el fondo.
    const conFondo = mejor;
    for (let k = 1; k <= PASOS_MAS && mejor !== base; k++) {
      const ancho = base.ancho + k / 2;
      if (conFondo && ancho * base.fondo >= conFondo.ancho * conFondo.fondo) break;
      if (cabe(min, ev, ancho, base.fondo)) {
        mejor = { ancho, fondo: base.fondo };
        break;
      }
    }
    if (!mejor) {
      // Ni con 4 m más a un lado: se parte de lo que mide el plano sobre el papel y, si ahí sale limpio, se recorta mientras siga limpio.
      const tope = segunElPlano(min, ev, base);
      if (cabe(min, ev, tope.ancho, tope.fondo)) {
        const fondo = recortar(base.fondo, tope.fondo, (v) => cabe(min, ev, tope.ancho, v));
        mejor = { ancho: recortar(base.ancho, tope.ancho, (v) => cabe(min, ev, v, fondo)), fondo };
      }
    }
    // Si ni así sale limpio, se pide lo de base: pedir más no arregla el plano.
    r.minimo = mejor ?? base;
  }
  return { m2, ...r.minimo, detalle };
}

/** Lo que se pedía antes de D-148, sin revisar el plano. */
export function escenarioBase(min: Ministerio, ev: Evento): { ancho: number; fondo: number } | null {
  const area = medidaBase(min, ev);
  return area && { ancho: area.ancho, fondo: area.fondo };
}

/** El escenario que se dibuja: el real del lugar si se sabe, si no el mínimo (D-072). */
export function escenarioPlot(min: Ministerio, ev: Evento): { ancho: number; fondo: number; real: boolean } | null {
  const r = ev.escenarioReal;
  if (r && r.ancho > 0 && r.fondo > 0) return { ancho: r.ancho, fondo: r.fondo, real: true };
  const e = escenarioMinimo(min, ev);
  return e ? { ancho: e.ancho, fondo: e.fondo, real: false } : null;
}

/**
 * ¿El escenario del lugar es más chico de lo que necesita este roster? Por área o por fondo de base (D-070, D-072);
 * o, si no le cabe el mínimo entero, porque el plano que arma la app no sale limpio en él (D-148).
 */
export function escenarioChico(min: Ministerio, ev: Evento): boolean {
  const r = ev.escenarioReal;
  const area = medidaBase(min, ev);
  if (!(r && r.ancho > 0 && r.fondo > 0 && area)) return false;
  if (r.ancho * r.fondo < area.m2 || r.fondo < area.fondo) return true;
  if (area.deFicha) return false;
  const e = escenarioMinimo(min, ev)!;
  if (r.ancho >= e.ancho && r.fondo >= e.fondo) return false;
  return !cabe(min, ev, r.ancho, r.fondo);
}

/**
 * Medidas reales (m) que representa el lienzo del plot (D-072): toma la proporción del escenario,
 * con medio metro arriba para nombres y controles, y la franja del público abajo (8 %).
 * Nunca más angosto que 1.6 : 1, para que un escenario chico no quede altísimo.
 */
export function dimsPlot(min: Ministerio, ev: Evento): { W: number; H: number } {
  const e = escenarioPlot(min, ev);
  if (!e) return { W: 10, H: (10 * 9) / 16 };
  return lienzo(e.ancho, e.fondo);
}

/** El lienzo del plot para un escenario de ancho × fondo m: un poco más alto que el escenario (para el público) y de proporción ancha. */
export function lienzo(ancho: number, fondo: number): { W: number; H: number } {
  const H = (fondo + 0.5) / 0.92;
  const W = Math.max(ancho, H * 1.6);
  return { W: Math.round(W * 100) / 100, H: Math.round(H * 100) / 100 };
}

export const anchoPlot = (min: Ministerio, ev: Evento) => dimsPlot(min, ev).W;

// --- Acomodo automático (D-076) ---
// Se calcula en metros dentro del escenario (x: de izquierda a derecha visto desde el público;
// y: 0 es el fondo y `fondo` es la orilla del público) y al final se pasa a % del lienzo.

interface Caja {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Una imagen de un grupo, con su lugar relativo a la esquina del grupo. `tipo` vacío = solo ocupa espacio (el nombre). */
interface Parte extends Caja {
  k: string;
  tipo: string;
  etiqueta?: string;
  rot?: number;
  imagen?: string;
  voltear?: boolean;
  escala?: number;
  /** Ancho de lo que se ve, si es menos que su caja: el nombre, bajo una imagen más ancha que él. */
  visto?: number;
  firma?: string;
}

/**
 * El acomodo que la persona guardó en su ficha (D-086), pasado a metros y relativo a su esquina.
 * Se descartan los textos sueltos (no van a escala). Sin acomodo guardado, null: la app la acomoda sola.
 */
/** Una huella corta del acomodo (D-114): cambia en cuanto se mueve, gira, agranda o agrega algo. */
function firmaDe(a: AcomodoPersona): string {
  const txt = JSON.stringify([a.escenario, a.elementos.map((e) => [e.tipo, e.imagen, e.x, e.y, e.rot, e.voltear, e.escala, e.etiqueta])]);
  let h = 5381;
  for (let k = 0; k < txt.length; k++) h = ((h << 5) + h + txt.charCodeAt(k)) | 0;
  return (h >>> 0).toString(36);
}

function partesDeAcomodo(i: Integrante, forma: string): Parte[] | null {
  const a = acomodoDe(i, forma);
  if (!a?.escenario || !a.elementos.some((e) => e.tipo !== 'texto')) return null;
  const firma = firmaDe(a);
  const { ancho, fondo } = a.escenario;
  const { W, H } = lienzo(ancho, fondo);
  const L = ((W - ancho) / W) * 50;
  const T = Math.max(0, 92 - (fondo / H) * 100);
  const partes: Parte[] = a.elementos
    .filter((e) => e.tipo !== 'texto')
    .map((e) => {
      const sp = specDe(e.tipo, e.imagen, W, H);
      const esc = e.escala ?? 1;
      const k = e.clave?.startsWith(`${i.id}:`) ? e.clave.slice(i.id.length + 1) : `ac_${e.id}`;
      return {
        k,
        tipo: e.tipo,
        imagen: e.imagen,
        voltear: e.voltear,
        rot: e.rot,
        escala: e.escala,
        firma,
        etiqueta: k === 'main' ? i.nombre : e.etiqueta,
        x: ((e.x - L) / 100) * W,
        y: ((e.y - T) / 100) * H,
        w: (sp.w * esc * W) / 100,
        h: (sp.h * esc * H) / 100,
      };
    });
  const { x0, y0 } = extremos(partes);
  for (const p of partes) {
    p.x -= x0;
    p.y -= y0;
  }
  return partes;
}

interface Grupo {
  integrante: Integrante;
  pf: Perfil;
  partes: Parte[];
  w: number;
  h: number;
  /** Alto de las imágenes (sin nombre ni monitor): la línea donde quedan las bases. */
  base: number;
  /** Caja de la imagen principal, relativa al grupo. */
  main: Caja;
}

type Lado = 'izq' | 'der' | 'centro';
const MARGEN = 0.12; // m libres junto a las orillas del escenario
const PASO = 0.2; // m por intento al buscar un lugar libre
const ESQUINA = 0.3; // m entre la orilla del escenario y lo que va en las esquinas de atrás
const ENTRE = 0.3; // m entre un grupo y el de junto, en la línea de atrás y en los flancos
const HUECO_MIN = 0.25; // m entre los del frente: de 25 a 70 cm (D-076)
const HUECO_MAX = 0.7;
const ATRAS_BAJO = 0.25; // el bajo y los teclados van un poco más adelante que la batería y la percusión
const ATRAS_TECLADOS = 0.1;
const FLANCO_ATRAS = 0.35; // las guitarras de los flancos, un poco atrás de las voces
const SEGUNDA_LINEA = 0.15; // m entre una línea del frente y la de atrás de ella, si no caben en una
const PASILLO = 0.1; // m libres entre lo de atrás y lo del frente
const LINEAS_MAX = 4; // líneas al frente, como un coro en gradas; en la última quedan todas las que falten

/** Letras por renglón del nombre bajo una imagen; uno más largo se parte en renglones (D-140). Va con .plot-etiqueta en styles.css. */
const LETRAS_RENGLON = 16;
/** Lo que ocupa un nombre bajo su imagen, en metros, en un lienzo de W m de ancho (la letra crece con el lienzo). */
export function cajaNombre(texto: string, W: number): { w: number; h: number } {
  const n = texto.trim().length;
  if (!n) return { w: 0, h: 0 };
  return { w: ((Math.min(n, LETRAS_RENGLON) * 0.75 + 2) * W) / 100, h: (0.02 + (Math.ceil(n / LETRAS_RENGLON) - 1) * 0.0165) * W };
}

/** El nombre va centrado bajo su imagen; solo se recarga a un lado si centrado se saldría del plano. `x` y `w` en % del lienzo. */
export function ladoNombre(etiqueta: string, x: number, w: number, W: number): string {
  const medio = (cajaNombre(etiqueta, W).w / W) * 50;
  return x + w / 2 + medio > 100 ? ' a-la-der' : x + w / 2 - medio < 0 ? ' a-la-izq' : '';
}

/** Lo que ocupa cada imagen ya puesta, y su nombre debajo, en metros dentro del escenario (D-140). */
export function cajasPuestas(min: Ministerio, ev: Evento): { el: ElementoPlot; img: Caja; nombre: Caja | null }[] {
  const esc = escenarioPlot(min, ev);
  if (!esc) return [];
  const { W, H } = dimsPlot(min, ev);
  const L = ((W - esc.ancho) / W) * 50;
  const T = Math.max(0, 92 - (esc.fondo / H) * 100);
  return ev.plot
    .filter((e) => e.tipo !== 'texto')
    .map((el) => {
      const s = specEl(el, W, H);
      // El nombre se dibuja bajo la imagen sin girar; lo que ocupa la imagen sí cuenta el giro.
      const img = { x: ((el.x - L) / 100) * W, y: ((el.y - T) / 100) * H, w: (s.w * W) / 100, h: (s.h * H) / 100 };
      const n = cajaNombre(el.etiqueta, W);
      return { el, img: girada(img, el.rot), nombre: n.w ? { x: img.x + img.w / 2 - n.w / 2, y: img.y + img.h, ...n } : null };
    });
}

/** Lo que se encima en un plot: imágenes y nombres de piezas distintas (D-140). Para pruebas y scripts/revisar-encimados.ts. */
export function encimados(min: Ministerio, ev: Evento): string[] {
  const cajas = cajasPuestas(min, ev).flatMap(({ el, img, nombre }) => [{ el, c: img, que: el.etiqueta || el.tipo }, ...(nombre ? [{ el, c: nombre, que: `nombre de ${el.etiqueta}` }] : [])]);
  const out: string[] = [];
  for (let a = 0; a < cajas.length; a++)
    for (let b = a + 1; b < cajas.length; b++) if (cajas[a].el !== cajas[b].el && seEnciman(cajas[a].c, cajas[b].c, -0.03)) out.push(`${cajas[a].que} × ${cajas[b].que}`);
  return out;
}

/** Lo que de verdad ocupa una imagen girada: la caja que la envuelve, con el mismo centro. Sin giro, la misma caja. */
function girada(c: Caja, rot?: number): Caja {
  const a = ((rot ?? 0) * Math.PI) / 180;
  const w = c.w * Math.abs(Math.cos(a)) + c.h * Math.abs(Math.sin(a));
  const h = c.w * Math.abs(Math.sin(a)) + c.h * Math.abs(Math.cos(a));
  return { x: c.x + (c.w - w) / 2, y: c.y + (c.h - h) / 2, w, h };
}
/** De dónde a dónde llega un grupo de imágenes, contando lo girado como de verdad queda. */
function extremos(partes: (Caja & { rot?: number })[]): { x0: number; y0: number; x1: number; y1: number } {
  const cs = partes.map((p) => girada(p, p.rot));
  return { x0: Math.min(...cs.map((c) => c.x)), y0: Math.min(...cs.map((c) => c.y)), x1: Math.max(...cs.map((c) => c.x + c.w)), y1: Math.max(...cs.map((c) => c.y + c.h)) };
}

const seEnciman = (a: Caja, b: Caja, aire = 0.04) => a.x < b.x + b.w + aire && b.x < a.x + a.w + aire && a.y < b.y + b.h + aire && b.y < a.y + a.h + aire;

/**
 * Los grupos de cada quien, ya armados, y el escenario que necesitan para caber como los acomoda la app (D-148):
 * de fondo, lo más hondo de atrás más lo más hondo del frente; de ancho, la línea más ancha (la de atrás o la del frente con sus flancos).
 * Lo usan el acomodo (`piezasSugeridas`) y el escenario mínimo, para que lo que se pide al lugar sea lo que el plano ocupa.
 */
function planear(min: Ministerio, ev: Evento, W: number, H: number) {
  const van = quienesVan(min, ev).map(({ integrante, part }) => ({ integrante, pf: perfil(integrante, part) }));
  const porZona = (z: Zona) => van.filter((x) => x.pf.zona === z);
  /** Tamaño real de una imagen, en metros. */
  const m = (tipo: string): { w: number; h: number } => {
    const sp = specDe(tipo, undefined, W, H);
    return { w: (sp.w * W) / 100, h: (sp.h * H) / 100 };
  };
  const mon = m('monitor');
  const ETQ = cajaNombre('x', W).h; // alto de un nombre de un renglón

  /** Arma el grupo de una persona: imagen principal, micrófono, nombre y monitor. */
  const armar = (integrante: Integrante, pf: Perfil, lado: Lado): Grupo => {
    // Si la persona guardó cómo acomoda sus cosas (D-086), su grupo es ese acomodo, tal cual.
    // En el escenario de su propia ficha (ev.id "ficha_…") no: ahí se está acomodando.
    const ac = ev.id.startsWith('ficha_') ? null : partesDeAcomodo(integrante, pf.forma);
    if (ac) {
      const mainA = ac.find((p) => p.k === 'main') ?? ac[0];
      const baseA = extremos(ac).y1;
      // Cada imagen con nombre aparta el lugar de su nombre, para que nada lo tape (D-140).
      const partesA: Parte[] = [
        ...ac,
        ...ac
          .filter((p) => p.etiqueta?.trim())
          .map((p) => {
            const n = cajaNombre(p.etiqueta!, W);
            return { k: p === mainA ? 'nombre' : `nombre_${p.k}`, tipo: '', x: p.x + p.w / 2 - n.w / 2, y: p.y + p.h, ...n };
          }),
      ];
      const nombreA = cajaNombre(integrante.nombre, W).h;
      // El monitor de piso depende del evento, no de la ficha: se agrega si este evento lo usa y el acomodo no lo trae.
      if (pf.piso && !ac.some((p) => p.tipo === 'monitor')) {
        if (pf.zona === 'bateria') partesA.push({ k: 'mon', tipo: 'monitor', x: mainA.x - mon.w - 0.1, y: baseA - mon.h, w: mon.w, h: mon.h });
        else partesA.push({ k: 'mon', tipo: 'monitor', x: mainA.x + mainA.w / 2 - mon.w / 2, y: baseA + nombreA, w: mon.w, h: mon.h });
      }
      const { x0 } = extremos(partesA);
      for (const p of partesA) p.x -= x0;
      const { x1, y1 } = extremos(partesA);
      return { integrante, pf, partes: partesA, w: x1, h: y1, base: baseA, main: { x: mainA.x, y: mainA.y, w: mainA.w, h: mainA.h } };
    }
    // Su puesto: todo lo suyo va junto y siempre en el mismo lugar. Se arma con el centro del escenario a la derecha
    // (y = 0 es la línea donde se apoyan sus cosas) y al final se voltea para quien va del lado derecho.
    const pm = m(pf.principal);
    const rot = pf.zona === 'teclados' ? (lado === 'der' ? 14 : -14) : undefined;
    // Un teclado girado ocupa más que su caja: se aparta lo que sobresale, para que ni su nombre ni lo de junto lo toquen.
    const giro = rot ? (14 * Math.PI) / 180 : 0;
    const dw = Math.max(0, (pm.w * Math.cos(giro) + pm.h * Math.sin(giro) - pm.w) / 2);
    const dh = Math.max(0, (pm.w * Math.sin(giro) + pm.h * Math.cos(giro) - pm.h) / 2);
    const partes: Parte[] = [{ k: 'main', tipo: pf.principal, x: 0, y: -pm.h, w: pm.w, h: pm.h, etiqueta: integrante.nombre, rot }];
    let dentro = pm.w + dw; // hasta dónde llega lo suyo del lado que mira al centro
    let fuera = -dw; // y del lado de la orilla
    /** Agrega una imagen a un lado, a `hueco` m de lo que ya hay. */
    const alLado = (k: string, tipo: string, haciaDentro: boolean, hueco: number, y: (h: number) => number) => {
      const c = m(tipo);
      partes.push({ k, tipo, x: haciaDentro ? dentro + hueco : fuera - hueco - c.w, y: y(c.h), ...c });
      if (haciaDentro) dentro += hueco + c.w;
      else fuera -= hueco + c.w;
    };
    const enLaBase = (h: number) => -h;
    // El micrófono va al lado que mira al centro del escenario.
    if (pf.canta) alLado('mic', 'mic', true, 0.04, enLaBase);
    const nombre = cajaNombre(integrante.nombre, W);
    const wn = Math.max(pm.w, nombre.w);
    partes.push({ k: 'nombre', tipo: '', x: pm.w / 2 - wn / 2, y: 0, w: wn, h: nombre.h, visto: nombre.w });
    // El monitor de la batería va a un lado del kit; el de los demás, frente a ellos.
    if (pf.piso && pf.zona === 'bateria') alLado('mon', 'monitor', false, 0.1, enLaBase);
    else if (pf.piso) partes.push({ k: 'mon', tipo: 'monitor', x: pm.w / 2 - mon.w / 2, y: dh + nombre.h, w: mon.w, h: mon.h });
    if (pf.zona === 'frente' || pf.zona === 'electricas') {
      // Al frente y en los flancos, detrás de la persona: la toma y el amplificador, centrados con ella. La mesa, a un costado.
      const detras = [...(pf.toma ? ['toma'] : []), ...(pf.amp ? ['amplificador'] : [])].map((tipo) => ({ tipo, ...m(tipo) }));
      let x = pm.w / 2 - (detras.reduce((t, c) => t + c.w, 0) + 0.1 * (detras.length - 1)) / 2;
      for (const c of detras) {
        partes.push({ k: c.tipo === 'toma' ? 'toma' : 'amp', tipo: c.tipo, x, y: -pm.h - 0.15 - c.h, w: c.w, h: c.h });
        x += c.w + 0.1;
      }
      if (pf.laptop) alLado('laptop', 'mesa_laptop', false, 0.15, enLaBase);
    } else {
      // Atrás, en línea junto a la pared del fondo: el amplificador y la toma hacia el centro; la mesa, hacia la orilla.
      const alFondo = () => -pm.h - dh;
      if (pf.amp) alLado('amp', 'amplificador', true, 0.15, alFondo);
      if (pf.toma) alLado('toma', 'toma', true, 0.1, alFondo);
      if (pf.laptop) alLado('laptop', 'mesa_laptop', false, 0.15, alFondo);
    }
    if (lado === 'der') for (const p of partes) p.x = -p.x - p.w;
    const { x0, y0 } = extremos(partes);
    for (const p of partes) {
      p.x -= x0;
      p.y -= y0;
    }
    const mainP = partes[0];
    const { x1, y1 } = extremos(partes);
    return { integrante, pf, partes, w: x1, h: y1, base: -y0, main: { x: mainP.x, y: mainP.y, w: mainP.w, h: mainP.h } };
  };

  const deZona = (z: Zona, lado: Lado) => porZona(z).map(({ integrante, pf }) => armar(integrante, pf, lado));
  const bateria = deZona('bateria', 'izq');
  const percusion = deZona('percusion', 'der');
  const bajo = deZona('bajo', 'izq');
  const teclados = deZona('teclados', 'der');
  // Al frente: quien dirige al centro y las demás voces a sus lados, juntas.
  const frente = porZona('frente');
  const lider = frente.find((f) => f.pf.voz && f.pf.principal === 'guitarra_acustica') ?? frente.find((f) => f.pf.principal === 'mic') ?? frente[0];
  // Reparto parejo: primero las voces y luego quienes tocan, alternando derecha e izquierda con una sola cuenta,
  // para que cada lado quede con la misma cantidad de voces y de guitarras (o una de diferencia).
  const fila = lider ? [lider] : [];
  const demas = frente.filter((f) => f !== lider);
  [...demas.filter((f) => f.pf.principal === 'mic'), ...demas.filter((f) => f.pf.principal !== 'mic')].forEach((f, k) => {
    if (k % 2 === 0) fila.push(f);
    else fila.unshift(f);
  });
  const grupoDe = new Map(fila.map((f) => [f, armar(f.integrante, f.pf, 'centro')]));
  // Las guitarras eléctricas van a los flancos (paso 5): la fila del frente les deja su lugar, para que no caigan entre los micrófonos (D-140).
  const electricas = porZona('electricas').map(({ integrante, pf }, k) => {
    const lado: 'izq' | 'der' = k % 2 === 0 ? 'der' : 'izq';
    return { lado, g: armar(integrante, pf, lado) };
  });
  const flanco = { izq: 0, der: 0 };
  for (const { lado, g } of electricas) flanco[lado] += g.w + ENTRE;
  // Bajo la línea del frente caben el nombre más alto (uno largo ocupa dos renglones) y, si hay, el monitor de piso.
  const debajo = Math.max(ETQ, ...[...fila.map((f) => grupoDe.get(f)!), ...electricas.map((e) => e.g)].map((g) => g.h - g.base));
  const anchoFila = (f: typeof fila) => f.reduce((a, x) => a + grupoDe.get(x)!.w, 0) + HUECO_MIN * Math.max(0, f.length - 1);

  /** Lo que queda para la fila del frente en un escenario de `ancho` m: se aparta lo mismo de los dos lados, para que siga al centro (D-076, D-077). */
  const libreDe = (ancho: number) => Math.max(0, ancho - 2 * MARGEN - 2 * Math.max(flanco.izq, flanco.der));
  /** Dónde va cada quien de una fila del frente: centrada y juntos, de 25 a 70 cm entre uno y otro (D-076). */
  const xDeFila = (f: typeof fila, ancho: number) => {
    const suma = f.reduce((a, q) => a + grupoDe.get(q)!.w, 0);
    const hueco = f.length > 1 ? Math.max(HUECO_MIN, Math.min(HUECO_MAX, (libreDe(ancho) - suma) / (f.length - 1))) : 0;
    let x = Math.max(MARGEN, ancho / 2 - (suma + hueco * (f.length - 1)) / 2);
    return f.map((q) => {
      const g = grupoDe.get(q)!;
      const suX = x;
      x += g.w + hueco;
      return { g, x: suX };
    });
  };
  /**
   * Las líneas del frente en un escenario de `ancho` m, de adelante hacia atrás.
   * Si no caben en una línea, las voces de las orillas pasan a otra, detrás (D-076); y si esa tampoco alcanza, a otra más, como un coro (hasta 4).
   */
  const lineasDe = (ancho: number) => {
    const libre = libreDe(ancho);
    const lineas = [fila];
    for (let k = 0; k < lineas.length && k < LINEAS_MAX - 1; k++) {
      // De la primera línea salen las voces, nunca quien dirige ni quien toca; de las demás, todas menos una.
      const sale = (f: (typeof fila)[number]) => (k === 0 ? f !== lider && f.pf.principal === 'mic' : lineas[k].length > 1);
      const otra: typeof fila = [];
      let porDerecha = true;
      while (anchoFila(lineas[k]) > libre && lineas[k].some(sale)) {
        const quien = (porDerecha ? [...lineas[k]].reverse() : lineas[k]).find(sale)!;
        lineas[k] = lineas[k].filter((f) => f !== quien);
        if (porDerecha) otra.push(quien);
        else otra.unshift(quien);
        porDerecha = !porDerecha;
      }
      if (otra.length) lineas.push(otra);
    }
    return lineas.filter((l) => l.length);
  };
  /** Dónde va cada guitarra de los flancos: pegadas a su orilla, una junto a otra. */
  const xDeFlancos = (ancho: number) => {
    const carga = { izq: 0, der: 0 };
    return electricas.map(({ lado, g }) => {
      const x = lado === 'izq' ? MARGEN + carga.izq : ancho - MARGEN - carga.der - g.w;
      carga[lado] += g.w + ENTRE;
      return { g, lado, x };
    });
  };

  // --- El escenario que este plano necesita (D-148) ---
  const deAtras = [...bateria, ...bajo, ...percusion, ...teclados];
  const flancos = 2 * MARGEN + 2 * Math.max(flanco.izq, flanco.der);
  const pie = debajo + MARGEN; // de la línea del frente a la orilla del público
  const necesita = {
    /**
     * De ancho, lo que no se puede acomodar de otra forma: la línea de atrás completa; y al frente, entre los flancos,
     * quien dirige con quienes tocan, o la voz más ancha. Las demás voces, si no caben, pasan a otra línea.
     */
    ancho: Math.max(
      deAtras.length ? 2 * ESQUINA + deAtras.reduce((a, g) => a + g.w, 0) + ENTRE * (deAtras.length - 1) : 0,
      fila.length + electricas.length ? flancos + Math.max(0, anchoFila(lineasDe(0)[0] ?? []), ...fila.map((f) => grupoDe.get(f)!.w)) : 0,
    ),
    /** De fondo, en un escenario de `ancho` m: donde algo del frente queda delante de algo de atrás, caben los dos y un paso entre ellos. */
    fondoPara(ancho: number): number {
      const atras: { x0: number; x1: number; alto: number }[] = [];
      let x = ESQUINA;
      for (const [gs, dy] of [
        [bateria, 0],
        [bajo, ATRAS_BAJO],
      ] as const)
        for (const g of gs) {
          atras.push({ x0: x, x1: x + g.w, alto: MARGEN + dy + g.h });
          x += g.w + ENTRE;
        }
      x = ancho - ESQUINA;
      for (const [gs, dy] of [
        [percusion, 0],
        [teclados, ATRAS_TECLADOS],
      ] as const)
        for (const g of gs) {
          atras.push({ x0: x - g.w, x1: x, alto: MARGEN + dy + g.h });
          x -= g.w + ENTRE;
        }
      const frente = xDeFlancos(ancho).map(({ g, x }) => ({ x0: x, x1: x + g.w, alto: g.base + FLANCO_ATRAS + pie }));
      let sube = pie; // de la orilla del público a la línea que se está midiendo
      for (const linea of lineasDe(ancho)) {
        const puestos = xDeFila(linea, ancho);
        for (const { g, x } of puestos) frente.push({ x0: x, x1: x + g.w, alto: g.base + sube });
        sube += Math.max(...puestos.map(({ g }) => g.base)) + SEGUNDA_LINEA + debajo;
      }
      let fondo = Math.max(2 * MARGEN, ...atras.map((a) => a.alto + MARGEN), ...frente.map((f) => MARGEN + f.alto));
      for (const a of atras) for (const f of frente) if (a.x0 < f.x1 + PASILLO && f.x0 < a.x1 + PASILLO) fondo = Math.max(fondo, a.alto + PASILLO + f.alto);
      return fondo;
    },
  };
  return { bateria, percusion, bajo, teclados, debajo, lineasDe, xDeFila, xDeFlancos, necesita };
}

/**
 * Posiciones sugeridas como Memo arma un escenario (D-076, D-077), con el público abajo:
 * - atrás a la izquierda, la batería, con el bajo junto a ella; atrás a la derecha, la percusión, con los teclados junto a ella;
 * - al frente y al centro, quien dirige (voz con guitarra, o la primera voz); a sus lados, las voces y luego las guitarras,
 *   repartidas parejo: la misma cantidad a cada lado;
 * - a los flancos, las guitarras eléctricas, una a cada lado, con su amplificador detrás;
 * - el monitor de piso, frente a cada quien (el de la batería, a un lado del kit);
 * - nada se encima: si un lugar está ocupado, se busca el libre más cercano.
 * Todo va a escala real (D-069). La persona puede mover lo que quiera después.
 */
export function piezasSugeridas(min: Ministerio, ev: Evento): Pieza[] {
  const esc = escenarioPlot(min, ev);
  if (!esc) return [];
  const { ancho, fondo } = esc;
  const { W, H } = dimsPlot(min, ev);
  const plan = planear(min, ev, W, H);
  const { debajo } = plan;

  const piezas: Pieza[] = [];
  const L = ((W - ancho) / W) * 50;
  const T = Math.max(0, 92 - (fondo / H) * 100);
  /**
   * Lo que ya está fijo en el escenario cuenta como ocupado desde el principio (D-113):
   * lo que se movió a mano y lo que se agregó a mano. Así, si cambia el acomodo de alguien,
   * su grupo busca lugar alrededor de eso en vez de quedar encima. `clave`: qué pieza es; una pieza no se esquiva a sí misma,
   * pero sí a las demás cosas fijas de la misma persona (D-129: su toma movida a mano ya no le tapa el nombre).
   */
  const ocupado: (Caja & { clave?: string; fijo?: boolean; de?: string; vista?: Caja })[] = cajasPuestas(min, ev)
    .filter(({ el }) => el.movido || !el.clave)
    // Con su nombre debajo, para que nada lo tape.
    .flatMap(({ el, img, nombre }) => [
      { ...img, fijo: true, clave: el.clave },
      // El nombre de una pieza fija es el mismo que el de su grupo ("persona:nombre"), para que no se esquive a sí mismo.
      ...(nombre ? [{ ...nombre, fijo: true, clave: el.clave?.replace(/:([^:]+)$/, (_, k) => (k === 'main' ? ':nombre' : `:nombre_${k}`)) }] : []),
    ]);
  const cajasDe = (partes: Parte[], x: number, y: number): (Caja & { k: string })[] => partes.map((p) => ({ ...girada({ x: x + p.x, y: y + p.y, w: p.w, h: p.h }, p.rot), k: p.k }));
  /** ¿Esa caja fija es la misma pieza que se está colocando? (la misma clave "persona:pieza"). */
  const esLaMisma = (o: { clave?: string; fijo?: boolean }, c: { k: string }, dueno?: string) => !!o.fijo && !!dueno && o.clave === `${dueno}:${c.k}`;
  const cabe = (cajas: (Caja & { k: string })[], dueno?: string) =>
    cajas.every((c) => c.x >= 0 && c.y >= 0 && c.x + c.w <= ancho + 0.001 && c.y + c.h <= fondo + 0.001 && !ocupado.some((o) => !esLaMisma(o, c, dueno) && seEnciman(c, o)));

  /**
   * Pone un conjunto de imágenes lo más cerca posible de (x, y): prueba ese lugar y luego se va
   * alejando por las direcciones dadas hasta hallar uno libre. Si no hay, se queda donde cabe mejor.
   */
  const colocar = (integrante: Integrante, partes: Parte[], x: number, y: number, dirs: [number, number][]): { x: number; y: number } => {
    const candidatos: [number, number][] = [[0, 0]];
    for (let n = 1; n <= 30; n++) for (const [dx, dy] of dirs) candidatos.push([dx * n * PASO, dy * n * PASO]);
    for (let a = 0; a < dirs.length; a++)
      for (let b = a + 1; b < dirs.length; b++)
        for (let n = 1; n <= 12; n++) for (let k = 1; k <= 12; k++) candidatos.push([(dirs[a][0] * n + dirs[b][0] * k) * PASO, (dirs[a][1] * n + dirs[b][1] * k) * PASO]);
    candidatos.sort((p, q) => Math.abs(p[0]) + Math.abs(p[1]) - (Math.abs(q[0]) + Math.abs(q[1])));
    /** Lo que se ve de cada parte puesta en (x, y): del lugar apartado para el nombre, solo el nombre. */
    const vistasDe = (x: number, y: number): Caja[] =>
      cajasDe(partes, x, y).map((c, i) => {
        const v = partes[i].visto;
        return v && v < c.w ? { ...c, x: c.x + (c.w - v) / 2, w: v } : c;
      });
    const { x1: wG, y1: hG } = extremos(partes);
    let fx = Math.max(0, Math.min(ancho - wG, x));
    let fy = Math.max(0, Math.min(fondo - hG, y));
    let hallado = false;
    for (const [dx, dy] of candidatos)
      if (cabe(cajasDe(partes, x + dx, y + dy), integrante.id)) {
        fx = x + dx;
        fy = y + dy;
        hallado = true;
        break;
      }
    // D-113: si cerca no hay lugar, se busca en todo el escenario, del más cercano al más lejano;
    // y si de plano no cabe, donde se encime lo menos posible (nunca encima a ciegas).
    if (!hallado) {
      const lugares: [number, number][] = [];
      for (let gx = 0; gx <= Math.max(0, ancho - wG) + 0.001; gx += PASO / 2) for (let gy = 0; gy <= Math.max(0, fondo - hG) + 0.001; gy += PASO / 2) lugares.push([gx, gy]);
      lugares.sort((p, q) => Math.hypot(p[0] - x, p[1] - y) - Math.hypot(q[0] - x, q[1] - y));
      const libre = lugares.find(([gx, gy]) => cabe(cajasDe(partes, gx, gy), integrante.id));
      if (libre) [fx, fy] = libre;
      else {
        const choque = (gx: number, gy: number) =>
          cajasDe(partes, gx, gy).reduce(
            (t, c) =>
              t +
              ocupado
                .filter((o) => !esLaMisma(o, c, integrante.id))
                .reduce((u, o) => u + Math.max(0, Math.min(c.x + c.w, o.x + o.w) - Math.max(c.x, o.x)) * Math.max(0, Math.min(c.y + c.h, o.y + o.h) - Math.max(c.y, o.y)), 0),
            0,
          );
        let mejor = Infinity;
        for (const [gx, gy] of lugares) {
          const v = choque(gx, gy) + Math.hypot(gx - x, gy - y) * 0.001;
          if (v < mejor) {
            mejor = v;
            [fx, fy] = [gx, gy];
          }
        }
        // Al revisar una medida (D-148): si queda muy encima de algo de otra persona (10 cm; `malPuesto` marca desde 3), ahí no cabe,
        // y ya no se arma lo demás. Es solo para no tardar: lo dudoso lo decide `malPuesto` al final, con el plano entero.
        if (soloSiCabe && vistasDe(fx, fy).some((c) => ocupado.some((o) => o.de !== integrante.id && seEnciman(c, o.vista ?? o, -0.1)))) throw NO_CUPO;
      }
    }
    const vistas = vistasDe(fx, fy);
    ocupado.push(...cajasDe(partes, fx, fy).map((c, i) => ({ ...c, de: integrante.id, vista: vistas[i] })));
    for (const p of partes)
      if (p.tipo) {
        const sp0 = specDe(p.tipo, p.imagen, W, H);
        const sp = { w: sp0.w * (p.escala ?? 1), h: sp0.h * (p.escala ?? 1) };
        // Nada sale del lienzo, medido como de verdad queda: girada, una imagen asoma más (o menos) que su caja sin girar (D-114).
        const real = girada({ x: 0, y: 0, w: (sp.w * W) / 100, h: (sp.h * H) / 100 }, p.rot);
        const ex = (-real.x / W) * 100; // % que la imagen girada sobresale de su caja a cada lado (negativo si se mete)
        const ey = (-real.y / H) * 100;
        piezas.push({
          clave: `${integrante.id}:${p.k}`,
          tipo: p.tipo,
          etiqueta: p.etiqueta ?? '',
          integranteId: integrante.id,
          x: clamp(L + ((fx + p.x) / W) * 100, ex, 100 - sp.w - ex),
          y: clamp(T + ((fy + p.y) / H) * 100, ey, 92 - sp.h - ey),
          rot: p.rot,
          imagen: p.imagen,
          voltear: p.voltear,
          escala: p.escala,
          firma: p.firma,
        });
      }
    return { x: fx, y: fy };
  };

  const IZQ: [number, number] = [-1, 0];
  const DER: [number, number] = [1, 0];
  const FONDO: [number, number] = [0, -1];
  const FRENTE: [number, number] = [0, 1];
  const poner = (g: Grupo, x: number, y: number, dirs: [number, number][]) => colocar(g.integrante, g.partes, x, y, dirs);

  // 1. Atrás a la izquierda: la batería. Atrás a la derecha: la percusión.
  let atrasIzq = ESQUINA; // hasta dónde está ocupada la línea de atrás, viniendo desde la izquierda
  let atrasDer = ancho - ESQUINA; // y viniendo desde la derecha
  for (const g of plan.bateria) {
    atrasIzq = poner(g, atrasIzq, MARGEN, [DER, FRENTE]).x + g.w + ENTRE;
  }
  for (const g of plan.percusion) {
    atrasDer = poner(g, atrasDer - g.w, MARGEN, [IZQ, FRENTE]).x - ENTRE;
  }

  // 2. Al frente: quien dirige al centro y las demás voces a sus lados, juntas (los grupos ya vienen armados).
  const lineaFrente = fondo - MARGEN - debajo; // donde quedan las bases de los micrófonos del frente
  let linea = lineaFrente;
  for (const f of plan.lineasDe(ancho)) {
    let tope = linea;
    for (const { g, x } of plan.xDeFila(f, ancho)) {
      poner(g, x, linea - g.base, [FONDO, IZQ, DER]);
      tope = Math.min(tope, linea - g.base);
    }
    linea = tope - SEGUNDA_LINEA - debajo;
  }

  // 3. El bajo, atrás junto a la batería (la sección rítmica junta), hacia el centro.
  for (const g of plan.bajo) {
    atrasIzq = poner(g, atrasIzq, MARGEN + ATRAS_BAJO, [DER, FRENTE]).x + g.w + ENTRE;
  }
  // 4. Los teclados, atrás junto a la percusión, girados hacia el centro.
  for (const g of plan.teclados) {
    atrasDer = poner(g, atrasDer - g.w, MARGEN + ATRAS_TECLADOS, [IZQ, FRENTE]).x - ENTRE;
  }
  // 5. Las guitarras eléctricas, a los flancos y un poco atrás de las voces: una a la derecha, una a la izquierda…
  for (const { g, lado, x } of plan.xDeFlancos(ancho)) {
    // Si su lugar está ocupado, primero un poco hacia el público: irse hacia atrás la dejaría detrás de la batería.
    poner(g, x, lineaFrente - FLANCO_ATRAS - g.base, [FRENTE, FONDO, lado === 'izq' ? DER : IZQ]);
  }

  return piezas;
}

const clamp = (v: number, a: number, b: number) => Math.round(Math.max(a, Math.min(b, v)) * 10) / 10;

/**
 * Las imágenes cambiaron de tamaño (D-140, D-141). Lo que alguien acomodó a mano se queda como se veía antes de D-140:
 * cada dibujo del mismo tamaño y en el mismo lugar. Para eso la imagen guarda un tamaño propio (`escala`), que puede
 * salirse de 40–400 % (D-111); "tamaño real" la regresa a su medida de verdad. `de`: con qué medidas están puestos hoy.
 */
export function conservarVista(elementos: ElementoPlot[], { W, H }: { W: number; H: number }, de: Medidas = 'antes'): void {
  for (const e of elementos) {
    if (e.tipo === 'texto') continue;
    const k = e.escala ?? 1;
    const a = specDe(e.tipo, e.imagen, W, H, 'antes');
    const n = specDe(e.tipo, e.imagen, W, H);
    // Su caja de antes de D-140. Si D-140 ya la recolocó (base y centro en su lugar), se deshace ese paso.
    const v = de === 'v1' ? specDe(e.tipo, e.imagen, W, H, 'v1') : a;
    const x = e.x - (k * (a.w - v.w)) / 2;
    const y = e.y - k * (a.h - v.h);
    const d = dibujoAntes(a);
    const k2 = (k * a.w * d.w) / n.w;
    // Si el dibujo casi no cambió (menos de 4 %), se queda en su tamaño real: no vale la pena un tamaño propio.
    if (Math.abs(k2 - 1) < 0.04) delete e.escala;
    else e.escala = Math.round(k2 * 100) / 100;
    // El centro del dibujo, en metros desde el centro de su caja; el giro y el volteo iban alrededor de ese centro.
    const dx = ((k * a.w * (d.x + d.w / 2 - 0.5)) / 100) * W * (e.voltear ? -1 : 1);
    const dy = ((k * a.h * (d.y + d.h / 2 - 0.5)) / 100) * H;
    const g = ((e.rot ?? 0) * Math.PI) / 180;
    const cx = x + (k * a.w) / 2 + ((dx * Math.cos(g) - dy * Math.sin(g)) / W) * 100;
    const cy = y + (k * a.h) / 2 + ((dx * Math.sin(g) + dy * Math.cos(g)) / H) * 100;
    e.x = Math.round((cx - ((e.escala ?? 1) * n.w) / 2) * 10) / 10;
    e.y = Math.round((cy - ((e.escala ?? 1) * n.h) / 2) * 10) / 10;
  }
}

/** D-142: cada imagen a su medida de verdad, desde su centro (lo mismo que "Volver al tamaño real"). Giro y volteo se quedan. */
export function aTamanoReal(elementos: ElementoPlot[], { W, H }: { W: number; H: number }): void {
  for (const e of elementos) {
    if (e.tipo === 'texto' || e.escala === undefined) continue;
    const antes = specEl(e, W, H);
    delete e.escala;
    const s = specEl(e, W, H);
    e.x = clamp(e.x + (antes.w - s.w) / 2, 0, Math.max(0, 100 - s.w));
    e.y = clamp(e.y + (antes.h - s.h) / 2, 0, Math.max(0, 92 - s.h));
  }
}

/**
 * D-143 (`v2`), D-144 (`v3`): los pedestales altos y la antena pasaron de su altura a lo que ocupan en el piso. Lo puesto a mano toma la medida nueva
 * y se queda centrado donde estaba; lo emitido se queda del tamaño con que salió (D-075), sin moverse.
 */
export function recentrar(elementos: ElementoPlot[], { W, H }: { W: number; H: number }, emitido = false, de: 'v2' | 'v3' = 'v2'): void {
  for (const e of elementos) {
    if (e.tipo === 'texto') continue;
    const antes = specEl(e, W, H, de);
    const hoy = specEl(e, W, H);
    if (antes.w === hoy.w && antes.h === hoy.h) continue;
    if (emitido) {
      e.escala = Math.round((e.escala ?? 1) * (antes.h / hoy.h) * 100) / 100;
      continue;
    }
    e.x = clamp(e.x + (antes.w - hoy.w) / 2, 0, Math.max(0, 100 - hoy.w));
    e.y = clamp(e.y + (antes.h - hoy.h) / 2, 0, Math.max(0, 92 - hoy.h));
  }
}

/**
 * Una sola vez (store.ts): pasa acomodos, plots y versiones emitidas de un ministerio a las medidas de hoy (D-140, D-141).
 * `de`: con qué medidas están los datos. Lo hecho a mano (acomodos de las fichas, lo agregado o movido a mano, lo que
 * viene de un acomodo) y las versiones emitidas (D-075) se conservan como se veían; lo que acomoda la app y nadie
 * movió se vuelve a armar a tamaño real.
 * Con `'real'` (D-142, Memo: "Todo a tamaño real") lo hecho a mano pasa a su medida de verdad; las versiones emitidas no.
 * Con `'v2'` (D-143, pedestales) o `'v3'` (D-144, antena) lo hecho a mano toma la medida nueva, centrado donde estaba; lo emitido se ve igual.
 */
export function migrarTamanos(m: Ministerio, de: 'antes' | 'v1' | 'real' | 'v2' | 'v3' = 'antes'): void {
  const pasar = (els: ElementoPlot[], dims: { W: number; H: number }, emitido = false) =>
    de === 'real' ? aTamanoReal(els, dims) : de === 'v2' || de === 'v3' ? recentrar(els, dims, emitido, de) : conservarVista(els, dims, de);
  // Pasar un acomodo le cambia la firma, pero la persona no lo cambió: lo movido a mano en el evento se queda (D-114).
  const acomodos = (integrantes: Integrante[], emitido = false) => {
    const firmas = new Map<string, string>();
    for (const i of integrantes)
      for (const a of [i.acomodo, ...Object.values(i.acomodos ?? {})]) {
        if (!a?.escenario) continue;
        const vieja = firmaDe(a);
        pasar(a.elementos, lienzo(a.escenario.ancho, a.escenario.fondo), emitido);
        firmas.set(vieja, firmaDe(a));
      }
    return firmas;
  };
  const plot = (min: Ministerio, e: Evento, firmas: Map<string, string>, emitido = false) => {
    // Lo de la app que nadie movió no se toca aquí: `sincronizarPlot` lo vuelve a poner en su lugar.
    const aMano = (el: ElementoPlot) => emitido || !el.clave || !!el.movido || !!el.firmaAcomodo;
    pasar(e.plot.filter(aMano), dimsPlot(min, e), emitido);
    for (const el of e.plot) if (el.firmaAcomodo) el.firmaAcomodo = firmas.get(el.firmaAcomodo) ?? el.firmaAcomodo;
  };
  const vivas = acomodos(m.integrantes);
  for (const e of m.eventos) {
    for (const v of de === 'real' ? [] : (e.versiones ?? [])) {
      // Lo emitido lleva sus propias firmas: con 'v2' y 'v3' su acomodo no queda igual que el de hoy.
      const suyas = v.ministerio ? new Map([...vivas, ...acomodos(v.ministerio.integrantes, true)]) : vivas;
      plot(v.ministerio ? { ...v.ministerio, id: m.id, eventos: [] } : m, v.evento, suyas, true);
    }
    plot(m, e, vivas);
    if (plotAutomatico(e)) sincronizarPlot(m, e);
  }
}

/** ¿Este plot lo lleva la app? Vacío, o con algo armado por ella. Un plot viejo hecho a mano no se toca solo. */
export const plotAutomatico = (ev: Evento) => ev.plot.length === 0 || ev.plot.some((e) => e.clave);

/**
 * Sincroniza el plot con el roster del evento:
 * - agrega lo que falta de quien va (en su posición sugerida);
 * - quita lo armado por la app para quien ya no va o ya no lo necesita;
 * - respeta posiciones movidas a mano, lo agregado a mano y lo que se quitó a mano (plotOmitidos).
 * `desdeCero` borra todo y lo vuelve a armar.
 */
export function sincronizarPlot(min: Ministerio, ev: Evento, desdeCero = false): void {
  if (desdeCero) {
    ev.plot = [];
    ev.plotOmitidos = [];
  }
  const omitidos = new Set(ev.plotOmitidos ?? []);
  const sugeridas = piezasSugeridas(min, ev).filter((p) => !omitidos.has(p.clave));
  const actuales = new Map(ev.plot.filter((e) => e.clave).map((e) => [e.clave!, e]));
  const nuevas: ElementoPlot[] = [];
  for (const p of sugeridas) {
    const ya = actuales.get(p.clave);
    if (ya) {
      ya.tipo = p.tipo; // si cambió la forma de tocar (ej. acústica → octapad), cambia la imagen en su lugar
      if (p.etiqueta) ya.etiqueta = p.etiqueta;
      if (p.firma !== undefined) {
        // Viene del acomodo de su ficha (D-086, D-114): imagen, volteo, giro y tamaño tal cual, también si se quitaron.
        // Si su acomodo cambió desde que se puso, manda el acomodo nuevo aunque en el evento se haya movido a mano.
        if (ya.firmaAcomodo !== p.firma) {
          delete ya.movido;
          ya.firmaAcomodo = p.firma;
        }
        for (const k of ['imagen', 'voltear', 'escala'] as const) {
          if (p[k] === undefined || p[k] === false) delete ya[k];
          else (ya as unknown as Record<string, unknown>)[k] = p[k];
        }
      } else {
        // Ya no viene de un acomodo (se borró): lo que puso el acomodo se quita; lo movido a mano en el evento se respeta.
        if (ya.firmaAcomodo) {
          delete ya.firmaAcomodo;
          delete ya.escala;
        }
        if (p.imagen !== undefined) ya.imagen = p.imagen;
        if (p.voltear !== undefined) ya.voltear = p.voltear;
      }
      // Lo que no se ha movido a mano se reacomoda con el roster nuevo; lo movido se respeta.
      if (!ya.movido) {
        ya.x = p.x;
        ya.y = p.y;
        if (p.rot === undefined) delete ya.rot;
        else ya.rot = p.rot;
      }
      actuales.delete(p.clave);
    } else {
      // El id sale de su clave para que sea el mismo cada vez que se arma (D-118): así, en la ficha, lo que se arrastra
      // antes de guardar el acomodo es la misma imagen que se guarda, y no se pierde el primer movimiento.
      const fijo = `el_${p.clave}`;
      const id = ev.plot.some((e) => e.id === fijo) || nuevas.some((e) => e.id === fijo) ? uid('el') : fijo;
      const el: ElementoPlot = { id, tipo: p.tipo, etiqueta: p.etiqueta, x: p.x, y: p.y, integranteId: p.integranteId, clave: p.clave };
      if (p.rot !== undefined) el.rot = p.rot;
      if (p.imagen !== undefined) el.imagen = p.imagen;
      if (p.voltear) el.voltear = true;
      if (p.escala !== undefined) el.escala = p.escala;
      if (p.firma !== undefined) el.firmaAcomodo = p.firma;
      nuevas.push(el);
    }
  }
  const sobran = new Set(actuales.keys());
  ev.plot = [...ev.plot.filter((e) => !(e.clave && sobran.has(e.clave))), ...nuevas];
}
