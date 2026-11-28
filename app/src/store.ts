// Persistencia de la v0: en el navegador de esta Mac (D-056). Con botón de respaldo.
// D-074: se guarda con un pequeño retraso (no en cada tecla ni en cada movimiento) y las pestañas
// abiertas de la app se mantienen al día entre sí; si chocan, se pregunta cuál conservar.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppData } from './model';
import { BACKLINE } from './catalog';
import { claveForma } from './plotAuto';
import { condicionesResumidasLP, cuandoAplicaLP, limpiarNotasLP, tieneClausulasLP } from './clausulasLP';

const RETRASO_MS = 400;

function valido(d: unknown): d is AppData {
  const x = d as AppData | null;
  return !!x && x.version === 1 && Array.isArray(x.ministerios);
}

/**
 * Pone al día datos guardados con versiones anteriores de la app.
 * D-098: el click ya no es una línea directa, va por caja directa (y XLR), así que se pide como caja;
 * y sus formas se llaman "Sí, lo lanza" / "No en este evento".
 */
export function migrar(d: AppData): AppData {
  for (const m of d.ministerios)
    for (const i of m.integrantes)
      for (const p of i.partes)
        for (const v of p.variantes)
          for (const c of v.canales) if (c.generico === 'click' && c.conexion === 'linea') c.conexion = 'di';
  // D-099: nombres de formas traídos de Live Planner con lo técnico adentro ("(gear.stereo=true, default) + voz alámbrica").
  for (const m of d.ministerios)
    for (const i of m.integrantes)
      for (const p of i.partes)
        for (const v of p.variantes)
          if (/\([^)]*=[^)]*\)/.test(v.nombre))
            v.nombre = v.nombre
              .replace(/\s*\([^)]*=[^)]*\)/g, '')
              .replace(/\s*\+\s*voz( alámbrica| inalámbrica)?\s*$/i, '')
              .replace(/\s+/g, ' ')
              .trim();
  // D-100: las cláusulas traídas de Live Planner (ids "cl_N") reciben su "cuándo aplica" según Live Planner;
  // las que no tienen condición se quedan para elegir a mano. Lo encendido a mano antes ya no hace falta.
  for (const m of d.ministerios) {
    const nuevas = new Set<string>();
    for (const c of m.clausulas ?? []) {
      if (c.aplica !== undefined || !/^cl_\d+$/.test(c.id)) continue;
      const hit = cuandoAplicaLP(c.titulo);
      c.aplica = hit ?? [];
      if (hit) nuevas.add(c.id);
    }
    if (nuevas.size)
      for (const e of m.eventos) if (e.avanzado?.clausulas) e.avanzado.clausulas = e.avanzado.clausulas.filter((id) => !nuevas.has(id));
    // Lo traído de Live Planner: allá solo se rentaba la batería, así que los demás instrumentos los llevamos nosotros.
    // Corre una sola vez por usuario (marca "d100-instrumentos").
    const deLP = !d.migraciones?.includes('d100-instrumentos') && (m.clausulas ?? []).some((c) => /^cl_\d+$/.test(c.id));
    // El "piano de tecla pesada" que Live Planner pedía como necesidad fija pasa al backline del teclado,
    // para pedirse solo en los eventos donde el lugar pone backline; las "bases de piano" ya las piden sus formas.
    if (deLP)
      for (const i of m.integrantes) {
        const tec = i.partes.find((x) => x.tipo === 'teclado');
        if (!tec || !i.pedidos?.length) continue;
        const piano = i.pedidos.filter((x) => x.categoria === 'escenario' && /piano/i.test(x.descripcion) && !/base de piano/i.test(x.descripcion));
        if (!tec.backline?.piezas?.length && piano.length)
          tec.backline = { ...tec.backline, piezas: piano.map((x) => ({ id: x.id, cantidad: x.cantidad, nombre: x.descripcion[0].toUpperCase() + x.descripcion.slice(1) })) };
        i.pedidos = i.pedidos.filter((x) => !(x.categoria === 'escenario' && /piano/i.test(x.descripcion)));
        if (!i.pedidos.length) i.pedidos = undefined;
      }
    if (deLP)
      for (const e of m.eventos)
        if (e.quienPone.backline === 'lugar')
          for (const p of e.participaciones) {
            if (p.llevaSuyo?.backline || p.llevaSuyo?.instrumentos) continue;
            const ids = (m.integrantes.find((i) => i.id === p.integranteId)?.partes ?? []).filter((x) => BACKLINE[x.tipo] && x.tipo !== 'bateria').map((x) => x.id);
            if (ids.length) p.llevaSuyo = { ...p.llevaSuyo, instrumentos: ids };
          }
  }
  if (!d.migraciones?.includes('d100-instrumentos')) d.migraciones = [...(d.migraciones ?? []), 'd100-instrumentos'];

  // D-104: "Earphones IEM" y "Reglas de antenas IEM" de Live Planner hablan del sistema del proveedor:
  // aplican solo cuando el lugar pone los in-ears, no cuando llevamos los nuestros.
  if (!d.migraciones?.includes('d104-inear')) {
    for (const m of d.ministerios)
      for (const c of m.clausulas ?? [])
        if (/^cl_\d+$/.test(c.id) && c.aplica?.length === 1 && c.aplica[0] === 'inear' && /^(Earphones IEM|Reglas de antenas IEM)/.test(c.titulo)) c.aplica = ['inear_lugar'];
    d.migraciones = [...(d.migraciones ?? []), 'd104-inear'];
  }

  // D-105: las 40 cláusulas de Live Planner se cambian por 10 condiciones resumidas; las originales se guardan aparte.
  if (!d.migraciones?.includes('d105-condiciones')) {
    for (const m of d.ministerios) {
      if (!tieneClausulasLP(m.clausulas)) continue;
      const lp = (m.clausulas ?? []).filter((c) => /^cl_\d+$/.test(c.id));
      const ids = new Set(lp.map((c) => c.id));
      m.clausulasAnteriores = [...(m.clausulasAnteriores ?? []), ...lp];
      m.clausulas = [...(m.clausulas ?? []).filter((c) => !ids.has(c.id)), ...condicionesResumidasLP()];
      for (const e of m.eventos)
        if (e.avanzado) {
          e.avanzado.clausulas = e.avanzado.clausulas?.filter((id) => !ids.has(id));
          e.avanzado.clausulasFuera = e.avanzado.clausulasFuera?.filter((id) => !ids.has(id));
        }
    }
    d.migraciones = [...(d.migraciones ?? []), 'd105-condiciones'];
  }

  // D-106: las notas de los eventos traídos de Live Planner se separan: al rider lo del organizador; lo demás, a notas internas.
  if (!d.migraciones?.includes('d106-notas')) {
    for (const m of d.ministerios)
      for (const e of m.eventos) {
        const r = limpiarNotasLP(e.notas ?? '');
        if (!r) continue;
        e.notas = r.notas;
        e.notasInternas = [e.notasInternas, r.internas].filter(Boolean).join('\n') || undefined;
      }
    // El "Alcance" largo de Live Planner ya lo dice la condición "Qué cubre este rider".
    for (const m of d.ministerios) if (/^Alcance de este documento/.test(m.alcance ?? '') && (m.clausulas ?? []).some((c) => c.id === 'cd_1')) m.alcance = '';
    d.migraciones = [...(d.migraciones ?? []), 'd106-notas'];
  }

  // D-107: el drum fill se quitó de la app (Memo); se borra el dato viejo de los eventos.
  for (const m of d.ministerios) for (const e of m.eventos) if (e.avanzado) delete (e.avanzado as Record<string, unknown>).salidaDrumFill;

  // D-112: el acomodo de antes (uno solo por persona) pasa a ser el de su forma de tocar de siempre.
  for (const m of d.ministerios)
    for (const i of m.integrantes)
      if (i.acomodo) {
        i.acomodos = { [claveForma(i)]: i.acomodo, ...i.acomodos };
        i.acomodo = undefined;
      }

  // D-119: las versiones emitidas ya no guardan su propia copia del logo (llenaba el navegador); usan la del ministerio.
  for (const m of d.ministerios) for (const e of m.eventos) for (const v of e.versiones) if (v.ministerio?.marca) delete v.ministerio.marca.logo;

  // D-098: la parte del click se lee como "quién lo lanza", no como "toca con click o sin click".
  const nombres: Record<string, string> = { 'Con click': 'Sí, lo lanza', 'Sin click': 'No en este evento', 'With click': 'Yes, runs it', 'No click': 'Not at this event' };
  for (const m of d.ministerios)
    for (const i of m.integrantes)
      for (const p of i.partes) if (p.tipo === 'click') for (const v of p.variantes) v.nombre = nombres[v.nombre] ?? v.nombre;
  return d;
}

