# Necesidades de cada músico: investigación y propuesta

Fecha: 2026-11-26. Pedido de Memo: "me gustaba que estuviera la opción de poder diseñar las opciones de input para cada uno de los integrantes… me gusta el hecho de poder implementar más a detalle las necesidades de cada músico, investiguemos un poco en eso antes de implementar".

**Estado:** lo básico (1 a 6) y los canales a la vista con presets (7) se implementaron el 2026-11-26 (D-079); el punto 3 (cómo se escucha normalmente) se quitó a pedido de Memo: va por evento (D-080). Falta lo de los puntos 8 a 11 y los canales reservados.

## Primero, una aclaración

El diseño de canales por integrante **no se quitó en el rediseño (D-078)**: sigue en Integrantes, dentro de cada forma de tocar, en "Detalle técnico". Ahí se editan nombre del canal, mono o estéreo, tipo de conexión, micrófono preferido, alternativas, 48V, base y notas.

El problema es que **quedó escondido**: plegado, sin título claro y sin decir cuántos canales tiene cada quien. La propuesta de abajo lo vuelve a poner a la vista, como parte central de la ficha de cada músico.

## Qué se revisó

1. **Live Planner:** las fichas de los 12 integrantes de Kayros, sus necesidades por músico (`musician_needs.yaml`), el catálogo de equipo por canal, los grupos VCA, el backline, los buses de monitores, el estándar de in-ear y el rider de Kayros v1 2026.
2. **Lo que guarda Riders hoy** por persona, forma de tocar y canal.
3. **Riders reales y guías:**
   - el rider de banda de CeCe Winans (gira de alabanza);
   - el rider de Aly Aleigha (alabanza);
   - el de Rancho Aparte;
   - la plantilla oficial de rider de Bogotá, en español;
   - guías de Soundbrenner y ProSoundWeb, y páginas de Shure sobre monitoreo personal en iglesias.
4. **Cómo lo capturan otras herramientas:** StageOn, LiveTechPack, BandHelper, PluggedIn, StagePlot Guru y Planning Center.

**Límites:** no se encontró ningún rider público de Hillsong, Bethel, Elevation o Maverick City; el único rider de gira de alabanza completo que se pudo leer fue el de CeCe Winans. Ridermaker y SaveYourBand no se pudieron revisar a fondo en esta parte.

## Lo que guardaba Live Planner por músico

Live Planner sabía de cada persona mucho más que Riders hoy:

- **Su rol en la banda,** no solo su instrumento:
  - Diego es director musical (MD) principal y Manu secundario;
  - cada uno tiene su micrófono de comunicación (talkback) que va **solo a los in-ears, nunca a la sala**.
- **Su micrófono:** Alf es la única voz con Beta 58 alámbrico; las demás, inalámbricos.
- **Suplencias:** Mani suple a Alf o a Edgar y usa sus mismos canales.
- **Canales reservados para gente que rota:** "Vox Extras", dos voces inalámbricas siempre disponibles aunque no se sepa quién canta.
- **Necesidades en su lugar,** por persona: base de micrófono o soporte de iPad, mesa auxiliar, stand de guitarra o de bajo, piano de 88 teclas, contacto eléctrico para la pedalera.
- **Equipaje de viaje,** por persona: instrumento documentado en estuche rígido, carry-on, objeto personal.
- **Por cada tipo de canal** (bombo dentro, tarola arriba, voz inalámbrica…):
  - micrófono preferido y alternativas;
  - tipo de base ("boom corto", "clamp", "sin stand, boundary dentro del bombo");
  - 48V;
  - y reglas duras ("Kick In siempre condensador", "las eléctricas salen por XLR del modelador, sin phantom").
- **Grupo de mezcla (VCA)** de cada canal: batería, percusión, bajo, guitarras, teclados, voces y comunicación.
- **Su mezcla de monitores,** con notas ("cuenta con talkback", "sustituible por Mani"), más una mezcla de reserva para invitados, letras y traductores.
- **Backline:** marcas, medidas de la batería, platillos, parches, herrajes y "no se acepta hardware dañado".

## Lo que guarda Riders hoy

| Por persona | Por forma de tocar | Por canal |
|---|---|---|
| Nombre, qué hace, invitado, pedidos extra | Nombre, canales, necesidades (de una lista fija), nota | Nombre, mono o estéreo, conexión, tipo, preferido, alternativas, 48V, base, notas, "solo a in-ear" |

**Lo que falta, comparado con Live Planner:**
- su rol (MD, talkback);
- suplencias;
- canales reservados;
- su monitoreo como dato de la persona;
- qué quiere oír en su mezcla;
- su equipaje;
- su backline;
- lo que lleva propio (micrófono, in-ears).

El monitoreo hoy solo se elige por evento.

## Lo que especifican los riders reales por músico

