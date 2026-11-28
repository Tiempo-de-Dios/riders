// Logo y colores de cada ministerio para sus riders (D-116).
import type { CSSProperties } from 'react';
import type { Ministerio } from './model';

/** Los colores de Riders, por si el ministerio no elige los suyos. */
export const PRINCIPAL_RIDERS = '#FF3D1A';
export const APOYO_RIDERS = '#1B1C1A';

/** Colores para elegir rápido: los del manual TdD y algunos sobrios. */
export const MUESTRAS = ['#FF3D1A', '#457A7F', '#98D5E0', '#F2B33D', '#7E5BD0', '#D9558E', '#1B1C1A', '#1F4E79', '#2E7D32', '#8B1E3F', '#C17A00', '#5E6766'];

const hex = (h: string) => {
  const s = h.replace('#', '');
  const n =
    s.length === 3
      ? s
          .split('')
          .map((c) => c + c)
          .join('')
      : s;
  return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) || 0) as [number, number, number];
};
const aHex = (r: number, g: number, b: number) =>
  '#' +
  [r, g, b]
    .map((x) =>
      Math.round(Math.max(0, Math.min(255, x)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');

/** Luminancia relativa (WCAG). */
function luz(h: string): number {
  const [r, g, b] = hex(h).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Qué tanto se lee un color sobre blanco (1 a 21). */
export const contrasteBlanco = (h: string) => 1.05 / (luz(h) + 0.05);

/** El mismo color, más oscuro hasta que se lea bien como texto sobre blanco (4.5:1). */
export function legible(h: string): string {
  let [r, g, b] = hex(h);
  for (let k = 0; k < 40 && contrasteBlanco(aHex(r, g, b)) < 4.5; k++) [r, g, b] = [r * 0.92, g * 0.92, b * 0.92];
  return aHex(r, g, b);
}

/** Las variables de color que usa la hoja del rider. */
export function estiloMarca(min: Ministerio): CSSProperties {
  const p = min.marca?.principal || PRINCIPAL_RIDERS;
  const a = min.marca?.apoyo || APOYO_RIDERS;
  return { '--doc-1': p, '--doc-1-texto': legible(p), '--doc-2': a } as CSSProperties;
}

/**
 * Lee una imagen y la deja chica para guardarla (máx. 480 px por lado, PNG para no perder la transparencia).
 * Un SVG se guarda tal cual si no es muy pesado.
 */
export function leerLogo(archivo: File): Promise<string> {
  return new Promise((ok, mal) => {
    const lector = new FileReader();
    lector.onerror = () => mal(lector.error);
    lector.onload = () => {
      const url = String(lector.result);
      if (archivo.type === 'image/svg+xml') {
        if (url.length > 300_000) mal(new Error('grande'));
        else ok(url);
        return;
      }
      const img = new Image();
      img.onerror = () => mal(new Error('imagen'));
      img.onload = () => {
        const k = Math.min(1, 480 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * k));
        c.height = Math.max(1, Math.round(img.height * k));
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        ok(c.toDataURL('image/png'));
      };
      img.src = url;
    };
    lector.readAsDataURL(archivo);
  });
}

/** Los colores que más se ven en el logo (sin blancos, negros ni transparentes), para sugerirlos. */
export function coloresDelLogo(logo: string): Promise<string[]> {
  return new Promise((ok) => {
    const img = new Image();
    img.onerror = () => ok([]);
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = Math.max(1, Math.round((64 * img.height) / Math.max(1, img.width)));
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const datos = ctx.getImageData(0, 0, c.width, c.height).data;
      const cuenta = new Map<string, { n: number; r: number; g: number; b: number }>();
      for (let i = 0; i < datos.length; i += 4) {
        const [r, g, b, al] = [datos[i], datos[i + 1], datos[i + 2], datos[i + 3]];
        if (al < 128) continue;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        if (max > 235 && min > 220) continue; // casi blanco
        if (max < 30) continue; // casi negro
        const k = `${r >> 5},${g >> 5},${b >> 5}`;
        const x = cuenta.get(k) ?? { n: 0, r: 0, g: 0, b: 0 };
        cuenta.set(k, { n: x.n + 1, r: x.r + r, g: x.g + g, b: x.b + b });
      }
      // Solo colores que de verdad ocupan parte del logo (no las mezclas de las orillas).
      const total = [...cuenta.values()].reduce((s, x) => s + x.n, 0);
      const top = [...cuenta.values()]
        .filter((x) => x.n >= total * 0.04)
        .sort((a, b) => b.n - a.n)
        .map((x) => aHex(x.r / x.n, x.g / x.n, x.b / x.n));
      // Que no se parezcan entre sí.
      const distintos: string[] = [];
      for (const h of top) {
        const [r, g, b] = hex(h);
        if (
          distintos.every((d) => {
            const [r2, g2, b2] = hex(d);
            return Math.abs(r - r2) + Math.abs(g - g2) + Math.abs(b - b2) > 90;
          })
        )
          distintos.push(h);
        if (distintos.length === 5) break;
      }
      ok(distintos);
    };
    img.src = logo;
  });
}
