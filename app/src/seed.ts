// Los tres casos de prueba fijos (F3-modelo/casos-de-prueba.md, D-052), como datos de ejemplo.
import { ALCANCE_DEFAULT, crearParte } from './catalog';
import { dePlanta } from './calc';
import type { Evento, Integrante, Lang, Ministerio, Monitoreo, Participacion, QuienPone, TipoParte } from './model';
import { uid } from './model';

export function eventoVacio(nombre: string): Evento {
  return {
    id: uid('ev'),
    nombre,
    fecha: '',
    lugar: '',
    aforo: '',
    tipo: '',
    contactoDia: '',
    modo: 'sencillo',
    participaciones: [],
    monitoreoTodos: 'ninguno',
    quienPone: {},
    horarios: { llegada: '', montaje: '', prueba: '', participacion: '' },
    hospitalidad: '',
    notas: '',
    pro: { pa: '', consolaSeparadas: true, consolaUna: true, backline: '' },
    plot: [],
    versiones: [],
  };
}

export function ministerioVacio(nombre: string, lang: Lang): Ministerio {
  return { id: uid('min'), nombre, contacto: '', descripcion: '', alcance: ALCANCE_DEFAULT[lang], integrantes: [], eventos: [] };
}

function persona(nombre: string, partes: [TipoParte, number[]][], lang: Lang): Integrante {
  return { id: uid('int'), nombre, partes: partes.map(([t, v]) => crearParte(t, lang, v)) };
}

/** Elige, por cada parte, la variante en la posición indicada (0 por defecto). */
function va(i: Integrante, monitoreo: Monitoreo, elegir: Record<number, number> = {}): Participacion {
  const variantes: Record<string, string> = {};
  i.partes.forEach((p, idx) => {
    const v = p.variantes[elegir[idx] ?? 0];
    if (v) variantes[p.id] = v.id;
  });
  return { integranteId: i.id, variantes, monitoreo };
}

const todo = (q: QuienPone) => ({ pa: q, consola: q, microfonos: q, cajas: q, backline: q });

function caso1(lang: Lang): Ministerio {
  const m = ministerioVacio('Kayros (caso 1)', lang);
  m.descripcion = lang === 'es' ? 'Ejemplo de prueba: banda completa con roster que rota.' : 'Test example: full band with a rotating roster.';
  const bat = persona(lang === 'es' ? 'Baterista' : 'Drummer', [['bateria', [0, 1]]], lang);
  const per = persona(lang === 'es' ? 'Percusionista' : 'Percussionist', [['percusion', [1, 2]]], lang);
  const baj = persona(lang === 'es' ? 'Bajista' : 'Bassist', [['bajo', [0, 2]]], lang);
  const ac1 = persona(
    lang === 'es' ? 'Acústica 1' : 'Acoustic 1',
    [
      ['guitarra_acustica', [0]],
      ['voz', [1]],
    ],
    lang,
  );
  const ac2 = persona(
    lang === 'es' ? 'Acústica 2' : 'Acoustic 2',
    [
      ['guitarra_acustica', [0]],
      ['voz', [1]],
    ],
    lang,
  );
  const elA = persona(
    lang === 'es' ? 'Eléctrico A' : 'Electric A',
    [
      ['guitarra_electrica', [0, 1]],
      ['voz', [0]],
    ],
    lang,
  );
  const elB = persona(lang === 'es' ? 'Eléctrico B' : 'Electric B', [['guitarra_electrica', [0, 1]]], lang);
  const elC = persona(lang === 'es' ? 'Eléctrico C' : 'Electric C', [['guitarra_electrica', [0, 1]]], lang);
  const tec = persona(lang === 'es' ? 'Tecladista' : 'Keys player', [['teclado', [0, 2]]], lang);
  const v1 = persona(lang === 'es' ? 'Voz 1' : 'Vocal 1', [['voz', [1]]], lang);
  const v2 = persona(lang === 'es' ? 'Voz 2' : 'Vocal 2', [['voz', [1]]], lang);
  m.integrantes = [bat, per, baj, ac1, ac2, elA, elB, elC, tec, v1, v2];

  const e1 = eventoVacio(lang === 'es' ? 'Evento 1 · Kayros lleva su equipo' : 'Event 1 · Kayros brings its gear');
  e1.modo = 'pro';
  e1.contactoDia = 'Contacto de producción · 33 0000 0000';
  e1.aforo = '1,500 personas';
  e1.quienPone = { pa: 'lugar', consola: 'ministerio', microfonos: 'ministerio', cajas: 'ministerio', backline: 'ministerio' };
  e1.participaciones = [
    va(bat, 'inear_propio', { 0: 1 }),
    va(per, 'inear_propio', { 0: 1 }),
    va(baj, 'inear_propio'),
    va(ac1, 'inear_propio'),
    va(ac2, 'inear_propio'),
    va(elA, 'inear_propio'),
    va(elB, 'inear_propio'),
    va(tec, 'inear_propio', { 0: 1 }),
    va(v1, 'inear_propio'),
    va(v2, 'inear_propio'),
  ];

  const e2 = eventoVacio(lang === 'es' ? 'Evento 2 · el lugar pone todo' : 'Event 2 · the venue provides everything');
  e2.modo = 'pro';
  e2.partioDe = e1.id;
  e2.contactoDia = e1.contactoDia;
  e2.aforo = e1.aforo;
  e2.quienPone = todo('lugar');
  e2.pro.pa = lang === 'es' ? 'Line array profesional dimensionado al aforo, con cobertura uniforme' : 'Professional line array sized to the venue, with even coverage';
  e2.participaciones = [
    va(bat, 'inear_lugar', { 0: 0 }),
    va(per, 'inear_lugar', { 0: 0 }),
    va(baj, 'inear_lugar'),
    va(ac1, 'inear_lugar'),
    va(ac2, 'inear_lugar'),
    va(elB, 'inear_lugar'),
    va(elC, 'inear_lugar'),
    va(tec, 'inear_lugar', { 0: 1 }),
    va(v1, 'inear_lugar'),
    va(v2, 'inear_lugar'),
  ];
  const pos: [Integrante, string, number, number][] = [
    [bat, 'bateria', 41, 8],
    [per, 'persona', 64, 12],
    [baj, 'persona', 24, 14],
    [tec, 'teclado', 6, 40],
    [elB, 'persona', 82, 40],
    [ac1, 'persona', 24, 66],
    [v1, 'persona', 38, 68],
    [v2, 'persona', 51, 68],
    [ac2, 'persona', 64, 66],
  ];
  e2.plot = pos.map(([i, tipo, x, y]) => ({ id: uid('el'), tipo, etiqueta: i.nombre, x, y, integranteId: i.id }));
  m.eventos = [e1, e2];
  return m;
}

