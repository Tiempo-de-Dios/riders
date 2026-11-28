# Investigación de experiencia de uso y propuesta de rediseño

Fecha: 2026-11-26. Pedido de Memo: "una investigación más a fondo y, si es necesario, un rediseño de la experiencia de usuario… puntos investigados y comparados con otras apps, para que la nuestra se sienta como algo pensado, investigado y diseñado".

**Estado: las siete reglas se implementaron el 2026-11-26 (D-078).** Falta la prueba con usuarios. Reemplaza a `propuesta-modos.md`, que Memo no aprobó.

## Resumen

- **El problema de fondo:** la app está organizada como su base de datos (Roster, Eventos, pestañas de Datos a Documento), no como el trabajo de quien la usa, que es "decirle al lugar qué necesitamos para el sábado". El documento, que es lo único que le importa, aparece al final.
- **Nuestra ventaja sigue siendo única:** ninguna de las herramientas de riders revisadas parte de un roster de personas; todas parten de un lienzo en blanco con objetos. Solo StageOn se acerca, importando gente de Planning Center.
- **La recomendación:** conservar el motor (roster, cálculo, armado del plot, versiones) y rediseñar la experiencia alrededor de siete reglas respaldadas por la investigación. La principal: el documento siempre a la vista, desde el primer minuto.
- **Antes de programar:** hacer un prototipo navegable del nuevo recorrido y probarlo con tres a cinco músicos.

## Qué se investigó y con qué límites

1. **Recorrido de primer uso de Riders,** hecho de verdad en un espacio aislado: un dúo (voz y guitarra) en modo Sencillo.
2. **Diez herramientas de riders y stage plots,** por cómo se usan, no por sus funciones. Ridermaker, TecRider, SaveYourBand, miked.live y Stage-Plan se abrieron y se observaron; StageOn y STAGEPLOTTR piden registro y solo se leyeron sus páginas.
3. **Productos vecinos:** planeación de equipos de alabanza (Planning Center, WorshipTools, Elvanto), giras (Master Tour, Prism, Artist Growth, Daysheets) y constructores guiados de documentos (TurboTax, Typeform, Resume.io, Zety, Invoice Simple, Canva, Lemonade).
4. **Investigación publicada de experiencia de usuario:** Nielsen Norman Group, el sistema de diseño del gobierno británico (GOV.UK) y Baymard.
5. **Lo que quieren quienes leen un rider:** sonidistas (ProSoundWeb, Soundbrenner) y anfitriones de iglesia (Motion Worship, Church Production).

**Límites que hay que tener presentes:**
- Reddit y varios foros de sonidistas bloquearon el acceso. La voz de usuarios reales es poca y viene sobre todo de reseñas de apps de iPhone.
- Varias páginas solo se pudieron leer por su resumen en buscadores; están marcadas en las fuentes.
- No hay un estudio riguroso que compare "vista previa al lado" contra "vista previa en otra pestaña". Esa regla se apoya en principios, no en una medición.
- Las fuentes sobre lo que quieren los sonidistas son opinión de la prensa del gremio, aunque coinciden entre sí.
- Esta investigación no sustituye probar con usuarios reales. Por eso se propone hacerlo.

## Lo que pasó en el recorrido de primer uso

Hacer el primer rider de un dúo tomó **unas 16 acciones en 4 pantallas**, y esto fue lo que se encontró:

1. **Pide antes de dar.** La primera pantalla pide nombre y contacto del ministerio sin mostrar cómo se ve un rider. También enseña "Descargar respaldo" cuando no hay nada que respaldar.
2. **El resultado no se ve hasta el final.** El documento vive en la sexta pestaña.
3. **El primer documento sale vacío de lo importante.** Dice "Lo que pedimos al lugar: nada técnico", porque la app supone que el ministerio lleva todo. Para un dúo que va a una parroquia, es al revés.
4. **Cambiar eso exige saber de audio:** cinco interruptores con "PA", "Consola", "Cajas directas" y "Backline".
5. **Sencillo enseña el detalle de Pro.** Una persona con voz y guitarra abre 12 campos: nombre de la "forma", "mono o estéreo" y una lista de 15 tipos de conexión.
6. **Nadie va por defecto.** En un dúo hay que marcar a los dos.
7. **El documento de Sencillo habla en jerga:** "Input list", "Output list", "Stage plot", y secciones vacías con una raya.
8. **El interruptor Sencillo / Pro no explica qué cambia,** y cambia poco.

