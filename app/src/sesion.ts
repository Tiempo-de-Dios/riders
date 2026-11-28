// Modo servidor de Riders: quién entró y en qué modo. Sin Supabase configurado, siempre es el modo local de siempre.
import { useEffect, useState } from 'react';
import { CLAVE_VIEJA, claveDatos, usuarios } from './cuentas';
import type { AppData } from './model';
import { hayServidor, sb } from './nube';
import { leer } from './store';

export type ModoGuardado = 'local' | 'servidor';
const CLAVE_MODO = 'riders-modo';

/** El modo que eligió esta persona en este navegador ("Usar sin cuenta" = local). Sin Supabase: siempre local. */
export function modoElegido(): ModoGuardado | null {
  if (!hayServidor) return 'local';
  try {
    const m = localStorage.getItem(CLAVE_MODO);
    return m === 'local' || m === 'servidor' ? m : null;
  } catch {
    return null;
  }
}
export function elegirModo(m: ModoGuardado) {
  try {
    localStorage.setItem(CLAVE_MODO, m);
  } catch {
    /* sin almacenamiento: se vuelve a preguntar */
  }
}

/** La cuenta real (Supabase), con la misma forma que el usuario de mentira para que Perfil no cambie. */
export interface CuentaNube {
  id: string;
  nombre: string;
  correo: string;
  creado: string;
}

export function useSesionNube(activo: boolean) {
  const [estado, setEstado] = useState<{ cargando: boolean; cuenta: CuentaNube | null }>({ cargando: activo, cuenta: null });
  useEffect(() => {
    if (!activo) return;
    const de = (u: { id: string; email?: string; created_at: string; user_metadata?: { nombre?: string } } | undefined | null): CuentaNube | null =>
      u ? { id: u.id, correo: u.email ?? '', nombre: u.user_metadata?.nombre || (u.email ?? '').split('@')[0], creado: u.created_at } : null;
    sb()
      .auth.getSession()
      .then(({ data }) => setEstado({ cargando: false, cuenta: de(data.session?.user) }));
    const { data } = sb().auth.onAuthStateChange((_e, s) => setEstado({ cargando: false, cuenta: de(s?.user) }));
    return () => data.subscription.unsubscribe();
  }, [activo]);
  return estado;
}

export async function entrarConCorreo(correo: string) {
  const { error } = await sb().auth.signInWithOtp({ email: correo.trim(), options: { emailRedirectTo: location.origin + location.pathname } });
  if (error) throw new Error(error.message);
}
export async function entrarConGoogle() {
  const { error } = await sb().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
  if (error) throw new Error(error.message);
}
export async function salirNube() {
  await sb().auth.signOut();
}
export async function cambiarNombreNube(nombre: string) {
  const { error } = await sb().auth.updateUser({ data: { nombre } });
  if (error) throw new Error(error.message);
}

/** Los datos que hay en este navegador (cuentas de mentira y los de antes de las cuentas), para "Subir mis datos al servidor". */
export function buscarDatosLocales(): { clave: string; etiqueta: string; correo?: string; data: AppData }[] {
  const out: { clave: string; etiqueta: string; correo?: string; data: AppData }[] = [];
  const raw = (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  };
  for (const u of usuarios()) {
    const d = leer(raw(claveDatos(u.id)));
    if (d?.ministerios.length) out.push({ clave: claveDatos(u.id), etiqueta: `${u.nombre} · ${u.correo}`, correo: u.correo, data: d });
  }
  const viejo = leer(raw(CLAVE_VIEJA));
  if (viejo?.ministerios.length) out.push({ clave: CLAVE_VIEJA, etiqueta: 'Datos sin cuenta', data: viejo });
  return out;
}
