// Cuándo aplica cada cláusula traída de Live Planner (D-100), según cuándo la usaba Live Planner.
// Lo usan la migración (store.ts) y el convertidor (scripts/liveplanner-a-riders.ts).
import type { Clausula, CondicionClausula } from './model';

const CUANDO: [string, CondicionClausula[]][] = [
  ['Alcance de este documento', ['siempre']],
  ['CONDICIÓN OBLIGATORIA PREVIA', ['siempre']],
  ['Requerimiento operativo: audio montado', ['siempre']],
  ['Micrófonos para palabra y programa', ['siempre']],
  ['Tiempos técnicos', ['siempre']],
  ['Salidas físicas adicionales', ['consola_lugar']],
  ['Posición FOH', ['siempre']],
  ['Backline — batería acústica', ['backline_lugar', 'bateria_acustica']],
  ['Shield acrílico', ['backline_lugar', 'bateria_acustica']],
  ['Batería acústica con shield', ['bateria_acustica']],
  ['Prioridad pastoral', ['siempre']],
  ['Equipaje de instrumentos', ['avion']],
  ['Necesidades de viaje por músico', ['avion']],
  ['Comitiva que viaja', ['viaje']],
  ['Requerimientos de escenario (superficie)', ['consola_lugar']],
  ['IEM / Microfonía', ['consola_lugar']],
  ['Consolas — opciones aceptadas', ['consola_lugar']],
  ['Operación MON (Packed)', ['consola_nuestra']],
  ['Evento multi-día', ['varios_dias']],
  ['Eléctrico (declaración', ['siempre']],
  ['UPS / respaldo', ['siempre']],
  ['Crew mínimo del proveedor', ['consola_lugar']],
  ['Flujo operativo', ['siempre']],
  ['Gear frío post-show', ['siempre']],
  ['Grabación del show', ['siempre']],
  ['Fotografía / video durante', ['siempre']],
  ['Hospitality (declaración', ['siempre']],
  ['Earphones IEM', ['inear_lugar']],
  ['Backline — sin amplificadores', ['backline_lugar']],
  ['Reglas de antenas IEM', ['inear_lugar']],
];

/** Las condiciones de una cláusula de Live Planner por el inicio de su título; undefined si no está en la tabla. */
export function cuandoAplicaLP(titulo: string): CondicionClausula[] | undefined {
  return CUANDO.find(([t]) => titulo.startsWith(t))?.[1];
}

/**
 * Las 40 cláusulas de Live Planner resumidas en 10 condiciones (D-105, aprobado por Memo).
 * Son datos de Kayros, no de la app: viven aquí solo para pasarlos a su usuario. Quitar antes de publicar.
 */
