// Convierte la extracción de Live Planner (JSON) en un ministerio de Riders (D-094).
// Uso: npx vite-node scripts/liveplanner-a-riders.ts <extraccion.json> <salida.json>
// El resultado no lleva datos al código de la app: se carga en el usuario desde el navegador.
import { readFileSync, writeFileSync } from 'node:fs';
import { BACKLINE, crearParte, GENERICOS, PARTES } from '../src/catalog';
import type { Canal, Clausula, Evento, Integrante, Logistica, MiembroEquipo, Ministerio, Monitoreo, Necesidad, Parte, Participacion, TipoNecesidad, TipoParte, Variante } from '../src/model';
import { uid } from '../src/model';
import { condicionesResumidasLP, cuandoAplicaLP, repartirNotasLP } from '../src/clausulasLP';
import { sincronizarPlot } from '../src/plotAuto';
import { eventoVacio } from '../src/seed';

/* eslint-disable @typescript-eslint/no-explicit-any */
const [, , entrada, salida] = process.argv;
const lp: any = JSON.parse(readFileSync(entrada, 'utf-8'));
const lang = 'es';

// ---------- Canales: clase de Live Planner → tipo de canal de Riders ----------
const GENERICO_DE: Record<string, string> = {
  kick_in: 'mic_bombo_in',
  kick_out: 'mic_bombo_out',
  snare_top: 'mic_tarola',
  snare_bottom: 'mic_tarola',
  tom_1: 'mic_tom',
  tom_2: 'mic_tom',
  oh_l: 'mic_overhead',
  oh_r: 'mic_overhead',
  shaker_l: 'mic_instrumento',
  shaker_r: 'mic_instrumento',
  vox_wireless: 'mic_voz_inalambrico',
  vox_wired: 'mic_voz',
  md_cc: 'mic_talkback',
  click: 'click',
};
const conexionDe = (c: any): Canal['conexion'] => {
  const g = GENERICO_DE[c.clase];
  if (g === 'click') return 'di'; // D-098
  if (g) return 'mic';
  return c.conexion === 'XLR line' ? 'linea' : 'di';
};
const genericoDe = (c: any) => GENERICO_DE[c.clase] ?? (conexionDe(c) === 'linea' ? 'linea' : 'di');

/** Junta los pares L/R ("OH L" + "OH R") en un canal estéreo, como los maneja Riders. */
function canalesDe(lista: any[], familia: Canal['familia']): Canal[] {
  const out: Canal[] = [];
  const usados = new Set<number>();
  lista.forEach((c, k) => {
    if (usados.has(k)) return;
    // "Gtr Elec N": la N de la plantilla de Live Planner se numeraba al generar; aquí la persona ya va en su columna.
    const nombre = String(c.nombre).replace(/ N( (L|R))?$/, '$1');
    c = { ...c, nombre };
    const base = nombre.replace(/ (L|R)$/, '');
    const par = /\s(L)$/.test(c.nombre) ? lista.findIndex((x, j) => j > k && x.nombre === `${base} R`) : -1;
    if (par >= 0) usados.add(par);
    const notas = [c.insert ? `Insert: ${c.insert}` : '', c.notas ?? ''].filter(Boolean).join(' · ');
    const g = genericoDe(c);
    out.push({
      id: uid('canal'),
      nombre: par >= 0 ? base : c.nombre,
      ancho: par >= 0 ? 'estereo' : 'mono',
      conexion: conexionDe(c),
      familia: g === 'mic_voz' || g === 'mic_voz_inalambrico' ? 'voces' : g === 'mic_talkback' ? 'comunicacion' : g === 'click' ? 'pistas' : familia,
      generico: g,
      preferido: c.microfono_preferido || GENERICOS[g]?.preferido,
      alternativas: c.alternativas?.length ? c.alternativas : [...(GENERICOS[g]?.alternativas ?? [])],
      phantom: !!c.phantom_48v || undefined,
      base: c.base || undefined,
      notas: notas || undefined,
      soloInEar: g === 'mic_talkback' || g === 'click' || undefined,
    });
  });
  return out;
}

