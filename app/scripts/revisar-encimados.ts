// Revisa que en ningún stage plot se encimen imágenes (D-113).
// Uso: npx vite-node scripts/revisar-encimados.ts <respaldo.json>
// Para cada evento: cuántas se enciman como está guardado, al volver a armarlo y armado desde cero.
import { readFileSync } from 'node:fs';
import { migrar } from '../src/store';
import { sincronizarPlot, dimsPlot, plotAutomatico } from '../src/plotAuto';
import { specEl } from '../src/plotIconos';
const d = migrar(JSON.parse(readFileSync(process.argv[2], 'utf-8')));
const enc = (min: any, ev: any) => {
  const { W, H } = dimsPlot(min, ev);
  const cajas = ev.plot
    .filter((e: any) => e.tipo !== 'texto')
    .map((e: any) => {
      const s = specEl(e, W, H);
      return { e, x: e.x, y: e.y, w: s.w, h: s.h };
    });
  const out: string[] = [];
  for (let a = 0; a < cajas.length; a++)
    for (let b = a + 1; b < cajas.length; b++) {
      const A = cajas[a],
        B = cajas[b];
      const ox = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x);
      const oy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
      if (ox > 0.3 && oy > 0.3) {
        const area = (ox * oy) / Math.min(A.w * A.h, B.w * B.h);
        if (area > 0.15)
          out.push(
            `${A.e.etiqueta || A.e.tipo}(${A.e.clave ?? 'mano'}${A.e.movido ? ',movido' : ''}) × ${B.e.etiqueta || B.e.tipo}(${B.e.clave ?? 'mano'}${B.e.movido ? ',movido' : ''}) ${Math.round(area * 100)}%`,
          );
      }
    }
  return out;
};
for (const min of d.ministerios)
  for (const ev of min.eventos) {
    const antes = enc(min, ev);
    const copia = structuredClone(ev);
    sincronizarPlot(min, copia);
    const auto = plotAutomatico(ev);
    const desp = enc(min, copia);
    const limpio = structuredClone(ev);
    sincronizarPlot(min, limpio, true);
    const desde0 = enc(min, limpio);
    console.log(`${min.nombre.slice(0, 8)} | ${ev.nombre.slice(0, 22).padEnd(22)} auto=${auto} guardado:${antes.length} resinc:${desp.length} desde0:${desde0.length}`);
    for (const x of desde0.slice(0, 6)) console.log('     0:', x);
    for (const x of antes.slice(0, 4)) console.log('     g:', x);
  }
