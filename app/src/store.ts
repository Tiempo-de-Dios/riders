// Persistencia de la v0: en el navegador de esta Mac (D-056). Con botón de respaldo.
// D-074: se guarda con un pequeño retraso (no en cada tecla ni en cada movimiento) y las pestañas
// abiertas de la app se mantienen al día entre sí; si chocan, se pregunta cuál conservar.
import { useCallback, useEffect, useRef, useState } from 'react';
import { cargarDelServidor, guardarEnServidor, reconfirmarian } from './nube';
import { alinearConServidor, baseEvento, cambiosParaGuardar, type Indice, type Preferencias } from './servidor';
import type { AppData } from './model';
import { BACKLINE } from './catalog';
import { claveForma, migrarTamanos } from './plotAuto';
import { condicionesResumidasLP, cuandoAplicaLP, limpiarNotasLP, tieneClausulasLP } from './clausulasLP';

const RETRASO_MS = 400;

export function valido(d: unknown): d is AppData {
  const x = d as AppData | null;
  return !!x && x.version === 1 && Array.isArray(x.ministerios);
}

/**
 * Pone al día datos guardados con versiones anteriores de la app.
 * D-098: el click ya no es una línea directa, va por caja directa (y XLR), así que se pide como caja;
 * y sus formas se llaman "Sí, lo lanza" / "No en este evento".
 */
export function migrar(d: AppData, servidor = false): AppData {
  /**
   * ¿Falta correr esta migración de una sola vez? En el servidor nunca (D-136): ahí todo se escribió con la app al día,
   * y las marcas viven en cada navegador, así que correrla podría repetirla. Por eso una migración que deba llegar
   * a los datos del servidor tiene que poder correr en cada carga, sin marca.
   */
  const falta = (marca: string) => !servidor && !d.migraciones?.includes(marca);
  for (const m of d.ministerios)
    for (const i of m.integrantes) for (const p of i.partes) for (const v of p.variantes) for (const c of v.canales) if (c.generico === 'click' && c.conexion === 'linea') c.conexion = 'di';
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
    if (nuevas.size) for (const e of m.eventos) if (e.avanzado?.clausulas) e.avanzado.clausulas = e.avanzado.clausulas.filter((id) => !nuevas.has(id));
    // Lo traído de Live Planner: allá solo se rentaba la batería, así que los demás instrumentos los llevamos nosotros.
    // Corre una sola vez por usuario (marca "d100-instrumentos").
    const deLP = falta('d100-instrumentos') && (m.clausulas ?? []).some((c) => /^cl_\d+$/.test(c.id));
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
  if (falta('d100-instrumentos')) d.migraciones = [...(d.migraciones ?? []), 'd100-instrumentos'];

  // D-104: "Earphones IEM" y "Reglas de antenas IEM" de Live Planner hablan del sistema del proveedor:
  // aplican solo cuando el lugar pone los in-ears, no cuando llevamos los nuestros.
  if (falta('d104-inear')) {
    for (const m of d.ministerios)
      for (const c of m.clausulas ?? [])
        if (/^cl_\d+$/.test(c.id) && c.aplica?.length === 1 && c.aplica[0] === 'inear' && /^(Earphones IEM|Reglas de antenas IEM)/.test(c.titulo)) c.aplica = ['inear_lugar'];
    d.migraciones = [...(d.migraciones ?? []), 'd104-inear'];
  }

  // D-105: las 40 cláusulas de Live Planner se cambian por 10 condiciones resumidas; las originales se guardan aparte.
  if (falta('d105-condiciones')) {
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
  if (falta('d106-notas')) {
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
  for (const m of d.ministerios) for (const i of m.integrantes) for (const p of i.partes) if (p.tipo === 'click') for (const v of p.variantes) v.nombre = nombres[v.nombre] ?? v.nombre;

  // D-140, D-141: las imágenes del plano cambiaron de tamaño (se mide el dibujo, no el archivo, imagen por imagen).
  // Una sola vez: lo acomodado a mano se queda como se veía, y lo que acomoda la app se vuelve a armar a tamaño real.
  const yaMedidas = !falta('d141-medidas');
  if (!yaMedidas) {
    // Quien ya pasó por D-140 tiene sus imágenes recolocadas con aquellas medidas; los demás, con las de antes.
    const de = d.migraciones?.includes('d140-tamanos') ? 'v1' : 'antes';
    for (const m of d.ministerios) migrarTamanos(m, de);
    d.migraciones = [...new Set([...(d.migraciones ?? []), 'd140-tamanos', 'd141-medidas'])];
  }
  // D-143 (Memo: "Sí, la C"): los pedestales altos miden lo que ocupan en el piso, no su altura. Lo puesto a mano se
  // recentra una vez, y lo emitido se queda como salió. Solo para datos que ya traían las medidas de D-141: los demás
  // acaban de pasar, arriba, directo a las de hoy. Va antes de D-142 para quien tiene D-141 y todavía no D-142.
  // D-144: lo mismo para la antena en pedestal. Cada paso recentra solo las imágenes que cambiaron en él.
  for (const [marca, de] of [
    ['d143-piso', 'v2'],
    ['d144-antena', 'v3'],
  ] as const)
    if (falta(marca)) {
      if (yaMedidas) for (const m of d.ministerios) migrarTamanos(m, de);
      d.migraciones = [...(d.migraciones ?? []), marca];
    }
  // D-142 (Memo: "Todo a tamaño real"): lo acomodado a mano pasa a su medida de verdad, cada imagen desde su centro.
  // Las versiones emitidas se quedan como salieron (D-075).
  if (falta('d142-real')) {
    for (const m of d.ministerios) migrarTamanos(m, 'real');
    d.migraciones = [...(d.migraciones ?? []), 'd142-real'];
  }
  return d;
}

export function leer(raw: string | null): AppData | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw);
    return valido(d) ? migrar(d) : null;
  } catch {
    return null;
  }
}