function caso2(lang: Lang): Ministerio {
  const m = ministerioVacio(lang === 'es' ? 'Ministerio chico (caso 2)' : 'Small ministry (case 2)', lang);
  m.descripcion = lang === 'es' ? 'Ejemplo de prueba: dos personas, voz y guitarra.' : 'Test example: two people, vocals and guitar.';
  const a = persona(
    'Persona A',
    [
      ['voz', [0]],
      ['guitarra_acustica', [0, 1]],
    ],
    lang,
  );
  const b = persona('Persona B', [['voz', [0]]], lang);
  m.integrantes = [a, b];
  const e1 = eventoVacio(lang === 'es' ? 'Adoración en la parroquia' : 'Worship at the parish');
  e1.tipo = lang === 'es' ? 'Adoración' : 'Worship';
  e1.quienPone = todo('ministerio');
  e1.participaciones = [va(a, 'ninguno'), va(b, 'ninguno')];
  e1.contactoDia = 'Persona A · 33 0000 0000';
  e1.hospitalidad = lang === 'es' ? 'Agua para 2 personas.' : 'Water for 2 people.';
  e1.plot = [
    { id: uid('el'), tipo: 'persona', etiqueta: 'Persona A', x: 38, y: 50, integranteId: a.id },
    { id: uid('el'), tipo: 'persona', etiqueta: 'Persona B', x: 54, y: 50, integranteId: b.id },
  ];
  const e2 = eventoVacio(lang === 'es' ? 'Retiro en casa de retiros' : 'Retreat at a retreat house');
  e2.tipo = lang === 'es' ? 'Retiro' : 'Retreat';
  e2.partioDe = e1.id;
  e2.quienPone = todo('lugar');
  e2.participaciones = [va(a, 'inear_lugar'), va(b, 'inear_lugar')];
  e2.hospitalidad = e1.hospitalidad;
  e2.plot = [{ id: uid('el'), tipo: 'persona', etiqueta: 'Persona A', x: 40, y: 50, integranteId: a.id }];
  m.eventos = [e1, e2];
  return m;
}

