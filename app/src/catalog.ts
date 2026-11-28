// Catálogo de la app (lo mantiene TdD; los ministerios lo usan, no lo editan).
// Pedidos genéricos que no fallan (D-026), recordatorios (D-030/D-055),
// opciones estándar de la industria para el Pro (D-035) e imágenes del stage plot (D-015).

import type { Canal, Familia, Lang, Necesidad, Parte, TipoNecesidad, TipoParte, Variante } from './model';
import { uid } from './model';

type T = Record<Lang, string>;

export const tx = (t: T, lang: Lang) => t[lang];

/** Pedido genérico por tipo de canal + opciones estándar (Pro). */
export const GENERICOS: Record<string, { nombre: T; preferido: string; alternativas: string[]; phantom?: boolean }> = {
  mic_voz: {
    nombre: { es: 'Micrófono de voz', en: 'Vocal microphone' },
    preferido: 'Shure Beta 58A',
    alternativas: ['Shure SM58', 'Sennheiser e 935'],
  },
  mic_voz_inalambrico: {
    nombre: { es: 'Micrófono de voz inalámbrico', en: 'Wireless vocal microphone' },
    preferido: 'Shure QLXD / ULXD con cápsula Beta 58A',
    alternativas: ['Sennheiser EW-D con cápsula e 935', 'Shure SLXD con cápsula SM58'],
  },
  mic_instrumento: {
    nombre: { es: 'Micrófono para instrumento', en: 'Instrument microphone' },
    preferido: 'Shure SM81',
    alternativas: ['AKG C451 B', 'Rode NT5'],
    phantom: true,
  },
  mic_bombo_in: {
    nombre: { es: 'Micrófono de bombo (dentro)', en: 'Kick drum mic (inside)' },
    preferido: 'Shure Beta 91A',
    alternativas: ['Sennheiser e 901'],
    phantom: true,
  },
  mic_bombo_out: {
    nombre: { es: 'Micrófono de bombo (fuera)', en: 'Kick drum mic (outside)' },
    preferido: 'Shure Beta 52A',
    alternativas: ['AKG D112', 'Audix D6'],
  },
  mic_tarola: {
    nombre: { es: 'Micrófono de tarola', en: 'Snare mic' },
    preferido: 'Shure SM57',
    alternativas: ['Shure Beta 57A', 'Sennheiser e 905'],
  },
  mic_tom: {
    nombre: { es: 'Micrófono de tom', en: 'Tom mic' },
    preferido: 'Sennheiser e 604',
    alternativas: ['Shure Beta 98AMP', 'Shure SM57'],
  },
  mic_overhead: {
    nombre: { es: 'Micrófono aéreo (overhead)', en: 'Overhead microphone' },
    preferido: 'Shure SM81',
    alternativas: ['AKG C451 B', 'Neumann KM 184'],
    phantom: true,
  },
  mic_amplificador: {
    nombre: { es: 'Micrófono para amplificador', en: 'Amplifier microphone' },
    preferido: 'Shure SM57',
    alternativas: ['Sennheiser e 906'],
  },
  mic_cajon: {
    nombre: { es: 'Micrófono para cajón', en: 'Cajón microphone' },
    preferido: 'Shure Beta 91A',
    alternativas: ['Shure SM57', 'Shure Beta 52A'],
  },
  di: {
    nombre: { es: 'Caja directa o entrada de instrumento', en: 'DI box or instrument input' },
    preferido: 'Caja directa activa Radial J48',
    alternativas: ['BSS AR-133', 'Klark Teknik DN100', 'Entrada de instrumento (Hi-Z) en consola'],
  },
  linea: {
    nombre: { es: 'Línea balanceada (XLR)', en: 'Balanced line (XLR)' },
    preferido: 'Línea balanceada desde procesador',
    alternativas: ['Caja directa'],
  },
  // El click sale de una laptop, teléfono o metrónomo: llega a la consola por caja directa y cable XLR (D-098).
  click: {
    nombre: { es: 'Click por caja directa (y cable XLR)', en: 'Click via DI box (and XLR cable)' },
    preferido: 'Caja directa (DI) + cable XLR',
    alternativas: ['Salida balanceada de su interfaz'],
  },
  mic_talkback: {
    nombre: { es: 'Micrófono de talkback (alámbrico, con switch)', en: 'Talkback mic (wired, with switch)' },
    preferido: 'Shure SM58S',
    alternativas: ['Shure SM58'],
  },
  linea_program: {
    nombre: { es: 'Línea desde la consola del evento', en: 'Line from the event console' },
    preferido: 'XLR de línea desde la consola del evento',
    alternativas: [],
  },
};

export const NECESIDADES: Record<TipoNecesidad, { nombre: T; categoria: 'microfonos' | 'backline' | 'lugar' }> = {
  base_mic: { nombre: { es: 'Base de micrófono con brazo', en: 'Boom mic stand' }, categoria: 'microfonos' },
  base_mic_corta: { nombre: { es: 'Base corta de micrófono', en: 'Short mic stand' }, categoria: 'microfonos' },
  base_teclado: { nombre: { es: 'Base para teclado', en: 'Keyboard stand' }, categoria: 'backline' },
  base_guitarra: { nombre: { es: 'Base para guitarra', en: 'Guitar stand' }, categoria: 'backline' },
  banco_bateria: { nombre: { es: 'Banco de batería', en: 'Drum throne' }, categoria: 'backline' },
  alfombra: { nombre: { es: 'Alfombra para batería', en: 'Drum rug' }, categoria: 'backline' },
  amplificador_guitarra: { nombre: { es: 'Amplificador de guitarra', en: 'Guitar amplifier' }, categoria: 'backline' },
  contacto: { nombre: { es: 'Contacto eléctrico en su posición', en: 'Power outlet at their position' }, categoria: 'lugar' },
  silla: { nombre: { es: 'Silla sin brazos', en: 'Armless chair' }, categoria: 'lugar' },
  mesa: { nombre: { es: 'Mesa pequeña', en: 'Small table' }, categoria: 'lugar' },
  atril: { nombre: { es: 'Atril', en: 'Music stand' }, categoria: 'lugar' },
  soporte_ipad: { nombre: { es: 'Soporte para iPad o tableta', en: 'iPad or tablet stand' }, categoria: 'lugar' },
  banco: { nombre: { es: 'Banco alto sin respaldo', en: 'Tall backless stool' }, categoria: 'lugar' },
  // Del puesto del equipo técnico (D-115).
  mesa_foh: { nombre: { es: 'Mesa para sala (FOH), 2 × 1.5 m', en: 'FOH table, 2 × 1.5 m' }, categoria: 'lugar' },
  mesa_letras: { nombre: { es: 'Mesa para letras / ProPresenter', en: 'Lyrics / ProPresenter table' }, categoria: 'lugar' },
  luz_lectura: { nombre: { es: 'Luz de lectura', en: 'Reading light' }, categoria: 'lugar' },
  circuito: { nombre: { es: 'Circuito eléctrico dedicado (20 A)', en: 'Dedicated power circuit (20 A)' }, categoria: 'lugar' },
};