function leer(raw: string | null): AppData | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw);
    return valido(d) ? migrar(d) : null;
  } catch {
    return null;
  }
}

function cargar(KEY: string): AppData {
  try {
    const d = leer(localStorage.getItem(KEY));
    if (d) return d;
  } catch {
    /* sin datos */
  }
  return { version: 1, ministerios: [], idioma: 'es', modo: 'sencillo' };
}

function escribir(KEY: string, d: AppData): string | null {
  try {
    const raw = JSON.stringify(d);
    localStorage.setItem(KEY, raw);
    return raw;
  } catch {
    return null; /* almacenamiento lleno o bloqueado */
  }
}

/** Los datos de un usuario (D-093): cada cuenta guarda en su propia clave del navegador. */
export function useStore(KEY: string) {
  const [data, setDataState] = useState<AppData>(() => cargar(KEY));
  /** Datos que otra pestaña guardó mientras esta tenía cambios sin guardar. */
  const [otra, setOtra] = useState<AppData | null>(null);
  /** ¿Lo que se ve ya está guardado en el navegador? Se muestra como "Guardado" (D-078). */
  const [guardado, setGuardado] = useState(true);
  /** El navegador no dejó guardar (lleno o bloqueado): se avisa en vez de decir "Guardado" (D-119). */
  const [fallo, setFallo] = useState(false);
  /** Escribe y dice la verdad sobre si quedó guardado. */
  const guardar = (d: AppData) => {
    const ok = escribir(KEY, d) !== null;
    setFallo(!ok);
    setGuardado(ok);
  };
  const pendiente = useRef<ReturnType<typeof setTimeout> | null>(null);
  const actual = useRef(data);
  /** El cambio de estado viene de otra pestaña: no hay que volver a escribirlo. */
  const deFuera = useRef(false);
  actual.current = data;

  const guardarYa = useCallback(() => {
    if (pendiente.current) {
      clearTimeout(pendiente.current);
      pendiente.current = null;
      guardar(actual.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Guarda un momento después del último cambio.
  useEffect(() => {
    if (deFuera.current) {
      deFuera.current = false;
      return;
    }
    if (pendiente.current) clearTimeout(pendiente.current);
    setGuardado(false);
    pendiente.current = setTimeout(() => {
      pendiente.current = null;
      guardar(actual.current);
    }, RETRASO_MS);
  }, [data]);

  // Al cerrar o esconder la pestaña, lo pendiente se guarda de inmediato.
  useEffect(() => {
    const onOculta = () => document.visibilityState === 'hidden' && guardarYa();
    window.addEventListener('pagehide', guardarYa);
    document.addEventListener('visibilitychange', onOculta);
    return () => {
      window.removeEventListener('pagehide', guardarYa);
      document.removeEventListener('visibilitychange', onOculta);
    };
  }, [guardarYa]);

  // Otra pestaña guardó: si aquí no hay nada pendiente, se toma lo suyo; si hay, se pregunta.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY) return;
      const d = leer(e.newValue);
      if (!d) return;
      if (pendiente.current) {
        setOtra(d);
        return;
      }
      deFuera.current = true;
      setDataState(d);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const update = useCallback((fn: (d: AppData) => void) => {
    setDataState((prev) => {
      const next = structuredClone(prev);
      fn(next);
      return next;
    });
  }, []);
  const setData = useCallback((d: AppData) => setDataState(d), []);

  /** Resuelve el choque entre pestañas: quedarse con lo de la otra, o con lo de esta. */
  const resolverChoque = useCallback(
    (usarLaOtra: boolean) => {
      if (usarLaOtra && otra) {
        if (pendiente.current) clearTimeout(pendiente.current);
        pendiente.current = null;
        deFuera.current = true;
        setDataState(otra);
      } else {
        if (pendiente.current) clearTimeout(pendiente.current);
        pendiente.current = null;
        guardar(actual.current);
      }
      setOtra(null);
    },
    [otra],
  );

  return { data, setData, update, choque: !!otra, resolverChoque, guardado, fallo };
}

export function descargarRespaldo(data: AppData) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `riders-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

export async function leerRespaldo(file: File): Promise<AppData | null> {
  try {
    const d = JSON.parse(await file.text());
    return valido(d) ? migrar(d) : null;
  } catch {
    return null;
  }
}
