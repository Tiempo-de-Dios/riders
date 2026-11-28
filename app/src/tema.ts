// Claro u oscuro (D-131). Se guarda en este navegador, no en los datos del ministerio:
// cada quien lo elige en su equipo. "Automático" sigue al sistema, como antes.
export type Tema = 'auto' | 'claro' | 'oscuro';

const CLAVE = 'riders-tema';
const oscuroSistema = matchMedia('(prefers-color-scheme: dark)');

export function leerTema(): Tema {
  try {
    const v = localStorage.getItem(CLAVE);
    return v === 'claro' || v === 'oscuro' ? v : 'auto';
  } catch {
    return 'auto';
  }
}

function aplicar(t: Tema) {
  const oscuro = t === 'auto' ? oscuroSistema.matches : t === 'oscuro';
  document.documentElement.dataset.theme = oscuro ? 'dark' : 'light';
}

export function guardarTema(t: Tema) {
  try {
    localStorage.setItem(CLAVE, t);
  } catch {
    // Sin almacenamiento: se aplica igual, solo no se recuerda.
  }
  aplicar(t);
}

aplicar(leerTema());
oscuroSistema.addEventListener('change', () => aplicar(leerTema()));
