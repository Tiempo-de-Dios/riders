// Modo servidor de Riders: la conexión con Supabase (la misma base que Management).
// Solo se usa si existen VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY; sin ellas Riders funciona como siempre (modo local).
// No se puede probar en esta Mac sin un Supabase desplegado: está en la lista de revisión de DESPLIEGUE.md de Management.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { AppData } from './model';
import { armarAppData, paraSubir, versionesTrasGuardar, type Filas, type Indice, type Llamada, type Preferencias } from './servidor';

const URL_SB = import.meta.env.VITE_SUPABASE_URL as string | undefined;
export const hayServidor = !!URL_SB;

let cliente: SupabaseClient | null = null;
export const sb = () => (cliente ??= createClient(URL_SB!, import.meta.env.VITE_SUPABASE_ANON_KEY as string));

async function ok<T>(p: PromiseLike<{ data: T; error: { message: string; code?: string } | null }>): Promise<T> {
  const { data, error } = await p;
  if (error) throw Object.assign(new Error(error.message), { codigo: error.code });
  return data;
}

/** Lee todo lo del usuario (las reglas por fila ya filtran a sus ministerios) y arma el AppData. */
export async function cargarDelServidor(userId: string, prefs: Preferencias): Promise<{ data: AppData; indice: Indice }> {
  const roles = await ok<Filas['roles']>(sb().from('cuentas_ministerio').select('ministerio_id, rol').eq('user_id', userId) as never);
  const ids = roles.map((r) => r.ministerio_id);
  const [ministerios, membresias, eventos] = await Promise.all([
    ok<Filas['ministerios']>(sb().from('ministerios').select('id, ref_riders, nombre, contacto, descripcion, alcance, marca, archivado, datos, version').in('id', ids).order('nombre') as never),
    ok<Filas['membresias']>(
      sb().from('membresias').select('id, ministerio_id, tipo, ref_riders, nombre_mostrar, instrumento_funcion, contacto, orden, ficha, solo_evento_id, version').in('ministerio_id', ids) as never,
    ),
    ok<Filas['eventos']>(
      sb()
        .from('eventos')
        .select('id, ministerio_id, ref_riders, nombre, lugar, lugar_maps_url, fecha, fecha_fin, hora_llegada, notas, notas_internas, archivado, orden, fecha_por_revisar, version')
        .in('ministerio_id', ids) as never,
    ),
  ]);
  const evIds = eventos.map((e) => e.id);
  const [riders, versiones] = await Promise.all([
    ok<Filas['riders']>(sb().from('evento_rider').select('evento_id, datos, version').in('evento_id', evIds) as never),
    ok<Filas['versiones']>(sb().from('evento_versiones').select('evento_id, numero, datos').in('evento_id', evIds) as never),
  ]);
  return armarAppData({ ministerios, roles, membresias, eventos, riders, versiones }, prefs);
}

export type ResultadoGuardar = { ok: true } | { choque: string } | { error: string; permiso: boolean };

/**
 * Manda las llamadas en orden. Se detiene en la primera que falla: lo que falte se vuelve a calcular contra
 * lo que el servidor tenga (store.ts recarga antes de reintentar). Los uuids de lo recién creado van al índice.
 */
