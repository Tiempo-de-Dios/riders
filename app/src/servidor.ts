// Modo servidor de Riders (diseño de Management, "Riders con el servidor"): la capa entre el AppData de siempre
// y las filas de Supabase. Funciones puras: armar el AppData desde las filas y decidir qué llamadas mandar.
// El modo local (store.ts) no usa nada de aquí.
import { rolDe } from './calc';
import type { AppData, Evento, Integrante, MiembroEquipo, Ministerio, VersionEmitida } from './model';
import { eventoVacio } from './seed';

// ───────────── Las filas como llegan del servidor ─────────────

export interface FilaMinisterio {
  id: string;
  ref_riders: string;
  nombre: string;
  contacto: string;
  descripcion: string;
  alcance: string;
  marca: Ministerio['marca'] | null;
  archivado: boolean;
  datos: Record<string, unknown>;
  version: number;
}
export interface FilaMembresia {
  id: string;
  ministerio_id: string;
  tipo: 'musico' | 'equipo';
  ref_riders: string;
  nombre_mostrar: string;
  instrumento_funcion: string;
  contacto: string | null;
  orden: number;
  ficha: Record<string, unknown>;
  solo_evento_id: string | null;
  version: number;
}
export interface FilaEvento {
  id: string;
  ministerio_id: string;
  ref_riders: string;
  nombre: string;
  lugar: string;
  lugar_maps_url: string | null;
  fecha: string | null; // AAAA-MM-DD
  fecha_fin: string | null;
  hora_llegada: string | null; // HH:MM o HH:MM:SS
  notas: string;
  notas_internas: string;
  archivado: boolean;
  orden: number;
  fecha_por_revisar: boolean;
  version: number;
}
export interface FilaRider {
  evento_id: string;
  datos: Record<string, unknown>;
  version: number;
}
export interface FilaVersion {
  evento_id: string;
  numero: number;
  datos: VersionEmitida;
}
export interface Filas {
  ministerios: FilaMinisterio[];
  roles: { ministerio_id: string; rol: 'lider' | 'coordinador' }[];
  membresias: FilaMembresia[];
  eventos: FilaEvento[];
  riders: FilaRider[];
  versiones: FilaVersion[];
}

/** Lo del usuario que se queda en el navegador (no viaja al servidor). */
export type Preferencias = Pick<AppData, 'idioma' | 'modo' | 'favoritos' | 'migraciones' | 'actualId'>;

/** Lo que la capa recuerda de cada fila: su uuid y su número de versión. Las llaves son ids de Riders. */
export interface Indice {
  ministerios: Record<string, { id: string; version: number; rol: 'lider' | 'coordinador' }>;
  membresias: Record<string, { id: string; version: number }>; // `${refMin}:${ref}`
  eventos: Record<string, { id: string; base: number; rider: number; versiones: number }>; // `${refMin}:${ref}`
}

const hhmm = (h: string | null) => (h ? h.slice(0, 5) : null);
const esHora = (t: unknown) => typeof t === 'string' && /^\d{1,2}:\d{2}$/.test(t);

// ───────────── Filas → AppData ─────────────

/**
 * Arma el AppData de siempre a partir de las filas. Regla general: el jsonb tal cual, con las columnas encima,
 * salvo una fecha u hora vacía que tapa un texto que no se entendió (ese texto se conserva).
 */
