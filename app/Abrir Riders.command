#!/bin/zsh
# Doble clic para abrir Riders en el navegador (v0 local, D-056).
cd "$(dirname "$0")"
if [ ! -d node_modules ]; then
  echo "Instalando por primera vez…"
  npm install
fi
echo "Abriendo Riders en http://localhost:5178 — deja esta ventana abierta mientras la usas."
(sleep 3; open http://localhost:5178) &
npm run dev
