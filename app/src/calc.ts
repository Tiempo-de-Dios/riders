// Todo lo que se calcula y NUNCA se escribe a mano (modelo de datos, sección "Lo que NO se guarda").
import { BACKLINE, FAMILIA_NOMBRE, GENERICOS, NECESIDADES, nombreParte, PARTES, tx } from './catalog';
import type {
  Canal,
  Clausula,
  CondicionClausula,
  Evento,
  Integrante,
  Lang,
  MiembroEquipo,
  Ministerio,
  Necesidad,
  Parte,
  Participacion,
  PedidoExtra,
  TipoNecesidad,
  TipoParte,
  Variante,
} from './model';
import { FAMILIAS } from './model';
import { plural } from './i18n';

export interface CanalEnEvento {
  integrante: Integrante;
  parte: Parte;
  variante: Variante;
  canal: Canal;
  /** Su participación en el evento (los canales de producción no tienen). */
  part?: Participacion;
}

export interface FilaInput {
  numero: number;
  canal: string;
  persona: string;
  familia: string;
  conexion: string;
  base?: string;
  preferido?: string;
  alternativas?: string[];
  phantom?: boolean;
  notas: string;
  /** El lugar pone este micrófono o caja: solo entonces tienen sentido las alternativas (D-064). */
  loPoneLugar: boolean;
  /** Quién pone el micrófono o la caja de este canal (D-079). Las líneas no llevan. */
  quienPone?: 'ministerio' | 'lugar';
}

export interface Mezcla {
  numero: number;
  persona: string;
  tipo: 'inear' | 'piso';
  propio: boolean;
  salidas: number;
  contenido: string;
}

export interface Pedido {
  nombre: string;
  cantidad: number;
}

export interface Conteos {
  entradas: number;
  microfonos: number;
  cajas: number;
  salidas: number;
  mezclas: number;
}

export function varianteElegida(parte: Parte, p: Participacion | undefined): Variante | undefined {
  if (!parte.variantes.length) return undefined;
  const id = p?.variantes[parte.id];
  return parte.variantes.find((v) => v.id === id) ?? parte.variantes[0];
}

/** Quiénes van, en el orden de la lista de Integrantes (D-125), no en el orden en que se agregaron al evento. */
export function quienesVan(min: Ministerio, ev: Evento): { integrante: Integrante; part: Participacion }[] {
  const out: { integrante: Integrante; part: Participacion }[] = [];
  for (const integrante of min.integrantes) {
    const part = ev.participaciones.find((p) => p.integranteId === integrante.id);
    if (part) out.push({ integrante, part });
  }
  return out;
}

const SIN_INSTRUMENTO: TipoParte[] = ['voz', 'click', 'comunicacion', 'pistas'];

/** ¿Canta y además toca un instrumento? Entonces hay que saber si es cantante o músico que también canta (D-125). */
export const cantaYToca = (i: Integrante) => i.partes.some((p) => p.tipo === 'voz') && i.partes.some((p) => !SIN_INSTRUMENTO.includes(p.tipo));

/**
 * ¿Va con los cantantes? (D-125). La voz manda sobre el instrumento: quien canta es cantante,
 * salvo que en su ficha se marque "Músico que también canta" (coros, arreglos vocales).
 */
export function esCantante(i: Integrante): boolean {
  if (!i.partes.some((p) => p.tipo === 'voz')) return false;
  return i.esCantante ?? true;
}

/** Canales que pertenecen al evento y no a un músico: talkbacks de FOH/MON y Program (D-063 B). */
function canalesDeProduccion(ev: Evento, lang: Lang): CanalEnEvento[] {
  const a = ev.avanzado ?? {};
  const integrante: Integrante = { id: '__produccion', nombre: lang === 'es' ? 'Producción' : 'Production', partes: [] };
  const parte: Parte = { id: '__p', tipo: 'comunicacion', variantes: [] };
  const variante: Variante = { id: '__v', nombre: '', canales: [], necesidades: [] };
  const mk = (id: string, nombre: string, generico: string, ancho: 'mono' | 'estereo'): CanalEnEvento => ({
    integrante,
    parte,
    variante,
    canal: {
      id,
      nombre,
      ancho,
      conexion: generico === 'mic_talkback' ? 'mic' : 'linea',
      familia: 'comunicacion',
      generico,
      preferido: GENERICOS[generico].preferido,
      alternativas: [...GENERICOS[generico].alternativas],
      soloInEar: true,
    },
  });
  const out: CanalEnEvento[] = [];
  // Micrófonos de palabra (D-087): solo si llevamos la consola y decidimos conectarlos nosotros. Van a la sala, no son solo de in-ear.
  const pal = ev.palabra;
  if (pal && pal.cantidad > 0 && ev.quienPone.consola === 'ministerio') {
    const mc: Integrante = { id: '__palabra', nombre: lang === 'es' ? 'Palabra' : 'Speech', partes: [] };
    const g = pal.inalambricos ? 'mic_voz_inalambrico' : 'mic_voz';
    for (let k = 1; k <= pal.cantidad; k++)
      out.push({
        integrante: mc,
        parte,
        variante,
        canal: {
          id: `__mc${k}`,
          nombre: `MC ${k}`,
          ancho: 'mono',
          conexion: 'mic',
          familia: 'palabra',
          generico: g,
          preferido: GENERICOS[g].preferido,
          alternativas: [...GENERICOS[g].alternativas],
          base: pal.inalambricos ? undefined : lang === 'es' ? 'Con brazo' : 'Boom',
        },
      });
  }
  // Canales de reserva (D-095): entradas físicas libres antes del click, como en Live Planner.
  for (let k = 1; k <= (a.canalesSpare ?? 0); k++) {
    const c = mk(`__spare${k}`, `Spare ${k}`, 'linea', 'mono');
    c.canal = { ...c.canal, soloInEar: undefined, familia: 'pistas', notas: lang === 'es' ? 'Reserva, sin conectar' : 'Spare, not connected' };
    out.push(c);
  }
  if (a.talkbackFOH) out.push(mk('__tbfoh', lang === 'es' ? 'Talkback FOH' : 'FOH talkback', 'mic_talkback', 'mono'));
  if (a.talkbackMON) out.push(mk('__tbmon', lang === 'es' ? 'Talkback MON' : 'MON talkback', 'mic_talkback', 'mono'));
  if (a.program) out.push(mk('__prog', 'Program', 'linea_program', 'estereo'));
  return out;
}

export function canalesDelEvento(min: Ministerio, ev: Evento, lang: Lang = 'es'): CanalEnEvento[] {
  const out: CanalEnEvento[] = [];
  for (const { integrante, part } of quienesVan(min, ev)) {
    for (const parte of integrante.partes) {
      const variante = varianteElegida(parte, part);
      if (!variante) continue;
      for (const canal of variante.canales) out.push({ integrante, parte, variante, canal, part });
    }
  }
  out.push(...canalesDeProduccion(ev, lang));
  // Orden fijo por familias (D-053); dentro de la familia, el orden del roster.
  // La cola sigue a Live Planner (D-086): voces → palabra → comunicación de cada quien (quien dirige primero)
  // → pistas → click → talkbacks de FOH y MON → program.
  const orden = (c: CanalEnEvento) => {
    const f = c.canal.familia;
    if (c.integrante.id === '__produccion') return c.canal.id.startsWith('__spare') ? 55 : c.canal.generico === 'linea_program' ? 101 : 100;
    if (f === 'comunicacion') return c.integrante.rol?.md ? 50 : 51;
    if (f === 'pistas') return c.canal.generico === 'click' ? 61 : 60;
    return FAMILIAS.indexOf(f);
  };
  // Dentro de las voces, primero las de los cantantes y después los coros de los músicos que también cantan (D-126).
  const coro = (c: CanalEnEvento) => (c.canal.familia === 'voces' && !esCantante(c.integrante) ? 1 : 0);
  return out
    .map((c, i) => ({ c, i }))
    .sort((a, b) => orden(a.c) - orden(b.c) || coro(a.c) - coro(b.c) || a.i - b.i)
    .map((x) => x.c);
}