/** Datos guardados que no se pudieron abrir (D-135). `clave` es dónde quedó la copia; null si el navegador no dejó copiarla. */
export type Rescate = { raw: string; clave: string | null };

/**
 * Abre los datos guardados. Si hay algo guardado que no se puede abrir (JSON roto, otra versión, una migración que falla),
 * se copia aparte antes de que nada escriba encima (D-135); si ni la copia se pudo, `useStore` no vuelve a escribir.
 */
export function cargar(KEY: string): { data: AppData; rescate: Rescate | null } {
  // Nace con las marcas de las migraciones de una sola vez: lo que se cree hoy ya está al día y no debe migrarse al recargar.
  const vacio = migrar({ version: 1, ministerios: [], idioma: 'es', modo: 'sencillo' });
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return { data: vacio, rescate: null }; /* almacenamiento bloqueado: tampoco se podrá escribir */
  }
  const d = leer(raw);
  if (d || !raw) return { data: d ?? vacio, rescate: rescateSinBajar(KEY) };
  const clave = `${KEY}:rescate:${new Date().toISOString()}`;
  try {
    localStorage.setItem(clave, raw);
    return { data: vacio, rescate: { raw, clave } };
  } catch {
    return { data: vacio, rescate: { raw, clave: null } };
  }
}

/**
 * Una copia de rescate que sigue sin descargarse (RC-7). El aviso sale en cada carga mientras exista,
 * no solo la primera vez: después de esa carga lo guardado ya abre (vacío) y sin esto el aviso no volvía a salir.
 */
function rescateSinBajar(KEY: string): Rescate | null {
  try {
    const claves: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(`${KEY}:rescate:`) && !k.endsWith(':descargada') && !localStorage.getItem(`${k}:descargada`)) claves.push(k);
    }
    const clave = claves.sort()[claves.length - 1];
    const raw = clave ? localStorage.getItem(clave) : null;
    return clave && raw !== null ? { raw, clave } : null;
  } catch {
    return null;
  }
}

