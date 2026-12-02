// Lo que se le hace a una persona del ministerio y que usan varias pantallas (ficha, Integrantes, evento, Asistente).
// Vive aparte de las pantallas para que la recarga en caliente no se atore (D-134).
import { crearParte } from './catalog';
import type { Evento, Integrante, Lang, Ministerio } from './model';
import { uid } from './model';
import { acomodoDe, claveForma, escenarioMinimo, formasDe, plotAutomatico, sincronizarPlot } from './plotAuto';
import { eventoListo } from './seed';
import { useApp } from './ui';

/** Pone o quita el micrófono de comunicación interna de una persona (D-086). */
export function alternarTalkback(i: Integrante, lang: Lang) {
  if (i.partes.some((p) => p.tipo === 'comunicacion')) i.partes = i.partes.filter((p) => p.tipo !== 'comunicacion');
  else i.partes.push(crearParte('comunicacion', lang, [0]));
}

/**
 * Un evento de mentira con solo esta persona, para dibujar y editar su pedazo del escenario.
 * Con `clave`, en esa forma de tocar (D-112): cada forma tiene su propio acomodo.
 */
export function eventoDeFicha(min: Ministerio, i: Integrante, clave = claveForma(i)): { m: Ministerio; e: Evento } {
  const m: Ministerio = { ...min, integrantes: [i], eventos: [] };
  const e = eventoListo(m, i.nombre || 'ficha');
  e.id = `ficha_${i.id}`;
  e.monitoreoSinElegir = undefined;
  e.participaciones[0].monitoreo = 'ninguno';
  const forma = formasDe(i).find((f) => f.clave === clave);
  if (forma) e.participaciones[0].variantes = { ...e.participaciones[0].variantes, ...forma.variantes };
  const ac = acomodoDe(i, clave);
  if (ac) {
    e.plot = structuredClone(ac.elementos);
    e.plotOmitidos = [...(ac.omitidos ?? [])];
    if (ac.escenario) e.escenarioReal = { ...ac.escenario };
  }
  // Su pedazo de escenario: el mínimo para lo suyo, con un metro más de ancho para que haya espacio para acomodar.
  if (!e.escenarioReal) {
    const em = escenarioMinimo(m, e);
    if (em) e.escenarioReal = { ancho: em.ancho + 1, fondo: em.fondo };
  }
  // Sin acomodo guardado, se muestra el que arma la app, sin guardarlo: solo se guarda si la persona mueve algo (D-112).
  if (!ac) sincronizarPlot(m, e);
  return { m, e };
}

/**
 * Edita a la persona en vivo; si cambia lo que hace, se reacomodan los plots automáticos de sus eventos.
 * La usan la ficha, Integrantes y el acomodo (D-120: antes había tres copias).
 */
export function useEditar(min: Ministerio, integrante: Integrante) {
  const { update } = useApp();
  return (fn: (i: Integrante) => void) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      const i = m.integrantes.find((x) => x.id === integrante.id);
      if (!i) return;
      fn(i);
      for (const ev of m.eventos) if (plotAutomatico(ev) && ev.participaciones.some((pp) => pp.integranteId === i.id)) sincronizarPlot(m, ev);
    });
}

/** Agrega una persona nueva al ministerio y devuelve su id. */
export function nuevaPersona(update: ReturnType<typeof useApp>['update'], minId: string, lang: 'es' | 'en'): string {
  const id = uid('int');
  update((d) => {
    const m = d.ministerios.find((x) => x.id === minId)!;
    m.integrantes.push({ id, nombre: '', partes: [crearParte('voz', lang, [0])] });
  });
  return id;
}