const n = (c: Canal) => (c.ancho === 'estereo' ? 2 : 1);

/**
 * ¿El lugar pone el micrófono o la caja de este canal? (D-079)
 * Manda, en este orden: la excepción del canal, lo que la persona lleva suyo en este evento (D-092) y "quién pone qué" del evento.
 * Las líneas (modeladores) no se piden: salen por cable directo. El click va por caja directa (D-098).
 */
export function loPoneElLugar(c: CanalEnEvento, ev: Evento): boolean {
  if (c.canal.loPone) return c.canal.loPone === 'lugar';
  if (c.canal.conexion === 'mic') return !c.part?.llevaSuyo?.microfono && ev.quienPone.microfonos === 'lugar';
  if (c.canal.conexion === 'di') return !c.part?.llevaSuyo?.cajas && ev.quienPone.cajas === 'lugar';
  return false;
}

/**
 * Cómo se escucha alguien al entrar a un evento (D-080): siempre se decide en el evento.
 * Si el evento dice "todos igual", eso; si no, lo mismo que el primero que ya va, para que solo ajustes al distinto.
 */
export function monitoreoInicial(min: Ministerio, ev: Evento): Participacion['monitoreo'] {
  if (ev.monitoreoSinElegir) return 'ninguno';
  if (ev.monitoreoTodos !== undefined) return ev.monitoreoTodos;
  // "El primero que ya va" es el primero de la lista de Integrantes (D-125), como se ve en Quién va y en el rider.
  return quienesVan(min, ev)[0]?.part.monitoreo ?? 'piso';
}

const esInEar = (m: Participacion['monitoreo']) => m === 'inear_propio' || m === 'inear_lugar';

export function conteos(min: Ministerio, ev: Evento): Conteos {
  const canales = canalesDelEvento(min, ev);
  const mezclas = calcularMezclas(min, ev, 'es');
  return {
    entradas: canales.reduce((s, c) => s + n(c.canal), 0),
    microfonos: canales.filter((c) => c.canal.conexion === 'mic').reduce((s, c) => s + n(c.canal), 0),
    cajas: canales.filter((c) => c.canal.conexion === 'di').reduce((s, c) => s + n(c.canal), 0),
    salidas: ev.quienPone.consola === 'lugar' ? mezclas.reduce((s, m) => s + m.salidas, 0) + salidasExtra(ev, 'es').reduce((s, x) => s + x.salidas, 0) : 0,
    mezclas: mezclas.length,
  };
}

export function inputList(min: Ministerio, ev: Evento, lang: Lang): FilaInput[] {
  const filas: FilaInput[] = [];
  let numero = 1;
  for (const c of canalesDelEvento(min, ev, lang)) {
    const lados = c.canal.ancho === 'estereo' ? [' L', ' R'] : [''];
    for (const lado of lados) {
      const g = GENERICOS[c.canal.generico];
      const notas: string[] = [];
      if (c.canal.soloInEar) notas.push(lang === 'es' ? 'Solo a in-ear. Nunca a la sala.' : 'In-ears only. Never to the room.');
      if (c.canal.notas) notas.push(c.canal.notas);
      filas.push({
        numero: numero++,
        canal: c.canal.nombre + lado,
        persona: c.integrante.nombre,
        familia: tx(FAMILIA_NOMBRE[c.canal.familia], lang),
        conexion: g ? tx(g.nombre, lang) : c.canal.generico,
        base: c.canal.base,
        preferido: c.canal.preferido,
        alternativas: c.canal.alternativas,
        phantom: c.canal.phantom,
        notas: notas.join(' '),
        loPoneLugar: loPoneElLugar(c, ev),
        quienPone: loPoneElLugar(c, ev) ? 'lugar' : c.canal.conexion === 'linea' && !c.canal.loPone ? undefined : 'ministerio',
      });
    }
  }
  return filas;
}

export function calcularMezclas(min: Ministerio, ev: Evento, lang: Lang): Mezcla[] {
  const hayClick = canalesDelEvento(min, ev).some((c) => c.canal.generico === 'click');
  const program = !!ev.avanzado?.program;
  const mezclas: Mezcla[] = [];
  let numero = 1;
  // Una mezcla por PERSONA, no por rol. Primero los músicos (también quien canta coros o arreglos), luego los cantantes
  // y al final las voces invitadas; dentro de cada grupo, el orden de la lista de Integrantes (D-086, D-125).
  const grupo = (i: Integrante) => (!esCantante(i) ? 1 : i.invitado ? 3 : 2);
  const ordenados = quienesVan(min, ev)
    .map((v, k) => ({ v, k }))
    .sort((a, b) => grupo(a.v.integrante) - grupo(b.v.integrante) || a.k - b.k)
    .map((x) => x.v);
  for (const { integrante, part } of ordenados) {
    if (part.monitoreo === 'ninguno') continue;
    const inear = esInEar(part.monitoreo);
    const propios = integrante.partes.map((p) => nombreParte(p, lang)).join(', ');
    const contenido =
      lang === 'es'
        ? `Sus canales (${propios}) al centro, y la banda con la imagen de la sala${inear && hayClick ? '; click' : ''}${inear && program ? '; program' : ''}`
        : `Their own channels (${propios}) centered, band as in the room${inear && hayClick ? '; click' : ''}${inear && program ? '; program' : ''}`;
    mezclas.push({
      numero: numero++,
      persona: integrante.nombre,
      tipo: inear ? 'inear' : 'piso',
      propio: part.monitoreo === 'inear_propio',
      salidas: inear ? 2 : 1,
      contenido,
    });
  }
  // La mezcla de reserva va con la consola del lugar (D-064), o con la nuestra si el evento lista todas las salidas (D-095, opcional).
  const spare = ev.quienPone.consola === 'lugar' || ev.avanzado?.salidasTodas ? (ev.avanzado?.mezclasSpare ?? 0) : 0;
  for (let i = 1; i <= spare; i++)
    mezclas.push({
      numero: numero++,
      persona: `Spare ${i}`,
      tipo: 'inear',
      propio: false,
      salidas: 2,
      contenido: lang === 'es' ? 'Reserva para invitados, voces extra o traductores' : 'Reserve for guests, extra vocals or translators',
    });
  return mezclas;
}

export interface SalidaExtra {
  nombre: string;
  salidas: number;
  nota: string;
}

/** Salidas que no son mezclas de monitoreo (D-063 E). */
export function salidasExtra(ev: Evento, lang: Lang): SalidaExtra[] {
  // Las salidas son de la consola: si la pone el ministerio, no se describen (D-064).
  if (ev.quienPone.consola !== 'lugar') return [];
  const a = ev.avanzado ?? {};
  const es = lang === 'es';
  const out: SalidaExtra[] = [];
  // Main L/R siempre va (D-086), como en Live Planner.
  out.push({ nombre: 'Main L/R', salidas: 2, nota: es ? 'Sistema principal' : 'Main system' });
  if (a.salidaSidefills) out.push({ nombre: 'Sidefills L/R', salidas: 2, nota: es ? 'Refuerzo lateral y respaldo si falla un in-ear' : 'Side fill and backup if an in-ear fails' });
  if (a.salidaProgram) out.push({ nombre: 'Program L/R', salidas: 2, nota: es ? 'Mezcla del evento para grabación o transmisión' : 'Event mix for recording or streaming' });
  if (a.colchon)
    out.push({
      nombre: es ? 'Salidas físicas de reserva' : 'Spare physical outputs',
      salidas: a.colchon,
      nota: es ? 'Disponibles en el stagebox, sin ruteo fijo' : 'Available on the stagebox, no fixed routing',
    });
  return out;
}

export interface FilaSalida {
  numero: number;
  salida: string;
  para: string;
  nota: string;
}