## Lo que hacen los demás

### Herramientas de riders y stage plots
- **Entras directo a trabajar.** En Ridermaker, TecRider, SaveYourBand, miked.live y Stage-Plan la primera pantalla es el editor, sin cuenta. La cuenta se pide para guardar o compartir.
- **Casi nadie empieza en blanco.** Ofrecen plantillas por tipo de grupo, kits de batería ya armados, un plot de ejemplo o un PDF de muestra. SaveYourBand arma el rider a partir de un texto o una foto.
- **Una sola fuente.** En StageOn, LiveTechPack y Stage-Plan la lista de canales sale de lo que pones en el escenario. En Ridermaker y TecRider se escriben por separado, y ahí nace la queja número uno de los sonidistas: el plot y la lista no coinciden.
- **Link vivo y PDF.** El link siempre muestra la última versión y quien lo abre no necesita cuenta.
- **Lo que la gente critica:**
  - mover y girar cosas chicas en el lienzo es latoso;
  - los PDF salen borrosos o descentrados;
  - lo esencial está detrás de un pago;
  - una app que muestra "entradas" en lugar de instrumentos confunde a los músicos.
- **Lo que ninguna hace:** partir de las personas. Todas parten de objetos sobre un lienzo.

### Planeación de equipos de alabanza
- **Tres capas:** persona, lo que hace, y quién va a este servicio. A la gente se le da de alta una vez; cada servicio es solo elegirla (Planning Center, WorshipTools, Elvanto).
- **Un servicio nuevo nunca empieza vacío:** se crea desde una plantilla o copiando el anterior, en un diálogo corto (Planning Center, WorshipTools).
- **Las plantillas no pisan nada:** aplicar una solo agrega, y editarla no cambia servicios pasados (Planning Center, Artist Growth, Daysheets).
- **El plano del escenario de Planning Center** se arma con la gente programada para ese día y sale como PDF.

### Herramientas de gira
- **Una sola base de datos, varios documentos según quién lee** (Daysheets, Prism): lo que no lleva etiqueta le sale a todos; lo etiquetado, solo a su grupo.

### Constructores guiados de documentos
- **El documento se ve mientras lo llenas:** formulario a la izquierda y vista previa a la derecha (Resume.io); en Invoice Simple la primera pantalla ya es la factura editable.
- **Pocas preguntas claras al inicio que configuran todo lo demás** (TurboTax, Zety, Lemonade).
- **Una pregunta por pantalla para quien es nuevo.** Un producto de Intuit reportó que eso subió cuántos terminan.
- **La ayuda está junto a la pregunta y se abre con un clic** ("por qué te lo preguntamos"), no en un tutorial al inicio.
- **Lo avanzado son secciones opcionales al final,** no otro modo.

## Lo que dice la investigación publicada

- **Paso a paso o una sola página.** El paso a paso sirve a novatos y a tareas poco frecuentes; a quien ya sabe, le estorba. Conviene dar las dos rutas (Nielsen Norman Group). GOV.UK recomienda empezar con una cosa por pantalla y juntar solo si las pruebas lo piden.
- **Barras de avance.** GOV.UK encontró que la gente casi no las mira; lo que importa es que cada pregunta sea fácil.
- **Modos.** Un modo es cuando lo mismo se comporta distinto según un interruptor. Sus riesgos: no saber en cuál estás y no descubrir lo que solo existe en el otro (Nielsen Norman Group). La alternativa es mostrar lo básico y dejar lo avanzado a un clic, con dos niveles como máximo.
- **Empezar con menos ayuda a aprender.** En los estudios de "rueditas de entrenamiento", los novatos con una interfaz reducida fueron 21 a 26 % más rápidos y después usaron mejor lo avanzado.
- **Valores por defecto.** La gente rara vez los cambia, así que el valor por defecto es, en la práctica, la decisión (Nielsen Norman Group).
- **Tutoriales al inicio.** No mejoran el desempeño; la gente se los salta.
- **Menos campos pesa más que menos pasos** (Baymard).
- **Reconocer es más fácil que recordar:** elegir de una lista en lugar de escribir.
- **Lo indispensable no va en globos de ayuda:** no se descubren y no existen en el celular.
- **Guardado automático con un "Guardado" visible,** y deshacer en lugar de pedir confirmación, salvo en lo irreversible.
- **Pestañas:** sirven para vistas independientes, no para cosas que hay que comparar entre sí.

