# F1 · Paso 1 — Live Planner (referencia propia de Memo)

**Fecha:** 2026-11-25 · **Estado:** leído por Claudio, falta la opinión de Memo

**Qué es:** el sistema que Memo armó en abril de 2026 para los eventos de Kayros. Es un vault de Obsidian más un generador en Python. Por cada evento produce el rider técnico, la carta al organizador, el input list y el output list (.docx/.xlsx/.pdf).

**Dónde vive:** `Desktop/Sol/importado-de-claude/Claude/Projects/Live Planner/` (alias en el Escritorio: `Eventos Live Planner`).

**Cómo se usa aquí:** solo como referencia. No se reutiliza código (D-005). De aquí salen lecciones, no piezas.

---

## Lo que ya resolvió y conviene llevarse como idea

- **Un manifiesto por evento, muchos documentos.** El evento declara solo lo que cambia (*deltas*). Lo que no cambia vive en catálogos de la banda: micros por canal, VCAs, backline. Es la misma idea que D-003 (*plantilla del artista + roster del evento*).
- **Comitiva con banderas.** Cada persona del roster trae banderas de gear (`stereo`, `vox`, `synth_bass`, `pads`…). Esas banderas abren o cierran canales del input list.
- **Orden canónico del input list.** El orden nunca se acomoda a mano. Los canales se muestran u ocultan con las banderas.
- **Dos modos de producción:** *packed* (la banda trae consolas, stagebox e IEM) y *unpacked* (el proveedor pone todo). Esto cambia por completo qué se le pide al proveedor.
- **Lo externo solo ve requerimientos.** Los documentos para el proveedor u organizador no traen jerga interna ni el contenido de las mezclas IEM. Hay una vista interna y otra externa del mismo dato.
- **Un documento por destinatario:**
  - el rider técnico va al proveedor de audio (3–4 pp);
  - la carta va al organizador, sin jerga (2–3 pp);
  - los anexos por evento llevan solo lo que cambia.
- **Cuatro reglas de concisión:**
  1. Sin justificaciones dentro del entregable.
  2. Tablas en lugar de prosa.
  3. Un documento, un destinatario.
  4. Los anexos solo cargan lo que cambia.
- **Alcance al principio del rider.** Se aclara que el rider no cubre la palabra, el altar ni la liturgia, la iluminación ni el video del evento. Resuelve un dolor real: los organizadores asumían que la banda cubría todo el audio.
- **Versionado `vN.N` + fecha de emisión**, sin poner el año en el nombre del archivo.
- **Alternativas aceptadas para cada pedido.** Ejemplo: "LV1 preferida, WING, Avantis, DM7 o equivalente". Se pide con rigor en lo organizativo y con flexibilidad en lo técnico.
- **Perfiles de SPL con nombre del mundo ministerial:** Concierto, Congreso, Retiro, Adoración.
- **Condición previa al soundcheck:** el sistema debe estar montado antes de que llegue la banda.
- **Tono:** "profesionales pero humildes" (palabras de Memo en las instrucciones del proyecto).

## Lo que no alcanzó a cerrarse (según su propio Changelog)

- **Stage plot gráfico:** quedó pendiente.
- **Plantillas de anexos A–F:** quedaron pendientes.
- **Rider Maestro v2:** nunca pasó de `draft` a `approved`.
- Hubo **varias pasadas de correcciones** sobre el mismo rider: conteos de personas y de micros, numeración del patch, roles no confirmados. Eso apunta a dónde nacen los errores: datos derivados que se escribieron a mano en vez de calcularse.

## Lo que Live Planner no es (y la app sí tendrá que ser)

- Está hecho **para una sola banda (Kayros)**. Las reglas de Kayros están dentro del código: Alf siempre como última voz cableada, los tres formatos de batería de Manu, etc.
- Lo opera **un ingeniero (Memo)** editando YAML. No hay interfaz para alguien no técnico.
- No tiene **modo sencillo**.

## Preguntas para Memo (una a la vez)

1. ¿Qué te funcionó mejor de Live Planner y qué te hizo rehacer cosas?
   - **Respuesta (2026-11-25):** le sirvió para uso interno. Para la app quiere empezar de cero, preguntándonos qué funciona de verdad, siempre para cualquier ministerio. La prioridad: que sea sencillo para un ministerio tener memoria de lo que necesita y adaptarla a distintos eventos, tamaños y rosters. → D-009, D-010.

**Paso 1 cerrado.**