export async function guardarEnServidor(llamadas: Llamada[], indice: Indice): Promise<ResultadoGuardar> {
  const idMin = (ref: string) => indice.ministerios[ref]?.id;
  const idEv = (refMin: string, ref: string) => indice.eventos[`${refMin}:${ref}`]?.id;
  try {
    for (const l of llamadas) {
      let r: { ok?: boolean; choque?: boolean } | null = { ok: true };
      switch (l.op) {
        case 'crear_ministerio': {
          const id = await ok<string>(sb().rpc('crear_ministerio', { p_ref: l.refMin, p: l.p }) as never);
          indice.ministerios[l.refMin] = { id, version: 1, rol: 'lider' };
          break;
        }
        case 'guardar_ministerio':
          r = await ok(sb().rpc('guardar_ministerio', { p_id: idMin(l.refMin), p_version: indice.ministerios[l.refMin].version, p: l.p }) as never);
          if (r?.ok) indice.ministerios[l.refMin].version += 1;
          break;
        case 'borrar_ministerio':
          await ok(sb().from('ministerios').delete().eq('id', idMin(l.refMin)) as never);
          break;
        case 'crear_membresia': {
          const { solo_evento_ref, ...p } = l.p as Record<string, unknown> & { solo_evento_ref?: string };
          const c = await ok<{ id: string }>(
            sb().rpc('crear_membresia', { p_ministerio: idMin(l.refMin), p: { ...p, solo_evento_id: solo_evento_ref ? idEv(l.refMin, solo_evento_ref) : null } }) as never,
          );
          indice.membresias[`${l.refMin}:${l.ref}`] = { id: c.id, version: 1 };
          break;
        }
        case 'guardar_membresia': {
          const m = indice.membresias[`${l.refMin}:${l.ref}`];
          r = await ok(sb().rpc('guardar_membresia', { p_id: m.id, p_version: m.version, p: l.p }) as never);
          if (r?.ok) m.version += 1;
          break;
        }
        case 'borrar_membresia':
          await ok(sb().rpc('borrar_membresia', { p_id: indice.membresias[`${l.refMin}:${l.ref}`].id }) as never);
          break;
        case 'guardar_evento': {
          const k = `${l.refMin}:${l.ref}`;
          const e = indice.eventos[k];
          const g = await ok<{ ok?: boolean; choque?: boolean; id?: string; version_base?: number; version_rider?: number }>(
            sb().rpc('guardar_evento', {
              p_ministerio: idMin(l.refMin),
              p_ref: l.ref,
              p_base: l.base,
              p_version_base: l.nuevo ? null : e.base,
              p_rider: l.rider,
              p_version_rider: l.nuevo ? null : e.rider,
            }) as never,
          );
          r = g;
          if (g.ok) indice.eventos[k] = versionesTrasGuardar(e, l, g);
          break;
        }
        case 'borrar_evento':
          await ok(sb().rpc('borrar_evento', { p_id: idEv(l.refMin, l.ref) }) as never);
          break;
        case 'emitir_version':
          try {
            await ok(
              sb()
                .from('evento_versiones')
                .insert({ evento_id: idEv(l.refMin, l.ref), numero: l.numero, emitida_en: l.datos.fecha, datos: l.datos }) as never,
            );
          } catch (e) {
            // 23505: otra persona ya emitió ese número. Es un choque, no un fallo de red que se reintenta para siempre (CI-5).
            if ((e as { codigo?: string }).codigo !== '23505') throw e;
            r = { choque: true };
          }
          break;
      }
      if (r?.choque) return { choque: l.op === 'guardar_evento' || l.op === 'emitir_version' ? 'evento' : l.op === 'guardar_membresia' ? 'integrante' : 'ministerio' };
    }
    return { ok: true };
  } catch (e) {
    const err = e as Error & { codigo?: string };
    // "sin permiso" sale de las funciones SQL; 42501 es el código de Postgres para permisos.
    return { error: err.message, permiso: /sin permiso/.test(err.message) || err.codigo === '42501' };
  }
}

/** ¿A cuántos se les pediría reconfirmar si el evento cambia a estos valores? (La regla vive solo en el servidor.) */
export async function reconfirmarian(refMin: string, refEv: string, indice: Indice, nuevos: Record<string, unknown>): Promise<number> {
  const id = indice.eventos[`${refMin}:${refEv}`]?.id;
  if (!id) return 0;
  return ok<number>(sb().rpc('reconfirmarian', { e: id, nuevos }) as never);
}

export interface AvisoRider {
  ref_riders_persona: string;
  nombre: string;
  tipo: 'musico' | 'equipo';
  aviso: 'declino_y_sigue' | 'confirmo_y_no_esta' | 'retirada_y_sigue';
}
/** Los avisos del rider de un evento (vista `avisos_rider`, la misma que lee Management). */
export async function avisosDelEvento(refMin: string, refEv: string, indice: Indice): Promise<AvisoRider[]> {
  const id = indice.eventos[`${refMin}:${refEv}`]?.id;
  if (!id) return [];
  return ok<AvisoRider[]>(sb().from('avisos_rider').select('ref_riders_persona, nombre, tipo, aviso').eq('evento_id', id) as never);
}

/** Sube datos de Riders como ministerios nuevos (nunca reemplaza). Regresa lo que subió y lo que ya estaba. */
export async function subirAlServidor(d: AppData): Promise<{ subidos: string[]; ya_estaban: string[] }> {
  return ok(sb().rpc('subir_riders', { p: paraSubir(d) }) as never);
}