/** Nombre de una forma de tocar sin lo técnico de Live Planner (D-099): sin "(gear.x=…)", sin "— 2 canales…", sin "+ voz" (la voz va aparte) ni el nombre de la persona. */
const limpiar = (n: string, quien = '') =>
  String(n)
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*—.*$/, '')
    .replace(/\s*\+\s*voz( alámbrica| inalámbrica)?\s*$/i, '')
    .replace(quien ? ` de ${quien}` : /$^/, '')
    .replace(/\s+/g, ' ')
    .trim();
const necesidadesDe = (tipo: TipoParte, idx: number): Necesidad[] => crearParte(tipo, lang, [idx]).variantes[0]?.necesidades ?? [];

// ---------- Integrantes ----------
const TIPO_DE_ROL: Record<string, TipoParte> = {
  drums: 'bateria',
  percussion: 'percusion',
  bass: 'bajo',
  'acoustic-gtr': 'guitarra_acustica',
  'electric-gtr': 'guitarra_electrica',
  keys: 'teclado',
};
const varianteIdx: Record<string, Record<string, string>> = {}; // integrante → clave de configuración → id de variante

function parteDe(tipo: TipoParte, variantes: Variante[]): Parte {
  return { id: uid('parte'), tipo, variantes };
}

function necesidadDeTexto(t: string): { tipo: TipoNecesidad; cantidad: number } | null {
  const m = /^(\d+)\s+(.+)$/.exec(t.trim());
  const cantidad = m ? Number(m[1]) : 1;
  const d = (m ? m[2] : t).toLowerCase();
  if (d.includes('mesa')) return { tipo: 'mesa', cantidad };
  if (d.includes('ipad') || d.includes('tablet')) return { tipo: 'soporte_ipad', cantidad };
  if (d.includes('conexi') || d.includes('contacto') || d.includes('eléctric')) return { tipo: 'contacto', cantidad };
  if (d.includes('stand de bajo') || d.includes('stand de guitarra') || d.includes('base para guitarra')) return { tipo: 'base_guitarra', cantidad };
  if (d.includes('atril')) return { tipo: 'atril', cantidad };
  if (d.includes('silla')) return { tipo: 'silla', cantidad };
  if (d.includes('banco')) return { tipo: 'banco', cantidad };
  return null;
}

const integrantes: Integrante[] = [];
/** Lo que cada tecladista pedía como piano en Live Planner (D-100): va al backline de su teclado. */
const tecladoPide = new Map<string, string[]>();
const idDe: Record<string, string> = {};