export function condicionesResumidasLP(): Clausula[] {
  const c = (n: number, titulo: string, aplica: CondicionClausula[], ...renglones: string[]): Clausula => ({ id: `cd_${n}`, titulo, texto: renglones.join('\n'), aplica });
  return [
    c(
      1,
      'Qué cubre este rider',
      ['siempre'],
      'Solo la música del ministerio.',
      'No incluye el sonido de la palabra ni del altar (predicador, maestros de ceremonia, anuncios), la iluminación ni el video del evento (cámaras, streaming).',
    ),
    c(
      2,
      'Audio listo y tiempos',
      ['siempre'],
      'Al llegar la banda, el audio ya está montado, conectado y probado.',
      'Necesitamos 5 h antes del evento para montar y probar. Los retrasos del montaje se descuentan del soundcheck.',
      'Evento de {dias} días: las 5 h son el primer día; los demás se coordinan con el proveedor.',
    ),
    c(
      3,
      'Posición de FOH',
      ['siempre'],
      'Al centro de la sala, a 50–70 % del largo, con vista directa al escenario.',
      'Espacio de 2 × 1.5 m y 2 circuitos de 20 A a menos de 1 m. Cualquier cambio, avisar 48 h antes.',
    ),
    c(
      4,
      'Llevamos nuestra consola',
      ['consola_nuestra'],
      'Llegamos con consola de sala, consola de monitores y stagebox. El proveedor pone el PA, su mezcla para la palabra y un electricista.',
      'Entregamos Main L/R estéreo para el programa o la transmisión.',
      'Monitores: los opera {mon}.',
    ),
    c(
      5,
      'Consola y crew del proveedor',
      ['consola_lugar'],
      'Una consola de 48 entradas y 24 aux estéreo (sala y monitores desde la misma), o dos consolas con stagebox compartido por red.',
      '6 salidas libres en el stagebox, de reserva.',
      'Crew: patch tech, stagehand, técnico de sistema y electricista; en eventos de más de 500 personas, 2 stagehands y un runner.',
      'Si no consiguen in-ears o micrófonos, avísennos.',
    ),
    c(6, 'Batería rentada', ['bateria_lugar'], 'Cualquiera de las marcas aceptadas. Shield acrílico obligatorio.', 'No usamos amplificadores: solo se renta lo que dice la lista.'),
    c(7, 'In-ears del lugar', ['inear_lugar'], 'El proveedor pone transmisores, bodypacks y antenas (a 2.5–3 m, con vista al escenario, no detrás del PA).', 'Cada músico lleva sus audífonos.'),
    c(
      8,
      'Corriente',
      ['siempre'],
      'Circuitos de audio separados de la iluminación, con tierra física, a 120 V ±5 %.',
      'Recomendado: UPS en sala (1500 VA) y en monitores (1000 VA), con 10 min de respaldo.',
      'Al aire libre: generador silencioso con regulador y una fase solo para audio.',
    ),
    c(
      9,
      'Durante y después del evento',
      ['siempre'],
      'Prioridad pastoral: si el líder pide bajar el volumen, se baja de inmediato.',
      'Fotos y video: sí, sin flash en momentos íntimos y sin subir al escenario.',
      'Grabar el show: con permiso previo, sin fines comerciales y con crédito al ministerio.',
      'Al terminar, 30 min sin tocar nuestro equipo.',
    ),
    c(
      10,
      'Viaje',
      ['viaje'],
      '{si:avion}Boletos con equipaje documentado para los instrumentos: mínimo 4 maletas grandes; guitarras y bajos en estuche rígido.',
      'Hotel de 3★ o más, máximo 2 por cuarto; traslados aeropuerto–hotel–lugar; green room con agua y corriente.',
      'Viajamos {comitiva} personas.',
    ),
    c(11, 'Licencia Waves (LV1)', [], 'La consola eMotion LV1 debe llegar con licencia Waves Ultimate activa. No se aceptan demos ni licencias vencidas.'),
  ];
}

/** ¿Este ministerio tiene las cláusulas originales de Live Planner? */
export function tieneClausulasLP(clausulas: Clausula[] | undefined): boolean {
  return (clausulas ?? []).filter((c) => /^cl_\d+$/.test(c.id) && cuandoAplicaLP(c.titulo)).length >= 10;
}

/**
 * Las particularidades de un evento de Live Planner (D-106): lo que ya dicen las condiciones no se repite,
 * y lo que es un pendiente nuestro va a las notas internas, no al rider.
 */
export function repartirNotasLP(lineas: string[]): { notas: string[]; internas: string[] } {
  const repetida = /^(Prioridad pastoral|Evento multi-día|Letras \/ ProPresenter operados|Batería acústica con shield)/i;
  const notas: string[] = [];
  const internas: string[] = [];
  for (const l of lineas.map((x) => x.trim()).filter(Boolean)) {
    if (repetida.test(l)) continue;
    if (/^PENDIENTE\b/.test(l)) internas.push(l);
    else notas.push(l);
  }
  return { notas, internas };
}

/** Las notas de un evento que ya se cargó de Live Planner: separa lo del organizador de lo interno (D-106). */
export function limpiarNotasLP(texto: string): { notas: string; internas: string } | undefined {
  const lineas = texto.split('\n');
  const k = lineas.findIndex((l) => /^(Perfil sonoro:|Pendiente:)/.test(l.trim()));
  if (k < 0) return undefined;
  const { notas, internas } = repartirNotasLP(lineas.slice(0, k));
  const resto = lineas
    .slice(k)
    .map((l) => l.trim())
    .filter((l) => l && !/^Pendiente:\s*$/.test(l));
  return { notas: notas.join('\n'), internas: [...internas, ...resto].join('\n') };
}
