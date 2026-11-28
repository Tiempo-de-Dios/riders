# App de Riders — Plan de trabajo

**Proyecto de:** Tiempo de Dios · **Arrancó:** 2026-11-25 · **Estado:** Construcción de la v0 (D-056). F4 cerrada con los wireframes; las Fases 5–7 se resuelven iterando. Código en `app/`.

App web pública, ofrecida desde la página de Tiempo de Dios, para que cualquier músico, banda o ministerio arme su rider: desde algo sencillo y útil hasta un rider técnico profesional. Con el tiempo se le da el tinte de ministerios de música católica, por capas y con la dirección de Memo.

Este archivo dice **qué se hace y en qué orden**. Lo que ya se decidió vive en [DECISIONES.md](DECISIONES.md). El diagrama visual está en [diagrama.html](diagrama.html).

---

## Las reglas para no tener que revisar dos veces

1. **Una fase a la vez.** La siguiente no se abre hasta que la compuerta de la actual esté cerrada.
2. **Una pregunta a la vez, y nada se supone.** Si falta un dato, Claudio pregunta. No rellena huecos con lo que "suele ser".
3. **Toda decisión se escribe** en `DECISIONES.md`, con fecha y porqué, en el momento en que se toma.
4. **Cambiar de opinión está bien, pero se registra.** Una decisión nueva reemplaza a la anterior con su razón. Nunca se reescribe en silencio.
5. **Tres casos de prueba fijos** desde la Fase 3. El modelo, las pantallas y el código se miden contra ellos. Si un caso no cabe, el diseño está mal, no el caso.
6. ~~**Cero código** hasta cerrar la Fase 7.~~ **Cambiada por D-056:** el código empezó al terminar los wireframes; las Fases 5–7 se resuelven iterando sobre la app.
7. **El tinte católico entra por capas**, cuando Memo lo indique. No se presupone vocabulario, liturgia ni necesidades de un ministerio.

**Compuerta** = Memo revisa el entregable de la fase y dice "aprobado". Si dice "no", se ajusta **dentro de la misma fase**. No se avanza con preguntas abiertas que pertenezcan a esa fase.

---

## Fase 0 — Reglas del juego

- **Objetivo:** acordar el método antes de tocar el contenido.
- **Entregables:** este plan, `DECISIONES.md`, el diagrama.
- **Compuerta:** Memo aprueba el orden de las fases y las reglas de arriba.

## Fase 1 — Investigación de riders

- **Objetivo:** conocer a fondo cómo se hacen los riders hoy, del más sencillo al más profesional, antes de diseñar nada.
- **Pasos:**
  1. Memo me muestra **Live Planner**: qué es, qué le funciona, qué no (P-01).
  2. Reunir riders reales en tres niveles: **sencillo** (una hoja), **intermedio**, **profesional** (gira).
  3. Revisar herramientas existentes de riders y stage plots: qué resuelven y dónde se quedan cortas.
  4. Documentar convenciones de la industria: orden del input list, símbolos de stage plot, nombres de mezclas de monitor, separación rider técnico / hospitalidad.
  5. Observar (sin suponer) cómo trabaja un ministerio de música: qué tiene, qué le falta, quién recibe el rider.
- **Entregable:** reporte comparativo + **matriz sección × nivel** (qué aparece en riders sencillos, intermedios y profesionales).
- **Compuerta:** ~~Memo marca en la matriz qué entra en cada modo~~ (cambiado por D-024). Memo aprueba la **definición de cada modo**: para quién es, quién recibe el documento, qué dudas resuelve la app y qué contiene el documento.

## Fase 2 — Definición del producto

- **Objetivo:** decir en una o dos páginas qué es la app y qué no es.
- **Contenido:** quiénes la usan (perfiles reales), qué problema le resuelve a cada uno, qué hace el Modo Sencillo y qué el Modo Pro, qué entra en la v1 y qué queda para después, qué **no** va a hacer.
- **Entregable:** documento de producto.
- **Compuerta:** Memo aprueba el alcance de la v1.

## Fase 3 — Modelo de datos (el corazón)

- **Objetivo:** definir las piezas de información y cómo se relacionan, antes de pensar en pantallas.
- **Idea base ya decidida (D-003):** *plantilla del artista* + *roster del evento* → *rider del evento*.
- **Piezas candidatas** (se confirman una por una con Memo): artista/proyecto, persona, rol o instrumento, canal, mezcla de monitor, elemento de escenario, backline, hospitalidad, evento, roster, versión del rider.
- **Tres casos de prueba** (se escriben a mano y quedan fijos):
  1. **Kayros**, con guitarristas que rotan entre fechas.
  2. **Un ministerio chico de músicos evangelizadores** (por definir con Memo cómo es; D-019 quitó el foco en coros).
  3. **Un solista** con pista.