Ordenado por qué tan seguido aparece en los riders revisados y por las quejas que mencionan los sonidistas:

1. **Cómo se escucha:** in-ear, monitor de piso o nada. Todos los riders lo piden.
2. **In-ear propio o del lugar, inalámbrico o alámbrico.** CeCe Winans pide equipos alámbricos para algunos y uno de respaldo de cada uno.
3. **Número de mezcla,** y si es propia o compartida (Rancho Aparte tiene una tabla de mezclas por persona).
4. **Tipo de base** por micrófono: corta, con brazo, recta o de clip. Aly Aleigha pide "con brazo telescópico, para que libre la guitarra".
5. **Caja directa (DI)** y si es mono o estéreo; a veces activa o pasiva.
6. **Quién pone cada cosa,** por canal y por objeto. La plantilla de Bogotá tiene, en cada canal, "lo aporta el artista" y "se solicita a la producción".
7. **48V.**
8. **Micrófono preferido** y una alternativa fácil de conseguir.
9. **Contactos de corriente** y qué conectan (pedalera, teclado, laptop).
10. **Su posición:** frente, tarima de batería, tarima de percusión.
11. **Qué quiere oír en su mezcla** ("la voz líder en todas las mezclas").
12. **Silla o banco,** con o sin brazos.
13. **Atril,** con o sin luz.
14. **Bases de instrumento.**
15. **Banda del inalámbrico.**
16. **Click y guía, solo a in-ears.**
17. **Equipo de pistas:** salidas estéreo, respaldo, MIDI.
18. **Micrófono de comunicación del MD.**
19. **Backline:** modelo con alternativas y medidas.
20. **Tarima,** con medidas (por ejemplo 2.4 × 2.4 m para batería).
21. **Pantalla de letras o soporte de iPad.**
22. **Mezclador personal** (modelo y canales).
23. **Audífonos o baterías de repuesto.**
24. **Toallas y agua en su lugar.**
25. **Comidas, equipaje y camerino** por persona.

## Cómo lo capturan otras herramientas

- **Presets por instrumento que llenan los canales:** en StageOn eliges una batería "de 5 a 15 micrófonos" y la lista se arma sola. LiveTechPack tiene plantillas.
- **Varias formas por persona** (completa, acústica, electrónica): BandHelper y PluggedIn. Riders ya lo tiene con las "formas de tocar".
- **Lo que viste la persona** ("worn gear", su in-ear, su micrófono) se liga a la persona y a sus canales (LiveTechPack).
- **Revisión antes de mandar,** que avisa "falta el dato de monitores" en lugar de obligar a llenarlo (LiveTechPack).
- **"Quién lo pone",** marcado en cada canal y en cada objeto (plantilla de Bogotá).
- **Que cada músico llene lo suyo con un link:** **ninguna herramienta revisada lo hace.** Sería algo propio de Riders; necesita cuentas o links públicos, que todavía no existen.

## Propuesta: la ficha de cada integrante

Una ficha por persona, con lo que se repite en cada evento. Se llena una vez y cada rider la toma sola. Va **en dos niveles en la misma pantalla**, como en D-078.

### Lo básico (a la vista)
1. **Nombre y qué hace.** Como hoy.
2. **Cómo lo hace:** sus formas de tocar, en palabras. Como hoy.
3. **Cómo se escucha normalmente:** in-ear o monitor de piso, y si **lleva su propio in-ear**. Se vuelve el valor de cada evento, que se puede cambiar.
4. **Lo que lleva propio:** su micrófono, su in-ear, su caja directa, su pedalera. Lo que lleva no se le pide al lugar.
5. **Lo que necesita en su lugar,** con fichas para tocar y quitar:
   - base de micrófono, soporte de iPad, silla o banco, atril, mesa, base de guitarra o teclado, contactos;
   - con cantidad, y un "otro" libre.
6. **Su rol, si tiene:** dirige la banda (MD), o suple a alguien.

### El detalle técnico (a un clic, y bien a la vista)
7. **Sus canales, por forma de tocar,** como tabla editable con su número de canales en el título:
   - nombre, mono o estéreo, conexión, micrófono preferido, alternativas, 48V, base y notas;
   - **"quién lo pone"** en cada canal;
   - **presets para empezar:** batería de 5, 7, 9 o 12 micrófonos; teclado mono o estéreo, con o sin sintetizador; guitarra eléctrica por amplificador microfoneado o por modelador.
8. **Su mezcla de monitores:**
   - estéreo o mono;
   - inalámbrico o alámbrico;
   - **qué quiere oír** (por ejemplo "click y guía", "mi voz arriba", "la voz líder");
   - mezclador personal, si usa.