for (const x of lp.integrantes as any[]) {
  if (x.id === 'vox_extras') continue; // las voces invitadas se crean por nombre desde los eventos
  const id = uid('int');
  idDe[x.id] = id;
  varianteIdx[x.id] = {};
  const partes: Parte[] = [];
  const tipo = TIPO_DE_ROL[x.rol_principal];
  const voz: any[] = [];
  const cc: any[] = [];
  if (tipo) {
    const variantes: Variante[] = [];
    (x.formas_de_tocar as any[]).forEach((f, k) => {
      const instr = (f.canales as any[]).filter((c) => !['vox_wireless', 'vox_wired', 'md_cc'].includes(c.clase));
      voz.push(...(f.canales as any[]).filter((c) => c.clase === 'vox_wireless' || c.clase === 'vox_wired'));
      cc.push(...(f.canales as any[]).filter((c) => c.clase === 'md_cc'));
      const familia = PARTES[tipo].familia;
      const v: Variante = { id: uid('var'), nombre: limpiar(f.nombre, x.nombre), canales: canalesDe(instr, familia), necesidades: necesidadesDe(tipo, Math.min(k, PARTES[tipo].variantes.length - 1)) };
      variantes.push(v);
      const n = f.nombre.toLowerCase();
      // Claves para elegir la forma en cada evento según la configuración de Live Planner.
      if (tipo === 'bateria') varianteIdx[x.id][n.includes('octapad') ? 'octapad' : n.includes('electr') ? 'electronic' : 'acoustic'] = v.id;
      if (tipo === 'percusion') varianteIdx[x.id][n.includes('octapad') ? 'pads' : 'shakers'] = v.id;
      if (tipo === 'bajo') varianteIdx[x.id][n.includes('synth') ? 'synth' : 'solo'] = v.id;
      if (tipo === 'guitarra_electrica') varianteIdx[x.id][n.includes('mono') ? 'mono' : 'stereo'] = v.id;
      if (tipo === 'teclado') varianteIdx[x.id][n.includes('synth') ? 'synth' : 'solo'] = v.id;
    });
    // Instrumentos sin canales propios (guitarra rotacional) igual se crean.
    partes.push(parteDe(tipo, variantes));
  } else voz.push(...(x.formas_de_tocar as any[]).flatMap((f) => f.canales).filter((c: any) => c.clase.startsWith('vox')));
  if (x.canta || voz.length) {
    const wired = voz.some((c) => c.clase === 'vox_wired') || x.voz?.tipo === 'alambrica';
    const vc = voz.length ? [voz[0]] : [{ nombre: 'Voz', clase: wired ? 'vox_wired' : 'vox_wireless', alternativas: [] }];
    vc[0] = { ...vc[0], nombre: 'Voz' };
    partes.push(parteDe('voz', [{ id: uid('var'), nombre: wired ? 'Alámbrica' : 'Inalámbrica', canales: canalesDe(vc, 'voces'), necesidades: necesidadesDe('voz', wired ? 0 : 1) }]));
  }
  if (cc.length)
    partes.push(
      parteDe('comunicacion', [
        { id: uid('var'), nombre: 'Talkback alámbrico', canales: canalesDe([{ ...cc[0], nombre: 'Talkback' }], 'comunicacion'), necesidades: necesidadesDe('comunicacion', 0) },
      ]),
    );
  // El click lo pone el baterista (Memo, D-098): sale por caja directa y XLR.
  if (x.rol_principal === 'drums') {
    const cat = lp.catalogo_equipo.find((c: any) => c.clase === 'click');
    partes.push(
      parteDe('click', [
        { id: uid('var'), nombre: 'Sí, lo lanza', canales: canalesDe([{ ...cat, nombre: 'Click', clase: 'click' }], 'pistas'), necesidades: [], nota: 'Caja directa y cable XLR. Solo a in-ears.' },
      ]),
    );
  }
  // Lo de su lugar (musician_needs: stage) que no son bases de micrófono: las bases ya las piden sus formas.
  const necesidades: Necesidad[] = [];
  const pedidos: Integrante['pedidos'] = [];
  for (const t of (x.necesidades_escenario ?? []) as string[]) {
    // Las bases de micrófono y de teclado ya las piden sus formas.
    if (/base de (micr|piano)/i.test(t)) continue;
    // El piano y sus bases son el backline de su teclado (D-100): se piden solo en los eventos que lo rentan.
    if (/piano/i.test(t) && partes.some((p) => p.tipo === 'teclado')) {
      tecladoPide.set(id, [...(tecladoPide.get(id) ?? []), t]);
      continue;
    }
    const n = necesidadDeTexto(t);
    if (n) necesidades.push(n);
    else pedidos.push({ id: uid('ped'), cantidad: Number(/^(\d+)/.exec(t)?.[1] ?? 1), descripcion: t.replace(/^\d+\s+/, ''), categoria: 'escenario' });
  }
  let documentadas = 0;
  let mano = 0;
  for (const t of (x.necesidades_viaje ?? []) as string[]) {
    const c = Number(/^(\d+)/.exec(t)?.[1] ?? 1);
    if (/documentad/i.test(t)) documentadas += c;
    else if (/carry/i.test(t)) mano += c;
    else pedidos.push({ id: uid('ped'), cantidad: c, descripcion: t.replace(/^\d+\s+/, ''), categoria: 'viaje' });
  }
  integrantes.push({
    id,
    nombre: x.rotacional ? 'Guitarra acústica 2 (rotacional)' : x.nombre,
    partes,
    necesidades: necesidades.length ? necesidades : undefined,
    pedidos: pedidos.length ? pedidos : undefined,
    equipaje: documentadas || mano ? { documentadas: documentadas || undefined, mano: mano || undefined } : undefined,
    rol: x.md ? { md: true } : undefined,
  });
}

