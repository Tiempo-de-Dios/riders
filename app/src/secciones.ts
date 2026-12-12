// Las secciones del evento y las piezas del sonido que comparten la vista del evento y el Asistente.
// Viven aparte de las pantallas para que la recarga en caliente no se atore (D-134).
import { avisos, clausulasDelEvento } from './calc';
import type { Clave } from './i18n';
import type { Categoria, Evento as Ev, Ministerio, Monitoreo } from './model';

/**
 * El evento se navega por secciones desde la barra izquierda (D-105): una a la vez, a lo ancho,
 * y "rider" es la página del documento para ver, imprimir y emitir.
 */
export type Seccion = 'resumen' | 'quien' | 'escenario' | 'sonido' | 'dia' | 'viaje' | 'clausulas';
/** En el orden en que se arma una fecha (D-153): el resumen al abrir, luego cuándo, quién, sonido, escenario y lo opcional. */
export const SECCIONES: Seccion[] = ['resumen', 'dia', 'quien', 'sonido', 'escenario', 'viaje', 'clausulas'];
export type Tab = Seccion | 'rider';
export const TABS: Tab[] = [...SECCIONES, 'rider'];
export const TITULO: Record<Seccion, Clave> = {
  resumen: 'secResumen',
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
  const e: Record<Exclude<Seccion, 'resumen'>, Estado> = {
    quien: conAviso.has('quien') ? 'aviso' : ev.participaciones.length ? 'ok' : 'falta',
    escenario: conAviso.has('plot') ? 'aviso' : ev.plot.length ? 'ok' : 'falta',
    sonido: ev.monitoreoSinElegir ? 'falta' : conAviso.has('equipo') ? 'aviso' : 'ok',
    dia: ev.nombre.trim() && ev.fecha && ev.lugar.trim() ? (conAviso.has('datos') ? 'aviso' : 'ok') : 'falta',
    // Viaje y condiciones son opcionales (D-088): no quedan pendientes.
    viaje: ev.logistica?.viaja ? 'ok' : 'opc',
    clausulas: clausulasDelEvento(min, ev).activas.length ? 'ok' : 'opc',
  };
  // El resumen junta a las demás: un aviso en cualquiera, o algo que falta.
  const todas = Object.values(e);
  return { resumen: todas.includes('aviso') ? 'aviso' : todas.includes('falta') ? 'falta' : 'ok', ...e };
}
export type EditFn = (fn: (e: Ev) => void) => void;
/** Las tres formas de escucharse que se ofrecen, en este orden (D-153). "Sin monitores" ya no se ofrece. */
export const MONITOREOS: Monitoreo[] = ['inear_propio', 'inear_lugar', 'piso'];
/** Lo que se ofrece en un selector: las tres, y "sin monitores" solo si ese evento viejo ya lo tenía elegido. */
export const monitoreosCon = (actual?: Monitoreo): Monitoreo[] => (actual === 'ninguno' ? [...MONITOREOS, 'ninguno'] : MONITOREOS);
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
    e.monitoreoPorPersona = undefined;
    for (const p of e.participaciones) p.monitoreo = m;
  });
export const monitoreoUnificado = (ev: Ev) => (!!ev.monitoreoSinElegir && !ev.monitoreoPorPersona) || ev.monitoreoTodos !== undefined;
/**
 * Mientras el evento sigue sin elegir (D-081), 'ninguno' en una persona quiere decir "falta elegir", no "sin monitores" (D-153).
 * Pasar a "cada quien" no lo da por elegido: cada persona empieza sin elegir.
 */
export const faltaElegir = (ev: Ev, m: Monitoreo) => !!ev.monitoreoSinElegir && m === 'ninguno';
export function ponerMonitoreoPersona(e: Ev, integranteId: string, m: Monitoreo) {
  e.participaciones.find((x) => x.integranteId === integranteId)!.monitoreo = m;
  // Deja de estar pendiente cuando ya nadie queda sin elegir.
  if (!e.participaciones.some((p) => faltaElegir(e, p.monitoreo))) {
    e.monitoreoSinElegir = undefined;
    e.monitoreoPorPersona = undefined;
  }
}
/** De "todos igual" a "cada quien" y de regreso. Si seguía sin elegir, sigue así; si no, todos toman lo del primero. */
export function cambiarModoMonitoreo(editP: EditFn, ev: Ev, primero: Monitoreo | undefined) {
  if (monitoreoUnificado(ev))
    editP((e) => {
      e.monitoreoTodos = undefined;
      if (e.monitoreoSinElegir) e.monitoreoPorPersona = true;
    });
  else if (ev.monitoreoSinElegir) editP((e) => void (e.monitoreoPorPersona = undefined));
  else monitoreoTodos(editP, primero ?? 'piso');
}