function caso3(lang: Lang): Ministerio {
  const m = ministerioVacio(lang === 'es' ? 'Solista con pista (caso 3)' : 'Solo artist with tracks (case 3)', lang);
  m.descripcion = lang === 'es' ? 'Ejemplo de prueba: voz, guitarra y pista.' : 'Test example: vocals, guitar and tracks.';
  const s = persona(
    lang === 'es' ? 'Solista' : 'Soloist',
    [
      ['voz', [0]],
      ['guitarra_acustica', [0]],
      ['pistas', [0, 1, 2]],
      ['click', [0, 1]],
    ],
    lang,
  );
  m.integrantes = [s];
  const base = { pa: 'lugar', consola: 'lugar', microfonos: 'lugar', cajas: 'lugar', backline: 'ministerio' } as const;
  const plot = () => [{ id: uid('el'), tipo: 'persona', etiqueta: s.nombre, x: 45, y: 45, integranteId: s.id }];
  const a = eventoVacio(lang === 'es' ? 'Evento A · Concierto' : 'Event A · Concert');
  a.quienPone = { ...base };
  a.participaciones = [va(s, 'inear_propio', { 2: 0, 3: 0 })];
  a.contactoDia = s.nombre + ' · 33 0000 0000';
  a.hospitalidad = lang === 'es' ? 'Agua para 1 persona y un lugar seguro para el estuche y la computadora.' : 'Water for 1 person and a safe spot for the case and computer.';
  a.plot = plot();
  const b = eventoVacio(lang === 'es' ? 'Evento B · Evento chico' : 'Event B · Small event');
  b.quienPone = { ...base };
  b.participaciones = [va(s, 'piso', { 2: 2, 3: 1 })];
  b.contactoDia = a.contactoDia;
  b.plot = plot();
  const c = eventoVacio(lang === 'es' ? 'Evento C · Mínimo' : 'Event C · Minimal');
  c.quienPone = { ...base };
  c.participaciones = [va(s, 'ninguno', { 2: 1, 3: 1 })];
  c.contactoDia = a.contactoDia;
  c.plot = plot();
  m.eventos = [a, b, c];
  return m;
}

export function ejemplos(lang: Lang): Ministerio[] {
  const ms = [caso1(lang), caso2(lang), caso3(lang)];
  // Si en un evento todos se escuchan igual, se muestra como "Todos igual" (D-060).
  for (const m of ms)
    for (const e of m.eventos) {
      const set = new Set(e.participaciones.map((p) => p.monitoreo));
      e.monitoreoTodos = set.size === 1 ? [...set][0] : undefined;
    }
  return ms;
}

/** Formas de empezar la primera vez (D-078): nunca desde cero, sino desde un grupo de ejemplo que se renombra. */
export type TipoGrupo = 'solista' | 'duo' | 'banda' | 'cero';

const GRUPOS: Record<TipoGrupo, { es: string; en: string; partes: TipoParte[] }[]> = {
  solista: [{ es: 'Solista', en: 'Soloist', partes: ['voz', 'guitarra_acustica'] }],
  duo: [
    { es: 'Voz y guitarra', en: 'Vocals and guitar', partes: ['voz', 'guitarra_acustica'] },
    { es: 'Segunda voz', en: 'Second vocal', partes: ['voz'] },
  ],
  banda: [
    { es: 'Batería', en: 'Drums', partes: ['bateria'] },
    { es: 'Bajo', en: 'Bass', partes: ['bajo'] },
    { es: 'Guitarra eléctrica', en: 'Electric guitar', partes: ['guitarra_electrica'] },
    { es: 'Teclado', en: 'Keys', partes: ['teclado'] },
    { es: 'Voz y guitarra', en: 'Vocals and guitar', partes: ['voz', 'guitarra_acustica'] },
    { es: 'Voz', en: 'Vocals', partes: ['voz'] },
  ],
  cero: [],
};

/** Un evento listo para usarse: van todos y el lugar pone el sonido. Cómo se escuchan queda por elegir. */
export function eventoListo(min: Ministerio, nombre: string): Evento {
  const ev = eventoVacio(nombre);
  // Cómo se escuchan no se da por hecho (D-081): queda por elegir en el evento. Con "igual que la última vez" se copia lo que ya eligió el ministerio.
  ev.monitoreoTodos = undefined;
  ev.monitoreoSinElegir = true;
  // Los invitados de un solo evento (Management) no entran a los eventos nuevos.
  ev.participaciones = dePlanta(min).map((i) => ({ integranteId: i.id, variantes: {}, monitoreo: 'ninguno' as Monitoreo }));
  ev.quienPone = { pa: 'lugar', consola: 'lugar', microfonos: 'lugar', cajas: 'lugar', backline: 'ministerio' };
  return ev;
}

/** El ministerio de ejemplo con su primer evento, según el tipo de grupo. */
export function ministerioDeEjemplo(tipo: TipoGrupo, nombre: string, lang: Lang): Ministerio {
  const min = ministerioVacio(nombre, lang);
  min.integrantes = GRUPOS[tipo].map((g) =>
    persona(
      g[lang],
      g.partes.map((p) => [p, [0]] as [TipoParte, number[]]),
      lang,
    ),
  );
  min.eventos = [eventoListo(min, lang === 'es' ? 'Mi primer evento' : 'My first event')];
  return min;
}