/** Lo que se puede pedir para el puesto del equipo técnico (D-115). */
export const NECESIDADES_PUESTO: TipoNecesidad[] = ['mesa_foh', 'mesa_letras', 'silla', 'contacto', 'circuito', 'luz_lectura', 'mesa'];

/** Lo típico de cada puesto (D-115): se sugiere al elegir la función; nunca se agrega solo. */
export const TIPICO_PUESTO: { rx: RegExp; nombre: T; items: [TipoNecesidad, number][] }[] = [
  {
    rx: /sala|foh/i,
    nombre: { es: 'sala', en: 'FOH' },
    items: [
      ['mesa_foh', 1],
      ['circuito', 2],
      ['silla', 1],
    ],
  },
  {
    rx: /letras|propresenter|proyecci/i,
    nombre: { es: 'letras', en: 'lyrics' },
    items: [
      ['mesa_letras', 1],
      ['silla', 1],
      ['contacto', 1],
      ['luz_lectura', 1],
    ],
  },
];

export const FAMILIA_NOMBRE: Record<Familia, T> = {
  bateria: { es: 'Batería', en: 'Drums' },
  percusion: { es: 'Percusión', en: 'Percussion' },
  bajo: { es: 'Bajo', en: 'Bass' },
  guitarras: { es: 'Guitarras', en: 'Guitars' },
  teclados: { es: 'Teclados', en: 'Keys' },
  voces: { es: 'Voces', en: 'Vocals' },
  palabra: { es: 'Palabra', en: 'Speech' },
  pistas: { es: 'Pistas y click', en: 'Tracks and click' },
  comunicacion: { es: 'Comunicación', en: 'Talkback' },
};

interface PlantillaCanal {
  nombre: T;
  ancho?: 'mono' | 'estereo';
  conexion: Canal['conexion'];
  generico: keyof typeof GENERICOS;
  soloInEar?: boolean;
}
interface PlantillaVariante {
  nombre: T;
  canales: PlantillaCanal[];
  necesidades?: [TipoNecesidad, number][];
  nota?: T;
}
interface PlantillaParte {
  nombre: T;
  familia: Familia;
  recordatorio: T;
  variantes: PlantillaVariante[];
}

const ch = (es: string, en: string, conexion: Canal['conexion'], generico: keyof typeof GENERICOS, ancho: 'mono' | 'estereo' = 'mono', soloInEar?: boolean): PlantillaCanal => ({
  nombre: { es, en },
  conexion,
  generico,
  ancho,
  soloInEar,
});