export function armarAppData(f: Filas, prefs: Preferencias): { data: AppData; indice: Indice } {
  const indice: Indice = { ministerios: {}, membresias: {}, eventos: {} };
  const refEvento = new Map(f.eventos.map((e) => [e.id, e.ref_riders]));
  const rol = new Map(f.roles.map((r) => [r.ministerio_id, r.rol]));

  const ministerios = f.ministerios.map((fm): Ministerio => {
    indice.ministerios[fm.ref_riders] = { id: fm.id, version: fm.version, rol: rol.get(fm.id) ?? 'coordinador' };
    const mems = f.membresias.filter((m) => m.ministerio_id === fm.id).sort((a, b) => a.orden - b.orden);
    for (const m of mems) indice.membresias[`${fm.ref_riders}:${m.ref_riders}`] = { id: m.id, version: m.version };
    const solo = (m: FilaMembresia) => (m.solo_evento_id ? { soloEventoId: refEvento.get(m.solo_evento_id) } : {});

    const integrantes = mems.filter((m) => m.tipo === 'musico').map((m) => ({ partes: [], ...m.ficha, id: m.ref_riders, nombre: m.nombre_mostrar, ...solo(m) }) as Integrante);
    const equipo = mems
      .filter((m) => m.tipo === 'equipo')
      .map((m) => {
        const e = { ...m.ficha, id: m.ref_riders, nombre: m.nombre_mostrar, funcion: m.instrumento_funcion, ...solo(m) } as MiembroEquipo;
        if (m.contacto) e.telefono = m.contacto;
        else delete e.telefono;
        return e;
      });

    const eventos = f.eventos
      .filter((e) => e.ministerio_id === fm.id)
      .sort((a, b) => a.orden - b.orden)
      .map((fe): Evento => {
        const r = f.riders.find((x) => x.evento_id === fe.id);
        const vers = f.versiones.filter((v) => v.evento_id === fe.id).sort((a, b) => a.numero - b.numero);
        indice.eventos[`${fm.ref_riders}:${fe.ref_riders}`] = { id: fe.id, base: fe.version, rider: r?.version ?? 1, versiones: vers.length };
        // Un evento que nació en Management no tiene lo técnico todavía: se completa como un evento nuevo de Riders.
        const tecnico = (r?.datos && 'horarios' in r.datos ? r.datos : { ...eventoVacio(fe.nombre), monitoreoSinElegir: true, ...r?.datos }) as unknown as Evento;
        const llegada = hhmm(fe.hora_llegada) ?? (esHora(tecnico.horarios?.llegada) ? '' : (tecnico.horarios?.llegada ?? ''));
        const ev: Evento = {
          ...tecnico,
          id: fe.ref_riders,
          nombre: fe.nombre,
          lugar: fe.lugar,
          fecha: fe.fecha ?? (fe.fecha_por_revisar ? tecnico.fecha : ''),
          horarios: { ...tecnico.horarios, llegada },
          notas: fe.notas,
          versiones: vers.map((v) => v.datos),
        };
        if (fe.fecha_fin) ev.fin = fe.fecha_fin;
        else delete ev.fin;
        if (fe.lugar_maps_url) ev.lugarMapsUrl = fe.lugar_maps_url;
        else delete ev.lugarMapsUrl;
        if (fe.notas_internas) ev.notasInternas = fe.notas_internas;
        else delete ev.notasInternas;
        if (fe.archivado) ev.archivado = true;
        else delete ev.archivado;
        return ev;
      });

    const min = {
      ...(fm.datos as Partial<Ministerio>),
      id: fm.ref_riders,
      nombre: fm.nombre,
      contacto: fm.contacto,
      descripcion: fm.descripcion,
      alcance: fm.alcance,
      integrantes,
      eventos,
    } as Ministerio;
    if (equipo.length) min.equipo = equipo;
    if (fm.marca) min.marca = fm.marca;
    if (fm.archivado) min.archivado = true;
    return min;
  });

  return { data: { version: 1, ministerios, idioma: prefs.idioma, modo: prefs.modo, favoritos: prefs.favoritos, migraciones: prefs.migraciones, actualId: prefs.actualId }, indice };
}

// ───────────── AppData → llamadas ─────────────

/** Una llamada al servidor. Las de crear dicen qué id de Riders crean, para llenar el mapa de uuids. */
export type Llamada =
  | { op: 'crear_ministerio'; refMin: string; p: Record<string, unknown> }
  | { op: 'guardar_ministerio'; refMin: string; p: Record<string, unknown> }
  | { op: 'borrar_ministerio'; refMin: string }
  | { op: 'crear_membresia'; refMin: string; ref: string; p: Record<string, unknown> }
  | { op: 'guardar_membresia'; refMin: string; ref: string; p: Record<string, unknown> }
  | { op: 'borrar_membresia'; refMin: string; ref: string }
  | { op: 'guardar_evento'; refMin: string; ref: string; base: Record<string, unknown> | null; rider: Record<string, unknown> | null; nuevo: boolean }
  | { op: 'borrar_evento'; refMin: string; ref: string }
  | { op: 'emitir_version'; refMin: string; ref: string; numero: number; datos: VersionEmitida };

