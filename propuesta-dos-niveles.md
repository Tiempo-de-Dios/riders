# Básico y Técnico completo: dos maneras de llenar el mismo rider

**Fecha:** 2026-11-27 · **Estado:** propuesta v2. Memo pidió la maqueta: implementada como D-089.

**Pedido de Memo:**
- "Que en el técnico fuera algo más de que yo lo tengo que llenar por mi cuenta."
- "Y el modo sencillo sea algo que te lleve de la mano paso a paso sin que se te pase nada… de manera sencilla y genérica y que no haya fallas."

La v1 (separar qué se incluye en cada nivel) **no se aprobó**. Memo: el talkback, por ejemplo, también lo usan ministerios pequeños con dirección musical.

---

## La idea

**Los dos niveles incluyen todo:** talkback, micrófonos de MC, backline, viaje y lo que sigamos sumando. Lo que cambia es **cómo se llena**:

| | Básico | Técnico completo |
|---|---|---|
| **Cómo se llena** | Una pregunta por pantalla, en orden, de principio a fin | Todo en una página; llenas lo que quieras en el orden que quieras |
| **Lenguaje** | De músico, con respuestas genéricas ("micrófono de voz inalámbrico") | El mismo, más los campos para especificar: modelos, alternativas, 48V, insert, VCA |
| **Qué no se puede pasar** | La app no avanza hasta que lo indispensable esté contestado, y salta solo lo que no aplica | Nada te detiene; los avisos te dicen qué falta |
| **Para quién** | Quien no sabe de audio, o lo hace pocas veces | Quien ya sabe y quiere control |

**Respaldo:**
- TurboTax tiene exactamente estas dos rutas: "Paso a paso" (entrevista) y "Formularios" (todo a la vista). Se cambia entre ellas sin perder nada.
- Nielsen Norman Group recomienda dar las dos rutas: el paso a paso sirve al novato y a la tarea poco frecuente, y le estorba a quien ya sabe. Está en `investigacion-ux.md`.

**El mismo rider, los mismos datos.** Puedes cambiar de nivel en cualquier momento sin perder nada. Si alguien en Técnico escribió un modelo de micrófono, Básico no lo borra: simplemente no lo pregunta.

---

## Básico: el recorrido guiado

Cada pantalla tiene una pregunta, la respuesta más común ya elegida y el rider al lado (en celular, un botón "Ver el rider"). Las preguntas que no aplican se saltan solas.

**Cuándo y dónde**
1. ¿Cómo se llama el evento y cuándo es? (y si dura más de un día, hasta cuándo)
2. ¿Dónde es?

**Quién va**

3. ¿Quiénes van? (van todos, ya marcado)
4. Por cada quien que toca de más de una forma: "¿Cómo toca hoy Diego?"
   - Si alguien no tiene ficha, se llena ahí mismo con su paso a paso (el de "Llena tu ficha").

**El sonido**

5. ¿Quién pone el sonido?
6. ¿Y la batería, amplificadores y teclado?
   - *Si el lugar los pone:* "Esto pide cada quien. ¿Está bien?", con lo típico ya escrito.
7. ¿Cómo se escuchan en el escenario? (todos igual o cada quien)
8. ¿Alguien da indicaciones a la banda por micrófono? (talkback) Marcas a quién.
9. *Si llevamos la consola:* ¿Conectamos el micrófono del maestro de ceremonias o del predicador? ¿Cuántos?

**El día**

10. ¿A quién llamamos el día del evento?
11. ¿A qué hora llegan, montan, prueban y tocan? (se puede dejar para después)

**Viaje y estancia**

12. ¿Hay que viajar o quedarse a dormir?
    - *Si es así:* ¿quién más viaja que no toca?; hospedaje; avión; traslados; contacto para hotel y transporte.
13. ¿Comidas, restricciones o green room?

**Escenario y entrega**

14. "Así quedó el escenario." ¿Está bien, o lo ajustas?
15. **Revisión antes de mandarlo:** lista de lo que falta o no cuadra, y cada punto lleva a su pregunta. Al final, "Emitir el rider".

**Al volver a un rider Básico ya empezado** se ve un **resumen de respuestas**: una línea por pregunta, con "Cambiar". "Seguir" lleva a la primera sin contestar. TurboTax hace lo mismo al regresar.

### Qué significa "sin fallas"
- **Lo indispensable no se puede saltar:** fecha, lugar, quién va, quién pone el sonido, cómo se escuchan y contacto del día. Lo demás se puede dejar para después y queda en la revisión final.
- **Respuestas genéricas que cualquier sonidista entiende:** "micrófono de voz", "caja directa", "batería completa". Nunca un modelo que el lugar no tenga.
- **La app cuadra sola lo que se deduce:**
  - quien canta recibe base de micrófono;
  - si hay click, el aviso de in-ear;
  - si alguien dirige con talkback, va solo a los in-ears;
  - el plot se arma con quien va;
  - los conteos cuadran con la lista de canales.
- **Nada contradictorio:** si una respuesta choca con otra (ej. "click" y nadie con in-ear), la app lo pregunta ahí mismo, no al final.

---

## Técnico completo: llenarlo uno mismo

Es la pantalla de hoy, pero sin plegar nada:
- las secciones abiertas;
- en "El sonido", todo a la vista: talkbacks de FOH y MON, program, fills, reservas, PA y consolas aceptables;
- en los canales: modelo, alternativas, 48V, insert y VCA;
- los avisos ayudan, pero no detienen.

---

## Las fichas de Integrantes, con la misma idea
- **Básico:** "Llenar paso a paso" (la página de "Llena tu ficha") es el camino principal.
- **Técnico completo:** "Editar todo" (la ficha de hoy, completa).

Las dos opciones están siempre. El nivel solo decide cuál se ofrece primero.

## El documento
Es el mismo en los dos niveles: lo que se llenó, se imprime. Como Básico no pregunta modelos, sus listas salen genéricas. La hoja técnica de Básico tampoco lleva columnas vacías de modelo o 48V, porque lo vacío no se imprime.

---

## Decisiones que son de Memo
1. **¿Se puede saltar lo indispensable en Básico?**
   - Recomendación: no. Quedan fijos fecha, lugar, quién va, quién pone el sonido, cómo se escuchan y contacto del día. Lo demás se puede dejar para la revisión final.
2. **¿Con qué nivel empieza un ministerio nuevo?**
   - Recomendación: Básico, y que cada evento copie el nivel del anterior.
3. **¿Hago primero una maqueta** del recorrido Básico (como la de la ficha) para que la pruebes antes de terminarla?
   - Recomendación: sí, con las 15 pantallas funcionando sobre los datos de prueba.