## Lo que quieren quienes leen el rider

**Sonidistas:**
- que el plot y la lista coincidan;
- fecha y versión visibles, con aviso de que sustituye a las anteriores;
- el contacto en cada página;
- el stage plot primero, simple, con monitores y tomas de corriente, y diciendo desde dónde se mira;
- la lista en tabla, en orden estándar (batería primero, voces al final);
- pedir un nivel de calidad y dar alternativas, no marcas rígidas;
- la hospitalidad fuera de la parte técnica.
- **No se ponen de acuerdo** en si todo va en una hoja o en documentos separados. Para grupos chicos y equipos de alabanza, una hoja basta.

**Anfitriones sin formación técnica:**
- recibirlo con tiempo y tener un solo contacto;
- horarios claros: llegada, prueba de sonido, inicio, duración y salida;
- preguntas en palabras sencillas: cuántos cantan, cuántos instrumentos, bocinas de piso o audífonos.

## Diagnóstico: por qué no se siente intuitiva

1. **Sigue la forma de los datos, no la del trabajo.** Quien llega quiere un documento para un evento; la app le pide primero construir un roster.
2. **Esconde su mejor parte.** Lo que la hace distinta (todo se calcula solo y nada se contradice) no se ve hasta la última pestaña.
3. **Sus valores por defecto juegan en contra.** "Nosotros llevamos todo" y "nadie va" obligan a corregir justo lo más frecuente.
4. **Sencillo y Pro son un modo que casi no cambia nada.** El usuario paga el costo de elegir sin recibir una experiencia distinta.
5. **Habla el idioma del sonidista** incluso con quien no lo es.
6. **Compite contra WhatsApp** (hallazgo de la Fase 1), y hoy no es más fácil que mandar un mensaje.

## Las siete reglas para el rediseño

Cada regla dice en qué se apoya. "Fuerte" es evidencia publicada y consistente; "media" es práctica común de productos líderes; "por principio" es razonamiento sin medición directa.

1. **El rider siempre a la vista.** Se va llenando junto a lo que contestas, desde el primer minuto.
   Apoyo: Resume.io, Invoice Simple, TurboTax; regla de pestañas de Nielsen Norman Group. Evidencia por principio.
2. **Nunca en blanco.**
   - La primera vez se parte de un ejemplo según el tipo de grupo (solista, dúo o trío, banda).
   - Cada evento nuevo parte del anterior.
   Apoyo: Planning Center, WorshipTools, plantillas de las apps de riders; poder de los valores por defecto. Evidencia media.
3. **Tres preguntas claras que arman casi todo:** quién va, quién pone el sonido y cómo se escuchan en el escenario. Con las respuestas más comunes ya elegidas.
   Apoyo: TurboTax, Zety, Lemonade; GOV.UK. Evidencia media.
4. **De la mano la primera vez; una sola página editable después.**
   Apoyo: Nielsen Norman Group sobre asistentes paso a paso. Evidencia fuerte.
5. **Sin modo global: dos niveles en la misma pantalla.** Lo básico a la vista y "detalle técnico" a un clic en cada sección.
   Apoyo: Nielsen Norman Group sobre modos y sobre mostrar lo avanzado después; estudios de "rueditas de entrenamiento". Evidencia fuerte.
6. **Idioma de músico, con el término del sonidista al lado y a la vista.** Por ejemplo: "Se conecta con cable (caja directa)".
   Apoyo: Nielsen Norman Group sobre lenguaje claro y globos de ayuda. Evidencia fuerte.
7. **Una sola fuente, una hoja por lector.** La hoja del anfitrión en palabras sencillas (horarios, contacto, corriente, espacio, hospitalidad) y la hoja técnica (plot y lista), con fecha, versión y contacto en cada una.
   Apoyo: Daysheets, Prism; ProSoundWeb; Motion Worship. Evidencia media; los sonidistas no coinciden en el formato, así que se ofrecen juntas y separadas.

## Cómo se vería

### Primer uso: del cero al rider en unos dos minutos
1. **"¿Cómo es tu grupo?"** Solista, dúo o trío, banda, o "empiezo de cero". La app pone personas de ejemplo que solo renombras y ajustas con fichas ("canta", "guitarra acústica").
2. **"¿Para qué evento?"** Nombre y fecha.
3. **"¿Quién pone el sonido?"** "El lugar pone todo" (ya elegido), "nosotros llevamos todo" o "parte y parte".
4. **"¿Cómo se escuchan en el escenario?"** Bocinas de piso, audífonos propios, audífonos del lugar o sin monitor.

