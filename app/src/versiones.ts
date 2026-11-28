// Versiones emitidas del rider (D-075): qué se guarda al emitir y cómo saber si algo cambió después.
import type { Evento, Lang, Ministerio, VersionEmitida } from './model';

/** Lo del ministerio que entra en el documento: se guarda con cada versión para poder verla tal cual. */
export type FotoMinisterio = Omit<Ministerio, 'id' | 'eventos'>;

export function fotoMinisterio(min: Ministerio): FotoMinisterio {
  const { id: _id, eventos: _ev, ...resto } = min;
  const foto = structuredClone(resto);
  // El logo no se copia en cada versión: pesa cientos de KB y llenaba el navegador (D-119).
  if (foto.marca) delete foto.marca.logo;
  return foto;
}

/** Copia de lo que se emite: el evento (sin su historial) y el ministerio con su roster. */
export function nuevaVersion(min: Ministerio, ev: Evento, lang: Lang): VersionEmitida {
  return {
    numero: ev.versiones.length + 1,
    fecha: new Date().toISOString(),
    idioma: lang,
    evento: structuredClone({ ...ev, versiones: [] }),
    ministerio: fotoMinisterio(min),
  };
}

const huellaEvento = (ev: Evento) => JSON.stringify({ ...ev, versiones: undefined });

/**
 * ¿Cambió algo desde la última versión emitida? Cuenta el evento y el roster.
 * Las versiones emitidas antes de D-075 no guardaron el roster: en esas solo se compara el evento.
 */
export function cambioDesdeEmision(min: Ministerio, ev: Evento): boolean {
  const v = ev.versiones[ev.versiones.length - 1];
  if (!v) return false;
  if (huellaEvento(ev) !== huellaEvento(v.evento)) return true;
  return !!v.ministerio && JSON.stringify(fotoMinisterio(min)) !== JSON.stringify(v.ministerio);
}

/** El ministerio y el evento tal como estaban al emitir la versión `numero`, para mostrar su documento. */
export function comoSeEmitio(min: Ministerio, ev: Evento, numero: number): { min: Ministerio; ev: Evento; conRosterActual: boolean } | null {
  const v = ev.versiones.find((x) => x.numero === numero);
  if (!v) return null;
  return {
    min: v.ministerio ? { ...min, ...structuredClone(v.ministerio), marca: v.ministerio.marca && { ...v.ministerio.marca, logo: min.marca?.logo } } : min,
    ev: { ...structuredClone(v.evento), versiones: ev.versiones.filter((x) => x.numero <= numero) },
    conRosterActual: !v.ministerio,
  };
}