/**
 * Output list completo, un renglón por salida física (D-086, D-095), como Live Planner:
 * Main L/R, fills, Program L/R y luego cada mezcla (in-ear en dos renglones, L y R).
 * Con la consola del lugar va todo. Con la nuestra, solo lo que va al equipo del lugar, salvo que el evento pida
 * listar todas las mezclas (opcional, D-095); entonces cada renglón dice que sale de nuestra consola.
 */
export function outputList(min: Ministerio, ev: Evento, lang: Lang): { filas: FilaSalida[]; reserva: number } {
  const es = lang === 'es';
  const qp = ev.quienPone;
  const a = ev.avanzado ?? {};
  const consolaLugar = qp.consola === 'lugar';
  const filas: FilaSalida[] = [];
  const add = (salida: string, para: string, nota = '') => filas.push({ numero: filas.length + 1, salida, para, nota });
  const desdeNuestra = !consolaLugar ? (es ? 'Desde nuestra consola.' : 'From our console.') : '';
  if (consolaLugar || qp.pa === 'lugar') {
    const sistema = es ? 'Sistema principal (PA)' : 'Main system (PA)';
    add('Main L', sistema, desdeNuestra);
    add('Main R', sistema, desdeNuestra);
    if (a.salidaSidefills) {
      const sf = es ? 'Sidefills: refuerzo lateral y respaldo si falla un in-ear' : 'Sidefills: side fill and backup if an in-ear fails';
      add('Sidefill L', sf, desdeNuestra);
      add('Sidefill R', sf, desdeNuestra);
    }
  }
  if (a.salidaProgram) {
    const pr = es ? 'Program: la mezcla del evento para grabación o transmisión' : 'Program: event mix for recording or streaming';
    add('Program L', pr, desdeNuestra);
    add('Program R', pr, desdeNuestra);
  }
  for (const m of calcularMezclas(min, ev, lang)) {
    const delLugar = consolaLugar || a.salidasTodas || (m.tipo === 'inear' && !m.propio) || (m.tipo === 'piso' && qp.pa === 'lugar');
    if (!delLugar) continue;
    const nota = [desdeNuestra, m.contenido].filter(Boolean).join(' ');
    if (m.tipo === 'inear') {
      const para = `${m.persona} · ${m.propio ? (es ? 'in-ear propio' : 'own in-ear') : es ? 'in-ear del lugar' : 'venue in-ear'}`;
      add(`In-ear ${m.persona} L`, para, nota);
      add(`In-ear ${m.persona} R`, para, desdeNuestra);
    } else add(es ? `Monitor ${m.persona}` : `Wedge ${m.persona}`, `${m.persona} · ${es ? 'monitor de piso' : 'floor wedge'}`, nota);
  }
  return { filas, reserva: consolaLugar ? (a.colchon ?? 0) : 0 };
}

/**
 * Equipos inalámbricos que pone el proveedor y por eso coordina sus frecuencias (D-062).
 * Lo nuestro no cuenta (D-104): si llevamos los in-ears o los micrófonos, no se le pide coordinarlos.
 */
/**
 * In-ears de reserva que se le piden al lugar (D-121): solo si la consola es del lugar y se marcó en el evento
 * que la reserva lleva su sistema. No siempre hace falta, así que no se pide por omisión.
 */
export const inearReserva = (ev: Evento): number => (ev.quienPone.consola === 'lugar' && ev.avanzado?.spareInear ? (ev.avanzado.mezclasSpare ?? 0) : 0);

export function equiposInalambricos(min: Ministerio, ev: Evento): number {
  // Con la misma regla que pide el micrófono, incluida la excepción por canal (D-119).
  const mics = canalesDelEvento(min, ev).filter((c) => c.canal.generico === 'mic_voz_inalambrico' && loPoneElLugar(c, ev)).length;
  const inear = quienesVan(min, ev).filter((v) => v.part.monitoreo === 'inear_lugar').length;
  return mics + inear + inearReserva(ev);
}

/** ¿Hay un proveedor o lugar que ponga algo de sonido? Si el ministerio lleva todo, no se le pide nada a nadie (D-064). */
export function hayProveedor(min: Ministerio, ev: Evento): boolean {
  const qp = ev.quienPone;
  return qp.pa === 'lugar' || qp.consola === 'lugar' || qp.microfonos === 'lugar' || quienesVan(min, ev).some((v) => v.part.monitoreo === 'inear_lugar');
}

/** Requerimientos que se calculan solos (D-062, D-063 E). */
export function requerimientosTecnicos(min: Ministerio, ev: Evento, lang: Lang): string[] {
  const es = lang === 'es';
  const out: string[] = [];
  const rf = equiposInalambricos(min, ev);
  if (rf > 0 && hayProveedor(min, ev))
    out.push(plural(es ? `Coordinación de frecuencias (RF) por parte del proveedor para ${rf} equipo(s) inalámbrico(s).` : `Frequency (RF) coordination by the provider for ${rf} wireless unit(s).`));
  // Siempre técnico completo (D-090).
  {
    if (ev.quienPone.consola === 'lugar') {
      const c = conteos(min, ev);
      out.push(es ? `Stagebox con al menos ${c.entradas} entradas y ${c.salidas} salidas.` : `Stagebox with at least ${c.entradas} inputs and ${c.salidas} outputs.`);
    }
  }
  return out;
}

/** Pedidos extra de las personas que van y del evento, por categoría (D-063 C). */
export function pedidosExtra(min: Ministerio, ev: Evento, categoria: PedidoExtra['categoria']): { quien?: string; p: PedidoExtra }[] {
  const out: { quien?: string; p: PedidoExtra }[] = [];
  // Lo de viaje de cada persona (objeto personal, maleta de mano…) es de avión (D-109): solo sale si se viaja en avión.
  // Si van en van o el evento es local, no aplica.
  const enAvion = !!ev.logistica?.viaja && !!ev.logistica?.aereo?.cubre;
  for (const { integrante, part } of quienesVan(min, ev))
    for (const p of integrante.pedidos ?? [])
      if (p.categoria === categoria && !part.llevaSuyo?.pedidos?.includes(p.id) && (categoria !== 'viaje' || enAvion)) out.push({ quien: integrante.nombre, p });
  for (const m of equipoDelEvento(min, ev))
    for (const p of m.pedidos ?? []) if (p.categoria === categoria && !ev.equipoLleva?.[m.id]?.pedidos?.includes(p.id) && (categoria !== 'viaje' || enAvion)) out.push({ quien: m.nombre, p });
  for (const p of ev.avanzado?.pedidos ?? []) if (p.categoria === categoria) out.push({ p });
  return out;
}

/** Lo que necesita en su puesto alguien del equipo técnico en este evento (D-115): sin lo que lleva suyo. */
export function necesidadesPuesto(m: MiembroEquipo, ev: Evento): Necesidad[] {
  const lleva = new Set(ev.equipoLleva?.[m.id]?.necesidades ?? []);
  return (m.necesidades ?? []).filter((n) => n.cantidad > 0 && !lleva.has(n.tipo));
}

export interface BacklinePedido {
  integranteId: string;
  parteId: string;
  tipo: TipoParte;
  quien: string;
  instrumento: string;
  /** La persona describió lo que pide. Si no, a la batería se le pide una completa. */
  definido: boolean;
  piezas: { cantidad: number; nombre: string; detalle?: string }[];
  /** Piezas que lleva la persona aunque el lugar ponga lo demás. */
  lleva: string[];
  marcas?: string;
  condiciones?: string;
}

/** Instrumentos en los que el lugar pone el instrumento mismo, no solo su amplificador (D-084). */
const LUGAR_PONE_INSTRUMENTO: TipoParte[] = ['bateria', 'teclado', 'percusion'];