export const PARTES: Record<TipoParte, PlantillaParte> = {
  voz: {
    nombre: { es: 'Voz', en: 'Vocals' },
    familia: 'voces',
    recordatorio: {
      es: 'Si canta y toca, el micrófono va en la posición de su instrumento, con base de brazo.',
      en: 'If they sing and play, the mic goes at their instrument position, on a boom stand.',
    },
    variantes: [
      { nombre: { es: 'Alámbrica', en: 'Wired' }, canales: [ch('Voz', 'Vocal', 'mic', 'mic_voz')], necesidades: [['base_mic', 1]] },
      { nombre: { es: 'Inalámbrica', en: 'Wireless' }, canales: [ch('Voz', 'Vocal', 'mic', 'mic_voz_inalambrico')], necesidades: [['base_mic', 1]] },
    ],
  },
  guitarra_acustica: {
    nombre: { es: 'Guitarra acústica', en: 'Acoustic guitar' },
    familia: 'guitarras',
    recordatorio: {
      es: 'Si se conecta con cable, necesita caja directa o entrada de instrumento en la consola.',
      en: 'If it plugs in, it needs a DI box or an instrument input on the console.',
    },
    variantes: [
      { nombre: { es: 'Se conecta con cable', en: 'Plugs in' }, canales: [ch('Guitarra acústica', 'Acoustic guitar', 'di', 'di')], necesidades: [['base_guitarra', 1]] },
      {
        nombre: { es: 'Sin conexión (microfoneada)', en: 'No pickup (miked)' },
        canales: [ch('Guitarra acústica', 'Acoustic guitar', 'mic', 'mic_instrumento')],
        necesidades: [
          ['base_mic_corta', 1],
          ['base_guitarra', 1],
        ],
      },
    ],
  },
  guitarra_electrica: {
    nombre: { es: 'Guitarra eléctrica', en: 'Electric guitar' },
    familia: 'guitarras',
    recordatorio: {
      es: 'Con amplificador se microfonea el amplificador; con procesador va directo a la consola. Los pedales necesitan contacto.',
      en: 'With an amp, the amp is miked; with a processor it goes straight to the console. Pedals need power.',
    },
    variantes: [
      { nombre: { es: 'Directo en estéreo', en: 'Direct, stereo' }, canales: [ch('Guitarra eléctrica', 'Electric guitar', 'linea', 'linea', 'estereo')], necesidades: [['contacto', 1]] },
      { nombre: { es: 'Directo en mono', en: 'Direct, mono' }, canales: [ch('Guitarra eléctrica', 'Electric guitar', 'linea', 'linea')], necesidades: [['contacto', 1]] },
      {
        nombre: { es: 'Con amplificador', en: 'With amplifier' },
        canales: [ch('Guitarra eléctrica', 'Electric guitar', 'mic', 'mic_amplificador')],
        necesidades: [
          ['base_mic_corta', 1],
          ['contacto', 1],
        ],
      },
    ],
  },
  bajo: {
    nombre: { es: 'Bajo', en: 'Bass' },
    familia: 'bajo',
    recordatorio: {
      es: 'Siempre conviene una caja directa, aunque traiga amplificador.',
      en: 'Always use a DI box, even with an amplifier.',
    },
    variantes: [
      { nombre: { es: 'Directo', en: 'Direct' }, canales: [ch('Bajo', 'Bass', 'di', 'di')], necesidades: [] },
      { nombre: { es: 'Con amplificador', en: 'With amplifier' }, canales: [ch('Bajo', 'Bass', 'di', 'di')], necesidades: [['contacto', 1]] },
      { nombre: { es: 'Con bajo sintetizado', en: 'With synth bass' }, canales: [ch('Bajo', 'Bass', 'di', 'di'), ch('Bajo sintetizado', 'Synth bass', 'di', 'di')], necesidades: [['contacto', 1]] },
    ],
  },
  teclado: {
    nombre: { es: 'Teclado', en: 'Keyboard' },
    familia: 'teclados',
    recordatorio: {
      es: 'Dos líneas (estéreo) = dos cajas directas. La base y el pedal de sustain se olvidan seguido.',
      en: 'Two lines (stereo) = two DI boxes. The stand and sustain pedal are often forgotten.',
    },
    variantes: [
      {
        nombre: { es: 'Un teclado en estéreo', en: 'One keyboard, stereo' },
        canales: [ch('Teclado', 'Keys', 'di', 'di', 'estereo')],
        necesidades: [
          ['base_teclado', 1],
          ['contacto', 1],
        ],
      },
      {
        nombre: { es: 'Un teclado en mono', en: 'One keyboard, mono' },
        canales: [ch('Teclado', 'Keys', 'di', 'di')],
        necesidades: [
          ['base_teclado', 1],
          ['contacto', 1],
        ],
      },
      {
        nombre: { es: 'Dos teclados en estéreo', en: 'Two keyboards, stereo' },
        canales: [ch('Teclado', 'Keys', 'di', 'di', 'estereo'), ch('Synth', 'Synth', 'di', 'di', 'estereo')],
        necesidades: [
          ['base_teclado', 1],
          ['contacto', 1],
        ],
        nota: { es: 'Base doble para teclado.', en: 'Double keyboard stand.' },
      },
    ],
  },
  bateria: {
    nombre: { es: 'Batería', en: 'Drums' },
    familia: 'bateria',
    recordatorio: {
      es: 'La acústica hay que microfonearla (bombo, tarola, toms y aéreos). La electrónica sale por cajas directas.',
      en: 'Acoustic drums must be miked (kick, snare, toms, overheads). Electronic drums go out through DI boxes.',
    },
    variantes: [
      {
        nombre: { es: 'Acústica', en: 'Acoustic' },
        canales: [
          ch('Bombo dentro', 'Kick in', 'mic', 'mic_bombo_in'),
          ch('Bombo fuera', 'Kick out', 'mic', 'mic_bombo_out'),
          ch('Tarola arriba', 'Snare top', 'mic', 'mic_tarola'),
          ch('Tarola abajo', 'Snare bottom', 'mic', 'mic_tarola'),
          ch('Tom 1', 'Tom 1', 'mic', 'mic_tom'),
          ch('Tom 2', 'Tom 2', 'mic', 'mic_tom'),
          ch('Aéreos (OH)', 'Overheads', 'mic', 'mic_overhead', 'estereo'),
        ],
        necesidades: [
          ['base_mic_corta', 4],
          ['base_mic', 2],
          ['banco_bateria', 1],
          ['alfombra', 1],
        ],
      },
      // Octapad y batería electrónica implican lo mismo: salen por cajas directas (D-091).
      {
        nombre: { es: 'Octapad / batería electrónica', en: 'Octapad / electronic drums' },
        canales: [
          ch('Bombo', 'Kick', 'di', 'di'),
          ch('Tarola', 'Snare', 'di', 'di'),
          ch('Tom L', 'Tom L', 'di', 'di'),
          ch('Tom R', 'Tom R', 'di', 'di'),
          ch('Aéreos (OH)', 'Overheads', 'di', 'di', 'estereo'),
        ],
        necesidades: [
          ['banco_bateria', 1],
          ['contacto', 1],
        ],
      },
    ],
  },
  percusion: {
    nombre: { es: 'Percusión', en: 'Percussion' },
    familia: 'percusion',
    recordatorio: {
      es: 'Cada instrumento de percusión puede necesitar su micrófono. El cajón se toca sentado.',
      en: 'Each percussion instrument may need its own mic. Cajón is played seated.',
    },
    variantes: [
      {
        nombre: { es: 'Cajón', en: 'Cajón' },
        canales: [ch('Cajón', 'Cajón', 'mic', 'mic_cajon')],
        necesidades: [
          ['base_mic_corta', 1],
          ['silla', 1],
        ],
      },
      { nombre: { es: 'Shakers en estéreo', en: 'Shakers, stereo' }, canales: [ch('Shakers', 'Shakers', 'mic', 'mic_instrumento', 'estereo')], necesidades: [['base_mic', 2]] },
      {
        nombre: { es: 'Shakers + pads en estéreo', en: 'Shakers + pads, stereo' },
        canales: [ch('Shakers', 'Shakers', 'mic', 'mic_instrumento', 'estereo'), ch('Pads', 'Pads', 'di', 'di', 'estereo')],
        necesidades: [
          ['base_mic', 2],
          ['contacto', 1],
        ],
      },
    ],
  },
  pistas: {
    nombre: { es: 'Pistas', en: 'Backing tracks' },
    familia: 'pistas',
    recordatorio: {
      es: 'Las pistas estéreo necesitan dos cajas directas. La computadora necesita mesa y contacto cerca de quien la opera.',
      en: 'Stereo tracks need two DI boxes. The computer needs a table and power near its operator.',
    },
    variantes: [
      {
        nombre: { es: 'Desde su computadora', en: 'From their computer' },
        canales: [ch('Pista', 'Tracks', 'di', 'di', 'estereo')],
        necesidades: [
          ['mesa', 1],
          ['contacto', 1],
        ],
      },
      { nombre: { es: 'Desde teléfono o tableta', en: 'From phone or tablet' }, canales: [ch('Pista', 'Tracks', 'di', 'di', 'estereo')], necesidades: [] },
      {
        nombre: { es: 'La reproduce el sonidista', en: 'Played by the sound engineer' },
        canales: [],
        necesidades: [],
        nota: { es: 'La pista se entrega antes al sonidista del lugar y se reproduce desde la consola.', en: 'The track is sent ahead to the venue engineer and played from the console.' },
      },
    ],
  },
  // Se pregunta quién LANZA el click, no si se toca con click (D-098).
  click: {
    nombre: { es: 'Lanza el click', en: 'Runs the click' },
    familia: 'pistas',
    recordatorio: {
      es: 'El click sale de una laptop o teléfono: necesita una caja directa y un cable XLR para llegar a la consola. Solo va a los in-ears, nunca a la sala.',
      en: 'The click comes from a laptop or phone: it needs a DI box and an XLR cable to reach the console. It only goes to in-ears, never to the room.',
    },
    variantes: [
      { nombre: { es: 'Sí, lo lanza', en: 'Yes, runs it' }, canales: [ch('Click', 'Click', 'di', 'click', 'mono', true)], necesidades: [] },
      { nombre: { es: 'No en este evento', en: 'Not at this event' }, canales: [], necesidades: [] },
    ],
  },
  comunicacion: {
    nombre: { es: 'Talkback / comunicación', en: 'Talkback / comms' },
    familia: 'comunicacion',
    recordatorio: {
      es: 'El talkback es para comunicación interna (director musical, FOH, MON). Solo va a los in-ears, nunca a la sala.',
      en: 'Talkback is for internal communication (music director, FOH, MON). It only goes to in-ears, never to the room.',
    },
    variantes: [{ nombre: { es: 'Talkback alámbrico', en: 'Wired talkback' }, canales: [ch('Talkback', 'Talkback', 'mic', 'mic_talkback', 'mono', true)], necesidades: [['base_mic', 1]] }],
  },
  otro: {
    nombre: { es: 'Otro instrumento', en: 'Other instrument' },
    familia: 'guitarras',
    recordatorio: {
      es: 'Con pastilla: caja directa. Sin pastilla: micrófono para instrumento.',
      en: 'With a pickup: DI box. Without: instrument mic.',
    },
    variantes: [
      { nombre: { es: 'Con pastilla', en: 'With pickup' }, canales: [ch('Instrumento', 'Instrument', 'di', 'di')], necesidades: [] },
      { nombre: { es: 'Con micrófono', en: 'Miked' }, canales: [ch('Instrumento', 'Instrument', 'mic', 'mic_instrumento')], necesidades: [['base_mic', 1]] },
    ],
  },
};

