# Revisión 8 — Segunda visión general (Zoom Out intermedio) de PLAN.md

**Documento:** `proyectos/app-riders/PLAN.md` (sin cambios desde las revisiones)
**Estándar:** `zoom-out-standard` · **Revisor:** `egm-zoom-out`, auditando `zoom_out_report.md`, `comprehension_report.md` y `critic_report.md`.
**Fecha:** 2026-11-28

## Veredicto

El diagnóstico de las revisiones anteriores es correcto: el plan quedó viejo desde D-056 y D-090. Pero aplicar todo lo que piden Comprensión y Crítica convertiría el plan corto en una especificación, con unas siete secciones nuevas que repiten DECISIONES.md. **Conviene un solo bloque nuevo y marcar lo vencido**, sin reescribir.

## 1. 🟡 Major — Las correcciones juntas inflan el plan y lo vuelven a dejar viejo
Tres reportes piden casi lo mismo con nombres distintos ("Ahora / Siguiente: publicar", "compuerta de salida de la v0", "riesgos antes de publicar", "de la v0 a la v1"). Forma propuesta del plan:
1. Encabezado con estado y una línea de quién hace qué.
2. Reglas, con la 1 y la 2 marcadas como cambiadas.
3. F0–F4 como están, cada una con `Cerrada (D-NNN) · [entregable](ruta)`.
4. F5–F7 y "Después" cambiadas por **un bloque "Ahora: v0" + "Siguiente: publicar"** con una lista de salida de 8–10 renglones con su D-NNN.
5. Solo las preguntas que siguen abiertas.

## 2. Qué vale la pena y qué no

**Sí valen (baratas, arreglan la orientación):**
- Bloque "Ahora / Siguiente: publicar"; tachar regla 1 y "Compuerta" con "Cambiada por D-056".
- Una línea: "Desde D-090 no hay modos: una sola vista técnica completa con Asistente"; tachar Sencillo/Pro en l. 5, 46, 65.
- Lista de salida para publicar: cuentas en servidor y datos fuera del navegador (D-021, D-093, D-097); link público de una versión emitida decidiendo la privacidad de contactos (D-054, D-075, D-039, D-106); subir a `riders.tiempodedios.mx` (D-042); restringir la llave de Maps (D-120); quitar `clausulasLP.ts` (D-105); permiso de Ridermaker por escrito (D-068); los 3 casos pasando (D-052); piloto (D-011).
- Estado y enlace al entregable en cada fase (los entregables existen; cierres D-008, D-036, D-050, D-053, D-056).
- Caso 2: "definido en `F3-modelo/casos-de-prueba.md` (D-052)".
- Cerrar P-10 (D-067, D-068).
- Una línea de quién es quién; corregir el "me" de l. 35.
- v0 y v1 en dos líneas que enlacen D-056 y D-045.
- Una frase "sin servidor; los datos viven en el navegador" con enlace a CLAUDE.md.
- Regla 2 con el matiz de D-051.

**No valen (exceso o estándar equivocado):**
- "Alternativas consideradas" como Blocker: se aplicó un estándar de especificación a un plan de fases; ya están en DECISIONES.
- Secciones "Metas y no metas" y "Arquitectura": basta enlazar D-045 y CLAUDE.md.
- Tabla de riesgos con dueño: basta la lista de salida. El riesgo de D-094 es bajo (el script no guarda datos personales).
- Definir Sencillo y Pro: ya se quitaron.
- Glosario y explicación de términos de la tabla: quitar las filas cerradas o dejarlas como "P-NN · cerrada · D-NNN".
- Medir "en minutos" y "sin atorarse": son de la F4, ya cerrada.
- Plantilla igual por fase y fecha de actualización: cosmético.
- Abrir P-17+: solo una fila, "¿Qué se cobra sin modos?"; lo demás son tareas de la lista de salida.

**Bajar de nivel:**
- Zoom-out inicial #3 (ministerio como unidad de guardado): Major → Nit; es diseño de la fase de publicar.
- Catalizador H2 (almacén remoto o respaldo automático antes de las cuentas): rechazar; el guardado honesto de D-119 y el respaldo manual alcanzan hasta publicar.
- Catalizador H3 (tokens y campo por campo): en el plan basta "decidir la privacidad del link".
- Crítica A.2 y A.3 como Blocker: A.2 es Major y A.3 no aplica.

## 3. Lo que ninguna revisión vio

- **🟡 Major — Nada actualiza el plan.** `/decision` actualiza DECISIONES, memoria, commit y GitHub, pero nunca PLAN.md ni el diagrama; por eso D-090 y P-10 no llegaron. *Arreglo:* una línea en la skill: "si la decisión cierra una P-NN, cambia una regla o una fase, o tacha algo de la lista de salida, actualiza PLAN.md"; y que el diagrama muestre solo el camino.
- **🟡 Major — La "v1" de `producto.md` también está vencida** (l. 146–161): los puntos 3 y 4 (modos, quitados por D-090) y 6 (plot a mano, cambiado por D-067/D-068). No usarla como criterio de "terminado"; poner una línea de aviso al inicio de su alcance.
- **🟢 Nit — El párrafo "Ahora / Siguiente" ya está escrito en `diagrama.html`** (l. 219–220): usarlo de base.
- **🟢 Nit — "v1" ya significa otra cosa en la app** (la primera versión emitida de un rider, D-075). En el plan decir "versión pública".

**Límites:** no revisó `app/` más allá de una búsqueda; no confirmó si el inglés (D-049) está completo.