/** Backline que se le pide al lugar (D-084): solo si el lugar pone el backline y la persona no lleva el suyo. */
/** ¿En este evento llevamos el instrumento de esta parte? (D-100): por persona completa o instrumento por instrumento. */
export function llevaInstrumento(part: Participacion | undefined, parteId: string): boolean {
  return !!(part?.llevaSuyo?.backline || part?.llevaSuyo?.instrumentos?.includes(parteId));
}

/**
 * ¿Esta necesidad la pone el lugar? Los muebles de backline (banco, alfombra, base de teclado) van con quien pone el backline,
 * aunque el instrumento lo llevemos: llevar el teclado no quiere decir llevar su base (Memo, D-101).
 * Si en un evento sí los llevamos, se marcan en "¿Alguien lleva algo suyo?".
 */
function necesidadDelLugar(cat: string, qp: Evento['quienPone']): boolean {
  return cat === 'lugar' || (cat === 'microfonos' && qp.microfonos === 'lugar') || (cat === 'backline' && qp.backline === 'lugar');
}

/**
 * Regla única de qué se pide (D-102): "de entrada" lo decide quién pone el sonido y el backline;
 * en cada evento se cambia cosa por cosa en "Lo que le pedimos al lugar", hacia los dos lados.
 */
export function instrumentoSePide(qp: Evento['quienPone'], part: Participacion | undefined, parteId: string): boolean {
  return qp.backline === 'lugar' ? !llevaInstrumento(part, parteId) : !!part?.pide?.instrumentos?.includes(parteId);
}

export function necesidadSePide(tipo: TipoNecesidad, qp: Evento['quienPone'], part: Participacion | undefined): boolean {
  return necesidadDelLugar(NECESIDADES[tipo].categoria, qp) ? !part?.llevaSuyo?.necesidades?.includes(tipo) : !!part?.pide?.necesidades?.includes(tipo);
}

export function backlineDelEvento(min: Ministerio, ev: Evento, lang: Lang): BacklinePedido[] {
  const out: BacklinePedido[] = [];
  for (const { integrante, part } of quienesVan(min, ev)) {
    const suyas = new Set(part.llevaSuyo?.piezas ?? []);
    for (const parte of integrante.partes) {
      const cat = BACKLINE[parte.tipo];
      if (!cat || !varianteElegida(parte, part) || !instrumentoSePide(ev.quienPone, part, parte.id)) continue;
      const bl = parte.backline;
      const piezas = (bl?.piezas ?? []).filter((p) => p.nombre.trim() && p.cantidad > 0);
      const definido = piezas.length > 0;
      if (!definido && parte.tipo !== 'bateria') continue;
      out.push({
        integranteId: integrante.id,
        parteId: parte.id,
        tipo: parte.tipo,
        quien: integrante.nombre || '—',
        instrumento: nombreParte(parte, lang),
        definido,
        piezas: definido
          ? piezas.filter((p) => !suyas.has(p.id)).map((p) => ({ cantidad: p.cantidad, nombre: p.nombre.trim(), detalle: p.detalle?.trim() || undefined }))
          : [{ cantidad: 1, nombre: tx(cat.generico, lang) }],
        lleva: piezas.filter((p) => suyas.has(p.id)).map((p) => p.nombre.trim()),
        marcas: bl?.marcas?.trim() || undefined,
        condiciones: bl?.condiciones?.trim() || undefined,
      });
    }
  }
  return out;
}

/** Partes cuyo instrumento pone el lugar: ya no se cuentan como "lo que llevamos". */
function instrumentosDelLugar(bl: BacklinePedido[]): Set<string> {
  return new Set(bl.filter((b) => LUGAR_PONE_INSTRUMENTO.includes(b.tipo)).map((b) => b.parteId));
}

const minus = (x: string) => x.charAt(0).toLowerCase() + x.slice(1);

/** Lo que se le pide al lugar: solo lo que "quién pone" dice que pone el lugar. */
export function pedidosAlLugar(min: Ministerio, ev: Evento, lang: Lang): Pedido[] {
  const qp = ev.quienPone;
  const canales = canalesDelEvento(min, ev);
  const van = quienesVan(min, ev);
  const c = conteos(min, ev);
  const pedidos: Pedido[] = [];
  const es = lang === 'es';

  if (qp.pa === 'lugar') {
    const txt = ev.pro.pa ? ev.pro.pa : es ? `Sistema de sonido (PA) adecuado para ${ev.aforo || 'el aforo del evento'}` : `Sound system (PA) suited to ${ev.aforo || 'the event size'}`;
    pedidos.push({ nombre: txt, cantidad: 1 });
  }
  if (qp.consola === 'lugar') {
    pedidos.push({
      nombre: es
        ? `Mezcladora (consola) con al menos ${c.entradas} entradas y ${c.salidas} salidas (Main y monitores)`
        : `Mixer (console) with at least ${c.entradas} inputs and ${c.salidas} outputs (main and monitors)`,
      cantidad: 1,
    });
  }
  // Micrófonos y cajas, canal por canal: cuenta lo que lleva propio cada quien y las excepciones (D-079).
  const porTipo = new Map<string, number>();
  let cajas = 0;
  for (const x of canales) {
    if (!loPoneElLugar(x, ev)) continue;
    if (x.canal.conexion === 'mic') porTipo.set(x.canal.generico, (porTipo.get(x.canal.generico) ?? 0) + n(x.canal));
    else if (x.canal.conexion === 'di') cajas += n(x.canal);
  }
  for (const [g, cant] of porTipo) pedidos.push({ nombre: tx(GENERICOS[g].nombre, lang), cantidad: cant });
  if (cajas > 0) pedidos.push({ nombre: tx(GENERICOS.di.nombre, lang), cantidad: cajas });

  const inearLugar = van.filter((v) => v.part.monitoreo === 'inear_lugar').length + inearReserva(ev);
  if (inearLugar) pedidos.push({ nombre: es ? 'Sistema de in-ear (transmisor y audífonos)' : 'In-ear system (transmitter and earphones)', cantidad: inearLugar });
  const piso = van.filter((v) => v.part.monitoreo === 'piso').length;
  if (piso && qp.pa === 'lugar') pedidos.push({ nombre: es ? 'Monitor de piso' : 'Floor wedge', cantidad: piso });

  // Necesidades: bases van con quien pone micrófonos; bases de instrumento y muebles de backline con quien pone backline;
  // contactos, sillas, mesas y atriles siempre son del lugar.
  const nec = new Map<string, number>();
  for (const { integrante, part } of van) {
    for (const ne of integrante.necesidades ?? []) {
      if (necesidadSePide(ne.tipo, qp, part)) nec.set(ne.tipo, (nec.get(ne.tipo) ?? 0) + ne.cantidad);
    }
    for (const parte of integrante.partes) {
      const v = varianteElegida(parte, part);
      for (const ne of v?.necesidades ?? []) {
        if (necesidadSePide(ne.tipo, qp, part)) nec.set(ne.tipo, (nec.get(ne.tipo) ?? 0) + ne.cantidad);
      }
    }
  }
  // Lo del puesto del equipo técnico que va (D-115), salvo lo que en este evento lleva suyo.
  for (const m of equipoDelEvento(min, ev)) for (const ne of necesidadesPuesto(m, ev)) nec.set(ne.tipo, (nec.get(ne.tipo) ?? 0) + ne.cantidad);
  for (const [tipo, cant] of nec) pedidos.push({ nombre: tx(NECESIDADES[tipo as keyof typeof NECESIDADES].nombre, lang), cantidad: cant });
  // Backline (D-084): una línea por instrumento; el detalle va en la hoja técnica.
  for (const b of backlineDelEvento(min, ev, lang)) {
    if (!b.piezas.length) continue;
    const para = `${es ? 'para' : 'for'} ${b.quien}`;
    pedidos.push({
      cantidad: 1,
      nombre: b.definido ? `${b.instrumento} ${para}: ${b.piezas.map((p) => minus(p.nombre) + (p.cantidad > 1 ? ` (${p.cantidad})` : '')).join(', ')}` : `${b.piezas[0].nombre} ${para}`,
    });
  }
  for (const { quien, p } of pedidosExtra(min, ev, 'escenario'))
    pedidos.push({ nombre: `${p.descripcion}${quien ? ` (${quien})` : ''}${p.noNegociable ? (es ? ' · no negociable' : ' · non-negotiable') : ''}`, cantidad: p.cantidad });
  return pedidos;
}