// Backline de la batería: el kit que se renta (backline.yaml).
const manu = integrantes.find((i) => i.id === idDe.manu);
const bat = manu?.partes.find((p) => p.tipo === 'bateria');
if (bat) {
  const b = lp.backline;
  const pc = b.drum_kit?.preferred_config ?? {};
  const hw = b.drum_kit?.hardware ?? {};
  const cy = b.cymbals?.preferred_config ?? {};
  const pz = (cantidad: number, nombre: string, detalle?: string) => ({ id: uid('pz'), cantidad, nombre, detalle: detalle || undefined });
  bat.backline = {
    piezas: [
      pz(1, 'Bombo', pc.kick),
      pz(1, 'Tom aéreo', pc.rack_tom),
      pz(1, 'Tom de piso', pc.floor_tom),
      pz(1, 'Tarola', pc.snare),
      pz(1, 'Hi-hat', cy.hi_hats),
      pz(1, 'Crash', cy.crash_1),
      pz(1, 'Crash', cy.crash_2),
      pz(1, 'Ride', cy.ride),
      pz(Number(hw.boom_stands_min ?? 3), 'Atril de platillo con brazo'),
      pz(1, 'Atril de hi-hat'),
      pz(1, 'Atril de tarola'),
      pz(1, 'Pedal de bombo', hw.kick_pedal),
      pz(1, 'Banco ajustable', hw.throne),
      ...(b.shield?.required ? [pz(1, 'Shield acrílico', b.shield.description)] : []),
    ],
    marcas: [
      ...(b.drum_kit?.accepted_lines ?? []).map((l: any) => `${l.marca} ${(l.series ?? []).join(' / ')}`),
      ...(b.cymbals?.accepted_lines ?? []).map((l: any) => `${l.marca} ${(l.series ?? []).join(' / ')}`),
    ].join(', '),
    condiciones: [...(b.general_notes ?? []), b.drumheads?.note ? `Parches: ${b.drumheads.note}` : ''].filter(Boolean).join(', '),
  };
}

// Backline del teclado (D-100): lo que pedía como piano, más los requisitos y modelos de la política de backline.
for (const [iid, textos] of tecladoPide) {
  const tec = integrantes.find((i) => i.id === iid)?.partes.find((p) => p.tipo === 'teclado');
  if (!tec) continue;
  const pol = lp.backline?.politica_nota_backline?.teclado ?? {};
  const mod = pol.modelos_aceptados ?? {};
  tec.backline = {
    piezas: textos.map((t) => {
      const cant = Number(/^(\d+)/.exec(t)?.[1] ?? 1);
      const nombre = t.replace(/^\d+\s+/, '');
      return { id: uid('pz'), cantidad: cant, nombre: nombre[0].toUpperCase() + nombre.slice(1), detalle: /tecla pesada/i.test(nombre) ? 'MIDI por USB' : undefined };
    }),
    marcas: Object.values(mod).filter(Boolean).join(', ') || undefined,
    condiciones: [...(pol.requisitos ?? []), ...(pol.vetos ?? []).map((v: string) => `No: ${v}`)].join(' ') || undefined,
  };
}

