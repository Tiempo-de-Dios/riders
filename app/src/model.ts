// Modelo de datos de Riders (F3-modelo/modelo-de-datos.md, D-053).
// Lo que se puede calcular NO se guarda: input list, output list y conteos salen de calc.ts.

export type Lang = 'es' | 'en';
export type Modo = 'sencillo' | 'pro';
export type Ancho = 'mono' | 'estereo';

/** Cómo llega el canal a la consola. 'di' = caja directa o entrada de instrumento (D-051). */
export type Conexion = 'mic' | 'di' | 'linea';

/** Orden fijo por familias del input list (D-053). */
export type Familia = 'bateria' | 'percusion' | 'bajo' | 'guitarras' | 'teclados' | 'voces' | 'palabra' | 'pistas' | 'comunicacion';

export const FAMILIAS: Familia[] = ['bateria', 'percusion', 'bajo', 'guitarras', 'teclados', 'voces', 'palabra', 'pistas', 'comunicacion'];

/** Lo que una persona aporta al escenario. */
export type TipoParte = 'voz' | 'guitarra_acustica' | 'guitarra_electrica' | 'bajo' | 'teclado' | 'bateria' | 'percusion' | 'pistas' | 'click' | 'comunicacion' | 'otro';

/** Necesidades que no son canal (bases, contactos, muebles…). Claves del catálogo. */
export type TipoNecesidad =
  | 'base_mic'
  | 'base_mic_corta'
  | 'base_teclado'
  | 'base_guitarra'
  | 'contacto'
  | 'silla'
  | 'banco_bateria'
  | 'alfombra'
  | 'mesa'
  | 'atril'
  | 'amplificador_guitarra'
  | 'soporte_ipad'
  | 'banco'
  // Del puesto del equipo técnico (D-115): sala, letras.
  | 'mesa_foh'
  | 'mesa_letras'
  | 'luz_lectura'
  | 'circuito';

export interface Canal {
  id: string;
  nombre: string;
  ancho: Ancho;
  conexion: Conexion;
  familia: Familia;
  /** Clave de la necesidad genérica en el catálogo (para el pedido sin falla del Sencillo). */
  generico: string;
  /** Pro: micrófono o DI preferido. */
  preferido?: string;
  /** Pro: alternativas aceptadas (D-035). */
  alternativas?: string[];
  phantom?: boolean;
  /** Base o soporte del canal (D-063 A). */
  base?: string;
  notas?: string;
  /** El click: solo a in-ear, nunca a la sala. */
  soloInEar?: boolean;
  /** Excepción a "quién pone qué" del evento para este canal (D-079): lo llevamos nosotros o lo pone el lugar. */
  loPone?: 'ministerio' | 'lugar';
}

export interface Necesidad {
  tipo: TipoNecesidad;
  cantidad: number;
}

export interface Variante {
  id: string;
  nombre: string;
  canales: Canal[];
  necesidades: Necesidad[];
  /** Nota que aparece en el documento (ej. "la pista la reproduce el sonidista"). */
  nota?: string;
}

/** Una pieza del backline que se pide al lugar (D-084). Con `lleva`, la lleva la persona aunque el lugar ponga lo demás. */
export interface PiezaBackline {
  id: string;
  cantidad: number;
  nombre: string;
  /** Medida o modelo: 22" × 18", 88 teclas contrapesadas… */
  detalle?: string;
  /** Ya no se usa (D-092): las piezas que alguien lleva se marcan en cada evento. */
  lleva?: boolean;
}

/** Lo que pide de backline para este instrumento cuando el lugar lo pone (D-084). */
export interface BacklineParte {
  piezas: PiezaBackline[];
  /** Marcas o modelos que prefiere. */
  marcas?: string;
  /** Condiciones: afinada, parches en buen estado, sin platillos rotos… */
  condiciones?: string;
}

export interface Parte {
  id: string;
  tipo: TipoParte;
  /** Nombre visible; por defecto el del catálogo. */
  nombre?: string;
  variantes: Variante[];
  /** Backline que pide al lugar cuando no lleva el suyo (D-084). */
  backline?: BacklineParte;
}

/** Pedido libre (D-063 C): de escenario (al lugar) o de viaje y hospedaje (al organizador). */
export interface PedidoExtra {
  id: string;
  cantidad: number;
  descripcion: string;
  categoria: 'escenario' | 'viaje';
  noNegociable?: boolean;
}