export function loQueTraeElMinisterio(min: Ministerio, ev: Evento, lang: Lang): string[] {
  const es = lang === 'es';
  const qp = ev.quienPone;
  const out: string[] = [];
  const instrumentos = new Set<string>();
  const bl = backlineDelEvento(min, ev, lang);
  const delLugar = instrumentosDelLugar(bl);
  for (const { integrante, part } of quienesVan(min, ev)) {
    for (const parte of integrante.partes) {
      // El talkback no es un instrumento que llevamos (D-120): igual que en la tabla por persona.
      if (parte.tipo === 'voz' || parte.tipo === 'click' || parte.tipo === 'comunicacion' || delLugar.has(parte.id)) continue;
      const v = varianteElegida(parte, part);
      if (parte.tipo === 'pistas' && v && v.canales.length === 0) continue;
      instrumentos.add(nombreParte(parte, lang));
    }
  }
  if (instrumentos.size) out.push((es ? 'Instrumentos: ' : 'Instruments: ') + [...instrumentos].join(', '));
  const labels: Record<string, [string, string]> = {
    pa: ['Sistema de sonido (PA)', 'Sound system (PA)'],
    consola: ['Consola', 'Console'],
    microfonos: ['Micrófonos y sus bases', 'Microphones and stands'],
    cajas: ['Cajas directas', 'DI boxes'],
    backline: ['Bases de instrumento y backline', 'Instrument stands and backline'],
  };
  for (const k of Object.keys(labels)) if (qp[k as keyof typeof qp] === 'ministerio') out.push(labels[k][es ? 0 : 1]);
  const inearPropio = quienesVan(min, ev).filter((v) => v.part.monitoreo === 'inear_propio').length;
  if (inearPropio) out.push(es ? `Sistema de in-ear propio (${inearPropio})` : `Own in-ear systems (${inearPropio})`);
  // Lo que alguien lleva suyo en este evento aunque el lugar ponga el equipo (D-092), y las excepciones por canal (D-079).
  const ademas: string[] = [];
  const porCanal = canalesDelEvento(min, ev).filter(
    (c) => c.canal.loPone === 'ministerio' && (c.canal.conexion === 'mic' ? qp.microfonos === 'lugar' : c.canal.conexion === 'di' ? qp.cajas === 'lugar' : false),
  );
  for (const c of porCanal) ademas.push(`${c.canal.nombre} (${c.integrante.nombre})`);
  for (const { integrante, part } of quienesVan(min, ev)) {
    const suyo = suyoDelEvento(integrante, part, ev, lang);
    if (suyo.length) ademas.push(`${suyo.join(', ')} (${integrante.nombre})`);
  }
  if (ademas.length) out.push((es ? 'Además llevamos: ' : 'We also bring: ') + ademas.join(', '));
  return out;
}

export function notasDelEvento(min: Ministerio, ev: Evento, lang: Lang): string[] {
  const out: string[] = [];
  for (const { integrante, part } of quienesVan(min, ev)) {
    for (const parte of integrante.partes) {
      const v = varianteElegida(parte, part);
      if (v?.nota) out.push(`${integrante.nombre} · ${nombreParte(parte, lang)}: ${v.nota}`);
    }
  }
  return out;
}

export interface Aviso {
  texto: string;
  ir?: 'datos' | 'quien' | 'equipo' | 'plot';
}

/** Revisión antes de emitir: avisa, no bloquea (D-053). */
export function avisos(min: Ministerio, ev: Evento, lang: Lang): Aviso[] {
  const es = lang === 'es';
  const out: Aviso[] = [];
  const van = quienesVan(min, ev);
  if (!van.length) out.push({ texto: es ? 'Nadie va a este evento todavía.' : 'No one is going to this event yet.', ir: 'quien' });
  if (!ev.contactoDia.trim()) out.push({ texto: es ? 'Falta el contacto para el día del evento.' : 'The day-of contact is missing.', ir: 'datos' });
  const faltan = (['pa', 'consola', 'microfonos', 'cajas', 'backline'] as const).filter((k) => !ev.quienPone[k]);
  if (faltan.length && van.length) out.push({ texto: plural(es ? `Falta decir quién pone: ${faltan.length} cosa(s).` : `Still missing who provides ${faltan.length} item(s).`), ir: 'equipo' });
  if (van.length && ev.plot.length === 0) out.push({ texto: es ? 'El stage plot está vacío.' : 'The stage plot is empty.', ir: 'plot' });
  else {
    for (const { integrante } of van)
      if (!ev.plot.some((e) => e.integranteId === integrante.id))
        out.push({ texto: es ? `${integrante.nombre} no aparece en el stage plot.` : `${integrante.nombre} is not on the stage plot.`, ir: 'plot' });
    for (const e of ev.plot)
      if (e.integranteId && !van.some((v) => v.integrante.id === e.integranteId)) {
        const quien = min.integrantes.find((i) => i.id === e.integranteId)?.nombre ?? '?';
        out.push({ texto: es ? `En el plot está ${quien}, pero no va a este evento.` : `${quien} is on the plot but is not going.`, ir: 'plot' });
      }
  }
  if (ev.monitoreoSinElegir && van.length) out.push({ texto: es ? 'Falta elegir cómo se escuchan en el escenario.' : 'Choose how you hear yourselves on stage.', ir: 'equipo' });
  for (const b of backlineDelEvento(min, ev, lang))
    if (!b.definido)
      out.push({
        texto: es
          ? `El lugar pone la batería y ${b.quien} no dice cuál pide: se pedirá una batería completa.`
          : `The venue provides drums and ${b.quien} hasn't said which kit: a full kit will be requested.`,
        ir: 'quien',
      });
  for (const { integrante } of van)
    if (integrante.rol?.md && !integrante.partes.some((p) => p.tipo === 'comunicacion'))
      out.push({
        texto: es ? `${integrante.nombre} dirige la banda y no tiene micrófono de comunicación (talkback).` : `${integrante.nombre} leads the band and has no talkback mic.`,
        ir: 'quien',
      });
  const hayClick = canalesDelEvento(min, ev).some((c) => c.canal.generico === 'click');
  if (hayClick && !van.some((v) => esInEar(v.part.monitoreo)))
    out.push({ texto: es ? 'Hay click, pero nadie usa in-ear: el click nunca va a la sala.' : 'There is a click but no one uses in-ears: the click never goes to the room.', ir: 'quien' });
  return out;
}

export function recordatorio(parte: Parte, lang: Lang): string {
  return tx(PARTES[parte.tipo].recordatorio, lang);
}

export interface FichaEnEvento {
  nombre: string;
  hace: string;
  rol: string;
  necesita: string[];
  lleva: string[];
}

