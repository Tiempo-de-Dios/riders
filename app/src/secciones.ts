// Las secciones del evento y las piezas del sonido que comparten la vista del evento y el Asistente.
// Viven aparte de las pantallas para que la recarga en caliente no se atore (D-134).
import { avisos, clausulasDelEvento } from './calc';
import type { Clave } from './i18n';
import type { Categoria, Evento as Ev, Ministerio, Monitoreo } from './model';

/**
 * El evento se navega por secciones desde la barra izquierda (D-105): una a la vez, a lo ancho,
 * y "rider" es la página del documento para ver, imprimir y emitir.
 */
export type Seccion = 'quien' | 'escenario' | 'sonido' | 'dia' | 'viaje' | 'clausulas';
export const SECCIONES: Seccion[] = ['quien', 'escenario', 'sonido', 'dia', 'viaje', 'clausulas'];
export type Tab = Seccion | 'rider';
export const TABS: Tab[] = [...SECCIONES, 'rider'];
export const TITULO: Record<Seccion, Clave> = {
  quien: 'secQuien',
  sonido: 'secSonido',
  dia: 'secDia',
  viaje: 'secViaje',
  clausulas: 'secClausulas',
  escenario: 'secEscenario',
};
export type Estado = 'ok' | 'falta' | 'aviso' | 'opc';

/** Cómo va cada sección del evento: lista, le falta algo, tiene un aviso u opcional sin llenar. */
export function estadosEvento(min: Ministerio, ev: Ev, lang: 'es' | 'en'): Record<Seccion, Estado> {
  const conAviso = new Set(
    avisos(min, ev, lang)
      .map((a) => a.ir)
      .filter(Boolean),
  );
  return {
    quien: conAviso.has('quien') ? 'aviso' : ev.participaciones.length ? 'ok' : 'falta',
    escenario: conAviso.has('plot') ? 'aviso' : ev.plot.length ? 'ok' : 'falta',
    sonido: ev.monitoreoSinElegir ? 'falta' : conAviso.has('equipo') ? 'aviso' : 'ok',
    dia: ev.nombre.trim() && ev.fecha && ev.lugar.trim() ? (conAviso.has('datos') ? 'aviso' : 'ok') : 'falta',
    // Viaje y condiciones son opcionales (D-088): no quedan pendientes.
    viaje: ev.logistica?.viaja ? 'ok' : 'opc',
    clausulas: clausulasDelEvento(min, ev).activas.length ? 'ok' : 'opc',
  };
}
export type EditFn = (fn: (e: Ev) => void) => void;
export const MONITOREOS: Monitoreo[] = ['piso', 'inear_propio', 'inear_lugar', 'ninguno'];
/** "El sonido" son estas cuatro cosas; los instrumentos grandes (backline) se preguntan aparte. */
export const DE_SONIDO: Categoria[] = ['pa', 'consola', 'microfonos', 'cajas'];

/*
 * Piezas del sonido que usan igual la vista del evento y el Asistente (D-120): una sola versión de cada una,
 * para que no se queden distintas. Cada pantalla pone sus propias preguntas y textos alrededor.
 */
export type Sonido = 'lugar' | 'nosotros' | 'mixto';
export const sonidoDe = (qp: Ev['quienPone']): Sonido => (DE_SONIDO.every((c) => qp[c] === 'lugar') ? 'lugar' : DE_SONIDO.every((c) => qp[c] !== 'lugar') ? 'nosotros' : 'mixto');
export const ponerSonido = (edit: EditFn, v: Sonido) => {
  if (v !== 'mixto') edit((e) => void DE_SONIDO.forEach((c) => (e.quienPone[c] = v === 'lugar' ? 'lugar' : 'ministerio')));
};
export const ponerPalabra = (edit: EditFn, v: 'si' | 'no') =>
  edit((e) => void (e.palabra = v === 'si' ? { cantidad: e.palabra?.cantidad || 2, inalambricos: e.palabra?.inalambricos ?? true } : undefined));
export const monitoreoTodos = (editP: EditFn, m: Monitoreo) =>
  editP((e) => {
    e.monitoreoTodos = m;
    e.monitoreoSinElegir = undefined;
    for (const p of e.participaciones) p.monitoreo = m;
  });
export const monitoreoUnificado = (ev: Ev) => !!ev.monitoreoSinElegir || ev.monitoreoTodos !== undefined;