/** Texto reutilizable del ministerio que se activa por evento (D-063 D). */
/** Cuándo aplica una cláusula (D-100): se enciende sola en los eventos que cumplen todas sus condiciones. */
export type CondicionClausula =
  | 'siempre'
  | 'consola_nuestra'
  | 'consola_lugar'
  | 'backline_lugar'
  | 'bateria_acustica'
  | 'inear'
  | 'inear_lugar'
  | 'bateria_lugar'
  | 'piso'
  | 'viaje'
  | 'avion'
  | 'varios_dias'
  | 'palabra';

export interface Clausula {
  id: string;
  titulo: string;
  texto: string;
  /** Sin condiciones, se elige a mano en cada evento. Con condiciones, aparece sola donde aplica (D-100). */
  aplica?: CondicionClausula[];
}

export interface Integrante {
  id: string;
  nombre: string;
  partes: Parte[];
  /** Invitado de un solo evento, creado en Management: solo aparece en ese evento (id del evento). */
  soloEventoId?: string;
  invitado?: boolean;
  /**
   * Si canta y además toca (D-125): ¿es cantante (va con las voces en las mezclas) o músico que también canta
   * (coros, arreglos vocales; va con los músicos)? Sin elegir, es cantante: la voz manda sobre el instrumento.
   */
  esCantante?: boolean;
  pedidos?: PedidoExtra[];
  /** Ya no se usa (D-092): lo que alguien lleva suyo se decide en cada evento (`Participacion.llevaSuyo`). Se conserva para datos viejos. */
  propio?: { microfono?: boolean; cajas?: boolean; backline?: boolean };
  /** Ya no se usa (D-092). */
  llevaSiempre?: TipoNecesidad[];
  /** Lo que necesita en su lugar, además de lo que pide su forma de tocar. */
  necesidades?: Necesidad[];
  /** Su papel en la banda: si dirige (MD). */
  rol?: { md?: boolean };
  /** Lo que documenta cuando viaja en avión (D-088). */
  equipaje?: { documentadas?: number; mano?: number; instrumentos?: string };
  /** Ya no se usa (D-112): era un solo acomodo; ahora hay uno por forma de tocar en `acomodos`. */
  acomodo?: AcomodoPersona;
  /**
   * Cómo acomoda sus cosas en el escenario, una vez por cada forma de tocar (D-112).
   * La clave es la combinación de formas (ver `claveForma`); "" si solo tiene una manera de tocar.
   */
  acomodos?: Record<string, AcomodoPersona>;
}

/** Su pedazo del stage plot (D-085). */
export interface AcomodoPersona {
  escenario?: { ancho: number; fondo: number };
  elementos: ElementoPlot[];
  omitidos?: string[];
}

export type Monitoreo = 'ninguno' | 'piso' | 'inear_propio' | 'inear_lugar';

export interface Participacion {
  integranteId: string;
  /** parteId → varianteId elegida en este evento. */
  variantes: Record<string, string>;
  monitoreo: Monitoreo;
  /**
   * Lo que esta persona lleva suyo en este evento aunque el lugar ponga el equipo (D-092).
   * No hay "siempre": depende de si en el evento llevamos o pedimos.
   */
  /**
   * `backline`: lleva todo su backline. `instrumentos` (D-100): ids de las partes cuyo instrumento llevamos en este evento,
   * aunque el lugar ponga el resto del backline (ej. "los dos teclados los llevamos").
   */
  llevaSuyo?: { microfono?: boolean; cajas?: boolean; backline?: boolean; instrumentos?: string[]; necesidades?: TipoNecesidad[]; piezas?: string[]; pedidos?: string[] };
  /**
   * Lo contrario (D-102): cosas que de entrada serían nuestras pero en este evento sí se le piden al lugar
   * (ej. "todo el backline es nuestro, pero el lugar pone las bases de teclado").
   */
  pide?: { instrumentos?: string[]; necesidades?: TipoNecesidad[] };
}

/** Quién pone cada cosa: siempre se pregunta, nunca se deduce (D-012, D-020). */
// Los in-ear se eligen por persona en su monitoreo (propio o del lugar), no aquí.
export type Categoria = 'pa' | 'consola' | 'microfonos' | 'cajas' | 'backline';
export type QuienPone = 'ministerio' | 'lugar';

