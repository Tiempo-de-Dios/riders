# Sencillo más sencillo, Pro más pro

Fecha: 2026-11-26. Pedido de Memo: "que el modo sencillo sea realmente más sencillo y que el modo pro sea realmente más pro, y con menos fricciones para el usuario", revisando qué tenían los documentos de salida de Live Planner que a Riders todavía le faltan.

**Estado: Memo no la aprobó (2026-11-26).** Pidió investigar más a fondo y replantear la experiencia; ver `investigacion-ux.md`. La lista de lo que falta de Live Planner sigue siendo válida.

## Qué se revisó

- **Salidas de Live Planner, evento Rise Up Mérida 2026:** rider (5 páginas), carta al organizador (3 páginas), input list y output list.
- **Documentos internos de Live Planner, evento Pentecostés 2026:** plan de frecuencias y notas de advance.
- **Riders hoy:** qué cambia de verdad entre Sencillo y Pro.

## Cómo están los modos hoy

La diferencia es muy chica. En Pro solo aparecen:
- en el roster: micrófono preferido, alternativas y 48V por canal;
- en Equipo: texto del PA, opciones de consola y backline;
- en el documento: esas mismas columnas y el mínimo del stagebox.

Todo lo demás es idéntico en los dos modos. Por eso:
- **Sencillo no es sencillo:** quien no sabe de audio igual ve renglones de canal (mono o estéreo, tipo de canal), seis pestañas, opciones avanzadas y el editor completo del stage plot.
- **Pro no es tan pro:** le faltan varias secciones que tus riders de Live Planner sí llevaban.

## Qué tenían las salidas de Live Planner que Riders no tiene

### En el rider
1. **Condición previa destacada**, arriba de todo y en negritas: el sistema montado antes de que llegue la banda. Riders la tiene como cláusula, pero sale al final y sin destacar.
2. **Identidad del evento en tabla:** fechas de inicio y fin (varios días), modo de producción en una frase, y dos contactos (técnico de audio y logística). Riders tiene una sola fecha y un solo contacto del día.
3. **Resumen técnico por tipo y modelo:**
   - vocales inalámbricas "6 · Shure Beta 58", cableadas, talkbacks y cajas directas;
   - in-ear: transmisores, bodypacks y **spares**;
   - coordinación RF: slots totales y **spare**;
   - bases y stands por tipo (de micrófono, de piano, de guitarra, mesas).
   Riders da los totales y la lista por canal, pero no este resumen ni los spares.
4. **Posición de FOH:** tabla (posición, distancia, visibilidad, espacio, eléctrico) y un diagrama. Riders lo tiene solo como texto de cláusula.
5. **Perfil sonoro (SPL):** modo (Concierto, Congreso, Retiro, Adoración) con nivel objetivo en FOH y en escenario. En Riders es texto libre.
6. **Tiempo técnico mínimo:** "necesitamos 5 horas previas". Riders no lo tiene.
7. **Particularidades del evento** como lista de puntos. En Riders caben en Notas, sin estructura.

### En la carta al organizador
Es un documento aparte, sin tecnicismos, para quien organiza. Riders casi no lo cubre:
8. **Comitiva que viaja:** cuántas personas, incluidos técnicos que no están en el roster.
9. **Hospedaje:** cuartos y acomodo.
10. **Alimentos:** comidas por día y restricciones.
11. **Green room:** si se requiere y qué lleva.
12. **Transporte:** aéreo (quién lo cubre, boletos, notas), terrestre (traslados) y equipaje de instrumentos no negociable.
13. **Necesidades de viaje por músico:** tabla con el equipaje de cada quien. Riders ya tiene los pedidos de viaje por persona; falta mostrarlos como tabla.
14. **Pendientes:** responsable, qué y fecha.

### Documentos internos y formatos
15. **Hoja de advance:** una tabla "lo que pide el rider / lo que se observó" para llenar al llegar al lugar.
16. **Excel** del input list y del output list. Los ingenieros lo piden.
17. **Plan de frecuencias RF:** ya dijiste que no hace falta (D-062).

## Propuesta para Sencillo

**Meta:** que alguien que no sabe de audio saque su rider en tres minutos.

- **S1. Roster sin canales.** Una persona es su nombre, lo que hace y su forma de hacerlo, en palabras ("Guitarra acústica · se conecta con cable"). Los canales se calculan solos y no se ven ni se editan.
- **S2. Evento en tres pasos** en lugar de seis pestañas:
  1. **Evento:** nombre, fecha, lugar, contacto y, si quieres, horarios.
  2. **Quién va:** casillas, y una sola pregunta de cómo se escuchan todos.
  3. **Sonido:** una sola pregunta ("el lugar pone todo", "nosotros llevamos todo" o "por partes").
  El stage plot se arma solo y sale en el documento; "Ajustar el escenario" queda como opción.
- **S3. Sin opciones avanzadas:** ni cláusulas, ni medidas del escenario, ni monitoreo "cada quien", ni salidas extra.
- **S4. Documento en lenguaje claro,** pensado para el organizador:
  - "Qué necesitamos" con cantidades en palabras (5 micrófonos con base, 3 cajas directas, 4 contactos de luz, escenario de 6 × 4 m);
  - un glosario corto de los términos que aparezcan ("caja directa: …");
  - al final, "Para el técnico de sonido": la lista de canales y el stage plot.

## Propuesta para Pro

**Meta:** un rider de gira como los de Live Planner, sin perder lo que Riders ya calcula.

- **P1. Encabezado completo:** condición previa destacada arriba, fechas de inicio y fin, dos contactos y el modo de producción en una frase.
- **P2. Resumen técnico calculado:** microfonía por modelo, cajas directas, in-ear, RF y stands, con spares que tú eliges.
- **P3. Campos con estructura:** perfil SPL (modo y niveles), tiempo técnico mínimo, particularidades como lista y pendientes con responsable y fecha.
- **P4. Posición de FOH** con su tabla y un diagrama sencillo.
- **P5. Parte para el organizador** (la carta): comitiva, hospedaje, alimentos, green room, transporte y equipaje por persona.
  - Tú decidiste "un solo documento por rider". Por eso la propongo como una sección del mismo documento que también se puede imprimir sola.
- **P6. Salidas nuevas:**
  - imprimir por destinatario: todo, para el técnico o para el organizador;
  - input list y output list en Excel;
  - hoja de advance para llenar en el lugar.

## Menos fricción, en los dos modos

- **F1. Evento nuevo con lo de la última vez:** propone a los mismos que fueron al evento anterior y el mismo "quién pone qué".
- **F2. "Marcar a todos" y "a ninguno"** en Quién va.
- **F3. Agregar persona en un renglón:** nombre y qué hace, sin abrir el editor.
- **F4. Emitir e imprimir en un paso.**

## Orden sugerido

1. Sencillo (S1 a S4) y fricciones (F1 a F4): es lo que más gente va a usar.
2. Pro, encabezado y resumen (P1 a P3).
3. Pro, parte del organizador y salidas (P5 y P6).
4. Posición de FOH con diagrama (P4).
