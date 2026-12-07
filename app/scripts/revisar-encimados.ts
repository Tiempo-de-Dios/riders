// Revisa que en ningún stage plot se encimen imágenes ni nombres (D-113, D-140).
// Uso: npx vite-node scripts/revisar-encimados.ts <respaldo.json>
// Para cada evento: qué se encima como queda al abrirlo y armado desde cero.
import { readFileSync } from 'node:fs';
import { migrar } from '../src/store';
import { encimados, sincronizarPlot } from '../src/plotAuto';
const d = migrar(JSON.parse(readFileSync(process.argv[2], 'utf-8')));
for (const min of d.ministerios)
  for (const ev of min.eventos) {
    const abierto = encimados(min, ev);
    const limpio = structuredClone(ev);
    sincronizarPlot(min, limpio, true);
    const desde0 = encimados(min, limpio);
    console.log(`${min.nombre.slice(0, 8)} | ${ev.nombre.slice(0, 22).padEnd(22)} al abrirlo: ${abierto.length}  desde cero: ${desde0.length}`);
    for (const x of abierto.slice(0, 6)) console.log('     abierto:', x);
    for (const x of desde0.slice(0, 6)) console.log('     desde 0:', x);
  }
