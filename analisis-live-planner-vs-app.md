# Live Planner contra Riders: qué falta para no perder capacidad

**Fecha:** 2026-11-25 · **Estado:** análisis, no se implementó nada · **Pedido de Memo:** que la app pueda hacer todo lo que hacía Live Planner, sin complicarla.

**Fuentes revisadas:**
- Manifiesto de evento (`20-Events/_template.yaml`).
- Catálogos de Kayros: gear, VCAs, backline y necesidades por músico.
- Notas de estándares en `40-Equipment/`: PA, consolas, stagebox, IEM, eléctrico, backline, hospitalidad, flujo operativo, buses.
- Entregables reales de Rise Up Mérida 2026: rider, carta al organizador, input y output list, plan RF.

---

## Lo que Riders ya hace (igual o mejor que Live Planner)

- Roster con variantes por persona (batería acústica, electrónica u octapad; estéreo o mono). Live Planner lo tenía metido en el código de Kayros; Riders lo deja editar a cualquiera.
- **Quién pone qué**, por categoría. Es más fino que el *packed/unpacked* de Live Planner.
- Input list en orden fijo por familias, con micrófono preferido, alternativas y 48V.
- Output list con una mezcla de in-ear por persona, y salidas calculadas.
- Conteo automático de micrófonos, cajas directas, bases y contactos eléctricos.
- PA requerido y consolas aceptables (separadas o una sola), con modelos.
- Alcance, versión con fecha y "sustituye anteriores", horarios, hospitalidad básica y notas.
- Partir de un evento anterior, y avisos antes de emitir.
- **Stage plot.** Live Planner lo dejó pendiente y nunca lo terminó.

---

## Lo que Live Planner hacía y Riders todavía no

### 1. Detalle por canal (Pro)
El input list de Live Planner tenía 8 columnas: #, instrumento, micro/DI, **stand**, 48V, **insert HW**, **grupo/VCA** y **notas**. A Riders le faltan:
- **Base o stand por canal** (corta, con brazo, soporte de iPad…).
- **Notas por canal**. El modelo ya las tiene, pero no hay dónde escribirlas.
- **Insert de hardware** (ej. compresor analógico en el bombo).
- **Grupo / VCA** (VCA-DRUMS, VCA-VOX…).

### 2. Canales que no son de un músico
- **Talkback / comunicación**: CC de los MD, talkback de MON y talkbacks de FOH.
- **Program L/R**: el retorno del audio del evento a los in-ears.

### 3. Output list completo
Live Planner sacaba 30 salidas. Riders solo saca las mezclas de in-ear. Faltan:
- Main L/R, fills (sidefills, drum fill) y Program.
- **Mezclas spare** (invitados, traductores, voces extra).
- **Salidas físicas de colchón** (las "6 salidas adicionales" en el stagebox).

### 4. Requerimientos técnicos que Live Planner ponía en el rider
- **Condición previa obligatoria**: el sistema montado antes de que llegue la banda.
- **Stagebox**: protocolo y entradas/salidas mínimas. Las mínimas se pueden calcular.
- **Posición de FOH**: centrada, a cierta distancia, espacio mínimo y circuitos.
- **Perfil SPL**: modo (Concierto / Congreso / Retiro / Adoración) y nivel objetivo en FOH y en escenario.
- **Eléctrico**: tomas por isla, circuitos dedicados, tierra, fases separadas de iluminación y generador.
- **Crew mínimo del proveedor**, según el tamaño del evento.
- **Coordinación RF**: cuántos canales coordinar. Se puede calcular solo.
- **Superficie de escenario**: posiciones × m². Se puede calcular solo.
- **Tiempo técnico mínimo** ("necesitamos 5 horas antes del evento").

### 5. Backline rentado y pedidos especiales
- Kit de batería rentado con marcas aceptadas, hardware, platillos, tarima y shield.
- Instrumentos con especificación no negociable (ej. "piano 88 teclas con MIDI por USB").
- Pedidos sueltos por persona: soporte de iPad, mesa auxiliar, stand de bajo… Live Planner los tenía en `musician_needs.yaml`.

### 6. Logística para el organizador (la Carta)
- **Comitiva completa**, incluidos técnicos (FOH, MON, PM).
- **Hospedaje** (cuartos y acomodo), **alimentos** por día, restricciones y **green room**.
- **Transporte aéreo y terrestre**: quién lo cubre, número de boletos y traslados.
- **Equipaje por persona** (instrumentos documentados, carry-on).
- **Dos contactos**: técnico de audio y logística.
- **Eventos de varios días**: fecha de inicio y de fin.

### 7. Seguimiento
- **Pendientes**, con responsable, qué y fecha.
- **Particularidades del evento** como lista ("prioridad pastoral sobre técnica", "letras operadas por nosotros"…). Hoy caben en Notas, pero sin estructura.
- **Políticas**: grabación del show y fotografía (no flash en momentos contemplativos).

### 8. Formatos de salida
- **Excel** del input list y del output list. Los ingenieros los piden.
- **Word editable** del rider y de la carta.

### 9. Documentos internos (hoy excluidos por D-045)
- **Plan de frecuencias RF** por evento.
- **Patch físico** al stagebox.

---

## Cómo cubrirlo sin complicar la app

Casi todo cabe en **cinco mecanismos** y algunos campos sueltos, sin pantallas nuevas.

| # | Mecanismo | Qué cubre | Dónde vive | Modo |
|---|---|---|---|---|
| A | **Cuatro campos más por canal**: base, notas, insert y grupo/VCA | §1 | La fila del canal que ya existe en el roster | Solo Pro |
| B | **Dos tipos nuevos en "¿Qué hace?"**: Comunicación (talkback/MD) y Program | §2 | Los chips del roster | Los dos |
| C | **Pedidos extra**: renglones libres (cantidad + descripción + "no negociable"), por persona o por evento, de escenario o de viaje | §5 y equipaje de §6 | En la persona y en el evento | Los dos |
| D | **Cláusulas guardadas en el ministerio**: textos reutilizables que se encienden o apagan en cada evento | Condición previa, FOH, eléctrico, crew, SPL, grabación y foto, prioridad pastoral, particularidades (§4 y §7) | Página del ministerio y pestaña Equipo | Los dos |
| E | **Salidas extra y cálculos automáticos**: contadores de Main, fills, program, spare y colchón; más canales RF, superficie mínima y entradas/salidas mínimas del stagebox calculadas | §3 y parte de §4 | Pestaña Equipo | Pro |

**Campos sueltos:**
- fecha de fin (multi-día);
- segundo contacto (logística);
- tiempo técnico mínimo;
- hospitalidad y transporte en campos cortos en lugar de un solo texto;
- lista de pendientes.

**Exportar:** Excel del input y output list, y Word del rider.

**Lo que el mecanismo D le ahorra a la app:** todas tus políticas de Kayros (condición previa, eléctrico, FOH, crew, grabación) entran como cláusulas tuyas guardadas una vez. Así no hace falta un campo por cada política, y otro ministerio escribe las suyas.

---

## Decisiones que son de Memo

1. **Plan RF y patch físico** (§9). D-045 dejó fuera la coordinación RF y los archivos de consola en la v1. Live Planner sí sacaba el plan RF. ¿Se revisa D-045?
2. **¿Las cláusulas y los pedidos extra van también en Sencillo**, o solo en Pro?
3. **Orden para implementar.** Propuesta de Claudio, de más a menos impacto: A, E, C, D, logística y campos sueltos, pendientes y, al final, exportar.