9. **Comunicación:** micrófono de talkback que va solo a in-ears (para el MD).
10. **Backline que pide al lugar** cuando no lleva el suyo: modelo preferido, alternativas y medidas.
11. **Equipaje de viaje:** lo que hoy son "pedidos de viaje", más claro.

### Lo que se agrega a nivel ministerio
- **Canales reservados** que no son de nadie fijo: voces extra para invitados, guitarra acústica extra. Lo que Live Planner llamaba "Vox Extras".
- **Grupos de mezcla (VCA)** que se llenan solos por familia, solo en "Técnico completo".

### Cómo se vería en el rider
- **Hoja para quien organiza:** una tabla "Por persona": quién, qué hace, qué necesita en su lugar y qué lleva propio.
- **Hoja técnica:**
  - la lista de canales con "quién lo pone";
  - las mezclas con "qué quiere oír";
  - y, en "Técnico completo", el backline y los grupos VCA.
- **Revisión antes de mandar:** avisos como "Gabo canta y no tiene base de micrófono" o "Diego usa in-ear y no dice qué quiere oír", sin obligar a llenarlos.

### Para después
- **Que cada músico llene su ficha con un link,** y el coordinador la revise antes de que cuente. Ninguna herramienta lo hace, pero necesita cuentas o links públicos, que aún no existen.

## Decisiones que son de Memo

1. **¿La ficha completa, o por partes?** Recomendación: primero lo básico (1 a 6) y los canales a la vista con presets (7), porque es lo que más se usa y lo que pediste. Después monitoreo, comunicación, backline y equipaje (8 a 11).
2. **El monitoreo:** ¿se guarda en la persona como valor normal y cada evento lo puede cambiar? Recomendación: sí. Hoy se elige de cero en cada evento.
3. **"Quién lo pone" por canal:** ¿se agrega aunque ya existe "quién pone qué" por categoría en el evento? Recomendación: sí, como excepción ("este micrófono lo llevamos nosotros aunque el lugar ponga los demás"), y que el documento lo respete.
4. **Canales reservados (voces extra):** ¿en el ministerio o como una persona más sin nombre? Recomendación: en el ministerio, con un número ("2 voces extra inalámbricas"), y que entren en cada evento si las marcas.

## Fuentes

**Live Planner** (en `importado-de-claude/Claude/Projects/Live Planner/`):
- `10-Bands/Kayros-Members/` (las 12 fichas)
- `30-Build/catalogs/kayros/musician_needs.yaml`
- `30-Build/catalogs/kayros/gear_catalog.yaml`
- `30-Build/catalogs/kayros/vcas.yaml`
- `30-Build/catalogs/kayros/backline.yaml`
- `40-Equipment/Buses y Mezclas — Kayros.md`
- `40-Equipment/Sistema IEM — Estándar Kayros.md`
- `99-Meta/Assets/Kayros-Rider-v1-2026.pdf`

**Riders y guías:**
- CeCe Winans, rider de banda: https://uca.edu/procurement/files/2023/04/RFP-UCA-23-032-R-CeCe-Winans_Band-Rider-Attachment2.pdf
- Aly Aleigha, rider de alabanza: https://docs.google.com/document/d/e/2PACX-1vQiSxb5xGJfHrLvRsHev3PD4XFuWjjkAFegk0OZUPMlVdN30qVM2FpFYVqAECPVfoWRI6UBArCebZXv/pub
- Rancho Aparte: https://www.midatlanticarts.org/wp-content/uploads/2023/12/Rancho-Aparte-Tech-Rider_INGLES_.pdf
- Plantilla de rider de Bogotá: https://invitaciones.scrd.gov.co/StoragePublico/Anexos/c7185ae2-54dc-4867-ae9a-7b22b5838624.pdf
- Soundbrenner: https://www.soundbrenner.com/blogs/articles/make-one-page-stage-plot-input-list-before-soundcheck
- ProSoundWeb: https://www.prosoundweb.com/simple-yet-vital-best-practices-in-developing-input-lists-and-stage-plots/3/ · https://www.prosoundweb.com/letting-it-ride/
- Shure, monitoreo personal en iglesias: https://shure.com/en-us/insights/personal-monitoring-for-your-church · https://www.shure.com/en-us/insights/an-introduction-to-in-ear-monitoring
- MultiTracks, respaldo de pistas: https://helpcenter.multitracks.com/en/articles/5413358-how-to-playback-redundancy

**Herramientas:**
- StageOn: https://stageon.app
- LiveTechPack: https://apps.apple.com/be/app/livetechpack-stage-plot/id6780525066
- BandHelper: https://www.bandhelper.com/tutorials/building_stage_plots.html
- PluggedIn: https://www.producthunt.com/products/pluggedin
- StagePlot Guru: https://apps.apple.com/us/app/stageplot-guru/id843432883
- Planning Center: https://help.planningcenter.com/en/introduction-for-schedulers.html