export const TIPOS_PARTE: TipoParte[] = ['voz', 'guitarra_acustica', 'guitarra_electrica', 'bajo', 'teclado', 'bateria', 'percusion', 'pistas', 'click', 'comunicacion', 'otro'];

function crearVariante(tipo: TipoParte, p: PlantillaVariante, lang: Lang): Variante {
  const familia = PARTES[tipo].familia;
  return {
    id: uid('var'),
    nombre: p.nombre[lang],
    nota: p.nota?.[lang],
    canales: p.canales.map((c) => {
      const g = GENERICOS[c.generico];
      return {
        id: uid('ch'),
        nombre: c.nombre[lang],
        ancho: c.ancho ?? 'mono',
        conexion: c.conexion,
        familia,
        generico: c.generico,
        preferido: g.preferido,
        alternativas: [...g.alternativas],
        phantom: g.phantom ?? false,
        soloInEar: c.soloInEar,
      };
    }),
    necesidades: (p.necesidades ?? []).map(([t, n]): Necesidad => ({ tipo: t, cantidad: n })),
  };
}

/** Crea una parte con todas las variantes del catálogo. El usuario borra las que no use. */
export function crearParte(tipo: TipoParte, lang: Lang, soloVariantes?: number[]): Parte {
  const plantilla = PARTES[tipo];
  const elegidas = soloVariantes ? plantilla.variantes.filter((_, i) => soloVariantes.includes(i)) : plantilla.variantes;
  return {
    id: uid('parte'),
    tipo,
    variantes: elegidas.map((v) => crearVariante(tipo, v, lang)),
  };
}

/** Tipo de canal por defecto al agregar un canal nuevo a una parte. */
const GENERICO_DEFAULT: Record<TipoParte, keyof typeof GENERICOS> = {
  voz: 'mic_voz',
  guitarra_acustica: 'di',
  guitarra_electrica: 'linea',
  bajo: 'di',
  teclado: 'di',
  bateria: 'di',
  percusion: 'mic_instrumento',
  pistas: 'di',
  click: 'click',
  comunicacion: 'mic_talkback',
  otro: 'di',
};

export function conexionDe(generico: string): Canal['conexion'] {
  if (generico.startsWith('mic_')) return 'mic';
  if (generico === 'click') return 'di';
  if (generico === 'di') return 'di';
  return 'linea';
}

/** Un canal nuevo con los valores estándar de su tipo (D-058). */
export function canalNuevo(tipo: TipoParte, lang: Lang, generico: string = GENERICO_DEFAULT[tipo]): Canal {
  const g = GENERICOS[generico];
  return {
    id: uid('ch'),
    nombre: lang === 'es' ? 'Canal nuevo' : 'New channel',
    ancho: 'mono',
    conexion: conexionDe(generico),
    familia: PARTES[tipo].familia,
    generico,
    preferido: g.preferido,
    alternativas: [...g.alternativas],
    phantom: g.phantom ?? false,
    soloInEar: SOLO_INEAR.includes(generico) ? true : undefined,
  };
}

/** Aplica los valores estándar de otro tipo de canal, conservando nombre y ancho. */
export function cambiarGenerico(c: Canal, generico: string) {
  const g = GENERICOS[generico];
  c.generico = generico;
  c.conexion = conexionDe(generico);
  c.preferido = g.preferido;
  c.alternativas = [...g.alternativas];
  c.phantom = g.phantom ?? false;
  c.soloInEar = SOLO_INEAR.includes(generico) ? true : undefined;
}

/** Tipos de canal que solo van a in-ears, nunca a la sala. */
export const SOLO_INEAR = ['click', 'mic_talkback', 'linea_program'];

export function variantePersonalizada(tipo: TipoParte, lang: Lang): Variante {
  return {
    id: uid('var'),
    nombre: lang === 'es' ? 'Forma personalizada' : 'Custom setup',
    canales: [canalNuevo(tipo, lang)],
    necesidades: [],
  };
}

export const GENERICOS_ORDEN = [
  'mic_voz',
  'mic_voz_inalambrico',
  'mic_instrumento',
  'mic_bombo_in',
  'mic_bombo_out',
  'mic_tarola',
  'mic_tom',
  'mic_overhead',
  'mic_amplificador',
  'mic_cajon',
  'di',
  'linea',
  'click',
  'mic_talkback',
  'linea_program',
];

/** Sugerencias de base o soporte por canal (D-063 A). */
export const BASES: T[] = [
  { es: 'Base con brazo', en: 'Boom stand' },
  { es: 'Base recta', en: 'Straight stand' },
  { es: 'Base corta', en: 'Short stand' },
  { es: 'Soporte de iPad en la base', en: 'iPad holder on the stand' },
  { es: 'Clip al instrumento', en: 'Clip on the instrument' },
  { es: 'Sin base', en: 'No stand' },
];

