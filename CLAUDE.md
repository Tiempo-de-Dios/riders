# Riders — cómo se trabaja en este proyecto

App web de riders técnicos de Tiempo de Dios. Plan en `PLAN.md`, **lo decidido en `DECISIONES.md`** (léelo por tema antes de cambiar algo), código en `app/`.

## Con Memo

- **Siempre en español**, también en recaps y cierres.
- **No suponer reglas:** lo nuevo empieza apagado y se elige a la vista, en el evento. Si algo solo tiene sentido en un caso (avión, consola del lugar), que salga solo en ese caso. Si dudo de dónde sale una regla, pregunto o la propongo; no la meto callado.
- Cuando dice "depende", armo los ejemplos de cada lado y él revisa de una vez.
- Todo lo que viene de Live Planner es opcional. Imágenes del plot: solo las de Ridermaker (`app/public/plot/biblioteca/`). Diseño: el de TdD.

## Código

- React 18 + Vite 5 + TypeScript estricto + Vitest. Servidor de desarrollo en el puerto 5178 (`.claude/launch.json` de Sol, nombre `riders`).
- Datos en el navegador (`localStorage`, clave `riders-v0:u:<usuario>`). Arreglos a datos viejos en `migrar()` de `app/src/store.ts`, con marca en `d.migraciones` si deben correr una sola vez.
  - Las de una sola vez no corren en el modo servidor (D-136). Un arreglo que deba llegar a los datos del servidor tiene que poder correr en cada carga, sin marca.
- Reglas del rider en `app/src/calc.ts`. **Una regla, un lugar:** si dos pantallas necesitan el mismo cálculo, sale de una sola función.
- Formato: Prettier con `app/.prettierrc`. Un hook lo aplica solo al editar `.ts` y `.tsx`.

## Antes de dar algo por terminado

1. En `app/`: `npx tsc --noEmit -p .` y `npx vitest run`. Lógica nueva lleva su prueba en `src/calc.test.ts`.
2. Si se ve en pantalla, probarlo con `/probar-riders`: una copia del respaldo en `prueba.localhost:5178`, **nunca** en `localhost:5178`, donde están los datos de Memo.
3. Si cambió cálculos o lo que se pide al lugar, pasarlo por el subagente `revisor-decisiones`.
4. Registrarlo con `/decision`: la D-NNN en `DECISIONES.md`, la memoria, un commit y subirlo a GitHub (repo `Tiempo-de-Dios/riders`).
5. `python3 proyectos/sistema/verificar.py riders` (desde la carpeta `Sol`) tiene que dar **aceptado** para ese commit. Un hook no deja subir sin eso, porque subir publica.
6. Si Memo encuentra un error a mano, primero se agrega como prueba que lo reproduzca, y después se arregla.

## Despliegue

- Producción: `riders.tiempodedios.mx` (Hostinger).
- Repo: `Tiempo-de-Dios/riders`, rama `main`.
- GitHub Actions por FTP (`.github/workflows/desplegar.yml`) en cada push a `main`.
- Secretos: `FTP_SERVIDOR`, `FTP_USUARIO`, `FTP_CONTRASENA` (y opcionales `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).
- Solo se sube `app/dist/` (la salida de `vite build`).

## No tocar

- `app/.env.local`: la llave de Google Maps. Ni leerla ni mostrarla.
- `respaldos/`: los datos reales de Memo. Se copia desde ahí; nunca se escribe ahí.

Los dos están protegidos por un hook en `.claude/settings.json` de Sol.