export interface ElementoPlot {
  id: string;
  tipo: string;
  etiqueta: string;
  x: number; // 0–100 (% del ancho del escenario)
  y: number; // 0–100
  integranteId?: string;
  /** Si lo armó la app desde el roster (D-067): identifica qué pieza es de quién. Los agregados a mano no la llevan. */
  clave?: string;
  /** La persona lo movió a mano: su posición ya no se reacomoda sola. */
  movido?: boolean;
  /** Imagen elegida de la biblioteca (D-068). Si falta, la primera opción de su tipo. */
  imagen?: string;
  /** Giro en grados y volteo horizontal (D-072). */
  rot?: number;
  voltear?: boolean;
  /** Color del texto de la etiqueta, y si va invertido (letra clara sobre fondo oscuro). */
  colorEtiqueta?: string;
  invertida?: boolean;
  /** Tamaño a mano (D-111): 1 es el tamaño real; más grande o más chico para que se vea mejor. */
  escala?: number;
  /** Con qué versión del acomodo de la persona se puso (D-114): si su acomodo cambia, la pieza lo sigue. */
  firmaAcomodo?: string;
}

export interface VersionEmitida {
  numero: number;
  fecha: string;
  idioma: Lang;
  /** Copia del evento tal como se emitió. */
  evento: Evento;
  /** El ministerio y su roster tal como estaban al emitir (D-075). Las versiones de antes no lo traen. */
  ministerio?: Omit<Ministerio, 'id' | 'eventos'>;
  /** El escenario mínimo que se pidió al emitir (D-148). Las versiones de antes no lo traen: en esas vale el de base, lo que se pedía entonces (D-070, D-113, D-120). */
  escenario?: { ancho: number; fondo: number };
}

export interface Evento {
  id: string;
  nombre: string;
  fecha: string;
  lugar: string;
  /** Link exacto del lugar elegido en Google (D-066). Si se edita a mano, se borra. */
  lugarMapsUrl?: string;
  aforo: string;
  /** Solo etiqueta; nunca se usa para deducir nada (D-020). */
  tipo: string;
  contactoDia: string;
  modo: Modo;
  partioDe?: string;
  /**
   * Lo que alguien del equipo técnico lleva suyo en este evento (D-115): no se le pide al lugar.
   * Por persona del equipo: tipos de necesidad e ids de sus pedidos.
   */
  equipoLleva?: Record<string, { necesidades?: TipoNecesidad[]; pedidos?: string[] }>;
  /** Archivado (D-111): no sale en la lista de eventos, sino aparte en "Archivados". No se borra nada. */
  archivado?: boolean;
  participaciones: Participacion[];
  /** Si está definido, todos se escuchan igual (D-060). Si no, cada quien. */
  monitoreoTodos?: Monitoreo;
  /** Aún no se elige cómo se escuchan (D-081): no se da nada por hecho; cada ministerio lo elige. */
  monitoreoSinElegir?: boolean;
  /** Sin elegir todavía, pero ya por persona (D-153): cada quien empieza en "falta elegir". */
  monitoreoPorPersona?: boolean;
  quienPone: Partial<Record<Categoria, QuienPone>>;
  /** Último día, si dura más de uno (D-088). */
  fin?: string;
  logistica?: Logistica;
  /** Micrófonos de palabra (maestro de ceremonias, predicador) en nuestra consola (D-087). Solo cuenta si llevamos la consola. */
  palabra?: { cantidad: number; inalambricos?: boolean };
  horarios: { llegada: string; montaje: string; prueba: string; participacion: string };
  hospitalidad: string;
  notas: string;
  /** Notas para nosotros (D-106): pendientes, perfil sonoro, recordatorios. No salen en el rider. */
  notasInternas?: string;
  pro: {
    pa: string;
    consolaSeparadas: boolean;
    consolaUna: boolean;
    consolaModelos?: string;
    backline: string;
  };
  plot: ElementoPlot[];
  /** Piezas que la app armó y la persona quitó a mano: no se vuelven a poner (D-067). */
  plotOmitidos?: string[];
  /** Medidas reales del escenario del lugar, si se saben (D-072). Si no, se usa el escenario mínimo. */
  escenarioReal?: { ancho: number; fondo: number };
  /** Solo en la copia con que se ve una versión emitida, nunca guardado: el escenario mínimo con que se emitió (D-148). */
  minimoEmitido?: { ancho: number; fondo: number };
  versiones: VersionEmitida[];
  /** Opciones avanzadas (D-063). Todo opcional. */
  avanzado?: {
    program?: boolean;
    talkbackFOH?: boolean;
    talkbackMON?: boolean;
    salidaMain?: boolean;
    salidaSidefills?: boolean;
    /** Program L/R como salida (D-095), como el output list de Live Planner cuando el proveedor pone la consola. */
    salidaProgram?: boolean;
    /** Con nuestra consola, listar todas las mezclas en las salidas, como Live Planner (D-095). Opcional; por omisión solo lo que va al equipo del lugar (D-086). */
    salidasTodas?: boolean;
    /** Canales de entrada de reserva (D-095), antes del click: Live Planner ponía 1 en packed. */
    canalesSpare?: number;
    mezclasSpare?: number;
    /** Las mezclas de reserva también llevan su sistema de in-ear del lugar: se pide y se coordina su frecuencia (D-121). Se marca en cada evento. */
    spareInear?: boolean;
    colchon?: number;
    pedidos?: PedidoExtra[];
    /** Cláusulas encendidas a mano en este evento. */
    clausulas?: string[];
    /** Cláusulas que aplicarían por sus condiciones pero se apagaron en este evento (D-100). */
    clausulasFuera?: string[];
  };
}