/** Cláusulas sugeridas, a partir de lo que usaba Live Planner (D-063 D). Cada ministerio las edita. */
export const CLAUSULAS_SUGERIDAS: { titulo: T; texto: T }[] = [
  {
    titulo: { es: 'Sistema montado antes de nuestra llegada', en: 'System ready before we arrive' },
    texto: {
      es: 'Al llegar los músicos, el sistema de audio debe estar montado, patcheado y listo para el line check: PA encendido, consolas operativas, stagebox y cableado conectados, y monitoreo funcionando. Cualquier retraso en el montaje se descuenta de la prueba de sonido.',
      en: 'When the musicians arrive, the audio system must be set up, patched and ready for line check: PA on, consoles running, stagebox and cabling connected, and monitoring working. Any setup delay comes out of soundcheck time.',
    },
  },
  {
    titulo: { es: 'Posición de FOH', en: 'FOH position' },
    texto: {
      es: 'Centrada en el eje de la sala, a 50–70 % del largo, con vista directa al escenario. Espacio mínimo de 2 × 1.5 m y 2 circuitos dedicados a menos de 1 m.',
      en: 'Centered in the room, at 50–70% of its length, with a clear view of the stage. At least 2 × 1.5 m and 2 dedicated circuits within 1 m.',
    },
  },
  {
    titulo: { es: 'Eléctrico', en: 'Power' },
    texto: {
      es: 'Mínimo 3 contactos de 120 V por posición de músico. Audio en circuitos dedicados, separados de la iluminación, con tierra física. Si es al aire libre, generador con regulación de voltaje.',
      en: 'At least 3 × 120 V outlets per musician position. Audio on dedicated circuits, separate from lighting, properly grounded. Outdoors, a generator with voltage regulation.',
    },
  },
  {
    titulo: { es: 'Perfil sonoro (SPL)', en: 'Sound profile (SPL)' },
    texto: {
      es: 'Modo retiro / adoración: 85–92 dBA promedio en FOH, picos de 98 dBA. Escenario contenido gracias a los in-ears.',
      en: 'Retreat / worship mode: 85–92 dBA average at FOH, 98 dBA peaks. Quiet stage thanks to in-ears.',
    },
  },
  {
    titulo: { es: 'Personal técnico del proveedor', en: 'Provider crew' },
    texto: {
      es: 'Un técnico de sistema durante todo el evento, más un técnico de escenario para el patch y cambios de último momento.',
      en: 'One system tech for the whole event, plus a stage tech for patching and last-minute changes.',
    },
  },
  {
    titulo: { es: 'Grabación y fotografía', en: 'Recording and photography' },
    texto: {
      es: 'Si el evento se graba o transmite, avisarnos antes. Sin flash directo en momentos de oración o adoración, y sin obstruir la vista de FOH.',
      en: 'If the event is recorded or streamed, let us know in advance. No direct flash during prayer or worship moments, and keep the FOH sightline clear.',
    },
  },
  {
    titulo: { es: 'Prioridad pastoral', en: 'Pastoral priority' },
    texto: {
      es: 'La prioridad pastoral está sobre la técnica: si el celebrante o el líder pastoral pide bajar el nivel, se atiende de inmediato.',
      en: 'Pastoral priority comes before technical priority: if the celebrant or pastoral leader asks to lower the level, it is done right away.',
    },
  },
];

/** Metros cuadrados sugeridos por persona en el escenario (criterio de Live Planner). */

export function nombreParte(p: Parte, lang: Lang): string {
  return p.nombre || PARTES[p.tipo].nombre[lang];
}

export const ALCANCE_DEFAULT: T = {
  es: 'Este rider cubre lo que el ministerio necesita para su participación musical. No incluye el sonido de la palabra, el altar ni la iluminación del evento.',
  en: 'This rider covers what the ministry needs for its musical participation. It does not include sound for speakers, the altar, or event lighting.',
};

