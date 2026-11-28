# Revisión 7 — Crítica (diseño, estructura, estilo) de PLAN.md

**Documento:** `proyectos/app-riders/PLAN.md` · FeatureRange 1..115
**Contexto:** `DECISIONES.md`, `diagrama.html`
**Revisores (en paralelo, una sola pasada, modo consolidado):** `egm-design` y `egm-structural` con `feature-spec-standard`; `egm-style` sin guía de estilo.
**Fecha:** 2026-11-28

---

## A. Diseño — veredicto: no pasa

1. **🔴 Blocker — El plan describe los modos Sencillo y Pro, que ya se quitaron** (l. 5, 46, 56–58, 65, 101–103, 110–112). D-090 dejó una sola vista técnica con Asistente; el plan no menciona D-089 ni D-090. Por eso tampoco se sostiene el cobro de P-03/P-15 (Sencillo gratis, Pro de pago). Rompe la regla 4 ("nunca se reescribe en silencio"). *Arreglo:* bloque "Estado actual del producto"; marcar Sencillo/Pro como reemplazado por D-090; reabrir P-15 como "¿qué se cobra sin Pro?".
2. **🔴 Blocker — No hay riesgos y límites; hay riesgos conocidos sin dueño.** Licencia de las 418 imágenes de Ridermaker solo verbal (D-068); cuentas falsas sin contraseña (D-093); datos solo en `localStorage` (D-097, D-119); link sin cuenta que muestra contactos (D-054, D-039); llave de Maps sin restringir (D-066, D-120); textos de Kayros en `clausulasLP.ts` (D-105); datos personales importados de Live Planner (D-094). *Arreglo:* sección "Riesgos y lo que falta antes de publicar": riesgo · mitigación · D-NNN · quién lo cierra; los cuatro primeros como requisitos para publicar.
3. **🔴 Blocker (por el estándar) — No hay alternativas consideradas.** Están regadas en DECISIONES: partir de Live Planner o de cero (D-009); plot generado, a mano o armado y ajustable (D-014, D-015, D-067); dos modos o una vista (D-024, D-089, D-090); un documento o varios (D-038); cascada o código ya (D-005, D-056); servidor o navegador (D-056, D-093). *Arreglo:* tabla "Alternativas consideradas" con la razón concreta.
4. **🟡 Major — Las Fases 5–7 quedaron sin entregable, sin compuerta y sin fin** (l. 3, 13, 69–91). No hay criterio para pasar de la v0 a publicar; hosting, login, almacenamiento y costo (del que depende P-15) no tienen lugar. *Arreglo:* sección "De la v0 a la v1 pública" con lista de salida verificable (cuentas en servidor, link público, dominio D-042, riesgos cerrados, piloto D-011); anotar lo ya resuelto de la F5 (D-083); marcar la regla 1 como cambiada por D-056.
5. **🟡 Major — Tabla de preguntas desactualizada** (l. 95–114). P-10 cerrada por D-067/D-068/D-069; P-15 y P-06 apuntan a una F6 que no existe; faltan preguntas nuevas (permiso de Ridermaker, servidor y cuentas, cobro sin Pro). *Arreglo:* cerrar P-10, mover P-06 y P-15, agregar P-17+, ordenar.
6. **🟡 Major — No hay descripción de la arquitectura actual.** React/Vite local, `localStorage` con `riders-v0:u:<usuario>`, `migrar()`, sin servidor, respaldo como única forma de mover datos. *Arreglo:* párrafo "Cómo está hecha hoy" que enlace CLAUDE.md, con el límite explícito.
7. **🟡 Major — La v0 y la v1 no tienen alcance definido** (l. 3, 46–48, 102); faltan las no metas (D-045). *Arreglo:* dos líneas que enlacen D-056 y D-045.
8. **🟢 Nit — Reglas y casos cambiados sin marcar** (l. 14, 56–58): regla 2 (D-051) y caso 2 (D-052, D-056, D-061).
9. **🟢 Nit — `diagrama.html` no está al día** (l. 232, 159, 184).
10. **🟢 Nit — No se dice qué fase se cerró con qué decisión** (F0–F4: D-008, D-036, D-050, D-053, D-056).