export function descargarRescate(r: Rescate) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([r.raw], { type: 'application/json' }));
  a.download = `riders-rescate-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  // Ya descargada, el aviso deja de salir al abrir; la copia se queda en el navegador.
  try {
    if (r.clave) localStorage.setItem(`${r.clave}:descargada`, '1');
  } catch {
    /* sin almacenamiento: el aviso seguirá saliendo, que es lo seguro */
  }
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
  const [inicio] = useState(() => cargar(KEY));
  const [data, setDataState] = useState<AppData>(inicio.data);
  /** Lo guardado no se abrió y tampoco se pudo copiar: escribir lo borraría, así que no se escribe (D-135). */
  const sinCopia = !!inicio.rescate && !inicio.rescate.clave;
  /** Datos que otra pestaña guardó mientras esta tenía cambios sin guardar. */
  const [otra, setOtra] = useState<AppData | null>(null);
  /** ¿Lo que se ve ya está guardado en el navegador? Se muestra como "Guardado" (D-078). */
  const [guardado, setGuardado] = useState(true);
  /** El navegador no dejó guardar (lleno o bloqueado): se avisa en vez de decir "Guardado" (D-119). */
  const [fallo, setFallo] = useState(false);
  /** Escribe y dice la verdad sobre si quedó guardado. */
  const guardar = (d: AppData) => {
    const ok = !sinCopia && escribir(KEY, d) !== null;
    setFallo(!ok);
    setGuardado(ok);
  };
  const pendiente = useRef<ReturnType<typeof setTimeout> | null>(null);
  const actual = useRef(data);
  /** El cambio de estado viene de otra pestaña: no hay que volver a escribirlo. */
  const deFuera = useRef(false);
  /** Otra pestaña guardó y aquí había cambios: no se escribe nada hasta elegir con cuál quedarse (RC-4). */
  const hayOtra = useRef(false);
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
    if (hayOtra.current) return;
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
      if (pendiente.current || hayOtra.current) {
        // Lo pendiente de aquí ya no se escribe solo: pisaría lo de la otra pestaña antes de que se elija.
        if (pendiente.current) clearTimeout(pendiente.current);
        pendiente.current = null;
        hayOtra.current = true;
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
      hayOtra.current = false;
      setOtra(null);
    },
    [otra],
  );

  return { data, setData, update, choque: !!otra, resolverChoque, guardado, fallo, rescate: inicio.rescate };
}

// ───────────── Modo servidor (Management, "Riders con el servidor") ─────────────
// El modo local de arriba no cambia. Este solo se usa con un Supabase configurado y la sesión de una cuenta real.

const clavePrefs = (uid: string) => `riders-prefs:${uid}`;
function leerPrefs(uid: string): Preferencias {
  try {
    const p = JSON.parse(localStorage.getItem(clavePrefs(uid)) ?? 'null');
    if (p) return p;
  } catch {
    /* sin preferencias */
  }
  return { idioma: 'es', modo: 'sencillo' };
}
const prefsDe = (d: AppData): Preferencias => ({ idioma: d.idioma, modo: d.modo, favoritos: d.favoritos, migraciones: d.migraciones, actualId: d.actualId });

/**
 * Los datos de una cuenta real, en el servidor. Misma forma de salida que `useStore` (la de siempre),
 * más `cargando`, `errorCarga`, `reintentar`, `choqueDe` (qué chocó), `aviso` (un cambio sin permiso que se regresó) e `indice`.
 * Guarda un momento después del último cambio, mandando solo lo que cambió contra lo último que el servidor confirmó.
 */
const CAMPOS_RECONFIRMAR = ['fecha', 'fecha_fin', 'lugar', 'hora_llegada'] as const;
/** Los campos de la pantalla que los editan (en el evento y en el modo guiado). */
const CAMPOS_CON_FOCO = ['ev-lugar', 'ev-fecha', 'ev-fin', 'h-llegada', 'g-fecha', 'g-fin', 'g-h-llegada'];

/** `preguntar(n)`: si cambiar fecha, lugar u hora de llegada pediría reconfirmar a n personas, ¿se guarda? */
export function useStoreServidor(uid: string, preguntar?: (n: number) => boolean) {
  const [data, setDataState] = useState<AppData | null>(null);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [guardado, setGuardado] = useState(true);
  const [fallo, setFallo] = useState(false);
  const [choqueDe, setChoqueDe] = useState('');
  const [aviso, setAviso] = useState('');
  /** Otra persona borró algo que se estaba editando aquí: se quitó y esos cambios no se guardaron. */
  const [borradoPorOtro, setBorradoPorOtro] = useState(false);
  const base = useRef<AppData | null>(null); // lo último que el servidor confirmó
  const indice = useRef<Indice>({ ministerios: {}, membresias: {}, eventos: {} });
  const actual = useRef<AppData | null>(null);
  const pendiente = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enVuelo = useRef(false);
  const deFuera = useRef(false);
  /** Hubo un fallo de red y hay cambios sin guardar: no se recarga encima de ellos. */
  const falloRef = useRef(false);
  /** Hay un choque sin resolver: no se guarda nada hasta que la persona elija con cuál quedarse. */
  const choqueRef = useRef(false);
  /** Un solo reintento programado a la vez, aunque haya muchos cambios sin red. */
  const reintento = useRef<ReturnType<typeof setTimeout> | null>(null);
  const programarReintento = (fn: () => void) => {
    if (reintento.current) clearTimeout(reintento.current);
    reintento.current = setTimeout(() => {
      reintento.current = null;
      fn();
    }, 10_000);
  };
  actual.current = data;

  /** La última vez que se alineó la pantalla: con esto, "Usar lo de la otra" toma solo lo que chocó (E3). */
  const ultimaAlineacion = useRef<{ vieja: AppData; nueva: AppData } | null>(null);

  /**
   * Trae lo del servidor. Con `conservarPantalla`, solo renueva lo confirmado (base e índice) y alinea lo que se ve:
   * toma lo que otra persona cambió y aquí no se tocó. Regresa lo que cambiaron las dos personas (los choques).
   */
  const cargar = useCallback(
    async (conservarPantalla = false): Promise<string[]> => {
      setErrorCarga('');
      const choques: string[] = [];
      try {
        const r = await cargarDelServidor(uid, actual.current ? prefsDe(actual.current) : leerPrefs(uid));
        const vieja = base.current;
        // D-136: lo confirmado se queda tal cual está en el servidor y la pantalla va migrada; así lo que cambió la migración
        // sube con el siguiente guardado (no se guarda solo al abrir: un rechazo recargaría y volvería a intentarlo).
        const migrada = migrar(structuredClone(r.data), true);
        base.current = structuredClone(r.data);
        indice.current = r.indice;
        if (!conservarPantalla) {
          deFuera.current = true;
          setDataState(migrada);
        } else if (vieja && actual.current) {
          // Lo que otra persona creó o cambió mientras tanto llega a la pantalla: así no sale como "borrado" ni se pisa al guardar.
          // Lo confirmado de antes se compara migrado, igual que la pantalla, para que una migración no parezca un cambio propio.
          const viejaMigrada = migrar(structuredClone(vieja), true);
          ultimaAlineacion.current = { vieja: viejaMigrada, nueva: migrada };
          const borrados: string[] = [];
          const conNuevos = alinearConServidor(viejaMigrada, migrada, actual.current, { choques, borrados });
          if (borrados.length) setBorradoPorOtro(true);
          if (JSON.stringify(conNuevos) !== JSON.stringify(actual.current)) {
            deFuera.current = true;
            actual.current = conNuevos;
            setDataState(conNuevos);
          }
        }
      } catch (e) {
        setErrorCarga((e as Error).message);
      }
      setCargando(false);
      return choques;
    },
    [uid],
  );
  useEffect(() => {
    void cargar();
  }, [cargar]);

  const guardarYa = useCallback(async () => {
    if (pendiente.current) clearTimeout(pendiente.current);
    pendiente.current = null;
    const ahora = actual.current;
    if (!ahora || !base.current || choqueRef.current) return;
    if (enVuelo.current) {
      pendiente.current = setTimeout(() => void guardarYa(), RETRASO_MS);
      return;
    }
    // Mientras se escribe el lugar, la fecha o la hora de llegada no se guarda: se pregunta al salir del campo, no a la mitad
    // de lo que se teclea (RC-6). Son los campos que piden reconfirmar.
    if (CAMPOS_CON_FOCO.includes(document.activeElement?.id ?? '')) {
      pendiente.current = setTimeout(() => void guardarYa(), RETRASO_MS);
      return;
    }
    const llamadas = cambiosParaGuardar(base.current, ahora);
    if (!llamadas.length) {
      setGuardado(true);
      return;
    }
    enVuelo.current = true;
    // Cambiar fecha, lugar u hora de llegada de un evento con confirmados pide reconfirmar: se pregunta antes de guardar.
    // Si no se acepta, esos campos regresan a como estaban y no se guarda nada de ellos.
    for (const l of llamadas) {
      if (l.op !== 'guardar_evento' || l.nuevo || !l.base || !preguntar) continue;
      const viejo = base.current.ministerios.find((m) => m.id === l.refMin)?.eventos.find((e) => e.id === l.ref);
      if (!viejo) continue;
      const antes = baseEvento(viejo, 0) as Record<string, unknown>;
      const cambios = Object.fromEntries(CAMPOS_RECONFIRMAR.filter((k) => antes[k] !== l.base![k]).map((k) => [k, l.base![k]]));
      if (!Object.keys(cambios).length) continue;
      const n = await reconfirmarian(l.refMin, l.ref, indice.current, cambios).catch(() => null);
      if (n === null) {
        // Sin poder preguntar (sin red), ese cambio no se guarda todavía: se reintenta como cualquier fallo de red.
        enVuelo.current = false;
        falloRef.current = true;
        setFallo(true);
        programarReintento(() => void guardarYa());
        return;
      }
      if (n > 0 && !preguntar(n)) {
        enVuelo.current = false;
        setDataState((prev) => {
          if (!prev) return prev;
          const d = structuredClone(prev);
          const ev = d.ministerios.find((m) => m.id === l.refMin)?.eventos.find((e) => e.id === l.ref);
          if (ev) {
            ev.fecha = viejo.fecha;
            ev.fin = viejo.fin;
            ev.lugar = viejo.lugar;
            ev.lugarMapsUrl = viejo.lugarMapsUrl;
            ev.horarios = { ...ev.horarios, llegada: viejo.horarios.llegada };
          }
          return d;
        });
        return;
      }
    }
    const r = await guardarEnServidor(llamadas, indice.current);
    enVuelo.current = false;
    if ('ok' in r) {
      base.current = structuredClone(ahora);
      falloRef.current = false;
      setFallo(false);
      setGuardado(actual.current === ahora);
      if (actual.current !== ahora) void guardarYa();
    } else if ('choque' in r) {
      choqueRef.current = true;
      if ((await cargar(true)).length) setChoqueDe(r.choque);
      else {
        // Lo de la otra persona no tocó lo mismo que lo propio: ya se tomó y lo propio se vuelve a guardar encima de eso.
        choqueRef.current = false;
        void guardarYa();
      }
    } else if (r.permiso) {
      // Un cambio que esta cuenta no puede hacer (por ejemplo, borrar el ministerio siendo coordinador): se regresa.
      setAviso(r.error);
      await cargar();
      setGuardado(true);
    } else {
      // Sin red: no dice "Guardado", y reintenta contra lo que el servidor tenga.
      falloRef.current = true;
      setFallo(true);
      programarReintento(async () => {
        const choques = await cargar(true);
        // Si mientras tanto otra persona cambió lo mismo, se pregunta en vez de guardar encima (E3).
        if (choques.length) {
          choqueRef.current = true;
          setChoqueDe(choques[0]);
          return;
        }
        void guardarYa();
      });
    }
  }, [cargar]);

  // Guarda un momento después del último cambio, y recuerda las preferencias en este navegador.
  useEffect(() => {
    if (!data) return;
    try {
      localStorage.setItem(clavePrefs(uid), JSON.stringify(prefsDe(data)));
    } catch {
      /* sin almacenamiento: las preferencias no se recuerdan */
    }
    if (deFuera.current) {
      deFuera.current = false;
      return;
    }
    setGuardado(false);
    if (pendiente.current) clearTimeout(pendiente.current);
    pendiente.current = setTimeout(() => void guardarYa(), RETRASO_MS);
  }, [data, uid, guardarYa]);

  // Al esconder la pestaña se intenta guardar; si queda algo pendiente al cerrar, el navegador pregunta.
  // Al volver a la pestaña sin nada pendiente, se recarga (reemplaza al aviso de "otra pestaña" del modo local).
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === 'hidden') void guardarYa();
      else if (!pendiente.current && !enVuelo.current && !falloRef.current && !choqueDe) void cargar();
    };
    const antesDeSalir = (e: BeforeUnloadEvent) => {
      if (pendiente.current || enVuelo.current) e.preventDefault();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('beforeunload', antesDeSalir);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('beforeunload', antesDeSalir);
    };
  }, [guardarYa, cargar, choqueDe]);

  const update = useCallback((fn: (d: AppData) => void) => {
    setDataState((prev) => {
      if (!prev) return prev;
      const next = structuredClone(prev);
      fn(next);
      return next;
    });
  }, []);
  const setData = useCallback((d: AppData) => setDataState(d), []);

  /** El mismo contrato que el modo local: `true` toma lo de la otra persona; `false` guarda lo propio encima. */
  const resolverChoque = useCallback(
    async (usarLaOtra: boolean) => {
      choqueRef.current = false;
      setChoqueDe('');
      const u = ultimaAlineacion.current;
      // "Usar lo de la otra" toma lo del servidor solo en lo que chocó; lo demás que se cambió aquí se queda y se guarda (E3).
      if (usarLaOtra && u && actual.current) setDataState(alinearConServidor(u.vieja, u.nueva, actual.current, { preferirServidor: true }));
      else if (usarLaOtra) await cargar();
      else void guardarYa();
    },
    [cargar, guardarYa],
  );

  return {
    data,
    setData,
    update,
    choque: !!choqueDe,
    choqueDe,
    resolverChoque,
    guardado,
    fallo,
    cargando,
    errorCarga,
    reintentar: () => void cargar(),
    aviso,
    quitarAviso: () => setAviso(''),
    borradoPorOtro,
    quitarBorradoPorOtro: () => setBorradoPorOtro(false),
    indice: indice.current,
  };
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
