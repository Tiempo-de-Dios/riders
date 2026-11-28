// Cuentas de usuario de mentira (D-093): todavía no hay servidor. Cada usuario guarda sus datos
// aparte en este navegador. La contraseña no se revisa ni se guarda; cuando haya cuentas de verdad,
// esto se cambia por el servidor sin tocar el resto de la app.
export interface Usuario {
  id: string;
  nombre: string;
  correo: string;
  creado: string;
}

const USUARIOS = 'riders-usuarios';
const SESION = 'riders-sesion';
/** Donde vivían los datos antes de que hubiera usuarios (D-056). No se borra nunca. */
export const CLAVE_VIEJA = 'riders-v0';
const ADOPTADO = 'riders-v0-adoptado-por';

export const claveDatos = (uid: string) => `riders-v0:u:${uid}`;

function leer<T>(k: string, def: T): T {
  try {
    const raw = localStorage.getItem(k);
    return raw ? (JSON.parse(raw) as T) : def;
  } catch {
    return def;
  }
}

export function usuarios(): Usuario[] {
  return leer<Usuario[]>(USUARIOS, []);
}

export function usuarioActual(): Usuario | null {
  try {
    const id = localStorage.getItem(SESION);
    return usuarios().find((u) => u.id === id) ?? null;
  } catch {
    return null;
  }
}

/** ¿Hay datos de antes de las cuentas que nadie se ha traído todavía? */
export function hayDatosSinDueno(): boolean {
  try {
    const raw = localStorage.getItem(CLAVE_VIEJA);
    if (!raw || localStorage.getItem(ADOPTADO)) return false;
    const d = JSON.parse(raw);
    return Array.isArray(d?.ministerios) && d.ministerios.length > 0;
  } catch {
    return false;
  }
}

const normal = (c: string) => c.trim().toLowerCase();

export function buscarPorCorreo(correo: string): Usuario | undefined {
  return usuarios().find((u) => normal(u.correo) === normal(correo));
}

/**
 * Entra con un correo. Si no existe, crea el usuario. Con `traerDatos`, copia a su cuenta
 * lo que había en este navegador antes de las cuentas (sin borrar el original).
 */
export function entrar(correo: string, nombre: string, traerDatos: boolean): Usuario {
  let u = buscarPorCorreo(correo);
  if (!u) {
    u = { id: `u_${Math.random().toString(36).slice(2, 10)}`, nombre: nombre.trim() || correo.split('@')[0], correo: correo.trim(), creado: new Date().toISOString() };
    localStorage.setItem(USUARIOS, JSON.stringify([...usuarios(), u]));
  }
  if (traerDatos && hayDatosSinDueno() && !localStorage.getItem(claveDatos(u.id))) {
    const viejo = localStorage.getItem(CLAVE_VIEJA);
    if (viejo) {
      localStorage.setItem(claveDatos(u.id), viejo);
      localStorage.setItem(ADOPTADO, u.id);
    }
  }
  localStorage.setItem(SESION, u.id);
  return u;
}

export function salir() {
  try {
    localStorage.removeItem(SESION);
  } catch {
    /* nada */
  }
}

/** Cambia datos del usuario (por ahora, su nombre). */
export function actualizarUsuario(id: string, cambios: Partial<Pick<Usuario, 'nombre'>>): Usuario | null {
  const lista = usuarios();
  const u = lista.find((x) => x.id === id);
  if (!u) return null;
  Object.assign(u, cambios);
  localStorage.setItem(USUARIOS, JSON.stringify(lista));
  return u;
}