const COLS_MIN = ['id', 'nombre', 'contacto', 'descripcion', 'alcance', 'marca', 'archivado', 'integrantes', 'equipo', 'eventos'] as const;

function piezasMinisterio(m: Ministerio) {
  const datos: Record<string, unknown> = { ...m };
  for (const k of COLS_MIN) delete datos[k];
  return { nombre: m.nombre, contacto: m.contacto, descripcion: m.descripcion, alcance: m.alcance, marca: m.marca ?? null, archivado: !!m.archivado, datos };
}

function piezaIntegrante(i: Integrante, orden: number) {
  const { soloEventoId: _s, ...ficha } = i;
  // Un invitado de un solo evento no tiene lugar en la lista del ministerio: su orden no se manda (el servidor lo pone al final).
  // El teléfono de un músico vive solo en Management (7B): la llave `contacto` no se manda, o lo borraría (E1).
  // El instrumento sale de sus partes si tiene (6C); sin partes no se manda y se queda el que escribieron en Management.
  const instrumento = rolDe(i, 'es');
  return { tipo: 'musico', nombre_mostrar: i.nombre, instrumento_funcion: instrumento || undefined, orden: i.soloEventoId ? undefined : orden, ficha };
}
function piezaEquipo(e: MiembroEquipo, orden: number) {
  const { soloEventoId: _s, ...ficha } = e;
  return { tipo: 'equipo', nombre_mostrar: e.nombre, instrumento_funcion: e.funcion ?? '', contacto: e.telefono || null, orden: e.soloEventoId ? undefined : orden, ficha };
}

/** Los datos base de un evento, como columnas. Una fecha u hora que no se entiende se manda vacía (el texto queda en lo técnico). */
export function baseEvento(ev: Evento, orden: number) {
  const fecha = /^\d{4}-\d{2}-\d{2}$/.test(ev.fecha) ? ev.fecha : null;
  return {
    nombre: ev.nombre,
    lugar: ev.lugar,
    lugar_maps_url: ev.lugarMapsUrl ?? null,
    fecha,
    fecha_fin: ev.fin && /^\d{4}-\d{2}-\d{2}$/.test(ev.fin) ? ev.fin : null,
    hora_llegada: esHora(ev.horarios?.llegada) ? ev.horarios.llegada : null,
    notas: ev.notas ?? '',
    notas_internas: ev.notasInternas ?? '',
    archivado: !!ev.archivado,
    orden,
    // Sin fecha no se manda la marca: la pudo poner la contratación con una fecha del cliente que no se entendió (RC-5).
    fecha_por_revisar: ev.fecha ? !fecha : undefined,
  };
}
const riderEvento = (ev: Evento) => {
  const { versiones: _v, ...resto } = ev;
  return resto;
};

const igual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Compara por id lo último que el servidor confirmó (`antes`) con lo que hay en pantalla (`despues`) y regresa,
 * en orden, las llamadas que hay que mandar. Lo que no cambió no se manda.
 */
