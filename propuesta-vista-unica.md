# Una sola vista, con un Asistente

**Fecha:** 2026-11-27 · **Estado:** implementada como D-090. Memo aclaró que siempre se ve el técnico completo y pidió mantener el diseño del manual TdD.

**Pedido de Memo:**
- "Mantener solo una vista, la técnica completa, pero que haya claramente un botón como de un guía que le haga preguntas estilo formulario."
- "Todo visible desde una sola vista: el roster, el stage plot, todo… visualmente más accesible."
- "Un botón ayudante… que no se les pase absolutamente nada."

Reemplaza la idea de dos niveles de D-089 (Básico guiado / Técnico libre).

## La pantalla del rider

1. **Banda de arriba:**
   - nombre, fecha y lugar;
   - **"Asistente: llénalo conmigo"**, el botón más visible de la pantalla;
   - "Ver el rider" y "Emitir".
2. **"Le falta"**, una línea siempre visible con lo que falta o no cuadra (contacto del día, cómo se escuchan…). Cada punto lleva a su lugar. Así nada se pasa, aunque no se use el Asistente.
3. **Todo a la vista, en tres columnas:**
   - **Quién va:** una tarjeta por persona con lo que toca, cómo se escucha y si dirige. Se agrega gente ahí mismo.
   - **Escenario, al centro y grande:** el stage plot que se arrastra ahí mismo, con el conteo de canales y mezclas debajo.
   - **Sonido, El día y Viaje:** tarjetas con su resumen en una línea. Al tocar una, se abre en su lugar con todos sus campos.
   - En celular, todo en una columna en ese mismo orden, y el Asistente como botón fijo abajo.
4. **El Asistente:** una ventana encima de la pantalla, con una pregunta a la vez estilo formulario.
   - Usa las mismas preguntas que la maqueta de D-089: las indispensables no se saltan, lo que no aplica se salta solo y termina en la revisión antes de emitir.
   - Lo que contesta se ve lleno en la pantalla al cerrar.
   - Se puede abrir y cerrar cuando sea, y retoma donde se quedó.

## Respaldo
- **Ridermaker:** el lienzo grande es el centro de la pantalla (`analisis-ridermaker.md`).
- **Shopify, Squarespace y Stripe:** la pantalla de trabajo es una sola, y la guía es una lista de "lo que falta" más un asistente que se abre encima, sin cambiar de modo.
- **TurboTax:** la entrevista paso a paso llena los mismos formularios que se ven a mano.
- **Nielsen Norman Group** (en `investigacion-ux.md`): los modos esconden cosas; es mejor una sola pantalla con ayuda a la mano.

## Decisiones que son de Memo
1. **¿Dónde se ve el documento?**
   - Recomendación: con "Ver el rider", que abre las dos hojas encima, como el Asistente, para dejarle el espacio a la gente y al escenario.
   - La línea "Le falta" y las tarjetas ya dicen el estado.
2. **¿Qué pasa con "Básico / Técnico completo"?**
   - Recomendación: quitarlo por completo. El rider imprime lo que se llenó: si escribiste modelos de micrófono, salen; si no, sale lo genérico.
3. **En un evento nuevo, ¿se abre solo el Asistente?**
   - Recomendación: no se abre solo. Aparece una invitación arriba: "¿Te ayudo a llenarlo? Son unas preguntas".
