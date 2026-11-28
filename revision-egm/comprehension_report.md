# Revisión 6 — Comprensión de PLAN.md

**Documento:** `proyectos/app-riders/PLAN.md` · FeatureRange 1..115 · DetailedRange: N/A
**Revisor:** `egm-comprehension`, sin estándar y sin archivos de contexto (prueba si el documento se entiende solo).
**Fecha:** 2026-11-28

## Qué propone el documento

Es el plan de trabajo, dividido en fases, de una app web pública llamada "Riders". La app se ofrece desde la página de "Tiempo de Dios" (TdD) y sirve para que un músico, una banda o un ministerio arme su rider, desde uno sencillo hasta uno técnico profesional. Con el tiempo la app tomará un "tinte católico", por capas, según lo que indique Memo. Hay una Fase 0 (reglas), luego las Fases 1 a 7 (investigación, producto, modelo de datos, pantallas, identidad, decisiones técnicas y plan de construcción) y al final una etapa de construcción, piloto y lanzamiento. Cada fase tiene objetivo, entregable y "compuerta": Memo aprueba el entregable antes de pasar a la siguiente fase. Al final hay una tabla de preguntas, abiertas y cerradas, cada una asignada a una fase y ligada a decisiones D-NNN que están en DECISIONES.md.

## Cómo funciona hoy el sistema, según este documento

La Fase 4 (wireframes) está cerrada. Por la decisión D-056 ya hay código de una "v0" en `app/`, y las Fases 5 a 7 se resuelven iterando sobre esa app. El modelo base es: plantilla del artista + roster del evento = rider del evento. La app tiene un Modo Sencillo (gratis hasta cierto tamaño de roster) y un Modo Pro (siempre de pago). Usa cuentas con ministerio e invitaciones, está en español e inglés y genera un solo documento para todos. El venue lo recibe por un link que se abre sin cuenta, y siempre hay PDF. No pude saber qué stack usa el código que ya existe, ni cuáles de las Fases 0 a 3 están cerradas formalmente.

## Hallazgos

1. **🟡 Mayor — El proceso vigente se contradice (l. 3, 13, 18, 83-91).** La regla 1 sigue diciendo "una fase a la vez", pero D-056 dejó en paralelo el código y las Fases 5 a 7. La compuerta de la F7 todavía dice "empieza el código"; "Después" todavía dice "se detalla al cerrar la Fase 7"; la F6 dice que la tecnología se elige "después de saber qué se va a construir", y ya hay código. Solo se tachó la regla 6; lo que dependía de ella no se actualizó.
2. **🟡 Mayor — "v0" no está definida, ni su relación con "v1" (l. 3, 46-48, 102).** No se dice qué incluye la v0, si es prototipo o base de la v1, ni qué falta para la v1.
3. **🟡 Mayor — No se dice qué fases están cerradas ni dónde están sus entregables (l. 3, 25-67).** Solo la F4 aparece cerrada. Faltan estado de F0–F3 y enlaces al reporte comparativo, la matriz, el documento de producto, el diagrama de entidades, el diccionario de datos, los 3 casos y los wireframes.
4. **🟡 Mayor — El caso de prueba 2 se contradice (l. 57 y 104).** La F3 dice "por definir con Memo"; P-05 dice "Cerrada: casos fijos (D-052)". No se dice cómo quedó, y los casos son la vara de la regla 5.
5. **🟡 Mayor — Una pregunta abierta choca con una fase cerrada (l. 21 y 114).** P-10 sigue abierta y asignada a "Fases 4–5", con la F4 cerrada; la regla de la compuerta lo prohíbe y no se explica la excepción.
6. **🟡 Mayor — La F6 repite como abiertos temas cerrados (l. 79, 105, 106, 108).** Pregunta "¿hace falta login para el Modo Sencillo?" e "idiomas", que P-06, P-16 y P-07 dan por cerrados. No queda claro qué sigue abierto.
7. **🟡 Mayor — El Modo Sencillo y el Modo Pro no se definen (l. 41, 46, 65, 101-112).** Son el concepto central; solo se dice que se aprobó "la definición de cada modo", sin resumen ni enlace.
8. **🟡 Mayor — La tabla de preguntas usa términos sin definir (l. 103-113).** "consola imaginaria", "orden fijo por familias", "una sola memoria", "la versión sin jerga", "lo interno", "¿sugerencia o en blanco?", "¿link con cuenta?", "la app avisa antes de emitir". Las respuestas solo se entienden con la conversación previa.
9. **🟡 Mayor — Personas y nombres sin presentar (l. 3, 5, 14, 35, 56, 72).** Memo (su rol), Claudio, el "me" de la F1, Tiempo de Dios, Kayros, "el SÍ/NO del wiki".
10. **🟢 Nit — "Live Planner" no se explica (l. 35 y 99).** P-01 se cerró sin decir qué es.
11. **🟢 Nit — La tabla de preguntas está desordenada (l. 97-114).** No sigue el número; P-15 va a "Después de la v1", que no es fase del plan.
12. **🟢 Nit — Términos de oficio sin explicar (l. 5, 38, 112).** rider, stage plot, input list, contrarider, backline, pista. Un glosario corto ayudaría.
13. **🟢 Nit — D-019 quita un foco que nunca se mencionó (l. 57).** Los coros no aparecen en otra parte.

**Límites del revisor:** solo leyó PLAN.md; no comprobó si DECISIONES.md o diagrama.html ya resuelven estos huecos.