- **Entregable:** diagrama de entidades + diccionario de datos + los 3 casos escritos.
- **Compuerta:** los 3 casos se expresan completos, sin huecos y sin datos repetidos.

## Fase 4 — Flujos y pantallas (baja fidelidad)

- **Objetivo:** recorrer la app en papel antes de construirla.
- **Flujos:** Modo Sencillo (meta: rider listo en minutos), Modo Pro, vista pública para el venue, el PDF.
- **Entregable:** wireframes en blanco y negro.
- **Compuerta:** Memo recorre los 3 casos de prueba en los wireframes sin atorarse.

## Fase 5 — Identidad, tono y tinte ministerial

- **Objetivo:** cómo se ve y cómo habla la app.
- **Contenido:** marca TdD y su voz (el SÍ/NO del wiki), cómo se presenta en la página de TdD, y las primeras capas del tinte católico que Memo defina.
- **Entregable:** guía de tono + textos reales de la app.
- **Compuerta:** Memo aprueba voz y textos.

## Fase 6 — Decisiones técnicas

- **Objetivo:** elegir la tecnología **después** de saber qué se va a construir.
- **Temas:** stack, hosting, cuentas (¿hace falta login para el Modo Sencillo?), almacenamiento, generación de PDF, privacidad de datos de contacto, idiomas, costo de operación, cómo se conecta con la página de TdD.
- **Entregable:** documento de arquitectura técnica.
- **Compuerta:** Memo aprueba stack y costos.

## Fase 7 — Plan de construcción

- **Objetivo:** partir la construcción en hitos chicos, cada uno verificable contra los 3 casos de prueba.
- **Entregable:** lista de hitos con criterio de "terminado".
- **Compuerta:** Memo aprueba → **empieza el código**.

## Después — Construcción, piloto y lanzamiento

Se detalla al cerrar la Fase 7. Incluye un piloto con usuarios reales antes de publicarla en la página de TdD.

---

## Preguntas abiertas (cada una tiene su fase)

| # | Pregunta | Se resuelve en |
|---|----------|----------------|
| ~~P-01~~ | ~~¿Qué es Live Planner y qué tomamos de él?~~ **Cerrada:** queda como referencia interna y se parte de cero (D-009, D-010) | Fase 1 |
| ~~P-02~~ | ~~¿Cómo se llama la app?~~ **Cerrada:** Riders (D-046) | Fase 2 |
| ~~P-03~~ | ~~¿Es gratis?~~ **Cerrada:** el Sencillo es gratis hasta cierto tamaño de roster y el Pro siempre tiene costo (D-043, D-047) | Fase 2 |
| P-15 | ¿Cuántas personas en el Sencillo gratis y qué precio? | Después de la v1 (D-048) |
| ~~P-04~~ | ~~¿El Pro parte de la consola imaginaria?~~ **Cerrada:** no se impone; orden fijo por familias (D-053) | Fase 3 |
| ~~P-05~~ | ~~¿Cómo es el ministerio chico del caso 2?~~ **Cerrada:** casos fijos (D-052) | Fase 3 |
| ~~P-06~~ | ~~¿Los usuarios necesitan cuenta?~~ **Cerrada:** sí, con ministerio e invitaciones (D-021). El detalle técnico queda para la Fase 6 | Fase 6 |
| ~~P-07~~ | ~~¿Solo español, o también inglés?~~ **Cerrada:** los dos (D-044) | Fase 2 |
| ~~P-08~~ | ~~¿Sugerencia o en blanco?~~ **Cerrada:** viene del evento anterior si se parte de uno; si no, en blanco (D-054) | Fase 4 |
| ~~P-16~~ | ~~¿Link con cuenta?~~ **Cerrada:** se abre sin cuenta, y siempre hay PDF (D-054) | Fase 4 |
| ~~P-11~~ | ~~¿Una sola memoria para los dos modos?~~ **Cerrada:** sí, una sola (D-037) | Fase 2 |
| ~~P-12~~ | ~~¿El Pro también saca la versión sin jerga?~~ **Cerrada:** un solo documento para todos (D-038) | Fase 2 |
| ~~P-14~~ | ~~¿Lo "interno" va en el mismo documento?~~ **Cerrada:** todo junto (D-039) | Fase 2 |
| ~~P-13~~ | ~~Consolas: ¿opción "decide el proveedor"?~~ **Cerrada:** se ponen las opciones aceptables y el proveedor responde en su contrarider (D-040) | Fase 2 |
| ~~P-09~~ | ~~Plot manual contra input list generado~~ **Cerrada:** se ligan imágenes a integrantes y la app avisa antes de emitir (D-053) | Fase 3 |
| P-10 | Estilo y grado de realismo de las imágenes del stage plot | Fases 4–5 |