// ---------- Voces invitadas: una persona por nombre que aparece en los eventos ----------
const invitados: Record<string, string> = {};
for (const e of lp.eventos as any[])
  for (const g of (e.invitados ?? []) as any[]) {
    if (invitados[g.nombre]) continue;
    const id = uid('int');
    invitados[g.nombre] = id;
    integrantes.push({
      id,
      nombre: g.nombre,
      invitado: true,
      partes: [
        parteDe('voz', [{ id: uid('var'), nombre: 'Inalámbrica', canales: canalesDe([{ nombre: 'Voz', clase: 'vox_wireless', alternativas: [] }], 'voces'), necesidades: necesidadesDe('voz', 1) }]),
      ],
    });
  }

// ---------- Equipo que no toca ----------
const equipo: MiembroEquipo[] = (lp.equipo_tecnico as any[])
  .filter((m) => !idDe[m.id] || m.id === 'mani')
  .filter((m) => m.id !== 'mani')
  .map((m) => ({ id: `eq_${m.id}`, nombre: m.nombre, funcion: String(m.funcion).split(/[.(;]/)[0].trim() }));
const equipoId = (id: string) => (equipo.some((m) => m.id === `eq_${id}`) ? `eq_${id}` : undefined);

// ---------- Cláusulas ----------
// D-100: cada cláusula lleva su "cuándo aplica"; las que no tienen condición se eligen a mano en cada evento.
const anteriores: Clausula[] = (lp.clausulas as any[]).map((c, k) => ({ id: `cl_${k}`, titulo: c.titulo, texto: c.texto, aplica: cuandoAplicaLP(c.titulo) ?? [] }));
// D-105: en el rider van las 10 condiciones resumidas; las 40 originales quedan guardadas aparte.
const clausulas: Clausula[] = condicionesResumidasLP();

// ---------- Eventos ----------
const eventos: Evento[] = [];
for (const e of lp.eventos as any[]) {
  const ev = eventoVacio(e.nombre);
  ev.modo = 'pro';
  ev.fecha = e.fecha_inicio ?? '';
  if (e.fecha_fin && e.fecha_fin !== e.fecha_inicio) ev.fin = e.fecha_fin;
  ev.lugar = [e.lugar?.nombre, e.lugar?.ciudad].filter(Boolean).join(', ');
  ev.aforo = e.aforo ? String(e.aforo) : '';
  ev.tipo = e.tipo ?? '';
  const org = e.contactos?.organizador ?? {};
  ev.contactoDia = [org.name, org.phone].filter(Boolean).join(' · ');
  const conf = e.configuracion ?? {};
  const gear = conf.gear_por_persona ?? {};
  const packed = e.modo === 'packed';
  const acustica = conf.drums?.type === 'acoustic';
  const rentaBateria = !!conf.drums?.kit_rental;
  const pidePiano = ((conf.providers?.stage_requirements?.instruments ?? []) as string[]).some((x) => /piano/i.test(x));
  const backline = rentaBateria || pidePiano ? 'lugar' : 'ministerio';
  ev.quienPone = packed
    ? { pa: 'lugar', consola: 'ministerio', microfonos: e.audio_link === 'wired' ? 'ministerio' : 'lugar', cajas: 'ministerio', backline }
    : { pa: 'lugar', consola: 'lugar', microfonos: 'lugar', cajas: 'lugar', backline };
  const monitoreo: Monitoreo = packed ? 'inear_propio' : 'inear_lugar';
  ev.monitoreoTodos = monitoreo;
  ev.monitoreoSinElegir = undefined;
  // Quién va: los presentes con rol de músico; los de rol técnico van como equipo.
  const completa: any[] = e.comitiva_completa ?? [];
  const tecnico = (r: string) => /^(foh|mon|pm|tech)$/i.test(r ?? '');
  const parts: Participacion[] = [];
  const equipoVa: string[] = [];
  for (const c of completa) {
    if (c.present === false) continue; // en Live Planner, "present" vale true si no se escribe
    if (c.id === 'rotacional' && !e.slot_rotacional_activo) continue;
    if (tecnico(c.role)) {
      const q =
        equipoId(c.id) ??
        (idDe[c.id]
          ? (() => {
              // Un músico que viaja como técnico en este evento (ej. Mani en Hermosillo).
              const id = `eq_${c.id}`;
              if (!equipo.some((m) => m.id === id)) equipo.push({ id, nombre: c.name, funcion: c.role === 'tech' ? 'Técnico (letras / ProPresenter)' : c.role });
              return id;
            })()
          : undefined);
      if (q) equipoVa.push(q);
      continue;
    }
    const iid = idDe[c.id];
    if (!iid) continue;
    const g = { ...(gear[c.id] ?? {}), ...(c.gear ?? {}) };
    const vi = varianteIdx[c.id] ?? {};
    const ing = integrantes.find((i) => i.id === iid)!;
    const variantes: Record<string, string> = {};
    for (const p of ing.partes) {
      let v: string | undefined;
      if (p.tipo === 'bateria') v = vi[conf.drums?.type ?? 'acoustic'];
      if (p.tipo === 'percusion') v = vi[g.pads ? 'pads' : 'shakers'];
      if (p.tipo === 'bajo') v = vi[g.synth_bass ? 'synth' : 'solo'];
      if (p.tipo === 'guitarra_electrica') v = vi[g.stereo === false ? 'mono' : 'stereo'];
      if (p.tipo === 'teclado') v = vi[g.synth_stereo ? 'synth' : 'solo'];
      if (v) variantes[p.id] = v;
    }
    // La guitarra rotacional no tiene mezcla propia: usa el in-ear del cantante que se la pasa (outputs.py).
    const part: Participacion = { integranteId: iid, variantes, monitoreo: c.id === 'rotacional' ? 'ninguno' : monitoreo };
    // Alf lleva siempre su voz alámbrica: en eventos donde el proveedor pone los micrófonos, la lleva él (D-092).
    if (ev.quienPone.microfonos === 'lugar' && g.vox_wired) part.llevaSuyo = { microfono: true };
    parts.push(part);
  }
  for (const g of (e.invitados ?? []) as any[]) if (invitados[g.nombre]) parts.push({ integranteId: invitados[g.nombre], variantes: {}, monitoreo });
  // Live Planner rentaba la batería (backline.yaml) y, en algunos eventos, el piano: lo demás lo llevamos (D-100).
  if (ev.quienPone.backline === 'lugar')
    for (const p of parts) {
      const renta = (tipo: string) => (tipo === 'bateria' && rentaBateria) || (tipo === 'teclado' && pidePiano);
      const ids = (integrantes.find((i) => i.id === p.integranteId)?.partes ?? []).filter((x) => BACKLINE[x.tipo] && !renta(x.tipo)).map((x) => x.id);
      if (ids.length) p.llevaSuyo = { ...p.llevaSuyo, instrumentos: ids };
    }
  ev.participaciones = parts;
  // Horarios y tiempos técnicos.
  const tm = e.timing ?? {};
  ev.horarios = { llegada: tm.load_in ?? '', montaje: tm.patch_ready ?? '', prueba: tm.soundcheck ?? tm.line_check ?? '', participacion: tm.doors ?? '' };
  // Viaje, hospedaje y alimentos.
  const h = e.hospitality ?? {};
  const t = e.transport ?? {};
  const cubre = (v: any) => (v === 'organizer' || v === 'organizador' ? 'organizador' : v ? 'ministerio' : undefined);
  const log: Logistica = {
    viaja: !!(h.rooms?.total || t.air?.pax || t.ground?.notes) || undefined,
    equipo: equipoVa.length ? equipoVa : undefined,
    hospedaje: h.rooms ? { cubre: h.rooms.total ? 'organizador' : undefined, cuartos: h.rooms.total || undefined, acomodo: h.rooms.layout || undefined } : undefined,
    comidas: h.meals ? { porDia: h.meals.per_day || undefined, restricciones: Array.isArray(h.meals.restrictions) ? h.meals.restrictions.join(', ') : h.meals.restrictions || undefined } : undefined,
    greenRoom: h.green_room ? { requerido: !!h.green_room.required || undefined, notas: h.green_room.notes || undefined } : undefined,
    aereo: t.air?.pax || t.air?.covered_by ? { cubre: cubre(t.air.covered_by) ?? 'organizador', boletos: t.air.pax || undefined, notas: t.air.notes || undefined } : undefined,
    terrestre: t.ground ? { aeropuerto: !!t.ground.airport_pickup || undefined, alLugar: !!t.ground.venue_shuttle || undefined, notas: t.ground.notes || undefined } : undefined,
    contacto: [e.contactos?.proveedor?.name, e.contactos?.proveedor?.phone].filter(Boolean).join(' · ') || undefined,
  };
  ev.logistica = log;
  // Lo de producción: talkback de monitores, program, fills, reservas (Live Planner: outputs.py y channels.py).
  ev.avanzado = {
    talkbackMON: true,
    program: true,
    salidaSidefills: !packed || undefined,
    // Opciones de D-095, como las usaba Live Planner: Program L/R de salida en unpacked; en packed, 1 canal Spare y todas las mezclas en el output list.
    salidaProgram: !packed || undefined,
    canalesSpare: packed ? 1 : undefined,
    salidasTodas: packed || undefined,
    mezclasSpare: JSON.stringify(e.output_list_calculado ?? '')
      .toLowerCase()
      .includes('spare')
      ? 1
      : undefined,
    colchon: !packed ? 6 : undefined,
  };
  // Lo que Live Planner ponía como texto del evento (D-106): al rider solo lo que es para el organizador;
  // el perfil sonoro, los pendientes y los comentarios de Live Planner van a las notas internas.
  const reparto = repartirNotasLP(e.particularidades ?? []);
  ev.notas = reparto.notas.join('\n');
  const internas = [
    ...reparto.internas,
    e.spl?.mode ? `Perfil sonoro: ${e.spl.mode} · FOH ${e.spl.foh_target ?? '—'} · escenario ${e.spl.stage_target ?? '—'}` : '',
    ...(e.pendientes ?? []).map((p: any) =>
      typeof p === 'string' ? `Pendiente: ${p}` : `Pendiente${p.owner || p.due ? ` (${[p.owner, p.due].filter(Boolean).join(', ')})` : ''}: ${p.item ?? p.que ?? ''}`,
    ),
    ...(Array.isArray(e.notas) ? e.notas : e.notas ? [String(e.notas)] : []),
  ].filter((x) => x && !/^Pendiente:\s*$/.test(x));
  ev.notasInternas = internas.join('\n') || undefined;
  ev.hospitalidad = '';
  eventos.push(ev);
}

const b = lp.banda;
const contacto = b.contacto?.tecnico ? [b.contacto.tecnico.nombre, b.contacto.tecnico.telefono, b.contacto.tecnico.email].filter(Boolean).join(' · ') : '';
const min: Ministerio = {
  id: uid('min'),
  nombre: 'Kayros · Live Planner',
  contacto,
  descripcion: b.descripcion ?? '',
  // D-106: el alcance ya lo dice la condición "Qué cubre este rider".
  alcance: '',
  integrantes,
  eventos,
  clausulas,
  clausulasAnteriores: anteriores,
  equipo,
};
// El plano de cada evento se arma solo con quien va (como al abrirlo en la app).
for (const ev of eventos) sincronizarPlot(min, ev);
// Eventos ordenados del más reciente al más viejo, como los guarda la app.
min.eventos.sort((a, z) => (z.fecha || '').localeCompare(a.fecha || ''));
void BACKLINE;
writeFileSync(salida, JSON.stringify(min));
console.log(`ok · ${integrantes.length} integrantes · ${eventos.length} eventos · ${clausulas.length} cláusulas · ${equipo.length} del equipo · ${JSON.stringify(min).length} bytes`);