/** Para la hoja de quien organiza (D-079): qué hace cada quien, qué necesita del lugar en su posición y qué lleva propio. */
export function porPersona(min: Ministerio, ev: Evento, lang: Lang): FichaEnEvento[] {
  const es = lang === 'es';
  const qp = ev.quienPone;
  const bl = backlineDelEvento(min, ev, lang);
  const delLugar = instrumentosDelLugar(bl);
  return quienesVan(min, ev).map(({ integrante, part }) => {
    const nec = new Map<string, number>();
    const sumar = (ne: { tipo: keyof typeof NECESIDADES; cantidad: number }) => {
      if (necesidadSePide(ne.tipo, qp, part)) nec.set(ne.tipo, (nec.get(ne.tipo) ?? 0) + ne.cantidad);
    };
    for (const ne of integrante.necesidades ?? []) sumar(ne);
    for (const parte of integrante.partes) for (const ne of varianteElegida(parte, part)?.necesidades ?? []) sumar(ne);
    const lleva: string[] = [];
    if (part.monitoreo === 'inear_propio') lleva.push(es ? 'su in-ear' : 'own in-ear');
    lleva.push(...suyoDelEvento(integrante, part, ev, lang));
    const instrumentos = integrante.partes.filter((p) => !['voz', 'click', 'comunicacion', 'pistas'].includes(p.tipo) && !delLugar.has(p.id));
    if (instrumentos.length) lleva.unshift(instrumentos.map((p) => nombreParte(p, lang).toLowerCase()).join(', '));
    return {
      nombre: integrante.nombre || '—',
      hace: integrante.partes.map((p) => nombreParte(p, lang)).join(', '),
      rol: integrante.rol?.md ? (es ? 'Dirige la banda' : 'Band leader') : '',
      necesita: [...nec].map(([tipo, cant]) => `${cant} ${tx(NECESIDADES[tipo as keyof typeof NECESIDADES].nombre, lang)}`),
      lleva,
    };
  });
}

export interface PersonaComitiva {
  nombre: string;
  rol: string;
  /** Del equipo que no toca (FOH, MON, coordinación…). */
  equipo: boolean;
}

/** Quiénes del equipo que no toca van a este evento (D-103). */
export function equipoDelEvento(min: Ministerio, ev: Evento): MiembroEquipo[] {
  return (ev.logistica?.equipo ?? []).map((id) => min.equipo?.find((x) => x.id === id)).filter((m): m is MiembroEquipo => !!m);
}

/** Los integrantes del ministerio, sin los invitados de un solo evento (los que nacen en Management). */
export const dePlanta = (min: Ministerio): Integrante[] => min.integrantes.filter((i) => !i.soloEventoId);
/** Quiénes se ven en un evento: los de planta y los invitados de ese evento. */
export const visiblesEn = <T extends { soloEventoId?: string }>(lista: T[], eventoId: string): T[] => lista.filter((i) => !i.soloEventoId || i.soloEventoId === eventoId);

/** Lo que toca un integrante, en palabras ("Bajo, Voz"): sin click ni comunicación. */
export function rolDe(integrante: Integrante, lang: Lang): string {
  return integrante.partes
    .filter((p) => !['click', 'comunicacion'].includes(p.tipo))
    .map((p) => nombreParte(p, lang))
    .join(', ');
}

/** Quiénes viajan (D-088): los integrantes que van y el equipo que no toca marcado en el evento. */
export function comitiva(min: Ministerio, ev: Evento, lang: Lang): PersonaComitiva[] {
  const out: PersonaComitiva[] = quienesVan(min, ev).map(({ integrante }) => ({
    nombre: integrante.nombre || '—',
    rol: rolDe(integrante, lang),
    equipo: false,
  }));
  for (const m of equipoDelEvento(min, ev)) out.push({ nombre: m.nombre || '—', rol: m.funcion, equipo: true });
  return out;
}

/** Equipaje documentado por persona (D-088): solo de quienes van y lo dijeron en su ficha. */
export function equipajeDelEvento(min: Ministerio, ev: Evento): { nombre: string; documentadas: number; mano: number; instrumentos: string }[] {
  return quienesVan(min, ev)
    .filter(({ integrante: i }) => i.equipaje && (i.equipaje.documentadas || i.equipaje.mano || i.equipaje.instrumentos?.trim()))
    .map(({ integrante: i }) => ({
      nombre: i.nombre || '—',
      documentadas: i.equipaje!.documentadas ?? 0,
      mano: i.equipaje!.mano ?? 0,
      instrumentos: i.equipaje!.instrumentos?.trim() ?? '',
    }));
}

/**
 * Lo que alguien lleva suyo en este evento y el lugar habría puesto (D-092): solo cuenta si en el evento se le pide al lugar.
 * Devuelve frases cortas ("sus micrófonos", "crash", "soporte para iPad").
 */
export function suyoDelEvento(i: Integrante, part: Participacion, ev: Evento, lang: Lang): string[] {
  const es = lang === 'es';
  const ls = part.llevaSuyo;
  if (!ls) return [];
  const qp = ev.quienPone;
  const out: string[] = [];
  const canales = i.partes.flatMap((p) => varianteElegida(p, part)?.canales ?? []);
  if (ls.microfono && qp.microfonos === 'lugar' && canales.some((c) => c.conexion === 'mic')) out.push(es ? 'sus micrófonos' : 'own mics');
  if (ls.cajas && qp.cajas === 'lugar' && canales.some((c) => c.conexion === 'di')) out.push(es ? 'sus cajas directas' : 'own DI boxes');
  if (qp.backline === 'lugar' && i.partes.some((p) => BACKLINE[p.tipo])) {
    if (ls.backline) out.push(es ? 'su backline' : 'own backline');
    else {
      // El instrumento que lleva ya lo listan quienes llaman (Instrumentos / lo que lleva): aquí solo van sus piezas (D-119).
      const ids = new Set(ls.piezas ?? []);
      for (const p of i.partes) if (!ls.instrumentos?.includes(p.id)) for (const pz of p.backline?.piezas ?? []) if (ids.has(pz.id) && pz.nombre.trim()) out.push(minus(pz.nombre.trim()));
    }
  }
  for (const pd of i.pedidos ?? []) if (ls.pedidos?.includes(pd.id) && pd.descripcion.trim()) out.push(minus(pd.descripcion.trim()));
  const tipos = new Set([...(i.necesidades ?? []), ...i.partes.flatMap((p) => varianteElegida(p, part)?.necesidades ?? [])].map((n) => n.tipo));
  for (const t of ls.necesidades ?? []) {
    if (!tipos.has(t)) continue;
    const cat = NECESIDADES[t].categoria;
    if (cat === 'lugar' || (cat === 'microfonos' && qp.microfonos === 'lugar') || (cat === 'backline' && qp.backline === 'lugar')) out.push(minus(tx(NECESIDADES[t].nombre, lang)));
  }
  return out;
}

export interface DosEscenarios {
  /** Cuando llevamos nuestro equipo (ej. un evento local). */
  propio: { llevamos: string[]; sePide: string[] };
  /** Cuando el lugar pone el equipo (ej. un evento fuera). */
  lugar: { sePide: string[]; lleva: string[] };
}

/**
 * Cómo se usaría el equipo de una persona en los dos casos (D-091, D-092), con su primera forma de tocar.
 * Sin "siempre": lo que cada quien lleva suyo se decide en cada evento.
 */
export function dosEscenarios(i: Integrante, lang: Lang): DosEscenarios {
  const cant = (n: number, nombre: string) => (n > 1 ? `${n} ${minus(nombre)}` : minus(nombre));
  const vars = i.partes.map((p) => p.variantes[0]).filter((v): v is Variante => !!v);
  const canales = vars.flatMap((v) => v.canales);
  const mics = new Map<string, number>();
  let dis = 0;
  for (const c of canales) {
    if (c.conexion === 'mic') mics.set(c.generico, (mics.get(c.generico) ?? 0) + n(c));
    else if (c.conexion === 'di') dis += n(c);
  }
  const nec = new Map<keyof typeof NECESIDADES, number>();
  for (const ne of [...vars.flatMap((v) => v.necesidades), ...(i.necesidades ?? [])]) nec.set(ne.tipo, (nec.get(ne.tipo) ?? 0) + ne.cantidad);
  const micsTxt = [...mics].map(([g, n]) => cant(n, GENERICOS[g] ? tx(GENERICOS[g].nombre, lang) : g));
  const disTxt = dis ? [cant(dis, tx(GENERICOS.di.nombre, lang))] : [];
  const necTxt = (filtro: (t: keyof typeof NECESIDADES) => boolean) => [...nec].filter(([t]) => filtro(t)).map(([t, n]) => cant(n, tx(NECESIDADES[t].nombre, lang)));
  const conBackline = i.partes.filter((p) => BACKLINE[p.tipo]);
  const pideDelLugar = conBackline.filter((p) => LUGAR_PONE_INSTRUMENTO.includes(p.tipo)).map((p) => p.id);
  const instrumentos = i.partes.filter((p) => !['voz', 'click', 'comunicacion', 'pistas'].includes(p.tipo));
  const sePide = [...micsTxt, ...disTxt, ...necTxt(() => true)];
  for (const p of conBackline) {
    const pide = (p.backline?.piezas ?? []).filter((x) => x.nombre.trim() && x.cantidad > 0).map((x) => cant(x.cantidad, x.nombre));
    if (pide.length) sePide.push(`${nombreParte(p, lang)}: ${pide.join(', ')}`);
    else if (p.tipo === 'bateria') sePide.push(minus(tx(BACKLINE.bateria!.generico, lang)));
  }
  return {
    propio: {
      llevamos: [...instrumentos.map((p) => minus(nombreParte(p, lang))), ...micsTxt, ...disTxt, ...necTxt((t) => NECESIDADES[t].categoria !== 'lugar')],
      sePide: necTxt((t) => NECESIDADES[t].categoria === 'lugar'),
    },
    lugar: { sePide, lleva: instrumentos.filter((p) => !pideDelLugar.includes(p.id)).map((p) => minus(nombreParte(p, lang))) },
  };
}