/** Alguien que viaja con el ministerio y no toca (D-088): FOH, MON, coordinación… */
/** Integrante que no toca (D-103): ingeniero de sala, de monitores, letras, producción… Es parte del ministerio como los músicos. */
export interface MiembroEquipo {
  id: string;
  nombre: string;
  funcion: string;
  /** Invitado de un solo evento, creado en Management: solo aparece en ese evento (id del evento). */
  soloEventoId?: string;
  telefono?: string;
  /** Lo que necesita en su puesto (D-115): mesa de sala, de letras, contactos, silla, luz… */
  necesidades?: Necesidad[];
  /** Lo que escribió aparte ("Personalizar…"). */
  pedidos?: PedidoExtra[];
}

export type Cubre = 'organizador' | 'ministerio';

/** Viaje, hospedaje y alimentos del evento (D-088), como la carta al organizador de Live Planner. */
export interface Logistica {
  /** Hay que viajar o quedarse a dormir. Si no, solo cuentan comidas y green room. */
  viaja?: boolean;
  /** Quiénes del equipo que no toca van a este evento (ids de `Ministerio.equipo`), viajen o no. Se marca en "¿Quiénes van?" (D-103). */
  equipo?: string[];
  hospedaje?: { cubre?: Cubre; cuartos?: number; acomodo?: string };
  comidas?: { porDia?: number; restricciones?: string };
  greenRoom?: { requerido?: boolean; notas?: string };
  aereo?: { cubre?: Cubre; boletos?: number; notas?: string };
  terrestre?: { aeropuerto?: boolean; alLugar?: boolean; notas?: string };
  /** Quién ve hotel y transporte, si no es el contacto del día. */
  contacto?: string;
}

export interface Ministerio {
  id: string;
  nombre: string;
  contacto: string;
  descripcion: string;
  alcance: string;
  integrantes: Integrante[];
  eventos: Evento[];
  clausulas?: Clausula[];
  /** Cláusulas que se reemplazaron por condiciones resumidas (D-105); se pueden volver a agregar desde Ministerio. */
  clausulasAnteriores?: Clausula[];
  /** Quienes viajan y no tocan (D-088): se guardan una vez y en cada evento se marca quién va. */
  equipo?: MiembroEquipo[];
  /** Logo y colores de sus riders (D-116). Sin elegir, los de Riders. */
  marca?: { logo?: string; principal?: string; apoyo?: string };
  /** Archivado (D-124): no sale en el selector de ministerios; se ve y se recupera en Perfil. */
  archivado?: boolean;
}

export interface AppData {
  version: 1;
  ministerios: Ministerio[];
  actualId?: string;
  idioma: Lang;
  modo: Modo;
  /** Imágenes favoritas de la paleta del plot (D-072): 'tipo' o 'lib:<id>'. */
  favoritos?: string[];
  /** Arreglos de datos que ya corrieron una vez en este usuario (D-100), para no repetirlos. */
  migraciones?: string[];
}

export function uid(prefix = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-3)}`;
}