// --- Presets de canales por instrumento (D-079) ---
// Para empezar rápido: eliges uno y llena los canales de esa forma de tocar. Después se ajusta canal por canal.
const PRESETS: Partial<Record<TipoParte, PlantillaVariante[]>> = {
  voz: [
    { nombre: { es: 'Alámbrica · 1 canal', en: 'Wired · 1 channel' }, canales: [ch('Voz', 'Vocal', 'mic', 'mic_voz')] },
    { nombre: { es: 'Inalámbrica · 1 canal', en: 'Wireless · 1 channel' }, canales: [ch('Voz', 'Vocal', 'mic', 'mic_voz_inalambrico')] },
  ],
  guitarra_acustica: [
    { nombre: { es: 'Con cable · 1 canal', en: 'Plugged in · 1 channel' }, canales: [ch('Guitarra acústica', 'Acoustic guitar', 'di', 'di')] },
    {
      nombre: { es: 'Con cable y micrófono · 2 canales', en: 'Plugged in and miked · 2 channels' },
      canales: [ch('Guitarra acústica DI', 'Acoustic guitar DI', 'di', 'di'), ch('Guitarra acústica mic', 'Acoustic guitar mic', 'mic', 'mic_instrumento')],
    },
    { nombre: { es: 'Solo micrófono · 1 canal', en: 'Miked only · 1 channel' }, canales: [ch('Guitarra acústica', 'Acoustic guitar', 'mic', 'mic_instrumento')] },
  ],
  guitarra_electrica: [
    { nombre: { es: 'Amplificador microfoneado · 1 canal', en: 'Miked amp · 1 channel' }, canales: [ch('Guitarra eléctrica', 'Electric guitar', 'mic', 'mic_amplificador')] },
    { nombre: { es: 'Modelador en estéreo · 2 canales', en: 'Modeler, stereo · 2 channels' }, canales: [ch('Guitarra eléctrica', 'Electric guitar', 'linea', 'linea', 'estereo')] },
    { nombre: { es: 'Modelador en mono · 1 canal', en: 'Modeler, mono · 1 channel' }, canales: [ch('Guitarra eléctrica', 'Electric guitar', 'linea', 'linea')] },
  ],
  bajo: [
    { nombre: { es: 'Directo · 1 canal', en: 'Direct · 1 channel' }, canales: [ch('Bajo', 'Bass', 'di', 'di')] },
    { nombre: { es: 'Directo y amplificador · 2 canales', en: 'Direct and amp · 2 channels' }, canales: [ch('Bajo DI', 'Bass DI', 'di', 'di'), ch('Bajo amp', 'Bass amp', 'mic', 'mic_amplificador')] },
    { nombre: { es: 'Directo y bajo sintetizado · 2 canales', en: 'Direct and synth bass · 2 channels' }, canales: [ch('Bajo', 'Bass', 'di', 'di'), ch('Bajo sintetizado', 'Synth bass', 'di', 'di')] },
  ],
  teclado: [
    { nombre: { es: 'Mono · 1 canal', en: 'Mono · 1 channel' }, canales: [ch('Teclado', 'Keys', 'di', 'di')] },
    { nombre: { es: 'Estéreo · 2 canales', en: 'Stereo · 2 channels' }, canales: [ch('Teclado', 'Keys', 'di', 'di', 'estereo')] },
    { nombre: { es: 'Estéreo y sintetizador · 4 canales', en: 'Stereo and synth · 4 channels' }, canales: [ch('Teclado', 'Keys', 'di', 'di', 'estereo'), ch('Synth', 'Synth', 'di', 'di', 'estereo')] },
  ],
  bateria: [
    {
      nombre: { es: 'Básica · 4 canales', en: 'Basic · 4 channels' },
      canales: [ch('Bombo', 'Kick', 'mic', 'mic_bombo_out'), ch('Tarola', 'Snare', 'mic', 'mic_tarola'), ch('Aéreos (OH)', 'Overheads', 'mic', 'mic_overhead', 'estereo')],
    },
    {
      nombre: { es: 'Estándar · 7 canales', en: 'Standard · 7 channels' },
      canales: [
        ch('Bombo', 'Kick', 'mic', 'mic_bombo_out'),
        ch('Tarola', 'Snare', 'mic', 'mic_tarola'),
        ch('Hi-hat', 'Hi-hat', 'mic', 'mic_overhead'),
        ch('Tom 1', 'Tom 1', 'mic', 'mic_tom'),
        ch('Tom de piso', 'Floor tom', 'mic', 'mic_tom'),
        ch('Aéreos (OH)', 'Overheads', 'mic', 'mic_overhead', 'estereo'),
      ],
    },
    {
      nombre: { es: 'Completa · 9 canales', en: 'Full · 9 channels' },
      canales: [
        ch('Bombo dentro', 'Kick in', 'mic', 'mic_bombo_in'),
        ch('Bombo fuera', 'Kick out', 'mic', 'mic_bombo_out'),
        ch('Tarola arriba', 'Snare top', 'mic', 'mic_tarola'),
        ch('Tarola abajo', 'Snare bottom', 'mic', 'mic_tarola'),
        ch('Hi-hat', 'Hi-hat', 'mic', 'mic_overhead'),
        ch('Tom 1', 'Tom 1', 'mic', 'mic_tom'),
        ch('Tom de piso', 'Floor tom', 'mic', 'mic_tom'),
        ch('Aéreos (OH)', 'Overheads', 'mic', 'mic_overhead', 'estereo'),
      ],
    },
    {
      nombre: { es: 'Grande · 12 canales', en: 'Large · 12 channels' },
      canales: [
        ch('Bombo dentro', 'Kick in', 'mic', 'mic_bombo_in'),
        ch('Bombo fuera', 'Kick out', 'mic', 'mic_bombo_out'),
        ch('Tarola arriba', 'Snare top', 'mic', 'mic_tarola'),
        ch('Tarola abajo', 'Snare bottom', 'mic', 'mic_tarola'),
        ch('Hi-hat', 'Hi-hat', 'mic', 'mic_overhead'),
        ch('Tom 1', 'Tom 1', 'mic', 'mic_tom'),
        ch('Tom 2', 'Tom 2', 'mic', 'mic_tom'),
        ch('Tom de piso', 'Floor tom', 'mic', 'mic_tom'),
        ch('Ride', 'Ride', 'mic', 'mic_overhead'),
        ch('Aéreos (OH)', 'Overheads', 'mic', 'mic_overhead', 'estereo'),
        ch('Ambiente (room)', 'Room', 'mic', 'mic_overhead'),
      ],
    },
    { nombre: { es: 'Electrónica en estéreo · 2 canales', en: 'Electronic, stereo · 2 channels' }, canales: [ch('Batería', 'Drums', 'di', 'di', 'estereo')] },
  ],
  percusion: [
    { nombre: { es: 'Cajón · 1 canal', en: 'Cajón · 1 channel' }, canales: [ch('Cajón', 'Cajón', 'mic', 'mic_cajon')] },
    { nombre: { es: 'Congas · 2 canales', en: 'Congas · 2 channels' }, canales: [ch('Conga 1', 'Conga 1', 'mic', 'mic_instrumento'), ch('Conga 2', 'Conga 2', 'mic', 'mic_instrumento')] },
    {
      nombre: { es: 'Congas, bongós y shaker · 4 canales', en: 'Congas, bongos and shaker · 4 channels' },
      canales: [
        ch('Conga 1', 'Conga 1', 'mic', 'mic_instrumento'),
        ch('Conga 2', 'Conga 2', 'mic', 'mic_instrumento'),
        ch('Bongós', 'Bongos', 'mic', 'mic_instrumento'),
        ch('Shaker', 'Shaker', 'mic', 'mic_overhead'),
      ],
    },
    { nombre: { es: 'Pads en estéreo · 2 canales', en: 'Pads, stereo · 2 channels' }, canales: [ch('Pads', 'Pads', 'di', 'di', 'estereo')] },
  ],
  pistas: [
    { nombre: { es: 'Pista en estéreo · 2 canales', en: 'Stereo tracks · 2 channels' }, canales: [ch('Pista', 'Tracks', 'di', 'di', 'estereo')] },
    {
      nombre: { es: 'Pista en estéreo y guía · 3 canales', en: 'Stereo tracks and guide · 3 channels' },
      canales: [ch('Pista', 'Tracks', 'di', 'di', 'estereo'), ch('Guía', 'Guide', 'di', 'di', 'mono', true)],
    },
  ],
};

export function presetsDe(tipo: TipoParte, lang: Lang): string[] {
  return (PRESETS[tipo] ?? []).map((p) => p.nombre[lang]);
}

/** Los canales de un preset, listos para poner en una forma de tocar. */
export function canalesDePreset(tipo: TipoParte, indice: number, lang: Lang): Canal[] {
  const p = PRESETS[tipo]?.[indice];
  return p ? crearVariante(tipo, { ...p, necesidades: [] }, lang).canales : [];
}