*Límites:* no revisó `app/`; buscó en el diagrama por términos.

---

## B. Estructura — veredicto: no cumple el estándar de especificación

Mapa de títulos correcto (un H1, H2 sin saltos, tabla bien formada, enlaces válidos). PLAN.md es un plan de fases, no una especificación.

1. **🔴 Blocker — Falta "Alternativas consideradas"** (todo el documento). Coincide con A.3. *Arreglo:* agregar la sección o declarar arriba que PLAN.md no es una especificación y enlazar el que sí lo es.
2. **🟡 Major — Faltan "Riesgos y mitigaciones"** (Ridermaker D-068, navegador D-056/D-097, Maps D-066, cuentas D-093).
3. **🟡 Major — Faltan "Metas y no metas" (D-045, D-048) y "Arquitectura"** (l. 5, 76–81).
4. **🟡 Major — La regla 1 y la "Compuerta" contradicen D-056** (l. 13, 21). *Arreglo:* tachado con "Cambiada por D-056", como la regla 6.
5. **🟡 Major — P-10 sigue abierta, cerrada por D-067** (l. 114; también `diagrama.html` l. 244).
6. **🟡 Major — Las Fases 1–7 describen un estado que ya no existe** (l. 33–91): Sencillo/Pro (D-078, D-090), caso 2 (D-052), piezas candidatas (D-053), login (D-021), "empieza el código" (D-056), "Después".
7. **🟡 Major — Ninguna fase dice si está cerrada ni enlaza su entregable.** *Arreglo:* viñeta `Estado: Cerrada (D-NNN) · [entregable](ruta)` en cada fase (entregables en `F1-investigacion/`, `F2-producto/`, `F3-modelo/`, `F4-flujos/`; no verificados).
8. **🟡 Major — `diagrama.html` no coincide con PLAN.md** (l. 232, 244).
9. **🟢 Nit — Tabla de preguntas fuera de orden.**
10. **🟢 Nit — Etiquetas distintas por fase.** *Arreglo:* plantilla fija Objetivo · Contenido · Entregable · Compuerta · Estado.
11. **🟢 Nit — Narrador cambia de persona** (l. 35 contra l. 14).
12. **🟢 Nit — Referencias sin enlace y sin fecha de actualización** (l. 3, 15, 28).

---

## C. Estilo — veredicto: sin Blockers, 6 Major, 9 Nits

1. **🟡 Major — Las Fases 5–7 y "Después" contradicen el Estado y la regla 6** (l. 13, 87, 91 contra 3 y 18). *Arreglo:* línea "Estado (D-056)" en cada fase; reescribir compuerta F7 y l. 91; excepción en regla 1.
2. **🟡 Major — La regla de compuerta choca con P-10 abierta** (l. 21, 114).
3. **🟡 Major — Datos vencidos dentro de las fases** (l. 54, 57, 79).
4. **🟡 Major — Meta sin medida** (l. 65: "rider listo en minutos"). *Arreglo:* una cifra con un caso, o quitarla.
5. **🟡 Major — Criterio de compuerta subjetivo** (l. 67: "sin atorarse").
6. **🟡 Major — Sujeto y voz cambian; actores sin presentar** (l. 14, 35). *Arreglo:* línea "Quién: Memo decide y aprueba; Claudio investiga, propone y construye"; todo en tercera persona.
7. **🟢 Nits:** título "Preguntas abiertas" con 12 de 14 cerradas y sin orden; preguntas cerradas demasiado cortas; abreviaturas sin definir (F4, TdD, v0, Kayros, el wiki); adornos ("el corazón", "conocer a fondo"); "tinte" sin definir; título coloquial de las reglas; texto tachado en lugar de remitir a DECISIONES; pronombre lejano (l. 91); "Modo Sencillo"/"el Sencillo" mezclados.

*Fuera de revisión:* posible contradicción de fondo entre "App web pública" (l. 5) y la v0 que corre en la Mac (D-056).