export function cambiosParaGuardar(antes: AppData, despues: AppData): Llamada[] {
  const out: Llamada[] = [];
  const antesMin = new Map(antes.ministerios.map((m) => [m.id, m]));
  const despuesIds = new Set(despues.ministerios.map((m) => m.id));

  for (const m of despues.ministerios) {
    const viejo = antesMin.get(m.id);
    const pz = piezasMinisterio(m);
    if (!viejo) out.push({ op: 'crear_ministerio', refMin: m.id, p: pz });
    else if (!igual(pz, piezasMinisterio(viejo))) out.push({ op: 'guardar_ministerio', refMin: m.id, p: pz });

    // Integrantes y equipo
    const previas = new Map<string, ReturnType<typeof piezaIntegrante> | ReturnType<typeof piezaEquipo>>();
    viejo?.integrantes.forEach((i, n) => previas.set(i.id, piezaIntegrante(i, n)));
    viejo?.equipo?.forEach((e, n) => previas.set(e.id, piezaEquipo(e, n)));
    const ahora: [string, ReturnType<typeof piezaIntegrante> | ReturnType<typeof piezaEquipo>, string | undefined][] = [
      ...m.integrantes.map((i, n) => [i.id, piezaIntegrante(i, n), i.soloEventoId] as [string, ReturnType<typeof piezaIntegrante>, string | undefined]),
      ...(m.equipo ?? []).map((e, n) => [e.id, piezaEquipo(e, n), e.soloEventoId] as [string, ReturnType<typeof piezaEquipo>, string | undefined]),
    ];
    for (const [ref, pz, solo] of ahora) {
      const p0 = previas.get(ref);
      if (!p0) out.push({ op: 'crear_membresia', refMin: m.id, ref, p: { ...pz, ref_riders: ref, ...(solo ? { solo_evento_ref: solo } : {}) } });
      else if (!igual(pz, p0)) out.push({ op: 'guardar_membresia', refMin: m.id, ref, p: pz });
      previas.delete(ref);
    }
    for (const ref of previas.keys()) out.push({ op: 'borrar_membresia', refMin: m.id, ref });

    // Eventos
    const evAntes = new Map((viejo?.eventos ?? []).map((e, n) => [e.id, { e, n }]));
    m.eventos.forEach((ev, n) => {
      const prev = evAntes.get(ev.id);
      const base = baseEvento(ev, n);
      const rider = riderEvento(ev);
      if (!prev) out.push({ op: 'guardar_evento', refMin: m.id, ref: ev.id, base, rider, nuevo: true });
      else {
        const cambioBase = !igual(base, baseEvento(prev.e, prev.n));
        const cambioRider = !igual(rider, riderEvento(prev.e));
        if (cambioBase || cambioRider) out.push({ op: 'guardar_evento', refMin: m.id, ref: ev.id, base: cambioBase ? base : null, rider: cambioRider ? rider : null, nuevo: false });
      }
      const ya = prev?.e.versiones.length ?? 0;
      for (const v of ev.versiones.slice(ya)) out.push({ op: 'emitir_version', refMin: m.id, ref: ev.id, numero: v.numero, datos: v });
      evAntes.delete(ev.id);
    });
    for (const ref of evAntes.keys()) out.push({ op: 'borrar_evento', refMin: m.id, ref });
  }
  for (const m of antes.ministerios) if (!despuesIds.has(m.id)) out.push({ op: 'borrar_ministerio', refMin: m.id });
  return out;
}

/**
 * Las versiones del evento después de guardarlo. Solo se adopta la de la parte que se mandó: la de la otra no se leyó,
 * y adoptarla dejaría regresar en silencio un cambio hecho en Management (E2).
 */
export function versionesTrasGuardar(
  e: Indice['eventos'][string] | undefined,
  l: { nuevo: boolean; base: unknown; rider: unknown },
  g: { id?: string; version_base?: number; version_rider?: number },
): Indice['eventos'][string] {
  if (l.nuevo || !e) return { id: g.id!, base: g.version_base!, rider: g.version_rider!, versiones: e?.versiones ?? 0 };
  return { ...e, base: l.base ? g.version_base! : e.base, rider: l.rider ? g.version_rider! : e.rider };
}

/** Lo que se manda a `subir_riders`: los ministerios tal cual y el instrumento de cada integrante (para Management). */
export function paraSubir(d: AppData) {
  const instrumentos: Record<string, Record<string, string>> = {};
  for (const m of d.ministerios) instrumentos[m.id] = Object.fromEntries(m.integrantes.map((i) => [i.id, rolDe(i, 'es')]));
  return { ministerios: d.ministerios, instrumentos };
}