Desde la primera respuesta, el rider se va formando al lado. No se pide cuenta ni nombre del ministerio hasta que quieras guardar o compartir.

### Uso de siempre: la pantalla del rider
- **Izquierda:** cuatro secciones plegables: Quién va, Sonido, Día del evento y Escenario.
- **Derecha:** el documento, actualizándose solo.
- **Arriba:** "Guardado", "Emitir versión" y "Compartir".
- **En el celular:** un botón para alternar entre "Editar" y "Ver el rider".
- **Evento nuevo:** un diálogo corto que propone "igual que la última vez".

### Las personas
- Lo básico: nombre, qué hace y cómo lo hace, en palabras.
- A un clic, "Detalle técnico": canales, micrófono preferido, alternativas, 48V, base y notas.

### Sencillo y Pro
- Dejan de ser un interruptor que cambia toda la app.
- Pasan a ser **el nivel de detalle del rider:** "Básico" (pedidos genéricos que no fallan) o "Técnico completo" (modelos, alternativas, salidas, cláusulas).
- Así se conserva tu idea de dos niveles sin intermedio, y nadie se pierde entre modos.

### El documento
- **Hoja 1, para quien organiza:** qué necesitamos en palabras y cantidades, horarios, contacto, espacio y corriente.
- **Hoja 2, para quien opera el sonido:** stage plot primero (con "el público está abajo") y la lista de canales en tabla.
- Fecha, versión y contacto en las dos.
- En "Técnico completo" se suman las secciones de Live Planner que faltan; están listadas en `propuesta-modos.md`.

### Lo que se conserva tal cual
Roster con formas de tocar, cálculo de canales y pedidos, escenario mínimo, armado automático del plot, versiones con aviso de cambios, avisos antes de emitir y el editor del stage plot (como "Ajustar el escenario").

## Decisiones que son de Memo

1. **Modos.** Recomendación: dos niveles de detalle del rider en una sola pantalla, en lugar del interruptor global. Cambia D-024 y D-022 en la forma, no en el fondo.
2. **Documento.** Recomendación: un solo rider con dos hojas (anfitrión y técnico), que se pueden mandar juntas o separadas. Mantiene D-038 ("un solo documento") y le agrega orden.
3. **Primer uso sin pedir datos.** Recomendación: entrar directo al recorrido y pedir el nombre del ministerio al guardar. Cambia D-061.
4. **Palabras.** "Roster", "Input list", "Stage plot": decidir cuáles se quedan en el nivel básico. Conviene probarlo con usuarios.

## Cómo comprobarlo antes de programar

1. **Prototipo navegable** del primer uso y de la pantalla del rider, sin tocar la app actual.
2. **Prueba con tres a cinco músicos** que no conozcan la app. Tres tareas:
   - hacer el rider de su grupo para "el retiro del sábado";
   - cambiar a que el lugar solo ponga las bocinas;
   - mandarlo.
3. **Qué se mide:**
   - si llegan al primer rider en menos de tres minutos sin ayuda;
   - en qué palabras se detienen;
   - si entienden qué le están pidiendo al lugar.
4. Con lo que salga se ajusta el diseño y entonces se programa.

## Fuentes

Marcas: (O) se abrió y se observó; (L) se leyó la página; (R) solo resumen de buscador; (T) fuente de terceros.

**Herramientas de riders**
- Ridermaker (O): https://ridermaker.com · https://ridermaker.com/help/pdf-layouts · https://ridermaker.com/help/share-rider
- TecRider (O): https://tecrider.com · https://tecrider.com/stage-plot-input-list
- StageOn (L): https://stageon.app · https://stageon.app/pricing
- SaveYourBand (O): https://saveyourband.com/crea-tu-rider/
- miked.live (O): https://miked.live · https://miked.live/stageplot
- STAGEPLOTTR (L): https://stageplottr.com
- StagePlot Guru (L, reseñas): https://apps.apple.com/us/app/stageplot-guru/id843432883
- BandHelper y Stage Plot Maker (L, reseñas): https://www.bandhelper.com/tutorials/building_stage_plots.html · https://apps.apple.com/us/app/stage-plot-maker/id903691661
- Stage-Plan (O): https://stage-plan.com
- LiveTechPack (L): https://apps.apple.com/us/app/livetechpack-stage-plot/id6780525066

