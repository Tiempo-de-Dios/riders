// Fecha y lugar del evento (D-065).
import type { Lang } from './model';

const ISO = /^\d{4}-\d{2}-\d{2}$/;

export const esFechaISO = (f: string) => ISO.test(f);

/** Hoy en el calendario de quien usa la app ("2026-12-12"). No `toISOString()`: en México, desde las 18:00 ya da mañana. */
export const hoyLocal = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** "2027-02-13" → "sábado 13 de febrero de 2027". Si no es una fecha del calendario, se deja tal cual. */
export function formatoFecha(f: string, lang: Lang): string {
  if (!esFechaISO(f)) return f;
  const [y, m, d] = f.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Búsqueda del lugar en Google Maps (sin llave de API). */
/** El link exacto del lugar solo si es una dirección https: un respaldo ajeno podría traer "javascript:…" (D-119). */
export const urlSegura = (url?: string) => (url && /^https:\/\//i.test(url) ? url : undefined);
export const linkMaps = (lugar: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar)}`;

/** Vista previa embebida del mapa (sin llave de API). */
export const embedMaps = (lugar: string) => `https://maps.google.com/maps?q=${encodeURIComponent(lugar)}&z=15&output=embed`;

/** La fecha del evento, o el rango si dura más de un día (D-088). */
export function fechasEvento(ev: { fecha: string; fin?: string }, lang: Lang): string {
  const ini = formatoFecha(ev.fecha, lang);
  if (!ev.fin || ev.fin === ev.fecha || !ini) return ini;
  return `${ini} ${lang === 'es' ? 'al' : 'to'} ${formatoFecha(ev.fin, lang)}`;
}