/**
 * Al renovar lo confirmado (base) sin tocar la pantalla, la pantalla se alinea con lo que otras personas hicieron mientras tanto:
 * - lo que crearon (un ministerio, un integrante, un evento) se agrega; si no, al comparar saldría como "borrado" y se mandaría a borrar;
 * - lo que borraron (estaba confirmado y ya no está en el servidor) se quita; si no, se volvería a crear sin que nadie lo pidiera;
 * - lo que cambiaron y aquí no se tocó se toma del servidor; si no, el siguiente guardado lo pisaría (E3).
 * Lo creado aquí y aún sin guardar no estaba confirmado, así que se queda.
 * Lo que cambiaron las dos personas es un choque: se queda lo de la pantalla (o lo del servidor con `preferirServidor`)
 * y se anota en `choques` qué fue ('ministerio', 'integrante' o 'evento'). Lo que se cambió aquí y la otra persona borró
 * se quita y se anota en `borrados`.
 * Se compara pieza por pieza: los datos del ministerio, cada integrante, cada persona del equipo y cada evento.
 */
export function alinearConServidor(
  viejaBase: AppData,
  nuevaBase: AppData,
  pantalla: AppData,
  opciones: { preferirServidor?: boolean; choques?: string[]; borrados?: string[] } = {},
): AppData {
  const out = structuredClone(pantalla);
  const choques = opciones.choques ?? [];
  /** Lo que queda en pantalla de una pieza que existe en los tres lados. */
  const pieza = <T>(aqui: T, vieja: T | undefined, nueva: T | undefined, tipo: string): T => {
    if (vieja === undefined || nueva === undefined || igual(nueva, vieja)) return aqui; // nadie más la cambió
    if (igual(aqui, vieja) || igual(aqui, nueva)) return structuredClone(nueva); // solo la cambió la otra persona
    choques.push(tipo);
    return opciones.preferirServidor ? structuredClone(nueva) : aqui;
  };
  /** `tipo` null: solo agrega y quita (la lista de ministerios; lo de adentro se compara aparte). */
  const alinear = <T extends { id: string }>(nueva: T[], vieja: T[], aqui: T[], tipo: string | null): T[] => {
    const enServidor = new Map(nueva.map((x) => [x.id, x]));
    const confirmados = new Map(vieja.map((x) => [x.id, x]));
    const quedan = aqui
      .filter((x) => {
        if (!confirmados.has(x.id) || enServidor.has(x.id)) return true;
        // Otra persona lo borró: se quita. Si aquí se había cambiado, se avisa que esos cambios no se guardaron (CI-4).
        if (tipo && !igual(x, confirmados.get(x.id))) opciones.borrados?.push(tipo);
        return false;
      })
      .map((x) => (tipo ? pieza(x, confirmados.get(x.id), enServidor.get(x.id), tipo) : x));
    const ya = new Set([...vieja, ...quedan].map((x) => x.id));
    for (const x of nueva) if (!ya.has(x.id)) quedan.push(structuredClone(x));
    return quedan;
  };
  const sinListas = (m: Ministerio) => {
    const { integrantes: _i, eventos: _e, equipo: _q, ...resto } = m;
    return resto;
  };
  out.ministerios = alinear(nuevaBase.ministerios, viejaBase.ministerios, out.ministerios, null);
  const viejos = new Map(viejaBase.ministerios.map((m) => [m.id, m]));
  out.ministerios = out.ministerios.map((pm) => {
    const nm = nuevaBase.ministerios.find((m) => m.id === pm.id);
    const vm = viejos.get(pm.id);
    if (!vm || !nm) return pm; // nuevo de otro (ya se agregó entero) o creado aquí
    const m: Ministerio = { ...pieza(sinListas(pm), sinListas(vm), sinListas(nm), 'ministerio'), integrantes: [], eventos: [] };
    m.integrantes = alinear(nm.integrantes, vm.integrantes, pm.integrantes, 'integrante');
    m.eventos = alinear(nm.eventos, vm.eventos, pm.eventos, 'evento');
    if (nm.equipo?.length || pm.equipo?.length) m.equipo = alinear(nm.equipo ?? [], vm.equipo ?? [], pm.equipo ?? [], 'integrante');
    return m;
  });
  return out;
}