// ---------- Backline que se pide al lugar (D-084) ----------
// Lo típico por instrumento, tomado del rider de batería de Kayros (Live Planner, backline.yaml) y de riders reales.
// Banco, alfombra y bases ya se piden en "lo que necesita en su lugar", así que aquí no se repiten.
type PiezaTipica = { nombre: T; detalle?: T; cantidad: number };
const pz = (es: string, en: string, cantidad = 1, dEs?: string, dEn?: string): PiezaTipica => ({
  nombre: { es, en },
  cantidad,
  detalle: dEs ? { es: dEs, en: dEn ?? dEs } : undefined,
});

/** Funciones típicas del equipo que no toca (D-103); se puede escribir otra. */
export const FUNCIONES_EQUIPO: T[] = [
  { es: 'Ingeniero de sala (FOH)', en: 'FOH engineer' },
  { es: 'Ingeniero de monitores (MON)', en: 'Monitor engineer' },
  { es: 'Letras / ProPresenter', en: 'Lyrics / ProPresenter' },
  { es: 'Producción / road manager', en: 'Production / road manager' },
  { es: 'Técnico de backline', en: 'Backline tech' },
  { es: 'Luces', en: 'Lighting' },
  { es: 'Video / transmisión', en: 'Video / streaming' },
  { es: 'Fotografía', en: 'Photography' },
];

export const BACKLINE: Partial<Record<TipoParte, { generico: T; tipico: PiezaTipica[]; marcas: T; condiciones: T }>> = {
  bateria: {
    generico: { es: 'Batería completa (bombo, tarola, toms, platillos y herrajes)', en: 'Full drum kit (kick, snare, toms, cymbals and hardware)' },
    tipico: [
      pz('Bombo', 'Kick drum', 1, '22" × 16–18"'),
      pz('Tarola', 'Snare drum', 1, '14" × 5.5–6.5"'),
      pz('Tom aéreo', 'Rack tom', 1, '10" o 12"', '10" or 12"'),
      pz('Tom de piso', 'Floor tom', 1, '16"'),
      pz('Hi-hat', 'Hi-hat', 1, '14", con su atril', '14", with stand'),
      pz('Crash', 'Crash', 2, '18" y 19"', '18" and 19"'),
      pz('Ride', 'Ride', 1, '22"'),
      pz('Atril de platillo con brazo', 'Cymbal boom stand', 3),
      pz('Atril de tarola', 'Snare stand', 1),
      pz('Pedal de bombo', 'Kick pedal', 1, 'Profesional', 'Professional'),
    ],
    marcas: {
      es: 'Ej. DW, Tama, Yamaha, Pearl, Gretsch · platillos Zildjian K, Sabian HHX o Meinl Byzance',
      en: 'E.g. DW, Tama, Yamaha, Pearl, Gretsch · Zildjian K, Sabian HHX or Meinl Byzance cymbals',
    },
    condiciones: { es: 'Ej. afinada, parches en buen estado, sin platillos rotos ni herrajes dañados', en: 'E.g. tuned, heads in good shape, no cracked cymbals or damaged hardware' },
  },
  bajo: {
    generico: { es: 'Amplificador de bajo', en: 'Bass amplifier' },
    tipico: [pz('Amplificador de bajo', 'Bass amplifier', 1, 'Cabezal de 500 W o más con bafle 4×10", o combo equivalente', '500 W+ head with 4×10" cabinet, or equivalent combo')],
    marcas: { es: 'Ej. Ampeg, Aguilar, Markbass, Gallien-Krueger', en: 'E.g. Ampeg, Aguilar, Markbass, Gallien-Krueger' },
    condiciones: { es: 'Ej. con su cable de corriente y en buen estado', en: 'E.g. with power cable, in good working order' },
  },
  guitarra_electrica: {
    generico: { es: 'Amplificador de guitarra', en: 'Guitar amplifier' },
    tipico: [pz('Amplificador de guitarra', 'Guitar amplifier', 1, 'Combo de bulbos 1×12" o 2×12"', '1×12" or 2×12" tube combo')],
    marcas: { es: 'Ej. Fender Deluxe o Twin Reverb, Vox AC30', en: 'E.g. Fender Deluxe or Twin Reverb, Vox AC30' },
    condiciones: { es: 'Ej. bulbos en buen estado, sin ruido', en: 'E.g. tubes in good shape, no hum' },
  },
  teclado: {
    generico: { es: 'Teclado', en: 'Keyboard' },
    tipico: [pz('Teclado', 'Keyboard', 1, '88 teclas contrapesadas', '88 weighted keys'), pz('Pedal de sustain', 'Sustain pedal', 1)],
    marcas: { es: 'Ej. Nord Stage, Yamaha CP o Montage, Roland RD', en: 'E.g. Nord Stage, Yamaha CP or Montage, Roland RD' },
    condiciones: { es: 'Ej. con su fuente de poder y salidas L/R', en: 'E.g. with power supply and L/R outputs' },
  },
  percusion: {
    generico: { es: 'Percusión', en: 'Percussion' },
    tipico: [pz('Congas', 'Congas', 2, '11" y 11.75", con sus atriles', '11" and 11.75", with stands'), pz('Bongós', 'Bongos', 1, 'Con atril', 'With stand'), pz('Cajón', 'Cajón', 1)],
    marcas: { es: 'Ej. LP, Meinl, Toca', en: 'E.g. LP, Meinl, Toca' },
    condiciones: { es: 'Ej. parches en buen estado', en: 'E.g. heads in good shape' },
  },
};

export function piezasTipicas(tipo: TipoParte, lang: Lang) {
  return (BACKLINE[tipo]?.tipico ?? []).map((p) => ({ cantidad: p.cantidad, nombre: tx(p.nombre, lang), detalle: p.detalle ? tx(p.detalle, lang) : undefined }));
}

// ---------- Listas para no escribir tanto (D-091) ----------
// Piezas de backline con sus medidas más comunes; marcas y condiciones típicas. Siempre hay "Personalizar" u "Otra".
const md = (...xs: (string | [string, string])[]): T[] => xs.map((x) => (typeof x === 'string' ? { es: x, en: x } : { es: x[0], en: x[1] }));
type PiezaLista = { nombre: T; medidas: T[] };
const pl = (es: string, en: string, medidas: T[] = []): PiezaLista => ({ nombre: { es, en }, medidas });

