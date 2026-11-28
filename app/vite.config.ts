import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Solo mientras la app corre en esta Mac (D-097): guarda un respaldo en proyectos/app-riders/respaldos/,
 * para pasar los datos de un navegador a otro mientras no haya servidor. No existe en la versión publicada.
 */
function guardarRespaldoLocal(): Plugin {
  return {
    name: 'guardar-respaldo-local',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__guardar-respaldo', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end();
          return;
        }
        const nombre = (new URL(req.url ?? '', 'http://x').searchParams.get('nombre') ?? 'respaldo').replace(/[^a-z0-9-]/gi, '-').slice(0, 60);
        let cuerpo = '';
        req.on('data', (c) => {
          cuerpo += c;
          if (cuerpo.length > 5_000_000) req.destroy();
        });
        req.on('end', () => {
          try {
            JSON.parse(cuerpo);
            const dir = resolve(__dirname, '../respaldos');
            mkdirSync(dir, { recursive: true });
            const archivo = resolve(dir, `${nombre}.json`);
            writeFileSync(archivo, cuerpo);
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true, archivo }));
          } catch {
            res.statusCode = 400;
            res.end(JSON.stringify({ ok: false }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), guardarRespaldoLocal()],
  // "Abrir Riders.command" abre el navegador por su cuenta.
  server: { port: 5178, strictPort: true },
});