/** ¿El evento cumple esta condición? (D-100) */
export function cumpleCondicion(min: Ministerio, ev: Evento, c: CondicionClausula): boolean {
  const qp = ev.quienPone;
  const van = quienesVan(min, ev);
  switch (c) {
    case 'siempre':
      return true;
    case 'consola_nuestra':
      return qp.consola === 'ministerio';
    case 'consola_lugar':
      return qp.consola === 'lugar';
    case 'backline_lugar':
      // Solo si de verdad se le pide algo de backline al lugar (D-119).
      return backlineDelEvento(min, ev, 'es').some((b) => b.piezas.length > 0);
    case 'bateria_acustica':
      return van.some(({ integrante, part }) => integrante.partes.some((p) => p.tipo === 'bateria' && (varianteElegida(p, part)?.canales ?? []).some((x) => x.conexion === 'mic')));
    case 'inear':
      return van.some((v) => esInEar(v.part.monitoreo));
    case 'inear_lugar':
      return van.some((v) => v.part.monitoreo === 'inear_lugar');
    case 'piso':
      return van.some((v) => v.part.monitoreo === 'piso');
    case 'viaje':
      return !!ev.logistica?.viaja;
    case 'avion':
      return !!ev.logistica?.viaja && !!ev.logistica.aereo?.cubre;
    case 'varios_dias':
      // La misma regla que {dias} (D-120): un fin anterior al inicio es un error de captura, no varios días.
      return !!ev.fin && !!ev.fecha && ev.fin > ev.fecha;
    case 'bateria_lugar':
      return van.some(({ integrante, part }) =>
        integrante.partes.some((p) => p.tipo === 'bateria' && instrumentoSePide(qp, part, p.id) && (varianteElegida(p, part)?.canales ?? []).some((x) => x.conexion === 'mic')),
      );
    case 'palabra':
      return !!ev.palabra?.cantidad && qp.consola === 'ministerio';
  }
}

/**
 * Las cláusulas del evento (D-100):
 * - "aplican": tienen condiciones y el evento las cumple todas; salen solas, salvo que se apaguen aquí;
 * - "otras": sin condiciones o que no aplican; se encienden a mano;
 * - "activas": las que van en el rider.
 */
export function clausulasDelEvento(min: Ministerio, ev: Evento): { aplican: Clausula[]; otras: Clausula[]; activas: Clausula[] } {
  const todas = min.clausulas ?? [];
  const fuera = new Set(ev.avanzado?.clausulasFuera ?? []);
  const manual = new Set(ev.avanzado?.clausulas ?? []);
  const aplica = (c: Clausula) => !!c.aplica?.length && c.aplica.every((x) => cumpleCondicion(min, ev, x));
  const aplican = todas.filter(aplica);
  const otras = todas.filter((c) => !aplica(c));
  const activas = todas.filter((c) => (aplica(c) && !fuera.has(c.id)) || (!aplica(c) && manual.has(c.id)));
  return { aplican, otras, activas };
}

/** Una cosa de "Lo que le pedimos al lugar" (D-102). `pide`: se le pide al lugar; si no, la llevamos nosotros. */
export interface ItemLugar {
  clave: string;
  texto: string;
  pide: boolean;
  /** Cambia esta cosa en el evento que se le pase (el que se está editando). */
  cambiar: (e: Evento, pide: boolean) => void;
  /** Piezas del instrumento, para quitar las que lleva la persona aunque el lugar ponga lo demás. */
  piezas?: ItemLugar[];
}

/** Pone o quita un id de una lista opcional y devuelve la lista, o undefined si queda vacía. */
function conId<T>(l: T[] | undefined, id: T, on: boolean): T[] | undefined {
  const x = new Set(l ?? []);
  if (on) x.add(id);
  else x.delete(id);
  return x.size ? [...x] : undefined;
}

/** Quita lo vacío de lo que alguien lleva o pide, para no guardar basura. */
function limpiarPart(p: Participacion) {
  const vacio = (o: object) => !Object.values(o).some((x) => (Array.isArray(x) ? x.length : !!x));
  if (p.llevaSuyo && vacio(p.llevaSuyo)) p.llevaSuyo = undefined;
  if (p.pide && vacio(p.pide)) p.pide = undefined;
}

/**
 * "Lo que le pedimos al lugar" (D-102): una sola lista, por persona, con todo lo que se le pediría al lugar
 * según la ficha y las dos preguntas grandes. Cada cosa se marca (se pide) o se desmarca (la llevamos), hacia los dos lados.
 */
