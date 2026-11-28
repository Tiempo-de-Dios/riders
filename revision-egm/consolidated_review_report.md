# Revisión Elephant–Goldfish de PLAN.md — Reporte consolidado

**Documento:** `proyectos/app-riders/PLAN.md` · **Modo:** consolidado (sin pausas)
**Contexto:** `DECISIONES.md`, `diagrama.html`
**Revisiones corridas:** 5 (visión general + catalizador), 6 (comprensión), 7 (diseño, estructura, estilo), 8 (visión general intermedia).
**Revisión 9 (qué tan listo está para construirse): no se corrió.** El plan no tiene una sección de plan de implementación; describe fases de trabajo.
**Reportes por etapa:** `zoom_out_report.md`, `comprehension_report.md`, `critic_report.md`, `intermediate_zoom_out_report.md` (en esta carpeta).
**Fecha:** 2026-11-28

## Veredicto

**No se aprueba como está.** El plan es corto y está a buena altura, pero **ya no orienta**:
- describe un proceso (fases con compuerta, "cero código") y un producto (modos Sencillo y Pro) que ya cambiaron con D-056 y D-090;
- no dice qué sigue: publicar la app no tiene condición ni lista de pendientes.

El arreglo es corto. La revisión 8 advierte no convertirlo en una especificación: **un solo bloque nuevo y marcar lo vencido**.

Comprobado contra los archivos del proyecto:
- D-067 cierra P-10, que el plan tiene abierta;
- D-090 quitó los modos;
- el permiso de Ridermaker por escrito sigue pendiente (D-068);
- `diagrama.html` muestra "Cero código hasta cerrar la Fase 7" y P-05 y P-10 abiertas;
- los entregables F1–F4 existen pero no están enlazados;
- `/decision` no toca PLAN.md;
- la v1 de `producto.md` aún lista los modos y el plot a mano.

## Tareas priorizadas

### 🔴 Blocker
| # | Tarea | Hallazgos |
|---|---|---|
| T1 | Cambiar las Fases 5–7 y "Después" por un bloque **"Ahora: v0" + "Siguiente: publicar"**, con base en el párrafo que ya está en `diagrama.html` l. 219–220. Marcar la regla 1 y la definición de "Compuerta" como cambiadas por D-056. | ZO-1, TRIZ-H1, CO-1, DI-4, ES-4, ES-6, EST-1, ZOI-1 |
| T2 | Dejar dicho en una línea que desde D-090 no hay modos (una sola vista técnica con Asistente), y tachar Sencillo/Pro en l. 5, 46 y 65. | DI-1, CO-7, ZOI-2 |

### 🟡 Major
| # | Tarea | Hallazgos |
|---|---|---|
| T3 | Dentro de "Siguiente: publicar", una **lista de salida** de 8–10 renglones con su D-NNN. Entran: cuentas y datos fuera del navegador (D-021, D-093, D-097); privacidad del link de una versión emitida (D-054, D-075, D-039, D-106); subir a `riders.tiempodedios.mx` (D-042); restringir la llave de Maps (D-120); quitar `clausulasLP.ts` (D-105); permiso de Ridermaker por escrito (D-068); 3 casos pasando (D-052); piloto (D-011). | ZO-2, ZO-4, TRIZ-H1, TRIZ-H3, DI-2, EST-2, ZOI-2 |
| T4 | Agregar a `/decision` una línea para actualizar PLAN.md cuando una decisión cierre una pregunta, cambie una regla o fase, o tache algo de la lista de salida. | ZOI-3.1 |
| T5 | En cada fase F0–F4, una línea `Cerrada (D-NNN) · [entregable](ruta)` (D-008, D-036, D-050, D-053, D-056). | CO-3, EST-7, DI-10 |
| T6 | Tabla de preguntas: dejar solo las abiertas. Cerrar P-10 (D-067, D-068). Agregar "¿Qué se cobra sin modos?" (D-047, D-048). | ZO-5, CO-5, CO-11, DI-5, EST-5, EST-9, ES-2, ZOI-2 |
| T7 | Corregir lo vencido dentro de las fases: caso 2 → `F3-modelo/casos-de-prueba.md` (D-052); "piezas candidatas"; "¿hace falta login?"; "idiomas". | CO-4, CO-6, ES-3, EST-6, DI-8 |
| T8 | En `producto.md`, una línea de aviso: alcance de v1 vencido en los puntos 3, 4 y 6 (D-090, D-067); la lista vigente está en PLAN.md. | ZOI-3.2 |

