// Claro u oscuro (D-131, D-132). Se guarda en este navegador, no en los datos del ministerio:
// cada quien lo elige en su equipo. Hasta que alguien elija, sigue al sistema ("auto"), como antes.
export type Tema = 'auto' | 'claro' | 'oscuro';

const CLAVE = 'riders-tema';
const oscuroSistema = () => matchMedia('(prefers-color-scheme: dark)');
const avisos = new Set<() => void>();

export function leerTema(): Tema {
  try {
    const v = localStorage.getItem(CLAVE);
    return v === 'claro' || v === 'oscuro' ? v : 'auto';
  } catch {
    return 'auto';
  }
}

/** Lo que se ve ahora, ya resuelto el "auto". */
export const temaActual = (): 'claro' | 'oscuro' => (document.documentElement.dataset.theme === 'dark' ? 'oscuro' : 'claro');

/** Para useSyncExternalStore: avisa a todos los botones cuando cambia. */
export function alCambiarTema(fn: () => void) {
  avisos.add(fn);
  return () => void avisos.delete(fn);
}

function aplicar(t: Tema) {
  const oscuro = t === 'auto' ? oscuroSistema().matches : t === 'oscuro';
  document.documentElement.dataset.theme = oscuro ? 'dark' : 'light';
  avisos.forEach((fn) => fn());
}

export function guardarTema(t: Tema) {
  try {
    localStorage.setItem(CLAVE, t);
  } catch {
    // Sin almacenamiento: se aplica igual, solo no se recuerda.
  }
  aplicar(t);
}

/** Se llama una vez al abrir la app (main.tsx). */
export function iniciarTema() {
  aplicar(leerTema());
  oscuroSistema().addEventListener('change', () => aplicar(leerTema()));
}