**Planeación de alabanza y giras**
- Planning Center (L): https://help.planningcenter.com/en/139399-create-or-copy-a-plan.html · https://help.planningcenter.com/en/142876-set-up-scheduling-templates.html · https://help.planningcenter.com/en/139419-create-stage-layouts.html · https://help.planningcenter.com/en/140130-create-or-edit-a-team.html
- WorshipTools (L): https://www.worshiptools.com/en-us/docs/88-scheduling-services · https://www.worshiptools.com/help/thread/4816711035387904
- Elvanto (R): https://help.elvanto.com/hc/en-us/articles/7481999981079
- Daysheets (L): https://www.daysheets.com/blog/how-to-create-personalized-day-sheets-for-every-group-on-tour · https://www.daysheets.com/docs/exporting-daysheets.md
- Prism (L y R): https://prism.fm/?p=2090
- Artist Growth (L): https://help.artistgrowth.com/en/event-schedule-templates-help-center
- Master Tour (L y T): https://www.eventric.com/master-tour/

**Constructores guiados**
- TurboTax (T): https://www.appcues.com/blog/how-turbotax-makes-a-dreadful-user-experience-a-delightful-one · https://goodux.appcues.com/blog/turbotaxs-task-wrap-up
- Intuit, una pregunta por pantalla (L): https://builtin.com/articles/user-flow-generative-design
- Resume.io (L): https://help.resume.io/en/articles/3785216
- Zety (T): https://resumegenius.com/reviews/zety-reviews
- Invoice Simple (L): https://app.invoicesimple.com/
- Lemonade (T): https://goodux.appcues.com/blog/lemonade-user-onboarding
- Typeform (R): https://typeform.com/help/what-is-logic-jump
- Canva (R): https://www.canva.com/help/use-templates/

**Investigación de experiencia de usuario**
- Asistentes paso a paso: https://www.nngroup.com/articles/wizards/
- Mostrar lo avanzado después: https://www.nngroup.com/articles/progressive-disclosure/
- Rueditas de entrenamiento: https://www.nngroup.com/articles/training-wheels-user-interface/
- Modos: https://www.nngroup.com/articles/modes/
- Valores por defecto: https://www.nngroup.com/articles/the-power-of-defaults/
- Pantallas vacías: https://www.nngroup.com/articles/empty-state-interface-design/
- Tutoriales al inicio: https://www.nngroup.com/articles/onboarding-tutorials/
- Pestañas: https://www.nngroup.com/articles/tabs-used-right/
- Lenguaje claro: https://www.nngroup.com/articles/plain-language-experts/
- Reconocer y recordar: https://www.nngroup.com/articles/recognition-and-recall/
- Globos de ayuda: https://www.nngroup.com/articles/tooltip-guidelines/
- Guardado automático: https://www.nngroup.com/articles/efficiency-vs-expectations/
- Confirmaciones: https://www.nngroup.com/articles/confirmation-dialog/
- GOV.UK, estructura de formularios: https://www.gov.uk/service-manual/design/form-structure
- GOV.UK, barras de avance: https://userresearch.blog.gov.uk/2015/08/13/no-more-accordions-how-to-choose-a-form-structure/
- GOV.UK, revisar respuestas: https://design-system.service.gov.uk/patterns/check-answers/
- Baymard, número de campos: https://baymard.com/blog/checkout-flow-average-form-fields

**Lo que quieren los lectores del rider**
- ProSoundWeb: https://www.prosoundweb.com/simple-yet-vital-best-practices-in-developing-input-lists-and-stage-plots/ · https://www.prosoundweb.com/hitting-a-chord-reader-responses-regarding-stage-plots-input-lists/ · https://www.prosoundweb.com/letting-it-ride/ · https://www.prosoundweb.com/how-to-maximize-the-effectiveness-of-the-technical-rider/
- Soundbrenner: https://www.soundbrenner.com/blogs/articles/make-one-page-stage-plot-input-list-before-soundcheck
- Motion Worship: https://www.motionworship.com/35838/blog/hosting-outside-bands-tips-for-smooth-and-successful-church-concert-production/
- Church Production: https://churchproduction.com/education/the-inside-scoop-on-live-event-planning
- Ticket Fairy: https://www.ticketfairy.com/blog/advancing-the-festival-show-pre-event-coordination-with-artists