export const PIEZAS_LISTA: Partial<Record<TipoParte, PiezaLista[]>> = {
  bateria: [
    pl('Bombo', 'Kick drum', md('18"', '20"', '22"', '24"', '20" × 16"', '22" × 16"', '22" × 16–18"', '22" × 18"', '24" × 16"')),
    pl('Tarola', 'Snare drum', md('13" × 5"', '14" × 5"', '14" × 5.5"', '14" × 5.5–6.5"', '14" × 6.5"', '14" × 8"')),
    pl('Tom aéreo', 'Rack tom', md('8"', '10"', '12"', '13"', ['10" o 12"', '10" or 12"'], '10" × 7"', '12" × 8"')),
    pl('Tom de piso', 'Floor tom', md('14"', '16"', '18"', '14" × 14"', '16" × 16"')),
    pl('Hi-hat', 'Hi-hat', md('13"', '14"', '15"', ['14", con su atril', '14", with stand'])),
    pl('Crash', 'Crash', md('16"', '17"', '18"', '19"', '20"', ['18" y 19"', '18" and 19"'])),
    pl('Ride', 'Ride', md('20"', '21"', '22"', '24"')),
    pl('Splash', 'Splash', md('8"', '10"', '12"')),
    pl('China', 'China', md('16"', '18"', '20"')),
    pl('Atril de platillo con brazo', 'Cymbal boom stand'),
    pl('Atril de platillo recto', 'Straight cymbal stand'),
    pl('Atril de tarola', 'Snare stand'),
    pl('Atril de hi-hat', 'Hi-hat stand'),
    pl('Pedal de bombo', 'Kick pedal', md(['Sencillo', 'Single'], ['Doble', 'Double'], ['Profesional', 'Professional'])),
    pl('Banco ajustable', 'Adjustable throne'),
    pl('Alfombra', 'Drum rug'),
    pl('Shield acrílico', 'Acrylic drum shield'),
  ],
  bajo: [
    pl(
      'Amplificador de bajo',
      'Bass amplifier',
      md(
        ['Combo 1×15"', '1×15" combo'],
        ['Combo 2×10"', '2×10" combo'],
        ['Cabezal de 500 W o más con bafle 4×10", o combo equivalente', '500 W+ head with 4×10" cabinet, or equivalent combo'],
        ['Cabezal con bafle 8×10"', 'Head with 8×10" cabinet'],
      ),
    ),
    pl('Base para bajo', 'Bass stand'),
    pl('Caja directa activa', 'Active DI box'),
  ],
  guitarra_electrica: [
    pl(
      'Amplificador de guitarra',
      'Guitar amplifier',
      md(['Combo de bulbos 1×12" o 2×12"', '1×12" or 2×12" tube combo'], ['Combo 1×12"', '1×12" combo'], ['Combo 2×12"', '2×12" combo'], ['Cabezal con bafle 4×12"', 'Head with 4×12" cabinet']),
    ),
    pl('Base para guitarra', 'Guitar stand'),
  ],
  teclado: [
    pl('Teclado', 'Keyboard', md(['61 teclas', '61 keys'], ['73 teclas', '73 keys'], ['76 teclas', '76 keys'], ['88 teclas contrapesadas', '88 weighted keys'])),
    pl('Pedal de sustain', 'Sustain pedal'),
    pl('Pedal de expresión', 'Expression pedal'),
    pl('Base doble (en X o Z)', 'Double stand (X or Z)'),
    pl('Base sencilla', 'Single stand'),
    pl('Banco', 'Bench'),
  ],
  percusion: [
    pl('Congas', 'Congas', md(['11" y 11.75", con sus atriles', '11" and 11.75", with stands'], ['Trío 11", 11.75" y 12.5"', 'Trio 11", 11.75" and 12.5"'])),
    pl('Bongós', 'Bongos', md(['Con atril', 'With stand'])),
    pl('Cajón', 'Cajón'),
    pl('Timbales', 'Timbales', md(['13" y 14"', '13" and 14"'], ['14" y 15"', '14" and 15"'])),
    pl('Atril de platillo', 'Cymbal stand'),
    pl('Silla sin brazos', 'Armless chair'),
  ],
};

export const MARCAS_LISTA: Partial<Record<TipoParte, { grupo: T; opciones: string[] }[]>> = {
  bateria: [
    { grupo: { es: 'Batería', en: 'Drum kit' }, opciones: ['DW', 'Tama', 'Yamaha', 'Pearl', 'Gretsch', 'Ludwig', 'Mapex', 'Sonor'] },
    { grupo: { es: 'Platillos', en: 'Cymbals' }, opciones: ['Zildjian K', 'Zildjian A Custom', 'Sabian HHX', 'Sabian AAX', 'Meinl Byzance', 'Paiste', 'Istanbul Agop'] },
  ],
  bajo: [{ grupo: { es: 'Amplificador', en: 'Amp' }, opciones: ['Ampeg', 'Aguilar', 'Markbass', 'Gallien-Krueger', 'Fender', 'Darkglass'] }],
  guitarra_electrica: [{ grupo: { es: 'Amplificador', en: 'Amp' }, opciones: ['Fender Deluxe Reverb', 'Fender Twin Reverb', 'Fender Hot Rod', 'Vox AC30', 'Marshall', 'Orange'] }],
  teclado: [{ grupo: { es: 'Teclado', en: 'Keyboard' }, opciones: ['Nord Stage', 'Nord Electro', 'Yamaha CP', 'Yamaha Montage', 'Roland RD', 'Korg Kronos', 'Kawai'] }],
  percusion: [{ grupo: { es: 'Percusión', en: 'Percussion' }, opciones: ['LP', 'Meinl', 'Toca', 'Remo'] }],
};

export const CONDICIONES_LISTA: Partial<Record<TipoParte, T[]>> = {
  bateria: md(
    ['Afinada', 'Tuned'],
    ['Parches en buen estado', 'Heads in good shape'],
    ['Sin platillos rotos', 'No cracked cymbals'],
    ['Herrajes completos y firmes', 'Complete, sturdy hardware'],
    ['Con alfombra', 'With rug'],
  ),
  bajo: md(['Con su cable de corriente', 'With power cable'], ['En buen estado', 'In good working order'], ['Sin ruido', 'No hum']),
  guitarra_electrica: md(['Bulbos en buen estado', 'Tubes in good shape'], ['Sin ruido', 'No hum'], ['Con su cable de corriente', 'With power cable']),
  teclado: md(['Con su fuente de poder', 'With power supply'], ['Salidas L/R funcionando', 'Working L/R outputs'], ['Con pedal de sustain', 'With sustain pedal']),
  percusion: md(['Parches en buen estado', 'Heads in good shape'], ['Con sus atriles', 'With stands']),
};