export function loQuePedimos(min: Ministerio, ev: Evento, lang: Lang): { integrante: Pick<Integrante, 'id' | 'nombre'>; items: ItemLugar[] }[] {
  const qp = ev.quienPone;
  const con = (e: Evento, id: string, fn: (p: Participacion) => void) => {
    const p = e.participaciones.find((x) => x.integranteId === id);
    if (!p) return;
    fn(p);
    limpiarPart(p);
  };
  const out: { integrante: Pick<Integrante, 'id' | 'nombre'>; items: ItemLugar[] }[] = [];
  for (const { integrante: i, part } of quienesVan(min, ev)) {
    const items: ItemLugar[] = [];
    const id = i.id;
    // Instrumentos de backline que tienen algo que pedir (lo dice su ficha; la batería siempre).
    for (const parte of i.partes) {
      if (!BACKLINE[parte.tipo] || !varianteElegida(parte, part)) continue;
      const piezas = (parte.backline?.piezas ?? []).filter((p) => p.nombre.trim() && p.cantidad > 0);
      if (!piezas.length && parte.tipo !== 'bateria') continue;
      const pide = instrumentoSePide(qp, part, parte.id);
      const suyas = new Set(part.llevaSuyo?.piezas ?? []);
      items.push({
        clave: `inst_${parte.id}`,
        texto: nombreParte(parte, lang),
        pide,
        cambiar: (e, v) =>
          con(e, id, (p) => {
            if (e.quienPone.backline === 'lugar') {
              // "Lleva todo su backline" se pasa a la lista instrumento por instrumento.
              let l = p.llevaSuyo?.backline ? i.partes.filter((x) => BACKLINE[x.tipo]).map((x) => x.id) : p.llevaSuyo?.instrumentos;
              l = conId(l, parte.id, !v);
              p.llevaSuyo = { ...p.llevaSuyo, backline: undefined, instrumentos: l };
            } else p.pide = { ...p.pide, instrumentos: conId(p.pide?.instrumentos, parte.id, v) };
          }),
        piezas:
          pide && piezas.length > 1
            ? piezas.map((pz) => ({
                clave: `pz_${pz.id}`,
                texto: pz.cantidad > 1 ? `${pz.nombre.trim()} (${pz.cantidad})` : pz.nombre.trim(),
                pide: !suyas.has(pz.id),
                cambiar: (e, v) => con(e, id, (p) => void (p.llevaSuyo = { ...p.llevaSuyo, piezas: conId(p.llevaSuyo?.piezas, pz.id, !v) })),
              }))
            : undefined,
      });
    }
    // Micrófonos y cajas: solo si de entrada los pone el lugar.
    const canales = i.partes.flatMap((p) => varianteElegida(p, part)?.canales ?? []);
    // Se cuentan como se piden (D-119): un canal estéreo son dos; los que tienen excepción por canal no dependen de esta casilla.
    const cuenta = (con: Canal['conexion']) => canales.filter((c) => c.conexion === con && !c.loPone).reduce((a, c) => a + n(c), 0);
    const mics = cuenta('mic');
    const dis = cuenta('di');
    const es = lang === 'es';
    if (qp.microfonos === 'lugar' && mics)
      items.push({
        clave: 'mic',
        texto: es ? `Micrófonos (${mics})` : `Microphones (${mics})`,
        pide: !part.llevaSuyo?.microfono,
        cambiar: (e, v) => con(e, id, (p) => void (p.llevaSuyo = { ...p.llevaSuyo, microfono: !v || undefined })),
      });
    if (qp.cajas === 'lugar' && dis)
      items.push({
        clave: 'di',
        texto: es ? `Cajas directas (${dis})` : `DI boxes (${dis})`,
        pide: !part.llevaSuyo?.cajas,
        cambiar: (e, v) => con(e, id, (p) => void (p.llevaSuyo = { ...p.llevaSuyo, cajas: !v || undefined })),
      });
    // Lo que usa en su lugar: bases, bancos, contactos, mesas…
    const cuantas = new Map<TipoNecesidad, number>();
    for (const ne of [...(i.necesidades ?? []), ...i.partes.flatMap((p) => varianteElegida(p, part)?.necesidades ?? [])]) cuantas.set(ne.tipo, (cuantas.get(ne.tipo) ?? 0) + ne.cantidad);
    for (const [tipo, n] of cuantas) {
      const nombre = tx(NECESIDADES[tipo].nombre, lang);
      items.push({
        clave: `n_${tipo}`,
        texto: n > 1 ? `${nombre} (${n})` : nombre,
        pide: necesidadSePide(tipo, qp, part),
        cambiar: (e, v) =>
          con(e, id, (p) => {
            if (necesidadDelLugar(NECESIDADES[tipo].categoria, e.quienPone)) p.llevaSuyo = { ...p.llevaSuyo, necesidades: conId(p.llevaSuyo?.necesidades, tipo, !v) };
            else p.pide = { ...p.pide, necesidades: conId(p.pide?.necesidades, tipo, v) };
          }),
      });
    }
    // Lo que escribió aparte en su ficha.
    for (const pd of i.pedidos ?? [])
      if (pd.categoria === 'escenario' && pd.descripcion.trim())
        items.push({
          clave: `ped_${pd.id}`,
          texto: pd.cantidad > 1 ? `${pd.descripcion.trim()} (${pd.cantidad})` : pd.descripcion.trim(),
          pide: !part.llevaSuyo?.pedidos?.includes(pd.id),
          cambiar: (e, v) => con(e, id, (p) => void (p.llevaSuyo = { ...p.llevaSuyo, pedidos: conId(p.llevaSuyo?.pedidos, pd.id, !v) })),
        });
    if (items.length) out.push({ integrante: i, items });
  }
  // El equipo técnico que va (D-115): lo de su puesto, con la misma casilla de "lo llevamos".
  const conEq = (e: Evento, id: string, fn: (l: { necesidades?: TipoNecesidad[]; pedidos?: string[] }) => void) => {
    const mapa = (e.equipoLleva ??= {});
    const l = (mapa[id] ??= {});
    fn(l);
    if (!l.necesidades?.length && !l.pedidos?.length) delete mapa[id];
    if (!Object.keys(mapa).length) e.equipoLleva = undefined;
  };
  for (const m of equipoDelEvento(min, ev)) {
    const lleva = ev.equipoLleva?.[m.id];
    const items: ItemLugar[] = [
      ...(m.necesidades ?? [])
        .filter((n) => n.cantidad > 0)
        .map((n) => {
          const nombre = tx(NECESIDADES[n.tipo].nombre, lang);
          return {
            clave: `eq_${n.tipo}`,
            texto: n.cantidad > 1 ? `${nombre} (${n.cantidad})` : nombre,
            pide: !lleva?.necesidades?.includes(n.tipo),
            cambiar: (e: Evento, v: boolean) => conEq(e, m.id, (l) => void (l.necesidades = conId(l.necesidades, n.tipo, !v))),
          };
        }),
      ...(m.pedidos ?? [])
        .filter((pd) => pd.categoria === 'escenario' && pd.descripcion.trim())
        .map((pd) => ({
          clave: `eqped_${pd.id}`,
          texto: pd.cantidad > 1 ? `${pd.descripcion.trim()} (${pd.cantidad})` : pd.descripcion.trim(),
          pide: !lleva?.pedidos?.includes(pd.id),
          cambiar: (e: Evento, v: boolean) => conEq(e, m.id, (l) => void (l.pedidos = conId(l.pedidos, pd.id, !v))),
        })),
    ];
    if (items.length) out.push({ integrante: { id: m.id, nombre: m.funcion ? `${m.nombre} · ${m.funcion}` : m.nombre }, items });
  }
  return out;
}

/**
 * Datos que la app pone sola en las condiciones (D-105). Se escriben entre llaves en el texto:
 * {dias} (si dura más de un día), {comitiva} (si se viaja), {foh} y {mon} (del equipo técnico que va),
 * y {si:condicion} para que un renglón salga solo cuando se cumple (ej. {si:avion}).
 */
export function datosCondiciones(min: Ministerio, ev: Evento, lang: Lang): Record<string, string | undefined> {
  const es = lang === 'es';
  const d: Record<string, string | undefined> = {};
  if (ev.fin && ev.fecha && ev.fin > ev.fecha) {
    const n = Math.round((Date.parse(ev.fin) - Date.parse(ev.fecha)) / 86400000) + 1;
    if (n > 1) d.dias = String(n);
  }
  if (ev.logistica?.viaja) d.comitiva = String(comitiva(min, ev, lang).length);
  const eq = equipoDelEvento(min, ev);
  const foh = eq.find((m) => /sala|foh/i.test(m.funcion))?.nombre;
  const mon = eq.find((m) => /monitor|\bmon\b/i.test(m.funcion))?.nombre;
  if (foh) d.foh = foh;
  d.mon = mon ?? (foh ? (es ? `${foh}, desde la consola de sala` : `${foh}, from FOH`) : undefined);
  return d;
}

/**
 * El texto de una condición, listo para el rider: un renglón por punto, con los datos puestos.
 * Un renglón con un dato que no aplica a este evento (o una plantilla vieja como {N}) no sale.
 */
export function renglonesCondicion(min: Ministerio, ev: Evento, texto: string, lang: Lang, datos = datosCondiciones(min, ev, lang)): string[] {
  const out: string[] = [];
  for (const crudo of texto.split('\n')) {
    let linea = crudo.trim().replace(/^[-•·]\s*/, '');
    if (!linea) continue;
    let ok = true;
    linea = linea.replace(/\{([a-z_]+)(?::([a-z_]+))?\}/gi, (_m, k: string, cond?: string) => {
      if (k === 'si' && cond) {
        if (!cumpleCondicion(min, ev, cond as CondicionClausula)) ok = false;
        return '';
      }
      const v = datos[k];
      if (v === undefined) ok = false;
      return v ?? '';
    });
    if (ok && linea.trim()) out.push(linea.trim());
  }
  return out;
}
