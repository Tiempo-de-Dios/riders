// Hoja de muestras del stage plot: cada evento de un respaldo como lo arma la app desde cero,
// con el mismo dibujo y los mismos estilos que la app (se abre desde el servidor de desarrollo).
// Uso: npx vite-node scripts/hoja-plots.ts <respaldo.json> <salida.html> ["Título"] ["parte del nombre del evento"] [guardado|armar] [anchoxfondo]
//   Con "guardado" sale cada plano como está en el respaldo (lo movido a mano incluido), sin volver a armarlo.
//   La salida va en app/public/__prueba-<algo>.html y se ve en http://prueba.localhost:5178/__prueba-<algo>.html
import { readFileSync, writeFileSync } from 'node:fs';
import { quienesVan } from '../src/calc';
import type { Evento, Ministerio } from '../src/model';
import { dimsPlot, escenarioPlot, ladoNombre, malPuesto, perfil, sincronizarPlot } from '../src/plotAuto';
import { BIB, specEl } from '../src/plotIconos';
import { migrar } from '../src/store';

const [, , respaldo, salida, titulo = 'Stage plots armados por la app', filtro = '', modo = '', real = ''] = process.argv;
const recorte = new Map(BIB.map((i) => [i.id, i.img]));
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const img = (id: string, estilo = '', clase = '') => {
  const r = recorte.get(id);
  const t = r ? ` style="width:${r[0]}%;height:${r[1]}%;transform:translate(${r[2]}%,${r[3]}%)"` : '';
  return `<span class="plot-recorte ${clase}" style="${estilo}"><img src="/plot/biblioteca/${id}.png" alt=""${t}></span>`;
};

/** El plano de un evento, con el mismo marcado que PlotView (Plot.tsx). */
export function plano(min: Ministerio, ev: Evento): string {
  const { W, H } = dimsPlot(min, ev);
  const e = escenarioPlot(min, ev);
  if (!e) return '';
  const paso = e.ancho > 12 ? 2 : 1;
  const metros = [
    ...Array.from(
      { length: Math.floor(e.ancho / paso) + 1 },
      (_, k) => `<span class="plot-medida x${k === 0 ? ' primera' : k * paso >= e.ancho ? ' ultima' : ''}" style="left:${((k * paso) / e.ancho) * 100}%">${k * paso}</span>`,
    ),
    ...Array.from({ length: Math.floor(e.fondo) }, (_, k) => `<span class="plot-medida y" style="bottom:${((k + 1) / e.fondo) * 100}%">${k + 1}</span>`),
  ].join('');
  const piso = `<div class="plot-minimo" style="left:${((W - e.ancho) / W) * 50}%;width:${(e.ancho / W) * 100}%;top:${92 - (e.fondo / H) * 100}%;height:${(e.fondo / H) * 100}%;background-size:${100 / e.ancho}% ${100 / e.fondo}%"><span class="plot-eje v"></span><span class="plot-eje h"></span>${metros}</div>`;
  const orden = [...ev.plot].sort((a, b) => (a.tipo === 'tarima' ? -1 : 0) - (b.tipo === 'tarima' ? -1 : 0));
  const piezas = orden
    .map((el) => {
      const s = specEl(el, W, H);
      const dibujo =
        s.modo === 'una'
          ? img(s.ids[0])
          : `<span class="plot-capas ${s.modo}">${s.capas.map((c, k) => img(c.id, `width:${c.w}%;height:${c.h}%`, s.modo === 'encima' && k > 0 ? 'arriba' : '')).join('')}</span>`;
      const etq = el.etiqueta ? `<span class="plot-etiqueta${ladoNombre(el.etiqueta, el.x, s.w, W)}">${esc(el.etiqueta)}</span>` : '';
      return `<div class="plot-el" style="left:${el.x}%;top:${el.y}%;width:${s.w}%;height:${s.h}%"><span class="plot-img" style="transform:rotate(${el.rot ?? 0}deg) scaleX(${el.voltear ? -1 : 1})">${dibujo}</span>${etq}</div>`;
    })
    .join('');
  const pie = `<div class="plot-publico"><span class="plot-minimo-titulo">Escenario ${e.real ? 'del lugar' : 'mínimo'}: ${e.ancho} × ${e.fondo} m</span>PÚBLICO</div>`;
  return `<div class="plot-stage doc-plot" style="aspect-ratio:${W} / ${H}">${piso}${piezas}${pie}</div>`;
}

const d = migrar(JSON.parse(readFileSync(respaldo, 'utf-8')));
const partes: string[] = [];
for (const min of d.ministerios)
  for (const original of min.eventos) {
    if (!original.nombre.toLowerCase().includes(filtro.toLowerCase())) continue;
    const ev = structuredClone(original);
    // "real" (ej. 11x5.5): se arma como si el lugar tuviera ese escenario, para comparar.
    if (real) ev.escenarioReal = { ancho: +real.split('x')[0], fondo: +real.split('x')[1] };
    if (modo !== 'guardado') sincronizarPlot(min, ev, true);
    const van = quienesVan(min, ev);
    const zonas: Record<string, number> = {};
    for (const { integrante, part } of van) {
      const z = perfil(integrante, part).zona;
      zonas[z] = (zonas[z] ?? 0) + 1;
    }
    const e = escenarioPlot(min, ev);
    const resumen = `${van.length} personas · ${Object.entries(zonas)
      .map(([z, n]) => `${n} ${z}`)
      .join(', ')} · mal puesto: ${malPuesto(min, ev).length}`;
    console.log(`${ev.nombre.padEnd(28)} ${e ? `${e.ancho}×${e.fondo}` : '—'}  ${resumen}`);
    partes.push(`<section><h2>${esc(ev.nombre)}</h2><p>${esc(resumen)}</p>${plano(min, ev)}</section>`);
  }

writeFileSync(
  salida,
  `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${esc(titulo)}</title><link rel="stylesheet" href="/src/styles.css?direct">
<style>body{background:#fff;color:#1b1c1a;margin:0;padding:28px;font:14px/1.4 system-ui}h1{font:700 26px system-ui;margin:0 0 4px}
.hoja-plots{display:grid;grid-template-columns:1fr 1fr;gap:34px 28px;margin-top:22px}section h2{font:700 16px system-ui;margin:0}section p{margin:2px 0 26px;color:#5e6766;font-size:12px}</style></head>
<body><h1>${esc(titulo)}</h1><div>Cada cuadro es 1 m de escenario. ${modo === 'guardado' ? 'Como está guardado.' : 'Armado desde cero, sin nada movido a mano.'}</div><div class="hoja-plots">${partes.join('')}</div></body></html>`,
);