### 🟢 Nit
| # | Tarea | Hallazgos |
|---|---|---|
| T9 | Una línea "Quién: Memo (Tiempo de Dios) decide y aprueba; Claudio investiga, propone y construye". Cambiar el "me" de l. 35. | CO-9, ES-6, EST-11 |
| T10 | Definir v0 y "versión pública" en dos líneas (D-056, D-045). Evitar "v1" para el lanzamiento, porque en la app "v1" es la primera versión emitida (D-075). | CO-2, DI-7, ZOI-3.4 |
| T11 | Una frase "sin servidor; los datos viven en el navegador" con enlace a CLAUDE.md. | DI-6, EST-3 |
| T12 | Regla 2 con el matiz de D-051 (ejemplos de cada lado cuando "depende"). | ZO-7, DI-8 |
| T13 | `diagrama.html`: que muestre solo el camino de fases y remita al plan para el estado; quitar "Cero código" y las preguntas. | ZO-6, TRIZ-nota, DI-9, EST-8 |
| T14 | Estilo menor: abreviaturas (F4, TdD, Kayros, el wiki), adornos ("el corazón"), "tinte" sin definir, título coloquial de las reglas, "Sencillo"/"Modo Sencillo" mezclados. | CO-10, CO-12, CO-13, ES-Nits |

### Descartado o bajado de nivel (revisión 8)
| Hallazgo | Decisión | Razón |
|---|---|---|
| DI-3 / EST-1: "Alternativas consideradas" (Blocker) | Descartar | Estándar de especificación aplicado a un plan de fases; ya están en DECISIONES. |
| EST-3: secciones "Metas y no metas" y "Arquitectura" | Reemplazar por T10 y T11 | Enlaces bastan. |
| DI-2: tabla de riesgos con dueño | Reemplazar por T3 | La lista de salida basta. D-094 es bajo. |
| CO-7: definir los modos | Descartar | Ya no existen (T2). |
| CO-8, CO-12: glosario y términos | Reemplazar por T6 | Quitar filas cerradas resuelve casi todo. |
| ES-4, ES-5: medir "en minutos", "sin atorarse" | Descartar | Metas de la F4, ya cerrada; medir en el piloto. |
| EST-10, EST-12: plantilla fija, fecha de actualización | Descartar | Cosmético. |
| ZO-3: ministerio como unidad de guardado | Bajar a Nit | Decisión técnica de la fase de publicar. |
| TRIZ-H2: almacén remoto o respaldo automático | Descartar | Construiría medio servidor dos veces; D-119 y el respaldo manual alcanzan hasta publicar. |
| TRIZ-H3: tokens y marca por campo | Reemplazar por T3 | En el plan basta "decidir la privacidad del link". |

## Matriz de trazabilidad

Claves: **ZO** = visión general inicial · **TRIZ** = catalizador · **CO** = comprensión · **DI** = diseño · **EST** = estructura · **ES** = estilo · **ZOI** = visión general intermedia.

| Hallazgo | Severidad original | Tarea |
|---|---|---|
| ZO-1 | Blocker | T1 |
| ZO-2 | Major | T3 |
| ZO-3 | Major | Bajado a Nit (sin tarea) |
| ZO-4 | Major | T3 |
| ZO-5 | Nit | T6 |
| ZO-6 | Nit | T13 |
| ZO-7 | Nit | T12 |
| TRIZ-H1 | Major | T1, T3 |
| TRIZ-H2 | Major | Descartado |
| TRIZ-H3 | Major | T3 |
| CO-1 | Major | T1 |
| CO-2 | Major | T10 |
| CO-3 | Major | T5 |
| CO-4 | Major | T7 |
| CO-5 | Major | T6 |
| CO-6 | Major | T7 |
| CO-7 | Major | T2 (definirlos: descartado) |
| CO-8 | Major | T6 |
| CO-9 | Major | T9 |
| CO-10–13 | Nit | T14, T6 |
| DI-1 | Blocker | T2 |
| DI-2 | Blocker | T3 |
| DI-3 | Blocker | Descartado |
| DI-4 | Major | T1 |
| DI-5 | Major | T6 |
| DI-6 | Major | T11 |
| DI-7 | Major | T10 |
| DI-8 | Nit | T7, T12 |
| DI-9 | Nit | T13 |
| DI-10 | Nit | T5 |
| EST-1 | Blocker | Descartado |
| EST-2 | Major | T3 |
| EST-3 | Major | T10, T11 |
| EST-4 | Major | T1 |
| EST-5 | Major | T6 |
| EST-6 | Major | T7 |
| EST-7 | Major | T5 |
| EST-8 | Major | T13 |
| EST-9–12 | Nit | T6, T14 / descartado |
| ES-1 (M1) | Major | T1 |
| ES-2 (M2) | Major | T6 |
| ES-3 (M3) | Major | T7 |
| ES-4, ES-5 (M4, M5) | Major | Descartado |
| ES-6 (M6) | Major | T9 |
| ES-Nits | Nit | T14 |
| ZOI-1 | Major | T1 |
| ZOI-3.1 | Major | T4 |
| ZOI-3.2 | Major | T8 |
| ZOI-3.3 | Nit | T1 (usar el párrafo del diagrama) |
| ZOI-3.4 | Nit | T10 |

## Fuera del alcance de esta revisión
- No se revisó el código de la app; para eso fueron la auditoría (D-119, D-120) y el revisor de decisiones.
- No se confirmó si el inglés (D-049) está completo; si no, entra en la lista de salida de T3.
