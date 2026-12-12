# App de Riders — Registro de decisiones

Cada decisión lleva número, fecha, qué se decidió y por qué. Si una decisión cambia, **no se borra**: se agrega una nueva que dice cuál reemplaza y por qué, y la vieja se marca como `Reemplazada por D-0XX`.

---

### D-001 · 2026-11-25 · Es una app web pública
- **Decisión:** app web para el público en general, ofrecida desde la página de Tiempo de Dios. También la usa TdD internamente.
- **Por qué:** Memo quiere que le sirva a todos, no solo a los artistas de TdD.

### D-002 · 2026-11-25 · Dos modos: Sencillo y Pro
- **Decisión:** un modo sencillo y útil para quien no es técnico, y un modo para proyectos técnicos y profesionales (como los que Memo arma en Live Planner).
- **Por qué:** el público va desde un coro parroquial hasta una banda con ingeniero propio.
- **Pendiente:** qué secciones van en cada modo se decide en la compuerta de la Fase 1.

### D-003 · 2026-11-25 · El rider sale de artista + roster del evento
- **Decisión:** cada artista tiene una plantilla base; cada evento define quién toca (roster) y de ahí se genera el rider de esa fecha.
- **Por qué:** en bandas reales la gente rota (ej. los guitarristas de Kayros), y eso cambia input list y mezclas de monitor.

### D-004 · 2026-11-25 · La v1 cubre las cuatro secciones
- **Decisión:** input list, stage plot, monitores y backline, hospitalidad y logística.
- **Por qué:** Memo las quiere todas. Se revisan una por una, paso a paso.

### D-005 · 2026-11-25 · Desde cero, lento y sin código
- **Decisión:** proyecto limpio, sin reutilizar código previo. Primero investigación y planeación; cero código hasta cerrar la Fase 7.
- **Por qué:** evitar revisiones y errores por empezar a construir sin tener claro qué.

### D-006 · 2026-11-25 · El tinte católico entra por capas
- **Decisión:** la app debe servir a ministerios de música católica, pero ese tinte se agrega poco a poco, con la dirección de Memo. Claudio no supone vocabulario ni necesidades.
- **Por qué:** pedido explícito de Memo: "no te atasques suponiendo cosas".

### D-007 · 2026-11-25 · Investigación a fondo antes de diseñar
- **Decisión:** la Fase 1 revisa riders reales del más sencillo al más profesional, más herramientas existentes y convenciones de la industria.
- **Por qué:** pedido explícito de Memo.

### D-008 · 2026-11-25 · Compuerta F0 cerrada
- **Decisión:** Memo aprueba el método, las 7 reglas y el orden de las fases (F0–F7). Arranca la Fase 1.
- **Por qué:** "Aprobado, sigue F1".

### D-009 · 2026-11-25 · Live Planner queda como herramienta interna; se parte de cero
- **Decisión:** Live Planner sirvió para uso interno, pero no es el punto de partida. La app se piensa desde cero, preguntándonos qué funciona de verdad.
- **Por qué:** Memo: "Live Planner me sirvió internamente, lo que quiero es empezar de cero a preguntarnos qué es lo que realmente funciona".

### D-010 · 2026-11-25 · La brújula del producto: memoria del ministerio + adaptación al evento
- **Decisión:** toda decisión se mide contra tres preguntas:
  1. ¿Le sirve a **cualquier ministerio**, no solo a Kayros o a TdD?
  2. ¿Es **sencillo** para un ministerio tener una **memoria** de lo que necesita (capturarlo una vez y no volver a empezar)?
  3. ¿Se **adapta** a distintos escenarios y eventos, con distintos tamaños y rosters?
- **Por qué:** palabras de Memo al cerrar el paso 1 de la Fase 1.

### D-011 · 2026-11-25 · El paso 5 se hace con la experiencia de Memo
- **Decisión:** cómo trabajan los ministerios reales se documenta con lo que Memo ha visto, una pregunta a la vez, en lugar de entrevistar ministerios externos por ahora.
- **Por qué:** Memo eligió "Con lo que tú has visto".
- **Nota:** el piloto con usuarios reales (después de la Fase 7) sigue en pie para validar.

### D-012 · 2026-11-25 · Quién pone qué se pregunta en cada evento, no se deduce
- **Decisión:** en cada evento la app pregunta qué equipo trae el ministerio y qué pone el lugar, como una opción explícita. No se infiere del tipo de evento (adoración, retiro, congreso, concierto). Si conviene ofrecer una sugerencia queda abierto (P-08).
- **Por qué:** Memo: "depende del evento muchísimo… quiero que esto sea algo que se pregunte y se tenga la opción, no quiero que necesariamente se deduzca por el tipo de evento".
- **Nota:** es la versión general del *packed/unpacked* de Live Planner, decidida pieza por pieza.

### D-013 · 2026-11-25 · La memoria del ministerio es su registro de músicos con variantes
- **Decisión:** el ministerio registra a sus músicos y, por cada uno, sus canales y sus **variantes** (ej. estéreo o mono; el baterista con octapad o con batería acústica). Esas preferencias y alternativas quedan guardadas en la memoria. Refina D-003: esta es la "plantilla del artista".
- **Por qué:** el roster rota bastante; guardar a cada músico con sus opciones evita volver a empezar en cada evento.
- **Pendiente (Fase 3):** cómo se marca cuál variante es la de costumbre, si la hay. No se supone.

### D-014 · 2026-11-25 · Cada evento = checklist + preguntas → documento generado
> **Parcialmente reemplazada por D-015:** el stage plot ya no se genera; se dibuja a mano. El input list y el output list siguen siendo generados.

- **Decisión:** por cada evento se llena una especie de checklist con preguntas (quién toca, qué variante usa cada uno, quién pone qué según D-012…). Con eso y la memoria del ministerio, la app **genera** el input list, el output list y el stage plot, en un documento profesional, sin fallas y efectivo.
- **Por qué:** visión de Memo. Además ataca el error número uno de la investigación (documentos que no cuadran): todo sale de una sola fuente y nada se escribe a mano dos veces.
- **Nota:** el **output list** entra explícitamente como entregable; no estaba como fila en la matriz de la Fase 1.

### D-015 · 2026-11-25 · El stage plot se dibuja a mano, con imágenes estandarizadas
- **Decisión:** el stage plot lo crea el usuario manualmente. Usa una biblioteca estandarizada de imágenes fáciles de entender, con cierto grado de realismo. El estilo y el nivel de realismo se definen poco a poco (Fases 4 y 5).
- **Reemplaza:** la parte de D-014 que decía que el stage plot se generaba.
- **Por qué:** decisión de Memo.
- **Pendiente:** P-09 (cómo se evita que el plot hecho a mano y el input list generado se contradigan).

### D-016 · 2026-11-25 · El checklist pregunta todo, sin ser tedioso
- **Decisión:** entre eventos "cambia todo", así que el checklist del evento pregunta todo lo necesario. Su diseño tiene que evitar que se vuelva tedioso.
- **Por qué:** Memo: "se tiene que preguntar todo (sin volverse tedioso)".

### D-017 · 2026-11-25 · Un evento guardado sirve de plantilla: "partir desde aquí"
- **Decisión:** los eventos quedan en la memoria de la página del ministerio. Cuando un evento nuevo tiene requerimientos parecidos a uno anterior, se puede **partir desde aquí**: se copia y solo se cambia lo distinto.
- **Por qué:** visión de Memo. También es la forma natural de cumplir D-016: si se parte de un evento parecido, hay mucho menos que contestar.

### D-018 · 2026-11-25 · Hospitalidad humilde: necesidades básicas, no rockstar
- **Decisión:** la hospitalidad cubre las necesidades básicas del ministerio, con un tono humilde y de servicio. Nada de pedidos de estrella.
- **Por qué:** Memo: "no es un tema de rockstar y tiene que ser humilde ya que hablamos de un servicio religioso". Coincide con su "profesionales pero humildes" de Live Planner y con lo que la investigación encontró en riders de worship.

### D-019 · 2026-11-25 · El usuario principal son los músicos evangelizadores
- **Decisión:** la app se diseña pensando en los **músicos evangelizadores** (bandas, solistas y ministerios que sirven en eventos). Los coros no son foco y no llevan funciones especiales.
- **Por qué:** Memo: "dudo mucho que enfocarnos en coros sirva de mucho, la mayoría que lo va a usar son músicos evangelizadores".
- **Afecta:** el caso de prueba 2 de la Fase 3 ("ministerio parroquial chico") se redefine con Memo al llegar ahí (P-05).

### D-020 · 2026-11-25 · Principio general: todo se elige, nada se deduce
- **Decisión:** lo que depende del caso (equipo, micrófonos, retornos, roles como el de director) se ofrece como opción para elegir. La app no lo infiere del tipo de evento ni del tipo de ministerio. Generaliza D-012.
- **Por qué:** Memo, varias veces: "todo se tiene que elegir, depende mucho".

### D-021 · 2026-11-25 · Cuentas: cada quien entra con la suya y el ministerio invita
- **Decisión:** toda persona que entra a la app tiene cuenta. Un ministerio puede usar un usuario compartido o tener miembros con cuenta propia, y se puede **invitar** a alguien a ser parte del ministerio.
- **Cierra:** P-06 (¿los usuarios necesitan cuenta? → sí). Los detalles técnicos (cómo se inicia sesión, permisos dentro del ministerio) quedan para la Fase 6.
- **Por qué:** decisión de Memo.

### D-022 · 2026-11-25 · Solo dos modos; el usuario sabe al nivel del modo que elige
- **Decisión:** se asume que quien llena un rider sabe al nivel del modo que eligió. Hay dos modos, **Sencillo** y **Pro**, y **no hay nivel intermedio**. Confirma y cierra D-002.
- **Por qué:** Memo: "partamos de la suposición que saben al nivel del tipo de rider que van a llenar… no creo que valga la pena el intermedio".

### D-023 · 2026-11-25 · Compuerta F1, bloque A (identidad del documento): aprobado
- **Decisión:** las cuatro secciones van desde el **Modo Sencillo** (y por lo tanto también en Pro):
  - Nombre del ministerio y contacto, incluido el contacto para el día del evento.
  - Versión, fecha y "sustituye a las anteriores": automático, el usuario no hace nada.
  - Descripción breve del ministerio: opcional.
  - Alcance (qué cubre el rider y qué no): con un texto propuesto que el usuario puede editar.
- **Por qué:** Memo aprobó la propuesta tal cual.
- **Nota posterior (D-024):** el contenido sigue en pie, pero la idea de "Sencillo = las mismas secciones con menos detalle" se descartó. Estas cuatro secciones se vuelven a confirmar cuando se defina qué contiene el documento de cada modo.

### D-024 · 2026-11-25 · Sencillo y Pro son dos propósitos distintos, no dos profundidades
- **Decisión:** los modos se definen por **propósito**, no repartiendo secciones de una matriz.
  - **Modo Sencillo:** cualquier persona puede **resolver fácilmente sus dudas sobre lo que necesita** y ponerlo en un documento de **necesidades básicas** para **las personas que organizan el evento** al que van.
  - **Modo Pro:** un **rider técnico completo, a nivel profesional**, con decisiones técnicas detalladas.
- **Reemplaza:** la forma de cerrar la compuerta de la Fase 1 (marcar cada fila de la matriz como Sencillo o Pro). La matriz se queda solo como insumo de la investigación.
- **Por qué:** Memo: "no me hace mucho sentido la división como la propones… alguien sencillo lo único que quiere es poder mandar unas necesidades básicas y en el pro tienes que mandar decisiones técnicas más detalladas".
- **Corrige una lectura de Claudio:** la investigación decía que "todos los riders comparten un núcleo y solo cambia la profundidad". Eso describe los riders que existen; no es como Memo quiere los modos de la app.

### D-025 · 2026-11-25 · Definición confirmada de los dos modos
- **Decisión:** Memo confirma la descripción de Claudio:

| | Modo Sencillo | Modo Pro |
|---|---|---|
| **Para quién** | Cualquier persona del ministerio, aunque no sepa de audio | Alguien con conocimiento técnico |
| **Qué hace la app** | Ayuda a resolver dudas sobre lo que se necesita | Registra decisiones técnicas detalladas |
| **Qué sale** | Documento de necesidades básicas | Rider técnico completo, nivel profesional |
| **Quién lo recibe** | Las personas que organizan el evento | El proveedor o el equipo de sonido |

- **Por qué:** "Sí, así es".
- **Sigue:** definir en detalle el contenido de cada modo, empezando por el Sencillo (`F1-investigacion/06-definicion-modos.md`).

### D-026 · 2026-11-25 · Modo Sencillo: te lleva de la mano y pide cosas genéricas que no fallan
- **Decisión:** el Modo Sencillo guía al usuario **paso a paso en cada cosa que necesita**. Lo que pide son **cosas genéricas y básicas, que siempre se pueden pedir y siempre van a estar**: pedidos sin margen de falla, que cualquier lugar puede cumplir.
- **Por qué:** Memo: "en el modo sencillo te guía de la mano para cada cosa que necesitas y pone como cosas genéricas en las cuales no hay falla".

### D-027 · 2026-11-25 · Modo Pro: un sandbox técnico detallado, pero fácil de usar
- **Decisión:** el Modo Pro es **un sistema sandbox**. Permite hacer todo el registro técnico detallado, porque el usuario sabe lo que necesita. Aun así tiene que ser **fácil de hacer**.
- **Por qué:** Memo: "en el modo pro es ya todo un sistema sandbox detallado".

### D-028 · 2026-11-25 · Memoria y "partir desde aquí" en los dos modos
- **Decisión:** en **ambos modos** lo hecho se guarda en la memoria del ministerio y se puede **partir desde riders que ya hiciste**. Amplía D-017, que solo hablaba de eventos.
- **Por qué:** Memo: "se guarda en la memoria y puedes partir desde riders que ya has hecho, también en el modo sencillo".

### D-029 · 2026-11-25 · El roster con variantes se registra también desde el Modo Sencillo
- **Decisión:** el registro del roster del ministerio forma parte de la memoria (D-013) y **se puede hacer desde el Modo Sencillo**. Incluye qué instrumentos hay, qué necesidades técnicas tiene cada uno y sus **versiones alternativas**. Ejemplo de Memo: el teclado puede ir mono o estéreo, con un teclado estéreo o con dos.
- **Por qué:** Memo: "eso se involucra más en el registro del roster de tu ministerio… y creo que eso sí se podría hacer desde el modo sencillo".

### D-030 · 2026-11-25 · El Modo Sencillo pregunta y recuerda lo obvio que se olvida
- **Decisión:** el Modo Sencillo hace preguntas guiadas: cuántas personas hay en el ministerio, qué toca cada una y qué necesita cada una. Además **recuerda lo que suele olvidarse**. Ejemplo de Memo: "¿Ya consideras que la guitarra acústica necesita caja directa?". Los términos técnicos no se esconden; se explican y se recuerdan.
- **Corrige:** el ejemplo del tecladista de Claudio, donde el Sencillo escondía la caja directa.
- **Por qué:** palabras de Memo.

### D-031 · 2026-11-25 · Claudio propone los recordatorios obvios
- **Decisión:** Memo pidió que Claudio le ayude con "estas cosas que pueden ser obvias". Claudio redacta borradores de los recordatorios por instrumento y Memo los revisa. Nada entra sin su revisión.
- **Por qué:** Memo: "también quiero que tú me ayudes en estas cosas que pueden ser obvias".

### D-032 · 2026-11-25 · El enfoque de los recordatorios del Sencillo va por ahí
- **Decisión:** se aprueba el **enfoque** del borrador `07-recordatorios-sencillo.md`: por instrumento, la app pregunta, recuerda lo obvio y lo convierte en un pedido genérico. El contenido línea por línea **todavía no está revisado** y se revisa cuando se diseñe el flujo (Fase 4).
- **Por qué:** Memo respondió "Sí" a "¿El borrador va por ahí?".

### D-033 · 2026-11-25 · El Pro decide mucho más: micrófonos, PA y consolas
- **Decisión:** en el Modo Pro el usuario puede requerir específicamente:
  - qué **micrófonos** quiere;
  - qué **PA** necesita;
  - qué **consola**;
  - si necesita **consola de sala y consola de monitores**, o si **con una sola consola de sala** también se hacen los monitores.

  El Pro tiene la habilidad de decidir muchísimo más que el Sencillo.
- **Por qué:** palabras de Memo.

### D-034 · 2026-11-25 · La meta del Sencillo: un gran rider básico, con todo lo necesario
- **Decisión:** el Modo Sencillo produce **un gran rider básico, pero con todo lo necesario**, y la app lleva de la mano al usuario **para que lo haga de manera correcta**. Refina D-026: básico no significa incompleto.
- **Por qué:** palabras de Memo.

### D-035 · 2026-11-25 · El Pro siempre es flexible y propone opciones estándar de la industria
- **Decisión:** en el Modo Pro siempre hay flexibilidad: cada pedido lleva una **lista de opciones alternativas**. Para que no se escriba a mano, la app **propone opciones estándar de la industria** a partir de las necesidades del músico o cantante. Ejemplo de Memo: un cantante elige entre un Sennheiser o un Shure Beta 58, alámbrico o inalámbrico.
- **Por qué:** Memo: "tiene que haber flexibilidad siempre".
- **Implica (Fase 3):** hace falta un **catálogo de equipo estándar por necesidad** (voz, caja directa, micrófono de bombo, consolas, PA…) del que salgan esas opciones.

### D-036 · 2026-11-25 · Compuerta F1 cerrada
- **Decisión:** Memo aprueba la definición de los dos modos (`F1-investigacion/06-definicion-modos.md`, D-024 a D-035). Termina la Fase 1 y arranca la Fase 2 (definición del producto).
- **Por qué:** Memo respondió "Sí" a "¿Cierro la Fase 1 y paso a la Fase 2?".

### D-037 · 2026-11-25 · Una sola memoria para los dos modos
- **Decisión:** el ministerio tiene **una sola memoria**: sus músicos, variantes, eventos y riders. El Modo Sencillo y el Modo Pro la comparten. Se puede pasar de Sencillo a Pro sin volver a capturar nada; el Pro solo agrega el detalle técnico.
- **Cierra:** P-11.
- **Por qué:** Memo: "Sí, una sola".

### D-038 · 2026-11-25 · Un solo documento por rider, claro y sin relleno, para todos
- **Decisión:** tanto en Sencillo como en Pro, el rider es **un solo documento** que cubre claramente y sin relleno lo que se necesita, para todos los que lo leen: el **proveedor de audio** y **quien contrata** u organiza. Memo también nombró lo "interno"; qué incluye está por aclarar (P-14).
- **Cambia:**
  - la fila "Quién lo recibe" de D-025: ya no es "Sencillo → organizador, Pro → proveedor", sino que **ambos documentos son para los dos**;
  - la idea de Live Planner de "un documento por destinatario", que no se adopta.
- **Cierra:** P-12 (no hay versión aparte para el organizador; el mismo documento la cubre).
- **Por qué:** Memo: "en ese solo documento tiene que poder cubrir claramente, sin mucho relleno, qué es claramente lo que necesitan… como el proveedor de audio y como al que te contrata. Creo que esa sería mi versión ideal".

### D-039 · 2026-11-25 · Lo interno va en el mismo documento
- **Decisión:** lo interno del ministerio (por ejemplo qué lleva cada mezcla de in-ear, quién opera qué, notas para los músicos) va **en el mismo documento** que ve el lugar. No hay vista interna aparte.
- **Cierra:** P-14.
- **Cambia:** la regla de Live Planner de que "lo externo solo ve requerimientos" no se adopta.
- **Por qué:** Memo: "Todo junto".

### D-040 · 2026-11-25 · Consolas en el Pro: se ponen las opciones aceptables y el proveedor responde en su contrarider
- **Decisión:** no hay una opción "decide el proveedor". El usuario del Pro puede poner como aceptables las dos configuraciones (sala + monitores por separado, o una sola consola que hace las dos). El proveedor responde en su **contrarider** cuál puede ofrecer.
- **Cierra:** P-13.
- **Por qué:** Memo: "simplemente tú puedes poner esas dos opciones y ya en el contrarider te van a decir cuál es la opción que ellos te pueden ofrecer".

### D-041 · 2026-11-25 · Principio: sencilla de usar en los dos modos, sin que se pase nada
- **Decisión:** la app tiene que ser **sencilla de usar, tanto en Sencillo como en Pro**, sin demasiadas opciones. Aun así tiene que **abarcar todas las necesidades** y **no dejar pasar nada**. Cada opción nueva se justifica contra este principio. Queda como **principio aparte**, no como cuarta pregunta de la brújula (Memo: "Déjala como principio").

### D-042 · 2026-11-25 · Dirección web: riders.tiempodedios.mx
- **Decisión:** la app vive en **`riders.tiempodedios.mx`**, un subdominio de Tiempo de Dios, como el resto de las herramientas de TdD. Memo confirmó el dominio ("Sí, ese").
- **Por qué:** Memo: "puede ser tan fácil como riders.tiempodios.mx, que es como estamos trabajando todas las herramientas que estamos haciendo en Tiempo de Dios".
- **Pendiente:** el nombre de la app; Memo pidió opciones (P-02).

### D-043 · 2026-11-25 · Modelo: Sencillo gratis; Pro o rosters grandes con costo
- **Decisión:**
  - El **Modo Sencillo es gratis**, de manera simple.
  - Tienen costo el **Modo Pro** y/o pasar de **cierto número de personas guardadas en el roster** del ministerio.
  - Cuál de los dos límites (o ambos), el número de personas y el precio **están por definir** (P-03 sigue abierta en esa parte).
- **Por qué:** Memo. Además ve un valor más allá del rider: la app le sirve al ministerio como **registro de quién va a cada evento y de las necesidades internas y externas** de cada uno.

### D-047 · 2026-11-25 · Qué se cobra: el Pro siempre, y el Sencillo pasando cierto tamaño de roster
- **Decisión:**
  - El **Modo Sencillo es gratis hasta cierto número de personas** en el roster del ministerio.
  - El **Modo Pro siempre tiene costo**.
  - **Los números** (cuántas personas y qué precio) se definen en la **Fase 6**, cuando se conozca el costo de operación.
- **Completa:** D-043. P-03 se cierra en cuanto a la estructura; los números pasan a P-15.
- **Por qué:** Memo eligió esta opción entre tres (solo Pro / solo roster / las dos).

### D-048 · 2026-11-25 · El cobro no entra en la v1
- **Decisión:** la v1 no cobra. El modelo de D-047 queda guardado para después. La prioridad ahora es **dejar la app al 100**.
- **Por qué:** Memo: "lo de cobranza solo déjalo en la memoria, es para después, ahorita necesito pasar un tiempo dejando la app al 100".

### D-049 · 2026-11-25 · Español e inglés desde la v1
- **Decisión:** los dos idiomas desde la primera versión. Completa D-044.
- **Por qué:** Memo: "español e inglés desde un principio está bien".

### D-050 · 2026-11-25 · Compuerta F2 cerrada
- **Decisión:** Memo aprueba la definición del producto y el alcance de la v1 (`F2-producto/producto.md`). Termina la Fase 2 y arranca la Fase 3 (modelo de datos).
- **Por qué:** Memo: "Cierra la Fase 2".

### D-051 · 2026-11-25 · Lo que "depende" es una variante; Claudio arma los casos sin preguntar cada valor
- **Decisión:**
  - Cuando la respuesta es "depende" (in-ear propios o del lugar, click, quién reproduce la pista, caja directa o entrada de instrumento), **no se le pregunta a Memo un valor fijo**. Esa respuesta **es el dato**: la pieza es una variante que se elige en cada evento (D-020).
  - Claudio arma él mismo los casos de prueba con combinaciones que cubren **cada lado de cada "depende"**, y Memo los revisa completos, de una vez.
- **Por qué:** Memo: "es que todo depende, no se me hace que tengan mucho sentido estas preguntas".
- **Dato técnico de Memo:** la guitarra no siempre necesita caja directa, porque "en unas [consolas] tienen entrada directa de instrumento". El pedido genérico tiene que decir **"caja directa o entrada de instrumento en la consola"**.

### D-052 · 2026-11-25 · Los tres casos de prueba quedan fijos
- **Decisión:** se aprueban los casos de `F3-modelo/casos-de-prueba.md`:
  1. Kayros (Pro), con roster que rota y dos eventos.
  2. Ministerio chico (Sencillo), con dos eventos.
  3. Solista con pista, con tres eventos.

  Junto con la tabla de cobertura, desde ahora todo se mide contra ellos (regla 5).
- **Cierra:** P-05.
- **Por qué:** Memo: "Sí, sirven".

### D-053 · 2026-11-25 · Compuerta F3 cerrada: modelo de datos aprobado
- **Decisión:** se aprueba `F3-modelo/modelo-de-datos.md`, incluidas sus dos propuestas:
  - **P-09 (cerrada):** cada imagen del stage plot se puede ligar a un integrante. Antes de emitir, la app **avisa** (no bloquea) si alguien del roster no está en el plot o al revés.
  - **P-04 (cerrada):** la consola imaginaria no se impone. El input list sigue un **orden fijo por familias** (batería, percusión, bajo, guitarras, teclados, voces, pistas y click, comunicación) y no se reordena a mano.

  Termina la Fase 3 y arranca la Fase 4 (flujos y pantallas).
- **Por qué:** Memo: "Cierra la Fase 3", sobre la pregunta "¿Apruebas el modelo y cierro la Fase 3?".

### D-054 · 2026-11-25 · Mapa de flujos aprobado
- **Decisión:** se aprueba `F4-flujos/flujos.md`, con:
  - **P-08 (cerrada):** "quién pone qué" llega con las respuestas del evento anterior si se parte de uno; si el evento es de cero, arranca en blanco. Nunca se deduce del tipo de evento.
  - **P-16 (cerrada):** quien recibe el rider lo abre por link **sin cuenta**, y siempre está el PDF. Quien hace el rider sí necesita cuenta (D-021).
  - **Invitados:** un músico de un solo evento se agrega al roster marcado como "invitado".

  Sigue la parte de wireframes de la Fase 4.
- **Por qué:** Memo: "Aprobado".

### D-055 · 2026-11-25 · La guía paso a paso es opcional: "¿Necesitas ayuda?"
- **Decisión:**
  - La app se tiene que **entender con solo verla**.
  - La serie de preguntas que lleva de la mano **ya no es el camino por defecto**: aparece solo si el usuario toca **"¿Necesitas ayuda?"**.
  - Por defecto, el Modo Sencillo es una vista directa y clara (agregar personas, marcar lo que hacen, llenar el evento por secciones).
- **Cambia:** D-026 y D-030. "Te lleva de la mano" sigue existiendo, pero como ayuda a la que se entra cuando se quiere, no como camino obligatorio.
- **Por qué:** Memo: "quiero que simplemente por ver la aplicación web entiendas más o menos cuál es el punto… y si necesitas ayuda, que te salga 'necesitas ayuda' y entonces empieza esta serie de preguntas".
- **Recordatorios (confirmado por Memo, "Sí, como nota"):** los recordatorios de lo obvio ("necesita caja directa o entrada de instrumento") **siempre aparecen como una nota corta junto al campo**, aunque no se use la ayuda, porque son lo que evita que se pase algo (D-041).

### D-056 · 2026-11-25 · Se adelanta el código: Memo quiere usarla y corregir sobre la marcha
- **Decisión:**
  - Se empieza a programar ya. La Fase 4 se da por cerrada con los wireframes.
  - Lo que quedaba de las Fases 5 (identidad y tono), 6 (decisiones técnicas) y 7 (plan de construcción) se resuelve **iterando sobre la app**, con los cambios que Memo pida al usarla.
  - Cambia la regla 6 del plan ("cero código hasta cerrar la Fase 7").
- **Primera versión (v0), decidida por Claudio para que Memo la use cuanto antes:**
  - Corre en la Mac de Memo, como Radio MP3: se abre con doble clic.
  - Un solo usuario y datos guardados en el navegador, con botón de respaldo.
  - **Todavía sin cuentas, sin link público y sin subir a `riders.tiempodedios.mx`.** Eso llega en el siguiente paso, cuando el contenido esté bien.
  - Todo lo demás decidido (D-001 a D-055) entra desde ahora.
- **Por qué:** Memo: "me gustaría que ya ejecutaras la codificación de la app… lo mejor sería que ya la empezara a usar y empezarte a decir qué cambios vamos a hacer".
- **Se mantiene:** los tres casos de prueba (D-052) se usan como pruebas automáticas del cálculo.

### D-057 · 2026-11-25 · Página de inicio clara y navegación fija
- **Decisión:**
  - Al entrar, la página principal dice **para qué es la app y cómo empezar**, en tres pasos con su estado: armar el roster, crear un evento, emitir y compartir el rider.
  - Arriba siempre hay una navegación fija (Inicio · Roster · Eventos · Ministerio), para regresar a editar el roster en cualquier momento.
- **Por qué:** Memo no veía cómo regresar a editar el roster, y quiere que "nomás entras y puedes saber para qué es la app y cómo empezar a usarla".

### D-058 · 2026-11-25 · Cada forma de tocar describe sus propios canales
- **Decisión:**
  - Las variantes del roster **no son un default fijo**. Cada ministerio describe sus canales: agregar, quitar, nombrar, mono o estéreo, y **tipo de canal** (micrófono de voz, caja directa, línea, etc.).
  - Aplica a la batería, al octapad, a los teclados y a cualquier instrumento.
  - Funciona en los dos modos. En Pro se agregan el modelo preferido, las alternativas y el 48V.
  - Se puede crear una **forma personalizada** desde cero.
- **Por qué:** Memo: "cada ministerio puede tocar batería diferente… las alternativas tienen que tener en sus opciones una forma de describir los canales y el tipo de canal que necesitan".

### D-059 · 2026-11-25 · Base de datos de equipo con lista desplegable
- **Decisión:**
  - Hay una base de datos grande de equipo recomendado (micrófonos por uso, cajas directas, procesadores, sistemas de in-ear, consolas y PA).
  - Aparece como **lista desplegable** en los campos de modelo, y **siempre se puede escribir uno propio**.
- **Por qué:** Memo: "definitivamente yo tengo un drop list para tanto micrófonos recomendados como cajas directas recomendadas, etc.… también puedes poner el que tú quieras".

### D-060 · 2026-11-25 · Monitoreo: igual para todos o por persona
- **Decisión:** en "Quién va" se elige **"Todos igual"** (un solo selector para todos) o **"Cada quien"** (por persona). Por defecto es "Todos igual", porque lo normal es que todos lleven in-ear propio o todos los del lugar.
- **Por qué:** Memo: "generalmente si uno lleva in-ear propio, todos llevamos in-ear propios… me gustaría que hubiera la opción de unificarlos o de hacerlo individualmente".

### D-061 · 2026-11-25 · La app se ve como la real: sin ejemplos de prueba a la vista
- **Decisión:**
  - Los tres casos de prueba ya no aparecen en la app normal. Solo se cargan abriendo la dirección con `?demo` (para pruebas).
  - El primer uso pide **el nombre del ministerio y su contacto principal**, y de ahí lleva al inicio.
- **Por qué:** Memo quiere verla "como si realmente ya fuera la aplicación web… no quiero ver demos o tests".

### D-062 · 2026-11-25 · RF: solo se indica que el proveedor la coordine
- **Decisión:** no hay plan de frecuencias en la app. Cuando el evento usa equipo inalámbrico (micrófonos inalámbricos o in-ear), el rider dice que **el proveedor debe coordinar las frecuencias**, con el número de equipos. Confirma D-045 en lo demás.
- **Por qué:** Memo: "no es necesario el plan RF más que indicar que es necesario en caso de que se usen equipos inalámbricos, por parte del proveedor".

### D-063 · 2026-11-25 · Cubrir lo que hacía Live Planner, escondido en opciones avanzadas
- **Decisión:** se implementan los mecanismos A a E de `analisis-live-planner-vs-app.md`:
  - **A.** Base y notas por canal. Insert y grupo/VCA **no** van.
  - **B.** Comunicación: talkback de músicos, de FOH y de MON, y Program.
  - **C.** Pedidos extra de escenario y de viaje, por persona y por evento, con marca de "no negociable".
  - **D.** Cláusulas guardadas en el ministerio que se activan en cada evento.
  - **E.** Salidas extra (Main, fills, spare, colchón) y cálculos automáticos (RF, superficie, stagebox).
- **Cómo se ven:** todo vive en menús de **opciones avanzadas cerrados por defecto**, para la menor contaminación visual posible.
- **Por qué:** Memo quiere "la menor cantidad de contaminación visual, pero al mismo tiempo que se pueda contemplar todo lo que hacía en Live Planner".
- **No entra todavía:** campos de logística separados, pendientes y exportar a Excel/Word. La logística de viaje y hospedaje se puede escribir como pedidos extra de viaje.

### D-064 · 2026-11-26 · Lo que pone el ministerio no se pide ni se describe
- **Decisión:** si el ministerio pone algo, la app no lo pide ni lo describe. Solo aparece una vez en "Lo que trae el ministerio". En concreto:
  - **PA del ministerio:** no aparece el campo "PA requerido" ni se pide PA ni monitores de piso.
  - **Consola del ministerio:**
    - no aparecen "consolas aceptables" ni sus modelos, ni "Salidas extra" (Main, fills, spare, reserva);
    - no se cuentan salidas;
    - el output list sale sin columna de salidas, solo con quién escucha qué;
    - no se pide stagebox.
  - **Backline del ministerio:** no aparece "Backline detallado".
  - **Alternativas aceptadas:** solo salen en el input list para los micrófonos y cajas que pone el lugar.
  - **RF:** la nota de coordinación por el proveedor sale solo si hay un proveedor o lugar que ponga algo de sonido.
- **Por qué:** Memo: "en el caso de que el ministerio lleve su propia consola y PA entonces no es necesario pedirlo, por lo tanto no es necesario describirlo".
- **Se mantiene:** el input list y el contenido de las mezclas siguen en el documento (D-039: lo interno va junto).

### D-065 · 2026-11-26 · Fecha con calendario y lugar con Google Maps
- **Decisión:**
  - La fecha del evento se elige en un **calendario**.
  - En el lugar, un botón **busca el texto en Google Maps** (se abre en otra pestaña) y abajo aparece una **vista previa del mapa**.
  - El documento muestra la fecha completa ("sábado 13 de febrero de 2027") y un link **"Ver en Google Maps"**.
- **Por qué:** pedido de Memo.
- **Límite de esta versión:** las sugerencias mientras se escribe (autocompletar lugares de Google) requieren una llave de la API de Google Maps a nombre de TdD. Queda para cuando Memo lo decida.

### D-066 · 2026-11-26 · Sugerencias de lugares con la llave de Google de TdD
- **Decisión:**
  - Con la llave de Google Maps que dio Memo, el campo Lugar muestra **sugerencias de Google mientras se escribe** (Places API (New)).
  - Al elegir una, se guardan el nombre, la dirección completa y el **link exacto** del lugar. El documento usa ese link.
  - Si se edita el lugar a mano, el link exacto se borra y se vuelve a la búsqueda por texto.
  - Sin llave, la app sigue funcionando como en D-065.
- **Dónde vive la llave:** en `app/.env.local` (fuera del código y excluida en `.gitignore`), nunca en el código ni en los documentos del proyecto.
- **Pendiente de Memo en Google Cloud:**
  - habilitar **Places API (New)**, además de Maps JavaScript API;
  - restringir la llave a `http://localhost:5178/*` y `https://riders.tiempodedios.mx/*`.
- **Por qué:** Memo pidió agregar la llave.

### D-067 · 2026-11-26 · Stage plot con imágenes realistas y armado desde el roster
- **Decisión:**
  - **Imágenes:**
    - biblioteca propia de ilustraciones **vistas desde arriba** (la convención de los stage plots), con cierto realismo y cuidado estético;
    - cubre personas, micrófonos con base, monitores de piso, batería acústica y electrónica, octapad, teclado sencillo y doble, guitarras acústica y eléctrica, bajo, amplificador, cajón, percusión, pads, mesa con laptop, tarima, toma eléctrica, atril y silla;
    - cada imagen se entiende sola y lleva el nombre de quien la usa.
  - **Armado automático:**
    - al elegir quién va (y su forma de tocar y su monitoreo), el plot se arma solo con todo lo necesario para ese roster: instrumento, micrófono si canta, monitor de piso si lo usa, amplificador, mesa para pistas y toma eléctrica si hace falta;
    - las posiciones siguen la costumbre: batería al fondo al centro, bajo y percusión a sus lados, teclados y eléctricas en medio, y voces y acústicas al frente.
  - **Edición a mano:** todo se puede mover, quitar o agregar. Si alguien entra o sale del roster, solo se agregan o quitan **sus** elementos; lo que ya se movió se respeta. Un botón vuelve a armar todo desde cero.
- **Cambia:** D-015 (el plot era solo a mano). Ahora se arma solo y se ajusta a mano. Cierra P-10 (estilo de las imágenes).
- **Por qué:** pedido de Memo.

### D-068 · 2026-11-26 · Imágenes del stage plot de Ridermaker, como biblioteca completa
- **Decisión:**
  - Se reemplazan las ilustraciones propias (de D-067) por las imágenes de **Ridermaker**: fotorrealistas y vistas desde arriba.
  - Se descargó **toda su biblioteca (418 imágenes)** a `app/public/plot/biblioteca/`, con un índice por categoría en `app/src/biblioteca.json`. Las categorías son personas, batería y percusión, cuerdas, teclados, vientos, micrófonos, audio, y escenario e iluminación.
  - El plot automático usa como **esenciales** las de músicos completos (cantante, persona con acústica, con eléctrica, con bajo), batería, teclado, monitor, micrófono, amplificador, mesa con laptop y toma de 120 V. Cada esencial tiene varias opciones de imagen para elegir.
  - El resto queda como biblioteca en la paleta, con categorías y búsqueda.
- **Permiso:** Memo dice tener **permiso del creador de Ridermaker para usar solo las imágenes**. Como la app será pública, conviene tener ese permiso **por escrito** y saber si pide crédito.
- **Cambia:** D-067 en cuanto a las imágenes. El armado automático sigue igual.
- **Por qué:** a Memo no le gustaron las ilustraciones propias.
- **Nombres (2026-11-26, a pedido de Memo):** cada imagen tiene nombre en español y en inglés (`app/src/bibliotecaNombres.ts`). Los micrófonos se nombran por modelo y pedestal (ej. "Micrófono SM58 en pedestal boom alto") y las tomas, por voltaje. La búsqueda acepta español o inglés, sin importar acentos.

### D-153 · 2026-12-12 · Resumen rápido, secciones en orden, monitoreo en tres opciones e Integrantes en dos capas
- **Pedido (Memo):** dos briefs pegados ("Monitoreo en 3 opciones… Orden mental natural… Resumen rápido + Barra viva… Unificar el punto de entrada al Asistente… Filtro de lectura" y "Stage Plot usable en celular… Revelación progresiva en 2 capas para Integrantes… Verificación final"), sin cambiar el look de TdD.
- **Decisión:**
  - **Monitoreo:** se ofrecen tres formas, en este orden: In-ears propios, In-ears del lugar, Piso del lugar (`MONITOREOS` en `secciones.ts`), en el resumen, El sonido, la lista por persona y el Asistente. "Sin monitores" ya no se ofrece. Si una persona o un evento viejo ya lo tenía, se le sigue mostrando (`monitoreosCon`) y el rider no cambia; al cambiarlo a otra cosa ya no se puede regresar. Sigue por dentro como "todavía sin elegir" (D-081);
  - **"Cada quien distinto" en un evento sin elegir:** antes, pasar a "cada quien" en un evento nuevo dejaba a todos con "Sin monitores" como si se hubiera elegido (se iba el aviso y el rider no pedía monitores). Ahora cada persona dice "Falta elegir", el evento sigue pendiente hasta que la última persona tenga su forma, y regresar a "todos igual" lo deja pendiente. Marca nueva en el evento: `monitoreoPorPersona` (lógica en `secciones.ts`: `cambiarModoMonitoreo`, `ponerMonitoreoPersona`, `faltaElegir`);
  - **Eventos que nacen en Management (modo servidor):** empiezan con cómo se escuchan sin elegir, como los de Riders (D-081), en vez de "Sin monitores". Los ejemplos de "Cargar ejemplos" siguen trayendo "Sin monitores" en algunos eventos: no los cambié;
  - **Secciones del evento**, en el orden en que se arma una fecha: Resumen rápido, El día, ¿Quiénes van?, El sonido, El escenario, Viaje, Condiciones y Ver el rider. Un evento se abre en el resumen. El punto del resumen junta los de las demás (un aviso en cualquiera, o algo que falta);
  - **Barra viva**, arriba de cada sección (no en el rider): "14 músicos · 38 canales · 13 mezclas · Escenario mín. 12 × 4 m", cuántos pendientes y "Ver el rider y emitir →". Sale de `conteos` y `escenarioMinimo`, los mismos cálculos del rider. La lista "Le falta" sigue debajo, solo cuando falta algo;
  - **Resumen rápido:** cuatro tarjetas (dos columnas en computadora, una en celular): fecha y lugar; quién va, con un botón por persona que la marca o la quita (el escenario se reacomoda igual que en ¿Quiénes van?); quién pone el sonido (El lugar / Nosotros / Parte y parte, que lleva a El sonido con la lista abierta) y cómo se escuchan todos (o "cada quien distinto" con un enlace); y el escenario en miniatura, de solo lectura, con su mínimo y "Mover piezas →". Abajo, una línea con Viaje y Condiciones y sus botones;
  - **Asistente:** una sola entrada, "Modo paso a paso", discreta, en la banda. Se quitaron el botón flotante y el botón "Ver el rider" de la banda (ya está en la barra viva). La invitación grande sale, como antes, solo en un evento nuevo (sin fecha, lugar ni versiones). No se le agregó "sin personas": los eventos nuevos ya traen a todo el personal de planta y nunca saldría;
  - **Ver el rider:** arriba, "Ambas hojas / Hoja 1: Organizador / Hoja 2: Ingeniero" para leer en pantalla. El filtro no cambia lo que se imprime: Imprimir saca las dos hojas, o solo una si así se elige en su menú, como siempre (D-078). Con un filtro puesto, la pantalla lo dice;
  - **Integrantes:** al abrir a un músico, arriba queda lo de siempre (nombre, qué toca, sus formas y canales, MD, talkback, su lugar en el escenario e invitado). Lo de gira queda plegado en "Opciones de gira, backline del lugar y dos escenarios", con un resumen de lo que tiene ("Su lugar (1) · Backline (14) · Avión · Pedidos (1)"): lo que usa en su lugar, cómo se usa en los eventos, el backline que pide al lugar, el avión y los pedidos extra. No se quitó nada;
  - **Pedir su ficha:** el botón dice "Pedir su ficha · vista previa" y explica que no le manda nada a nadie; en modo servidor el aviso dice que el link solo abre donde entraste con tu cuenta;
  - **Escenario en celular:** ya estaba desde D-150 (barra fija debajo, botones de 44 px, el pie con la medida y PÚBLICO sin encimarse). Solo se agregó que "más opciones" nunca sea más ancho que la pantalla.
- **Cambia:**
  - D-080 y D-081, en cuanto a que "Sin monitores" ya no se ofrece;
  - D-105, en cuanto al orden de las secciones y a que el evento se abre en el resumen;
  - D-090 y D-110, en cuanto a las entradas al Asistente;
  - D-090 y D-091, en cuanto a que lo de gira de la ficha de cada músico (lo que usa en su lugar, cómo se usa en los eventos, el backline que pide al lugar, el avión y los pedidos) va plegado, con su resumen a la vista. Lo pidió Memo.
- Pasó por `revisor-decisiones`: sin cambios en los cálculos ni en lo que se pide al lugar. Encontró 4 puntos, ya corregidos arriba: "cada quien" en un evento sin elegir, los eventos de Management, el texto del filtro de hojas y lo que cambia de D-090/D-091.
- Probado: 156 pruebas, 3 nuevas (las tres formas en orden y "sin monitores" solo si ya estaba; un evento nuevo que pasa a "cada quien"; el orden de las secciones y el estado del resumen). Con un evento sin elegir en `prueba.localhost`: al pasar a "cada quien", todos dicen "Falta elegir", el punto y el aviso siguen, y elegir a una persona se guarda. `npm run build` sin errores. En `prueba.localhost` con la copia del respaldo del 2026-11-27 (Kayros · Live Planner):
  - Eleva tu Música abre en el resumen; marcar a Mani sube la barra de 14 a 15 músicos, de 38 a 40 canales y el mínimo de 12 × 4 a 13 × 4 m, y quitarlo la regresa; el monitoreo y "Parte y parte" se guardan, y el enlace abre El sonido con la lista;
  - en Tapalpa, por persona: quien tenía "Sin monitores" lo sigue viendo como cuarta opción; los demás ven solo las tres;
  - "Modo paso a paso" abre el Asistente y Escape lo cierra; ya no hay botón flotante;
  - a 375 px, 92 pantallas (11 eventos × 8 secciones, Integrantes, Inicio, Ministerio y Perfil) sin nada que se salga de lado;
  - PDF real (motor de impresión de Chrome) de Eleva tu Música con el filtro en Hoja 1, en Hoja 2, en Ambas y desde el resumen: los cuatro salen con 9 páginas, las dos hojas y los 52 dibujos.
- No se probó: el modo servidor ni un celular de verdad.
- Visto de paso, sin arreglar (ya pasaba antes): la dirección `#/evento/<id>` de un evento de otro ministerio deja la página en blanco, porque el evento se busca solo en el ministerio abierto (`App.tsx`).

### D-152 · 2026-12-12 · Prueba de restaurar un respaldo de antes de D-140 con versiones emitidas
- **Pedido (Memo):** el brief "Paso 1" de la auditoría (Asistente, zona horaria, multi-ministerio, modo nube, rendimiento, Escape, pruebas).
- **Decisión:**
  - el brief repite lo que ya resolvieron D-149, D-150 y D-151; se revisó punto por punto en el código y todo está: el paso del Asistente por nombre, el aviso del talkback, `hoyLocal`, el link de la ficha en todos los ministerios, "Empezar sin subir estos datos", el aviso al no poder cambiar el nombre, la entrada sin contraseña falsa, "Mandando…" / reenviar / corregir el correo, el rider oculto que solo se arma al imprimir, Escape en el menú ⋮, el Asistente y "Pedir su ficha", confirmar "Quitar" en el equipo técnico, las tablas del documento dentro de su recuadro y el toque cancelado y el teclado en el escenario;
  - lo único que faltaba era la prueba que D-148 dejó anotada: restaurar un respaldo de antes de D-140 que trae una versión emitida. Ahora pasa por el mismo camino que el botón de restaurar (`leerRespaldo`) y comprueba que lo emitido se ve como salió (D-075), que lo vivo queda a tamaño real (D-142) con su centro donde se veía, y que abrirlo otra vez no mueve nada;
  - no encontró ningún error. La app no cambia.
- Probado: 153 pruebas, 1 nueva. Para saber que la prueba sirve, se quitó a propósito la migración de lo emitido y la prueba falló; luego se regresó el código. No se probó en el navegador porque no hay nada nuevo que ver.

### D-151 · 2026-12-12 · Entrar sin contraseña falsa, enlace mágico más claro y "Pedir su ficha" como vista previa
- **Pedido (Memo):** el brief "Limpieza del flujo de entrada y Pedir su ficha", y "te apruebo los commits para que lo ejecutes todo".
- **Decisión:**
  - **Entrar sin cuenta en línea:** ya no hay campo de contraseña. No se revisaba ni se guardaba, y parecía que protegía algo. Debajo del correo dice "Sin contraseña por ahora: tus datos se guardan solo en este navegador";
  - **Entrar con el link al correo (modo servidor):** mientras sale el link, el botón dice "Mandando…" y no se puede volver a picar. Ya enviado, hay "Reenviar el link" y "Corregir el correo";
  - **Cuenta nueva con datos en este navegador (modo servidor):** además de "Subir al servidor" y "Usar sin cuenta", está "Empezar sin subir estos datos". La cuenta empieza vacía y lo del navegador se queda ahí; se puede subir después desde Mi perfil, como antes;
  - **"Pedir su ficha":** dice "vista previa" arriba y empieza con el aviso: el link solo abre en esta computadora y en el teléfono de la persona todavía no funciona. Lo que hará el link va después, como "Así va a funcionar";
  - **Tarjeta de cada músico en Integrantes:** "Editar" ahora dice "Editar todo" (toda la ficha a la vista), junto a "Asistente" (preguntas una por una, como las vería esa persona). Con mouse, cada botón lo explica al pasar encima.
- **Cambia:** D-093 en cuanto a la contraseña: se quita el campo.
- **No cambia** lo que se calcula, lo que se le pide al lugar ni cómo se guardan los datos.
- Probado: 152 pruebas. En el navegador:
  - en `prueba2.localhost` (almacenamiento vacío): la entrada solo pide el correo y muestra la línea nueva;
  - en `prueba.localhost` con la copia de Kayrós, a 375 px: las 22 tarjetas dicen "Editar todo" y "Asistente" sin salirse de la pantalla; "Pedir su ficha" de Manu muestra "vista previa" y el aviso primero; Escape lo cierra; sin errores en la consola.
- **No se probó en el navegador:** la entrada con link al correo ni la pantalla de cuenta nueva. Las dos solo existen en modo servidor, y aquí no hay Supabase para correrlo; quedan revisadas por tipos.
- **Publicado el 2026-12-12**, junto con D-149, D-150 y D-151 (Memo: "te apruebo los commits para que lo ejecutes todo" y "sube los commits a GitHub").

### D-150 · 2026-12-12 · El escenario en celular: barra de botones fija, medida sin encimarse y edición más ligera
- **Pedido (Memo):** el brief "UX móvil del Stage Plot y fluidez al editar", y "te apruebo los commits para que lo ejecutes todo".
- **Decisión:**
  - **Barra de lo elegido en celular** (pantalla de 900 px o menos, o con el dedo): ya no flota sobre el escenario. Va fija debajo de él, a lo ancho, con botones de 44 px que bajan de renglón si no caben. "Más opciones" se abre debajo de la barra, a lo ancho. Con mouse sigue junto a lo elegido (D-111);
  - **"Más opciones" con mouse:** si lo elegido está del lado derecho, se abre hacia la izquierda para no salirse de la pantalla;
  - **Al tocar una imagen, la página ya no brinca:** el navegador movía la página para dejar fijo lo de abajo cuando aparecía la barra. En la página del escenario ese ajuste está apagado;
  - **Pie del escenario:** la medida ("Escenario mínimo: 13 × 5 m") va a la izquierda y PÚBLICO al centro, cada una en su lugar. Si la medida no cabe, se parte en dos renglones en vez de encimarse;
  - **Editar es más ligero:** fuera de "Ver el rider", el rider completo ya no se vuelve a armar con cada tecla; se arma al imprimir. Sigue saliendo completo desde cualquier sección (D-090). Los dibujos del escenario se cargan desde antes para que el PDF no salga sin ellos.
- **No cambia** lo que se calcula, lo que se le pide al lugar ni lo que sale en el PDF.
- Probado: 152 pruebas; la ida y vuelta con la base de Management (3) pasa. En `prueba.localhost` con la copia de Kayrós (Revival Estadio Charros):
  - a 375 px: tocar a Manu muestra la barra debajo del escenario, 12 botones de 44 px, nada sale de la pantalla y la página no se mueve al elegir ni al soltar; "más opciones" queda dentro de la pantalla;
  - en escritorio: con una mesa del lado derecho, "más opciones" se abre hacia la izquierda y no se sale;
  - la medida y PÚBLICO no se tocan en los 13 eventos, en el escenario y en el rider, a 375 px y en escritorio. También con escenarios del lugar de 6.5 × 12.5 m y 40.5 × 2.5 m;
  - una tecla en "El día" tardaba 11 ms y ahora 4 a 5 ms (en una Mac; en un celular la diferencia es mayor).
  - PDF real, sacado con el motor de impresión de Chrome a partir de una copia del respaldo del 27 de noviembre (Eleva tu Música — Mérida): desde "El día" y desde "Ver el rider", en carta y en A4, el rider completo, la Hoja 1 (anfitrión) y la Hoja 2 (técnica). Sale lo mismo desde las dos secciones: 9 hojas carta, o 8 en A4, con los 52 dibujos del escenario.
- **No se probó:** el modo servidor. Aquí no hay Supabase para correr Riders contra la base; este cambio no toca el guardado. Tampoco se probó en un celular de verdad. Con un escenario muy plano y angosto en el celular (24 × 2.5 m), la franja de PÚBLICO mide 3 px y su texto se sale de ella; ya pasaba antes.
- **Publicado el 2026-12-12**, junto con D-149, D-150 y D-151 (Memo: "te apruebo los commits para que lo ejecutes todo" y "sube los commits a GitHub").

### D-149 · 2026-12-12 · Correcciones de la auditoría: fecha de hoy, Asistente, link de la ficha, Escape y tablas en celular
- **Pedido (Memo):** el brief "Corrección de bugs críticos y detalles de seguridad UX", sin cambiar el diseño general.
- **Decisión:**
  - **Inicio:** "hoy" es la fecha del calendario de quien usa la app. Antes se tomaba la de Greenwich, y en México, desde las 18:00, el evento de ese día dejaba de contar como próximo (`hoyLocal` en `fecha.ts`);
  - **Asistente:** recuerda la pregunta donde te quedaste por su nombre, no por su número. Cuando una pregunta aparece o desaparece (por ejemplo la del backline), ya no brinca a otra. Si la pregunta ya no existe, empieza en la primera; un salto a una pregunta que no está no hace nada;
  - **Talkback en el Asistente:** sigue guardándose en la ficha de cada persona (como siempre), pero ahora lo dice debajo de los nombres: "vale para todos sus eventos, no solo para este". No se cambió a "solo este evento": eso sería una regla nueva y le toca a Memo;
  - **Link de la ficha (`#/ficha/<id>`):** se busca a la persona en todos los ministerios, no solo en el abierto. Al salir, se abre el ministerio de esa persona. Si no se encuentra, dice "No encontramos esta ficha" con un botón a Integrantes (antes mostraba Integrantes sin explicar nada);
  - **Nombre en modo servidor:** si no se puede guardar, sale un aviso con el error (antes fallaba sin decir nada);
  - **Escape:** cierra el menú ⋮ del evento (también un clic fuera de él), el Asistente y "Pedir su ficha". Si el Escape es para cerrar una lista o unas sugerencias de adentro, solo cierra esa lista (`useCerrar` en `ui.tsx`);
  - **Equipo técnico:** "Quitar" pide confirmación ("Sí, quitar a …" / Cancelar), igual que con los músicos;
  - **Documento en celular:** las tablas de salidas, mezclas, equipaje y backline se deslizan de lado dentro de su recuadro, como la lista de canales, en vez de salirse de la pantalla;
  - **Escenario:** si el sistema cancela un toque (por ejemplo, una llamada entrante a medio arrastre), la pieza se suelta. El teclado se escucha una sola vez en vez de en cada dibujo; hace lo mismo que antes.
- **No cambia** lo que se calcula ni lo que se le pide al lugar.
- Probado: 152 pruebas, 2 nuevas (la fecha de hoy a las 19:30 en México y el paso del Asistente cuando desaparece una pregunta). La migración de tamaños con datos de antes de D-140 ya tenía pruebas (`calc.test.ts`). Además se abrió con la app, fuera del repo, el respaldo del 27 de noviembre (sin marcas de migración): 12 eventos y 202 piezas, nada fuera del lienzo, y abrirlo otra vez no mueve nada. En `prueba.localhost` con la copia de Kayrós:
  - el link de la ficha de Manu abre con otro ministerio abierto, y al salir regresa a Kayrós; un link que no existe muestra el aviso;
  - el menú ⋮ cierra con Escape y con clic afuera, no con un clic adentro;
  - el Asistente cierra con Escape, vuelve a la misma pregunta, y Escape en una lista de adentro solo cierra la lista;
  - "Pedir su ficha" cierra con Escape; quitar a alguien del equipo técnico pide confirmación y Cancelar no borra nada;
  - a 375 px, en los 13 eventos ninguna tabla del rider se sale de la pantalla;
  - en el escenario de Charros, flecha, Cmd+Z y Escape funcionan como antes. Sin errores en la consola.
- No se probó: el aviso de error al cambiar el nombre (necesita el modo servidor) ni la cancelación de un toque en un celular de verdad.
- **Publicado el 2026-12-12**, junto con D-149, D-150 y D-151 (Memo: "te apruebo los commits para que lo ejecutes todo" y "sube los commits a GitHub").

### D-148 · 2026-12-11 · El escenario mínimo crece cuando el plano no cabe, con cualquier banda y cualquier acomodo
- **Pedido (Memo):** "sí tiene que tener un fondo mínimo, pero no te estoy hablando de este evento en específico […] una regla de fondo y una programación excelente que haga que siempre el stage plot lo cree de manera correcta sin importar el acomodo personal de cada uno de los integrantes. […] el tamaño del escenario que se va a pedir […] tenemos nosotros que calcularlo de acuerdo al stage plot individual de cada uno de los integrantes. Es decir, puede haber más o menos dependiendo de qué tantas cosas traigan. Y lo mismo, tiene que funcionar siempre."
- **Decisión:**
  - la base es lo que se pedía hasta hoy: el área de D-070 y el fondo y el ancho del acomodo que alguien guardó (D-113, D-120). Nunca se pide menos ancho ni menos fondo que eso;
  - con esa medida la app arma el plano, desde cero, y revisa que quepa:
    - ninguna imagen queda fuera del escenario;
    - nada de una persona queda encima de algo de otra, imágenes y nombres (lo de una misma persona es su acomodo);
    - nadie del frente o de los flancos queda detrás de alguien de la línea de atrás;
  - si cabe, se pide la base, como hasta hoy. Si no, el mínimo crece lo menos posible, de medio en medio metro, probando de menor a mayor:
    - solo más fondo, o solo más ancho, hasta 4 m; se queda lo que agregue menos m². Si empatan, el fondo;
    - si ni así cabe, se parte de lo que mide el plano sobre el papel y se recorta mientras siga cabiendo;
    - si ni así cabe, se pide la base: pedir más no arregla el plano;
  - así, quien trae más cosas o las acomoda más hondo pide más escenario, y quien trae menos, menos;
  - el aviso de "el escenario del lugar es más chico" usa la misma revisión:
    - avisa si faltan m² o fondo de base (D-070, D-072), o si el plano no cabe en la medida del lugar;
    - nunca avisa si el lugar mide lo mismo o más que el mínimo, de ancho y de fondo;
    - ya no muestra los m²: muestra el mínimo en ancho × fondo;
  - el frente se reparte en hasta 4 líneas (antes 2), como un coro en gradas. La primera nunca pierde a quien dirige ni a quien toca; lo que aún no quepa busca lugar libre detrás;
  - cada versión que se emite guarda el escenario que pidió (`VersionEmitida.escenario`). Así un rider emitido se sigue viendo igual aunque después cambie el cálculo (D-075). Las versiones de antes se ven con la base, que era lo que se pedía;
  - una regla, un lugar: `malPuesto`, `escenarioMinimo` y `escenarioChico` en `app/src/plotAuto.ts`. Las pruebas y `app/scripts/hoja-plots.ts` usan la misma revisión;
  - para no tardar, la revisión de una medida se corta en cuanto algo queda más de 10 cm encima de lo de otra persona. No cambia lo que se pide: en 1,200 bandas al azar y 16 coros da lo mismo que sin el corte. Un coro de 80 voces tarda 1 s en vez de 25;
  - se quitó el texto sin uso `escenarioMinimoTxt`.
- **Cambia:**
  - D-070: el mínimo puede ser mayor que el del área;
  - D-072: cuándo sale el aviso y qué muestra;
  - D-076: hasta 4 líneas al frente;
  - D-075: la versión emitida guarda su escenario;
  - D-147: cierra su decisión pendiente de dar más fondo.
  - D-113 y D-120 siguen igual: son parte de la base.
- **Qué se pide ahora en los eventos de Memo (respaldo del 2026-12-11):**
  - igual que hoy, 8 eventos: Ameca 7 × 4, San Luis Potosí octubre 7 × 4, Rise Up 11 × 4, Retiro Colima 11 × 4, Tapalpa 8 × 4, San Luis Potosí 7 × 4, Irapuato 8 × 4, Evento Colima 7 × 4;
  - un metro más de fondo, 5 eventos, los que llevan la batería acústica de Manu con su mesa atrás: Charros, Eleva, Congreso y Pentecostés 13 × 4 → 13 × 5; Hermosillo 11 × 4 → 11 × 5. En 4 m de fondo, una guitarra eléctrica quedaba detrás de la batería;
  - respaldo del 2026-11-27, sin acomodos guardados: los 12 eventos quedan igual.
- **Deducido, a revisar por Memo:**
  - los pasos de medio metro, el tope de 4 m, que gane lo que agregue menos m² y, en empate, el fondo;
  - que nunca se pida menos ancho que la base, aunque haya más fondo;
  - las 4 líneas del frente;
  - qué es "detrás": la línea de atrás son batería, percusión, bajo y teclados, y se compara el centro de la imagen principal de cada quien;
  - las tolerancias: 2 cm fuera del escenario y 3 cm de encimado;
  - **los nombres cuentan como parte del plano**, y la letra crece con el plano (D-140). Un nombre que no cabe hace crecer lo que se pide:
    - en los eventos de Memo, medio metro: con "Guitarra acústica 2 (rotacional)" acortado a "Guitarra", Charros, Eleva, Congreso y Pentecostés pedirían 13 × 4.5;
    - en coros es mucho más, y depende del largo de los nombres:
      - nombres de 10 letras ("Corista 07"): 24 voces piden la base, 24 × 2.5; 40 voces, 40 × 5 (la base es 40 × 2.5);
      - nombres comunes mezclados (de "Ana" a "Montserrat" y "María José"): 12 voces, 12 × 2.5; 24 voces, 24 × 4; 40 voces, 40 × 6.5, que son 260 m² (la base son 100);
      - 24 "María Guadalupe": 24 × 5.5;
      - muestra en `proyectos/riders-muestras/plots-auto/5-coros.png`;
    - la otra opción, medida: que los nombres no cuenten para el mínimo. El coro de 24 con nombres comunes pediría 24 × 2.5, con 3 nombres encimados; con "María Guadalupe", los 24 encimados. En 91 de 300 bandas al azar queda algún nombre encimado. En los 13 eventos de Memo las dos opciones dan lo mismo.
- **Límites:**
  - coros de 50 voces o más (o menos, si los nombres son largos: 26 voces con nombres de 30 letras): el plano no cabe en ninguna medida que se prueba, porque en un plano tan ancho la letra es enorme. Se pide la base y el plano queda con nombres encimados.
    - Hay un salto: 40 voces con nombres comunes piden 40 × 6.5 (260 m²) y 50 voces piden 50 × 2.5 (125 m²).
    - Con hasta 8 líneas al frente sí cabrían, pidiendo 50 × 9.5 y, con 80 voces, 80 × 17.5;
  - con la medida real de un lugar más ancho que el mínimo y con poco fondo, el plano puede salir con alguien detrás de la batería, y la app no avisa. Según el revisor: Charros en 18 × 5 a 20 × 5 (en 18 × 6 y en 22 × 5 sale bien). Pasa igual con lo publicado: a la misma medida, el plano es idéntico al de D-147;
  - la salida sobre el papel puede pedir fondo de más: recorta partiendo a la mitad, y caber no crece parejo con la medida. En 300 bandas al azar salieron por ahí 22, y 10 de ellas pedían fondo de más (una pedía 22 × 7 y ya cabía en 22 × 6; otra, 25 × 20.5 y ya cabía en 25 × 16). Son bandas de 20 personas o más con acomodos regados al azar, con escenarios ya enormes;
  - el mínimo se calcula con el plano armado por la app. Lo movido a mano en un evento no cambia lo que se pide, y no se vuelve a acomodar cuando cambia la medida;
  - tiempo: el cálculo queda en memoria mientras no cambie quién va, su nombre, qué toca o su acomodo. La primera vez tarda:
    - menos de 25 ms en los eventos de Memo;
    - hasta 1.3 s en coros de hasta 80 voces;
    - en 300 bandas al azar: la mitad, menos de 0.1 s; 9 de cada 10, menos de 0.8 s; la más lenta, 5 s (20 personas con acomodos regados, de las que salen por el papel);
  - en esas bandas al azar el mínimo llega a crecer varias veces. Cabe, pero es un escenario enorme: el acomodo es el problema.
- Probado: 150 pruebas, 7 nuevas.
  - 120 bandas al azar dentro de las pruebas y 2,000 más aparte, con acomodos al azar: en todas el plano sale limpio en su mínimo, y el aviso no salta en el mínimo ni en un lugar más grande. En las 120 de las pruebas, cuando crece hasta 4 m, con medio metro menos el aviso sí salta. Con el código de D-147 fallaban 200 de 300.
  - Respaldo del 2026-12-11, 13 eventos armados desde cero: todos limpios. Al abrirlos, también, salvo lo movido a mano en Ameca, que queda como estaba.
  - En `prueba.localhost`, con Charros: el plano dice "Escenario mínimo: 13 × 5 m", 34 piezas, ninguna fuera, también en celular; el rider dice "un escenario de al menos 13 × 5 m"; con un lugar de 20 × 4 o de 13 × 4.5 avisa "Mínimo: 13 × 5 m" y con 18 × 6 no avisa; la versión 1 emitida se sigue viendo con "al menos 12 × 4 m".
  - Pasó por `revisor-decisiones` dos veces, sin bloqueos.
    - La primera encontró 8 puntos: pedía de más cuando caber no crece parejo con la medida, la salida por el papel sin comprobar, las versiones viejas con acomodo hondo, textos y pruebas que faltaban. Corregidos y con prueba; los nombres y el lugar más ancho quedan anotados arriba.
    - La segunda encontró que un atajo de tiempo recién metido hacía pedir de más (85 de 300 bandas; el coro de 24 "Corista NN" pedía 24 × 4 en vez de 24 × 2.5), frases que no se sostenían y comentarios viejos. El atajo se cambió por el corte de arriba, y se comprobó contra el mismo código sin corte (la copia que dejó el revisor). Después de eso no hubo tercera pasada.
  - Muestras en `proyectos/riders-muestras/plots-auto/`: `1-charros.png`, `3-tus-13-eventos.png`, `4-bandas-inventadas.png`, `5-coros.png`.
  - No se probó: el PDF ni el modo servidor. Sin caso de prueba: `migrarTamanos` al restaurar un respaldo anterior a D-140 con versiones emitidas.
- **Publicado el 2026-12-12:** Memo lo aprobó ("Sí, publícalo") y pasó a `main`, junto con D-147. Con esto:
  - los 5 eventos de arriba piden un metro más de fondo y se reacomodan al abrirlos (lo movido a mano no; Charros tiene 1 pieza movida y Ameca 8);
  - los riders ya emitidos de esos eventos pueden marcar "cambios desde la vN".
- **Decisión de Memo pendiente:**
  - si los nombres deben contar para lo que se pide al lugar (hoy cuentan);
  - qué hacer con los coros de 50 voces o más (hoy se pide la base y el plano sale con nombres encimados).

### D-147 · 2026-12-11 · Stage plot automático: lo girado se mide como queda y cada quien con lo suyo junto
- **Pedido (Memo):** "dame el reporte de que paso con la creacion de stageplots, y sigue desarrollando una forma proporcional y amena de que se creen automaticamente". Después, con su respaldo del 2026-12-11: "fijate como me creo el stage de el evento de charros".
- **Qué pasaba en Charros (medido con su respaldo):**
  - una mesa girada 90° de Chester quedaba fuera del escenario, ahí y en otros 6 eventos: lo girado se medía como si no estuviera girado;
  - la batería de Manu, con su mesa y su atril atrás, ocupa 3.75 m de fondo contando su nombre, y el escenario mínimo tiene 4 m. No queda lugar para la fila del frente delante de ella: por eso Edgar acaba detrás de la batería y la fila se recarga a la derecha. Pasa en los 5 eventos donde Manu lleva batería acústica.
- **Decisión:**
  - una imagen girada se mide por lo que de verdad ocupa: al buscar lugar, al revisar encimados, al topar con la orilla del lienzo y al medir el acomodo guardado (`girada` y `extremos` en `app/src/plotAuto.ts`);
  - quien no ha guardado su acomodo: su toma, su amplificador y su mesa con laptop van siempre pegados a su instrumento, como parte de su grupo; ya no se colocan sueltos al final.
    - atrás: en línea junto a la pared del fondo, amplificador y toma hacia el centro, mesa hacia la orilla;
    - al frente y en los flancos: toma y amplificador detrás de la persona; la mesa, a un costado;
  - las guitarras de los flancos, si su lugar está ocupado, primero se mueven hacia el público. Antes solo podían irse hacia atrás o hacia el centro;
  - el nombre va centrado bajo su imagen; solo se recarga a un lado si centrado se saldría del plano (`ladoNombre`);
  - `.gitignore` ignora todo `app/public/__prueba-*` (antes solo los `.json`);
  - `app/scripts/hoja-plots.ts` saca de un respaldo la hoja con el plano de cada evento.
- **Cambia:** D-113 y D-120 en cuanto a cómo se mide el acomodo guardado para el escenario mínimo: ahora cuenta el giro.
  - Con los datos de hoy, ancho × fondo queda igual en los eventos de los dos respaldos.
  - Según el revisor: los m² cambian en 8 eventos (Charros 48.9 → 48.3; Hermosillo 42.3 → 41.3; Rise Up 41 → 41.3), y con una persona más o menos el ancho puede cambiar 1 m (15 de 387 combinaciones; ej. Hermosillo más Caro: 12 × 4 → 11 × 4).
- **Deducido, a revisar por Memo:** dónde va cada cosa junto al instrumento y sus distancias (0.15 m del instrumento, 0.1 m entre toma y amplificador).
- **No se hizo, porque cambia una regla de Memo:**
  - separar parejo a los del frente: cambia D-076 (juntos, de 25 a 70 cm entre cada quien). Se probó y se quitó;
  - dar más fondo al escenario mínimo: cambia D-070. Es la causa de que Charros salga amontonado. Ejemplo con 11 × 5.5 m en `proyectos/riders-muestras/plots-auto/1-charros.png`. **Decisión de Memo pendiente.**
- Probado: 143 pruebas, 4 nuevas (las 4 fallan con el código publicado). Pasó por `revisor-decisiones`.
  - Respaldo del 2026-12-11, 13 eventos: nada queda fuera del escenario (antes, una pieza en 7 eventos) y nada se encima entre personas distintas. Lo movido a mano en Ameca queda idéntico.
  - Respaldo del 2026-11-27, 12 eventos armados desde cero: sin encimados.
  - En `prueba.localhost`, Charros abre sin errores, con sus 34 piezas.
  - En Charros a 13 × 4 el cambio casi no se nota, y "Guitarra acústica 2" queda más pegada a Ale (según el revisor, 13 cm; antes 52): la batería ahora se mide 12 cm más honda.
  - No se probó: el PDF ni el celular. El movimiento de las guitarras hacia el público no tiene prueba propia.
- **Publicado el 2026-12-12**, junto con D-148 (Memo: "Sí, publícalo"). Cada evento se reacomoda al abrirlo (lo movido a mano no) y los riders emitidos pueden marcar "cambios desde la vN".

### D-146 · 2026-12-09 · El dominio es riders.tiempodedios.mx (con s)
- **Pedido (Memo):** "me equivoqué, siempre fue riders".
- **Decisión:**
  - la vista previa al compartir el link (`og:url` y `og:image` en `app/index.html`) apunta a `https://riders.tiempodedios.mx/`. Antes apuntaba a `rider.` (sin s), un nombre que no existe en el DNS, así que la imagen no cargaba;
  - el `CLAUDE.md` del proyecto y el comentario de `.github/workflows/desplegar.yml` dicen `riders.tiempodedios.mx`.
- **Cambia:** D-139 en cuanto al dominio de la imagen al compartir.
- Probado: pasan las 139 pruebas y los tipos. En el sitio publicado se revisó que la página traiga las dos etiquetas con `riders.` y que `og.png` responda. No se probó la vista previa en WhatsApp ni en otra app de mensajes; pueden guardar la anterior un tiempo.

### D-145 · 2026-12-08 · La app toma los Lineamientos de diseño de Tiempo de Dios v1.0
- **Pedido (Memo):** "aplica este nuevo lineamiento de diseño sin tocar funcionalidad", con el documento "Lineamientos de diseño · Tiempo de Dios, versión 1.0". Aprobó el inventario y el plan ("Sí, empieza") y, al ver las capturas de Entrar e Inicio, el resto ("Sí, sigue").
- **Decisión:**
  - el lineamiento completo queda en `proyectos/LINEAMIENTOS-DISENO-TDD.md`; sus tokens, tal cual, en `app/src/tokens.css`;
  - superficies: la barra lateral, la barra de celular, las llegadas públicas y todo lo flotante (ventanas, listas, avisos) van en Night; el área de trabajo va en crema;
  - Flame es el único acento. Los colores de datos (baby-blue, deep-sea, sol, lavanda, rosa) solo marcan estados y etiquetas;
  - títulos en mayúsculas con Archivo condensada; etiquetas y eyebrow en Plex Mono; botones de píldora (principal Flame, de línea y Night); campos transparentes con borde; tarjetas con línea y sin sombra; pestañas con línea Flame;
  - Entrar, Primer uso y Llena tu ficha llegan con una pantalla solo de texto en Night; lo demás aparece al bajar. El botón de la llegada es de línea, para que el botón Flame de la pantalla sea uno solo;
  - en Inicio e Integrantes las listas son renglones separados por línea; en celular cada renglón es una tarjeta compacta. El equipo técnico se ve igual que los músicos;
  - en celular el menú del evento abre a pantalla completa y se cierra con Escape; las áreas táctiles miden 44 px (los chips y enlaces conservan su tamaño y solo crece la zona que recibe el toque);
  - **no cambió:** la hoja del rider y su PDF, los colores de marca de cada ministerio y su editor, el escenario del plot y sus imágenes, textos, flujos, datos y cálculos.
- **Cambia:**
  - D-131 y D-132: se quita el modo oscuro y su selector. El lineamiento no admite selector de tema; la clave `riders-tema` que haya en el navegador se ignora;
  - D-083: se quita el color por sección. Todas las secciones usan Flame.
- Probado:
  - 139 pruebas pasan; tipos y formato limpios;
  - la hoja del rider de Hermosillo 2026, comparada elemento por elemento (1,046) contra la versión anterior: impresa sale idéntica, sin ninguna diferencia de estilo ni de posición. En pantalla queda unos 29 px más angosta a 1280 px porque el margen de página ahora es el del lineamiento;
  - en `prueba.localhost` con el respaldo del 2026-11-27 (Kayros · Live Planner): Entrar, Primer uso, Llena tu ficha de Manu (portada y pasos 2 a 5), Inicio, las siete secciones de Hermosillo 2026, Integrantes, Ministerio, Perfil, el Asistente y las listas desplegables, en escritorio;
  - en celular (375 px): ninguna pantalla tiene desplazamiento lateral; revisados Inicio, El escenario, El sonido, El rider, Integrantes y el menú del evento.
- No se probó: "reducir movimiento" del sistema (la regla es la del lineamiento, sin verificar en pantalla), Entrar con cuenta del servidor, Ayuda y el plot a pantalla completa.
- Pendiente:
  - publicado el 2026-12-08: Memo lo aprobó ("Sí, publícalo") y pasó a `main`. El sitio que responde es `riders.tiempodedios.mx` (con s); `rider.tiempodedios.mx` no existe en el DNS, y `og:url` y `og:image` de `app/index.html` (D-139) todavía apuntan ahí. Resuelto en D-146;
  - contraste: el Flame sobre crema en texto chico (eyebrow) y el blanco sobre Flame de los botones no llegan a AA (cerca de 3.3:1). Así los pide el lineamiento; si se quiere AA estricto, es un cambio al lineamiento.

### D-144 · 2026-12-08 · La antena en pedestal también va a medida de piso; lo demás alto se queda
- **Pedido (Memo):** "Sí, solo la antena". Fue su respuesta a "¿Paso también la antena en pedestal a medida de piso y dejo los instrumentos a su tamaño real?", después de ver la hoja con las 20 imágenes que seguían a su altura.
- **Decisión:**
  - la antena direccional en pedestal baja de 0.60 × 1.26 m a **0.28 × 0.59 m**. Memo eligió la antena, no el número: la medida es deducida, con la misma reducción que los pedestales (0.7/1.5), para que su tripié se vea igual que el de un pedestal de micrófono (`app/scripts/medidas.py`, `CAJA_M`);
  - **se quedan a su altura, por decisión de Memo:** pedestal de platillo y hi-hat (van a la escala de la batería dibujada), line array, contrabajo, cello, arpa y los alientos grandes (son instrumentos: con la regla del piso un contrabajo saldría más chico que una guitarra). La jirafa corta (0.70 × 0.75 m) también se queda;
  - la antena no la pone la app sola: solo sale de la biblioteca. Una antena puesta a mano toma la medida nueva centrada donde estaba; en lo emitido se ve como salió (D-075);
  - corre una sola vez (`d144-antena` en `store.ts`), junto a la de D-143 y con la misma función. Las medidas anteriores se guardan por pasos en `biblioteca.json`: `v2` (D-143) y `v3` (D-144).
- **Cambia:**
  - D-143 en cuanto a "nada más cambia de medida": ahora también la antena. Y cierra su pendiente de "lo demás que es alto";
  - D-141 en cuanto a la caja de la antena (0.6 × 1.5 m).
- Probado:
  - 139 pruebas pasan (una nueva: antena puesta a mano y emitida, con datos que ya pasaron por D-143; el pedestal no se vuelve a mover);
  - con el respaldo del 2026-11-27 (12 eventos, sin antena): todo queda igual que con D-143, 0 encimados;
  - el caso armado con grupos a mano acaba igual desde los cinco estados posibles de los datos (diferencia máxima de 1 cm, por redondeo);
  - pasó por `revisor-decisiones`: sin hallazgos que bloqueen. Corrió `migrar` con antena, pedestal y guitarra a mano más una versión emitida en cada estado: nada se recorre dos veces ni se queda sin recorrer, y recargar no mueve nada.
- No probado / pendiente:
  - no lo vi en navegador con una antena puesta (el respaldo no trae ninguna); la medida es deducida y Memo no la ha visto en un plano;
  - lo que la app acomoda junto a una antena puesta a mano se vuelve a armar, y un evento emitido con antena puede amanecer con "cambios desde la vN";
  - no corre en modo servidor (D-136): ahí una antena puesta a mano se encogería desde su esquina. Hoy no hay datos en servidor;
  - **para el próximo cambio de medidas:** agregar un paso nuevo (`v4`) en `PASOS` de `medidas.py` y su marca en `store.ts`; si se reusa el último, una imagen con dos medidas anteriores se movería dos veces;
  - siguen pendientes de D-143: que Memo confirme que las guitarras ya se ven bien, y un respaldo nuevo.

### D-143 · 2026-12-08 · Los pedestales altos miden lo que ocupan en el piso, no su altura
- **Pedido (Memo):** al ver las muestras de D-141/D-142: "Lo que quiero es que siempre que seleccione los instrumentos tengan una proporción con el escenario y con los demás instrumentos basada en lo que miden en la vida real. […] los stands de micrófono y los micrófonos están demasiado grandes […] las guitarras están demasiado pequeñas y evidentemente una batería es más grande". Vio el plano de Hermosillo con el pedestal a 1.5 m (A), 1 m (B) y 0.7 m (C) y eligió: "Sí, la C".
- **Qué salió mal antes (suposición mía):** le di a cada imagen su medida real tal como está dibujada, y el pedestal está dibujado de lado: quedó a su **altura** (1.5 m). Pero el plano es el piso visto desde arriba, y un pedestal ocupa unos 70 cm de piso, no 1.5 m. Además el dibujo trae el micrófono exagerado: a 1.5 m de alto el micrófono salía de 50 cm. Por eso los pedestales dominaban el plano y las guitarras (que sí miden su metro) se veían chicas.
- **Decisión:**
  - **elegido por Memo:** el pedestal recto con micrófono (de tripié y de base redonda, alámbrico e inalámbrico) mide **0.70 m** de alto en el plano. El micrófono dibujado queda de unos 23 cm;
  - **deducido, con la misma regla:** la jirafa alta baja de 1.6 a **1.0 m** (tripié más brazo); los dos pedestales sin micrófono bajan parejo con los suyos (0.58 m), para que el mismo pedestal con y sin micrófono siga a la misma escala;
  - son 21 imágenes (`app/scripts/medidas.py`, tabla `CAJA_M`: las cajas de D-141 achicadas parejo). **Nada más cambia de medida:** batería (2 m), teclados, guitarras (1 m de largo), amplificadores, monitores y tarimas quedan igual;
  - lo que acomoda la app se vuelve a armar solo. Lo puesto a mano (acomodos de las fichas, lo agregado, lo arrastrado, lo que llega de un acomodo) toma la medida nueva **centrado donde estaba**;
  - las versiones emitidas se ven como salieron (D-075): sus pedestales guardan el tamaño con que se emitieron y no se mueven;
  - corre una sola vez (`d143-piso` en `store.ts`), entre la de D-141 y la de D-142, y solo para datos que ya traían las medidas de D-141; los demás pasan directo a las medidas de hoy. Cada imagen que cambió guarda su medida anterior en `v2` (`biblioteca.json`).
- **Cambia:**
  - D-140 y D-141 en cuanto al pedestal de micrófono: ya no va a 1.5 m (lo había confirmado Memo sin verlo en el plano; al verlo eligió 0.7 m);
  - D-069 ("cada imagen con la medida real del objeto"): para los pedestales altos la medida es la del piso que ocupan, no la altura.
- **Respaldo:** StagePlot v2 le da a cada pieza una huella de ancho × fondo; ProSoundWeb recomienda dibujar a escala y no mezclar la vista de arriba con la de frente.
- Probado:
  - 138 pruebas pasan (dos nuevas: las medidas y la migración desde los dos estados que ya traían D-141, con lo emitido igual y sin moverse al recargar; y que el cambio no cuenta como cambio del acomodo, D-114. Una ajustada);
  - con el respaldo del 2026-11-27 (12 eventos): el escenario mínimo no cambia en ninguno y hay 0 encimados;
  - el caso armado con grupos a mano acaba idéntico desde los cuatro estados posibles (antes de D-140, tras D-140, tras D-141, tras D-142). Ahí Retiro Ameca vuelve de 11 × 4 a 10 × 4 m y baja de 10 a 3 encimados;
  - capturas de la app compilada, antes y después, en Hermosillo y en el caso con grupos a mano, sin errores;
  - pasó por `revisor-decisiones`: encontró que los datos con D-141 y sin D-142 quedaban corridos 25–40 cm y con lo emitido encogido (corregido: orden de la migración), y que el pedestal sin micrófono salía más grande que el mismo con micrófono (corregido: cajas parejas).
- No probado / pendiente de Memo:
  - **lo demás que es alto y sigue a su altura** (no lo toqué; no suponer reglas): antena en pedestal (1.26 m), pedestal de platillo y hi-hat (≈1 m), line array (1.1 m), contrabajo, cello, arpa y los alientos grandes. La jirafa corta (0.70 × 0.75 m) ahora se ve más grande que el pedestal alto. Se le enseñó en una hoja para que diga cuáles van a medida de piso;
  - las guitarras no cambiaron (miden 1 m de largo); Memo dijo que se veían chicas junto a los pedestales de 1.5 m. Falta que confirme con el plano nuevo;
  - un evento ya emitido puede amanecer con "cambios desde la vN": el borrador cambió de tamaños y lo emitido no;
  - no vi sus datos de hoy ni probé en su navegador; sigue pendiente un respaldo nuevo (guitarras de Alf y Edgar sobre el grupo de Manu);
  - no corre en modo servidor (D-136). Hoy no hay datos en servidor.

### D-142 · 2026-12-08 · Todo el plano a tamaño real, también lo acomodado a mano
- **Pedido (Memo):** "Todo a tamaño real". Fue su respuesta a "¿Dejo lo que acomodaste a mano como lo tenías, o lo paso todo a tamaño real?", después de ver los dos ejemplos de D-141.
- **Decisión:**
  - lo que estaba acomodado a mano pasa a su medida de verdad: los acomodos guardados en las fichas, lo agregado a mano, lo que alguien arrastró en un evento y lo que llega de un acomodo;
  - cada imagen cambia **desde su centro** (lo mismo que hace "Volver al tamaño real"); giro y volteo se quedan. Los grupos hechos a ojo pueden quedar encimados y hay que reacomodarlos: Memo lo vio en el ejemplo y lo eligió así;
  - se pierde el tamaño propio de todas las imágenes, también el que alguien haya puesto a propósito con "Tamaño" (D-111): ya no se distingue del que puso D-141. Se puede volver a poner a mano;
  - las versiones emitidas no se tocan: se ven como salieron (D-075);
  - corre una sola vez (`d142-real` en `store.ts`), después de la de D-141, así que da igual en qué estado estén los datos;
  - "Volver al tamaño real" se queda, en una imagen y en varias elegidas;
  - **arreglo de paso (venía de D-140):** una cuenta nueva nacía sin las marcas de "una sola vez". Lo que alguien acomodaba a mano en su primera sesión se "migraba" al recargar: un micrófono arrastrado se corría 27 cm y un tamaño puesto a mano se perdía. Ahora los datos nacen con las marcas (`cargar` en `store.ts`).
- **Cambia:**
  - D-141 en cuanto a lo acomodado a mano: ya no se conserva como se veía, pasa a tamaño real. Las medidas de D-141 (`CAJA_M`) no cambian;
  - D-111: los tamaños puestos a mano antes de hoy se pierden, y ya no quedan tamaños fuera de 40–400 % en datos vivos (solo en lo emitido).
- Probado:
  - 136 pruebas pasan (una nueva: lo creado en una cuenta nueva no se mueve al recargar; falla sin el arreglo. Dos ajustadas: `migrar` deja todo sin tamaño propio y con el centro donde se veía; pasar a tamaño real conserva lo movido a mano en el evento y no cambia lo emitido);
  - el caso armado como el de Memo acaba idéntico partiendo de los tres estados posibles: datos de antes de D-140, datos tras D-140 y datos tras D-141;
  - en `prueba.localhost`, con ese caso en Retiro Ameca: ninguna imagen con tamaño propio, sin errores;
  - 0 encimados en los 12 eventos del respaldo del 2026-11-27 (ese respaldo no trae nada acomodado a mano);
  - pasó por `revisor-decisiones`: encontró lo de la cuenta nueva (corregido) y pidió anotar lo de D-111 y lo de los eventos emitidos.
- No probado / pendiente de Memo:
  - en el caso armado, el escenario mínimo de Retiro Ameca pasa de 10 × 4 a 11 × 4 m y quedan 10 encimados dentro de los grupos hechos a mano: es lo esperado; se arregla reacomodando cada grupo en su ficha;
  - un evento ya emitido puede amanecer con "cambios desde la vN": es cierto, el borrador cambió de tamaños y lo emitido no;
  - quien abrió una cuenta entre D-140 y hoy y acomodó algo a mano en su primera sesión ya lo tiene corrido; no se puede distinguir para arreglarlo;
  - **no vi sus datos de hoy.** Sigue pendiente un respaldo nuevo si las guitarras de Alf y Edgar siguen cayendo sobre el grupo de Manu;
  - las medidas siguen siendo deducidas (D-141): si se corrige una, esa imagen cambia de tamaño en todos lados, sin recolocación;
  - no corre en modo servidor (D-136). Hoy no hay datos en servidor.

### D-141 · 2026-12-07 · Medidas del plano imagen por imagen, y lo acomodado a mano se queda como estaba
- **Pedido (Memo):** con una captura de su plano después de D-140: "nambre se ve peor". Y luego: "Si tienes que hacer un analisis imagen por imagen para identificar que es y darle sus proporciones reales, hablando de todas las imagenes de riders del stageplot, hazlo es una inversion valiosa".
- **Qué salió mal en D-140 (suposición mía):** supuse que bastaba dejar la base y el centro de cada imagen en su lugar. En un grupo acomodado a ojo no basta: un pedestal que Memo acomodó viéndolo de 0.95 m pasó a 1.5 m y se encimó con lo de junto (su batería con mesa, atril, pedestales y tomas; los teclados con octapad y banco).
- **Decisión — medidas:**
  - se revisaron las 387 imágenes una por una. La regla por familia de D-140 (lado más largo = medida real) estaba bien para la mayoría y se queda;
  - 112 imágenes cambian: ahora tienen **ancho y alto reales** del objeto tal como está dibujado, y el dibujo se ajusta para caber en esa caja (`app/scripts/medidas.py`, tabla `CAJA_M`, por imagen o por familia). Sirve para lo que se ve de lado o cuando dos imágenes de la misma familia son cosas distintas;
  - ejemplos: banco de piano 1.06 × 1.20 → 0.49 × 0.55 m; torre de truss 0.5 → 1.8 m; subwoofer 0.65 → 1.1 m de ancho; consola de monitores grande 0.6 → 1.3 m; consola de luces chica 1.0 → 0.48 m; pianos de cola 1.5 m de ancho (el de concierto, 2.64 m de largo); violín 0.42 → 0.60 m; pedestal de jirafa alto, 1.5 a 1.6 m;
  - el pedestal recto **con micrófono** sigue en 1.5 m (confirmado por Memo en D-140). Los dos pedestales **sin micrófono** bajan: el de tripié a 1.25 m y el de base redonda a 1.22 m, porque el micrófono es lo que los lleva a 1.5 (deducido);
  - baterías (1.9 m), guitarras, teclados, monitores de piso, tomas, luces y tarimas quedan como estaban. El in-ear sigue en su mínimo de 25 cm (D-069).
- **Decisión — lo acomodado a mano:**
  - lo que alguien acomodó a mano **se queda como se veía antes de D-140**: cada dibujo del mismo tamaño y en el mismo lugar, también girado o volteado. Una sola regla de "a mano": los acomodos guardados en las fichas, lo agregado a mano, lo que alguien arrastró en el evento, lo que llega de un acomodo y las versiones emitidas (D-075);
  - para eso la imagen guarda un tamaño propio (el "Tamaño" de D-111). Ejemplo: un pedestal acomodado a mano queda en 63 %. Si el dibujo cambiaba menos de 4 %, se queda en tamaño real;
  - **"Volver al tamaño real"** la pasa a su medida de verdad. Ya estaba en "más opciones" de una imagen; ahora también sale en la barra cuando hay varias elegidas (por ejemplo con "Todo lo de Manu") y alguna trae tamaño propio. Cada una cambia desde su centro; después hay que reacomodar el grupo;
  - lo que acomoda la app y nadie movió se vuelve a armar a tamaño real;
  - corre una sola vez (`d141-medidas` en `store.ts`), partiendo de donde estén los datos: de antes de D-140, o ya recolocados por D-140 (entonces deshace primero ese paso).
- **Cambia:**
  - D-140 en cuanto a (1) qué mide cada imagen: 112 pasan de "lado más largo" a "ancho y alto reales"; (2) lo ya puesto a mano: ya no pasa a tamaño real con base y centro en su lugar, se conserva como se veía;
  - D-111 en cuanto al rango: la migración puede dejar un tamaño fuera de 40–400 % (un pedestal recto de base redonda queda en 27 %; una torre, en 26 %). La barra y los botones aceptan ese valor como tope; a mano sigue sin poderse pasar de 40–400 %.
- Probado:
  - 136 pruebas pasan. Nuevas: lo acomodado a mano conserva tamaño y lugar, con giro y volteo; `migrar` da lo mismo partiendo de datos viejos y de datos con la marca de D-140, y correrla otra vez no mueve nada. Se quitó la prueba de la recolocación de D-140, que ya no existe;
  - un caso armado como el de Memo (batería con dos jirafas inclinadas, mesa con laptop, atril, banco, tomas, monitor; teclados con octapad, pedestales, banco y mesa), pasado por el código de D-140 y luego por el de hoy: cada dibujo queda a menos de 1 cm de donde estaba;
  - en `prueba.localhost`, con ese caso en Retiro Ameca: el plano, el rider, la barra de tamaño con una pieza en 27 % (el "+" la sube a 31 %, sin brincar a 40) y "Volver al tamaño real" con todo lo de Diego elegido;
  - 0 encimados en los 12 eventos del respaldo del 2026-11-27, y el escenario mínimo de los 12 no cambia;
  - la mesa con laptop se dibuja bien (la laptop mide 30 % de la mesa): no era un error;
  - pasó por `revisor-decisiones`. Encontró: dos reglas distintas de "a mano" (lo de la app arrastrado pasaba a tamaño real), tamaños fuera de 40–400 % que trababan la barra, el in-ear a 45 cm contra D-069 y que faltaba prueba del arranque en `store.ts`. Los cuatro quedaron corregidos.
- No probado / pendiente de Memo:
  - **decisión de Memo:** en un mismo plano queda lo acomodado a mano como se veía (pedestal de 0.95 m) junto a lo que pone la app a tamaño real (1.5 m). El revisor lo marcó como choque con D-069. Se dejó así porque de "como se veía" se puede pasar a tamaño real con un botón, y al revés no. Se le mandaron los dos ejemplos;
  - **no vi sus datos de hoy**: el respaldo del 2026-11-27 no trae acomodos en fichas, versiones emitidas ni piezas agregadas a mano. Con un respaldo nuevo reviso por qué las guitarras de Alf y Edgar cayeron sobre el grupo de Manu;
  - lo que se haya acomodado entre D-140 y D-141 (unas horas) se trata como recolocado por D-140: queda más chico y corrido;
  - si D-140 topó una imagen contra la orilla del lienzo, ese pedazo no se puede deshacer (pedestales pegados al fondo: hasta 3 cm);
  - las medidas de `CAJA_M` y `LARGO_M` son deducidas viendo cada imagen: revisarlas en bloque (se le mandaron tres hojas con las 112 que cambiaron). Si después se corrige una medida, lo acomodado a mano con esa imagen cambia de tamaño y haría falta otra recolocación;
  - no corre en modo servidor (D-136), igual que D-140. Hoy no hay datos en servidor.

### D-140 · 2026-12-07 · PDF sin tablas cortadas, y plano a escala y sin encimados
- **Pedido (Memo):** "creo que podemos hacer que los pdf esten mejor acomodados. en el sentido de que no se corten tablas a la mitad entre paginas y que este bien distribuida y que sea facil de entender esteticamente, y otra cosa, el escenario que se crea suele tener instrumentos que se sobreponen y todavia no veo una relacion realistica de proporciones entre el tamaño de las cosas e instrumentos en el stageplot".
- **Decisión — el PDF:**
  - ningún renglón de tabla, punto de lista ni bloque se parte entre dos páginas; el encabezado de la tabla se repite en cada página;
  - una tabla de hasta 12 renglones se queda entera (si no cabe, pasa completa a la página siguiente); las largas (lista de canales) sí se reparten, pero nunca dejan un renglón solo arriba o abajo;
  - ningún título se queda solo al pie de la página, y el pie de la hoja no se va solo a una página;
  - la lista de canales y la de salidas tienen anchos fijos por columna: ya no se corta la columna de Notas en el borde de la hoja;
  - letra un poco más chica en tablas y márgenes de hoja fijos. Hermosillo pasó de 15 a 9 páginas, Eleva de 16 a 9, Ameca de 4 a 3;
  - el PDF se guarda con el nombre "Ministerio · Evento · Rider".
- **Decisión — el plano:**
  - **tamaños:** antes la medida real se le daba al ancho del archivo, y casi todos traen borde transparente o están vistos de lado, así que salían más chicos. Ahora se mide el dibujo, y su lado más largo es la medida real del objeto (`app/scripts/medidas.py`, tabla `LARGO_M`). Ejemplo: el pedestal recto pasó de 0.92 a 1.5 m de alto; la batería mide 1.9 m; un teclado de 88, 1.35 m;
  - lo que ya estaba puesto se recoloca una sola vez con su base y su centro donde estaban (eventos, acomodos de las fichas y versiones emitidas). Eso no cuenta como "cambió su acomodo": lo movido a mano en el evento se queda (D-114);
  - **encimados:** el nombre de cada quien aparta su lugar (uno largo se parte en dos renglones), las guitarras eléctricas apartan su flanco antes de repartir la fila del frente, y lo movido a mano se esquiva con imagen y nombre por separado;
  - la fila del frente sigue al centro del escenario (D-076, D-077): se aparta lo mismo en los dos flancos;
  - la letra de nombres y medidas crece y se achica con el plano; "Escenario mínimo: A × B m" pasó a la franja de PÚBLICO y los metros del ancho van arriba, para que no tapen a nadie;
  - `scripts/revisar-encimados.ts <respaldo.json>` lista lo que se encima (imágenes y nombres) en cada evento.
- **Cambia:** D-069 en cuanto a qué se mide: ya no es el ancho del archivo, es el lado más largo del dibujo. El mínimo visible sigue en 25 cm.
- Probado:
  - 135 pruebas pasan (tres nuevas: banda completa con un nombre largo sin encimados; la migración respeta lo movido a mano y lo emitido; la fila queda al centro);
  - 0 encimados en los 12 eventos del respaldo del 2026-11-27, al abrirlos y armados desde cero;
  - PDF de 7 eventos generados y revisados página por página (Hermosillo, Ameca, Eleva, Tapalpa, San Luis Potosí, Rise Up, Irapuato);
  - en `prueba.localhost`: El escenario (arrastrar, paleta de imágenes), el rider en pantalla y modo oscuro, con Hermosillo y Eleva.
  - Pasó por `revisor-decisiones`: encontró que la migración borraba lo movido a mano, que la fila se descentraba y que lo emitido no se migraba. Los tres quedaron corregidos.
- No probado / pendiente de Memo:
  - el pedestal de micrófono a 1.5 m: **confirmado por Memo** ("Sí, 1.5 m", 2026-12-07);
  - las demás medidas de `LARGO_M` son deducidas: revisarlas en bloque;
  - el respaldo no trae acomodos guardados en fichas. Un acomodo con pedestal y algo justo detrás puede quedar encimado, porque el pedestal ahora es más alto y la app no mueve lo que la persona acomodó. Correr `revisar-encimados.ts` con un respaldo reciente;
  - si el acomodo de alguien tiene un pedestal como lo más al fondo, su escenario mínimo puede crecer medio metro (D-113: cuenta lo que de verdad ocupa);
  - un evento ya emitido puede amanecer con "cambió desde que se emitió": es cierto, su plano se volvió a armar;
  - la recolocación es de una sola vez y no corre en modo servidor (D-136). Hoy no hay datos en servidor; lo que suba después ya va migrado desde el navegador;
  - en celular (plano de 293 px con 13 personas) algunos nombres todavía se tocan: la letra no baja de 7 px para que se lea. En pantalla completa no pasa;
  - no probé imprimir desde Safari (los PDF salieron con Chromium), ni el paso del acomodo dentro de "Llena tu ficha".

### D-139 · 2026-12-02 · Logo de Riders en la pestaña y al compartir el link
- **Pedido (Memo):** "hazme un logo para riders para que me aparezca cuando comparto la app y en las pestañas". De tres opciones escogió la A.
- **Decisión:**
  - ícono: fondo noche, R naranja flama (Archivo 900, ancha como la palabra "Riders" de la app) y la raya naranja corta arriba, como en los logos de TdD;
  - sale en la pestaña (`icono-32.png`, `icono-192.png`) y al guardar la app en el teléfono (`apple-touch-icon.png`, cuadrado: el iPhone redondea las esquinas solo);
  - al compartir el link (WhatsApp, iMessage, redes) sale `og.png`: "RIDERS" en naranja con la raya, la frase del inicio ("Guarda una vez quiénes son y qué necesitan…"), `RIDER.TIEMPODEDIOS.MX` y "TIEMPO DE DIOS";
  - las etiquetas están en `app/index.html`. La imagen al compartir apunta a `https://rider.tiempodedios.mx/og.png`: si cambia el dominio, hay que cambiarla ahí.
- Probado:
  - 132 pruebas pasan y la compilación lleva las cuatro imágenes;
  - en `prueba.localhost` las cuatro imágenes abren y no hay errores.
  - No probé la vista previa real de WhatsApp: necesita la app publicada. WhatsApp guarda la vista previa de cada link un tiempo, así que un link ya compartido puede tardar en mostrar la nueva.

### D-138 · 2026-12-02 · Modo servidor: ya no se pisa lo que escribió Management ni lo que cambió otra persona
- **Pedido (Memo):** "Sí, empieza". Es la Etapa 0 de la auditoría (`proyectos/AUDITORIA-2026-12-02.md`): arreglos que no necesitaban decisión.
- **Decisión:**
  - al guardar a un músico, Riders ya no manda su teléfono: el que escribió Management se queda. El instrumento solo se manda si Riders tiene uno (E1, 6C, 7B);
  - después de guardar un evento, Riders recuerda la versión nueva solo de la parte que guardó (datos o rider); así el siguiente guardado no choca solo (E2);
  - si al volver a cargar hay cambios de otra persona, se juntan pieza por pieza: un músico, un evento o un dato del ministerio. Lo que solo cambió la otra persona se toma de ella; solo si los dos cambiaron lo mismo sale el aviso de choque (E3);
  - si otra persona borró algo que yo estaba editando, sale el aviso "Otra persona borró algo que estabas editando aquí…" con OK;
  - en el aviso de choque ("¿Con cuál te quedas?"), quedarse con lo de la otra persona solo cambia lo que chocó; lo demás de la pantalla se queda;
  - un evento sin fecha ya no se marca "fecha por revisar" (RC-5);
  - si dos personas emiten versión a la vez, la segunda ve el aviso de choque en lugar de un error (CI-5);
  - no se guarda mientras se escribe el lugar, la fecha o la hora de llegada; se guarda al salir del campo (RC-6);
  - una copia de rescate que no se ha descargado vuelve a avisar al abrir la app (RC-7);
  - modo sin cuenta: si otra pestaña cambió los datos y aquí hay cambios sin guardar, se deja de guardar hasta escoger cuál queda (RC-4).
- Probado:
  - 132 pruebas pasan (nuevas para E1, E2, E3, RC-5, RC-7 y borrados), y la prueba de ida y vuelta de Management con un teléfono escrito allá: el teléfono y el instrumento siguen después de que Riders reordena y renombra;
  - en el ensayo local (`localhost:5180`, con la base de Management de prueba) la app carga sin errores. No probé a mano el choque pieza por pieza con dos navegadores: la cuenta del ensayo que entra en Riders no tiene ministerios; queda para la lista de revisión del despliegue.

### D-137 · 2026-12-02 · El link de "Pedir su ficha" abre la ficha
- **Pedido (Memo):** "Sí, R3". Es el tercer paso para dejar Riders lista para la fusión con Management (`proyectos/ECOSISTEMA.md` §6).
- **Antes:** el link estaba escrito a mano como `https://riders.tiempodedios.mx/ficha/<id>`. Le faltaba el `#`, así que no abría la ficha (la ruta que entiende la app es `#/ficha/<id>`), y apuntaba a ese dominio aunque la app corriera en otro.
- **Decisión:**
  - el link se arma con la dirección donde corre Riders más `#/ficha/<id>`, igual que las demás rutas de la app y que el regreso del inicio de sesión;
  - sigue siendo maqueta: hoy el link solo funciona en el navegador donde están los datos. Que le sirva a otra persona depende de la fusión (cuentas ligadas al link del ministerio, ECOSISTEMA.md).
- Probado:
  - 125 pruebas pasan;
  - en `prueba.localhost`, en Integrantes → Chester → Editar → Pedir su ficha, el link sale como `http://prueba.localhost:5178/#/ficha/int_g8u7e88vmu`, y al abrirlo aparece "Hola, Chester: Kayros · Live Planner te pide tu ficha técnica".

### D-136 · 2026-12-02 · Las migraciones de Riders llegan a los datos del servidor
- **Pedido (Memo):** "Sí, R2". Es el segundo paso para dejar Riders lista para juntar su base con la de Management (`proyectos/ECOSISTEMA.md` §6).
- **Antes:** en modo servidor, los datos no pasaban por los arreglos de datos viejos (`migrar()`). Si un cambio futuro de la app cambiaba la forma de los datos, lo guardado en el servidor se quedaba con la forma vieja.
- **Decisión:**
  - al abrir en modo servidor, los arreglos que corren en cada carga (por ejemplo D-099, D-107, D-112) se aplican a lo que se ve;
  - lo que cambiaron sube al servidor con el siguiente guardado; no se guarda solo al abrir, para que un guardado rechazado no recargue y vuelva a intentarlo sin fin;
  - los arreglos de una sola vez (D-100, D-104, D-105, D-106) **no** corren en el servidor: sus marcas viven en cada navegador, así que otro navegador podría repetirlos, y todo lo que está en el servidor se escribió con la app ya al día;
  - **regla nueva:** un arreglo de datos que deba llegar al servidor tiene que poder correr en cada carga, sin marca (anotado en `CLAUDE.md`);
  - el modo local no cambia.
- Código: `migrar(d, servidor)` con `falta(marca)` en `store.ts`; la carga de `useStoreServidor`.
- Probado:
  - 125 pruebas pasan, 2 de ellas nuevas en `servidor.test.ts`: un nombre de forma traído de Live Planner se limpia y sube como un solo guardado del integrante, sin volver a cambiar nada; D-104 no corre en el servidor y en el navegador sí;
  - la prueba `riders-ida-y-vuelta` de Management pasa;
  - en `prueba.localhost`, el modo local abre y guarda igual, con sus 4 marcas y sin errores;
  - **sin probar contra un Supabase real**, porque todavía no existe.

### D-135 · 2026-12-02 · Riders ya no borra datos guardados que no puede abrir
- **Pedido (Memo):** "Sí, R1". Es el primer paso para dejar Riders lista para juntar su base con la de Management (`proyectos/ECOSISTEMA.md` §6).
- **Antes:** si los datos guardados no se podían abrir (archivo dañado, otra versión o un arreglo de datos viejos que falla), la app arrancaba vacía y a los 400 ms guardaba encima. Los datos se perdían sin aviso.
- **Decisión:**
  - antes de que nada escriba, la app copia lo guardado aparte, en la clave `<clave del usuario>:rescate:<fecha>`;
  - sale un aviso arriba con **Descargar la copia** (baja `riders-rescate-AAAA-MM-DD.json`, idéntico a lo guardado) y **OK** para cerrarlo;
  - el aviso sale también en la primera página ("Dile al lugar qué necesitas…"), que es a donde llega quien perdió sus datos;
  - si el navegador está lleno y no deja hacer la copia, la app **no vuelve a escribir** en esa clave: lo original queda intacto, la barra dice "No se pudo guardar" y el aviso no tiene OK, para que nadie lo pase por alto;
  - el modo servidor no cambia (que las migraciones lleguen al servidor es R2, otro paso).
- Código: `cargar()`, `Rescate` y `descargarRescate()` en `store.ts`; `avisoRescate` en `App.tsx`.
- Probado:
  - 123 pruebas pasan, 3 de ellas nuevas en `calc.test.ts`; la prueba `riders-ida-y-vuelta` de Management también pasa;
  - en `prueba.localhost`, con la mitad del respaldo de Memo como datos dañados: la copia quedó idéntica (63 241 caracteres), la descarga también, el aviso se ve bien en escritorio y a 375 px, y OK lo cierra;
  - con el almacenamiento lleno a propósito: no se hizo copia, lo original siguió intacto aunque se creó un grupo nuevo, y la barra dijo "No se pudo guardar".

### D-134 · 2026-12-02 · Arreglos de la auditoría: modo servidor más seguro y un servidor de desarrollo que no se cae
- **Pedido (Memo):** después de `/ponytail-audit`, "Todo, del 1 al 5".
- **Decisión:**
  - **Choque con otra persona (modo servidor):** mientras el aviso de "¿con cuál te quedas?" está en pantalla, no se guarda nada. Antes, seguir escribiendo mandaba lo propio encima y borraba lo de la otra persona antes de elegir.
  - **Lo que otra persona borró no regresa:** cuando Riders vuelve a leer el servidor sin tocar la pantalla (después de un choque o de una falla de red), ahora también quita lo que otros borraron, no solo agrega lo que crearon. Lo creado aquí y aún sin guardar se queda. Antes, un integrante o evento borrado por otro se volvía a crear con el siguiente guardado.
  - **Sin internet, un solo reintento:** se reintenta cada 10 segundos con un solo reloj, sin importar cuántos cambios se hagan sin red. Antes, cada cambio empezaba su propio ciclo de reintentos.
  - **El servidor de desarrollo ya no se atora:** las funciones sueltas salieron de las pantallas a dos archivos sin pantallas: `secciones.ts` (secciones del evento y piezas del sonido) y `personas.ts` (`nuevaPersona`, `alternarTalkback`, `eventoDeFicha`, `useEditar`). Evento, Ficha, Roster y Guiado ahora solo exportan pantallas, y la recarga en caliente las acepta sin ciclos.
  - **Se quitó `modo` del contexto:** los modos se quitaron en D-090 y nadie lo leía. El campo se queda en los datos guardados para no romper respaldos viejos.
  - El modo local, el de todos los días, no cambia.
- **Cambia:** D-133 en cuanto a cómo se resuelve un choque y qué pasa con lo borrado por otros.
- Probado: 120 pruebas pasan (2 nuevas: lo borrado por otro no regresa, y un ministerio borrado por otro no se vuelve a crear), tsc limpio. Al tocar cinco pantallas a la vez con la página abierta, el servidor hace cinco recargas limpias, sin ciclos. En `prueba.localhost` con el respaldo de Kayros · Live Planner: El sonido de Hermosillo 2026 se ve, "+ Agregar persona" crea a alguien con voz, el micrófono de comunicación se prende y apaga, y el Asistente abre, sin errores en la consola.
- **Sin probar:** los arreglos 1 y 3 viven en el guardado contra el servidor, que solo se puede probar con un Supabase desplegado; no tienen prueba automática porque son parte del hook. Quedan en la lista de revisión de quien despliegue.

### D-133 · 2026-11-28 · Riders se puede conectar al servidor de Management, sin cambiar el modo de siempre
- **Pedido (Memo):** en la etapa 4 del diseño de Management eligió que Riders guarde en piezas, "siendo muy cuidadosos de no romper nada que ya me funciona en Riders".
- **Decisión:**
  - **Sin servidor configurado, Riders es el de siempre:** cuentas de mentira y datos en este navegador. Nada cambia.
  - **Con servidor (Supabase de Management), cada quien elige** al entrar: su cuenta en línea (link al correo o Google) o "Usar sin cuenta (en este navegador)", que es el modo de siempre.
  - **Con cuenta, los datos viven en el servidor** y se ven igual en cualquier computadora o teléfono.
    - Se guarda solo lo que cambió.
    - Si otra persona cambió lo mismo, se pregunta con cuál quedarse.
    - Sin red, no dice "Guardado" y lo vuelve a intentar.
  - **Si el servidor está vacío y este navegador tiene datos,** Riders lo dice y ofrece subirlos; nunca parece que se perdieron.
  - **"Subir mis datos al servidor"** en Mi perfil: se agregan como ministerios nuevos; nada se reemplaza ni se borra del navegador. Restaurar un respaldo con cuenta también agrega, no reemplaza.
  - **Avisos del rider** arriba del evento, solo con cuenta: "Juan declinó y sigue en el rider" → [Quitar del rider]; "Ana confirmó y no está en el rider" → [Agregar]. **El rider nunca cambia solo**: el botón hace lo mismo que la casilla de "¿Quiénes van?".
  - **Cambiar fecha, lugar u hora de llegada** de un evento con confirmados pregunta "Se pedirá reconfirmar a N personas". El lugar pregunta al salir del campo, no con cada tecla. Si no se acepta, regresa a como estaba.
  - **Invitados de un solo evento** (los que se agregan en Management): solo salen en su evento, no cuentan en Integrantes ni en los conteos, y no pasan a eventos nuevos ni a "Igual que la última vez".
  - **"Eliminar ministerio"** con cuenta solo lo ve el líder.
  - En el código: `servidor.ts`, `nube.ts`, `sesion.ts`, `EntrarNube.tsx`, `useStoreServidor` en `store.ts` (el `useStore` de siempre no cambió) y `dePlanta`, `visiblesEn` y `rolDe` en `calc.ts`.
- **Cambia:** D-093 en cuanto a que, con servidor, también hay cuentas reales (las de mentira se quedan para "Usar sin cuenta"); D-097 en cuanto a que, con cuenta, los datos ya no viven en cada navegador.
- **Revisión:** el revisor de decisiones encontró 8 fallas en el modo servidor y todas se corrigieron con su prueba.
  - Invitados que se colaban en eventos nuevos.
  - Un reintento o un choque que podía borrar lo que otra persona creó.
  - Recargar encima de lo no guardado.
  - Subir sin decir qué pasó.
  - Avisos pedidos en cada redibujo.
  - Reconfirmar sin red.
  - Reordenar mandaba guardar a los invitados.
  - Faltaban pruebas.
- **Probado:**
  - **Pruebas automáticas:** 118 de Riders pasan (12 nuevas). En `app-ministerio/supabase`, tu respaldo real sube al servidor de prueba y regresa idéntico: mismos canales, plot y versiones de cada evento.
  - **En `prueba.localhost`** con la copia del respaldo, modo local: Kayros · Live Planner, Hermosillo 2026, marcar y desmarcar en "¿Quiénes van?", que guarde, que no salga la banda de avisos, Mi perfil con su texto de siempre e Integrantes con su conteo.
  - **Sin probar:** el modo con cuenta contra un Supabase real, porque todavía no hay uno desplegado. Está en la lista de revisión de quien despliega.

### D-132 · 2026-11-28 · Claro u oscuro con un botón siempre a la mano
- **Pedido (Memo):** "No me encanta que esté en mi perfil, me gustaría que fuera simplemente un botoncito que le puedo picar siempre, sin importar en qué parte de la página esté."
- **Decisión:**
  - un **botón de luna o sol** que cambia entre claro y oscuro con un toque. Muestra el modo al que vas a cambiar: luna en claro, sol en oscuro;
  - está en todas las pantallas: en computadora, abajo en la barra lateral junto a ES/EN; en celular, arriba junto a tu inicial; y en las páginas sin barra (primer uso y la ficha que llena cada integrante), junto al idioma;
  - se quitó la fila **Apariencia** de Perfil;
  - hasta el primer toque la app sigue al sistema, como antes. Ya no hay botón para regresar a "Automático": una vez elegido, se queda en lo elegido;
  - sigue guardándose en ese navegador (`riders-tema`), y la hoja del rider sigue siempre blanca;
  - código: `BotonTema` en `ui.tsx`; `tema.ts` avisa a todos los botones al cambiar y arranca desde `main.tsx`.
- **Cambia:** D-131 en cuanto a dónde se elige (ya no en Perfil) y a que "Automático" ya no se puede elegir.
- Probado: 106 pruebas pasan, tsc limpio. En `prueba.localhost` con el respaldo de Kayros: el botón pasa de claro a oscuro, se guarda, los dos botones (barra lateral y celular) cambian juntos de ícono, y en celular (375 px) queda arriba sin desbordes. No probé la página de la ficha del integrante.

### D-131 · 2026-11-28 · Elegir modo claro u oscuro
- **Pedido (Memo):** "Quiero que la aplicación le añadamos la capacidad de elegir modo oscuro o modo día, o sea, blanco o oscuro."
- **Decisión:**
  - en **Perfil → Preferencias**, debajo de Idioma, una fila **Apariencia** con tres opciones: **Claro**, **Oscuro** y **Automático**;
  - **Automático** es lo que la app hacía hasta hoy: sigue al sistema y cambia sola si la Mac o el celular cambian. Por eso empieza en Automático y nadie ve un cambio hasta que elija;
  - la elección se guarda **en ese navegador** (clave `riders-tema`), no en los datos del ministerio ni en el respaldo: cada quien la elige en su equipo, y un integrante que abre su ficha ve la app como tenga su teléfono;
  - **la hoja del rider sigue siempre blanca**, también en oscuro, porque es lo que se imprime y se manda (D-083);
  - código: `app/src/tema.ts` pone `data-theme` en la página; los colores oscuros de `styles.css` ya no dependen del sistema, sino de ese valor.
- Probado: 106 pruebas pasan, tsc limpio. En `prueba.localhost` con el respaldo de Kayros: Claro, Oscuro y Automático; se recuerda al recargar; Automático cambia en vivo al cambiar el sistema; la hoja del rider queda blanca en oscuro; en celular (375 px) sin desbordes.

### D-130 · 2026-11-28 · Pulido de diseño con unslop
- **Pedido (Memo):** un borrador de lo que haría unslop "para darle un mejor diseño", luego "verlo localmente como en una prueba" y al final "Sí, quédatelo".
- **Diagnóstico de unslop** (`revision-unslop/borrador.md`): poca basura de IA y una marca real (TdD), así que el modo fue **pulido**, no rediseño. Se conservaron la paleta, la letra Archivo, la flama y el orden de las pantallas.
- **Decisión:**
  - **Color:** el naranja va solo en la acción principal y en lo elegido de verdad.
    - Las opciones elegidas ("Nosotros / El lugar") pasan a gris suave.
    - La línea bajo el encabezado baja de 8 px a 2 px.
    - La etiqueta del evento es un contorno discreto.
    - En El rider queda un solo botón naranja ("Emitir"); "Imprimir o guardar PDF" pasa a secundario.
    - Se quitó el degradado de las tarjetas vacías.
  - **Letra:**
    - etiquetas en mayúsculas y minúsculas normales, sin letras separadas;
    - de 21 tamaños a 10;
    - nombres, botones y etiquetas un poco menos gruesos; los títulos grandes conservan la Archivo gruesa.
  - **Espaciado y esquinas:** todo en la cuadrícula de 4 px (antes 222 medidas fuera) y esquinas de 4, 8, 12 y 16 px (antes 12 medidas).
  - **Íconos:** un solo juego de íconos de línea (trazos de lucide, sin dependencia nueva) en lugar de signos de texto: barra del stage plot, deshacer y rehacer, Asistente, flechas, ✓ y ✕.
  - **Acomodo:**
    - las secciones del evento son más anchas en computadora (960 px);
    - en celular, el Asistente va en la barra de arriba en vez de flotar sobre los campos;
    - en celular, el encabezado ya no repite fecha ni lugar, y conserva el estado ("Sin emitir · Guardado").
  - **Texto:** "¡Listo, gracias!" → "Listo, gracias".
  - **Código:** casi todo en `app/src/styles.css`; los íconos son `Ico` en `app/src/ui.tsx`.
- **Cambia:**
  - D-083, en cuanto a cuánto naranja y qué tan gruesa la letra en elementos secundarios;
  - D-090, en cuanto al botón flotante del Asistente en celular.
- Probado:
  - primero en una rama de prueba (`prueba-unslop`), que Memo revisó en su navegador antes de aprobarla;
  - en `prueba.localhost` con una copia del respaldo (Kayros), las 11 páginas en computadora y celular: sin desbordes y sin errores;
  - pasan las 106 pruebas.
- **Pendiente del borrador:** Inicio con poco contenido se ve vacío, y la ilustración para pantallas vacías.
- **También entran al historial** los reportes de Elephant Goldfish sobre PLAN.md (`revision-egm/`) y el borrador de unslop (`revision-unslop/`).

### D-129 · 2026-11-28 · Dos detalles de pantalla: partes en "Quién va" y nombres tapados en el escenario
- **Pedido (Memo):** "Sí, arréglalos", después de la revisión de las páginas.
- **Decisión:**
  - **"¿Quiénes van?":** si alguien tiene una parte con varias formas (la voz de Gabo: alámbrica o inalámbrica), la fila mostraba solo esa lista y escondía lo demás. Ahora sus otras partes se ven abajo, como texto ("Guitarra acústica").
  - **Escenario:** al acomodar a una persona, la app no esquivaba lo que esa misma persona tenía fijo (movido a mano). Por eso la toma de Manu, movida a mano, le tapaba el nombre ("Ma").
    - Ahora una pieza solo no se esquiva a sí misma (la misma clave "persona:pieza");
    - el instrumento y el nombre sí esquivan la toma, el amplificador o lo agregado a mano de la misma persona.
- **Cambia:** D-113 en cuanto a qué cuenta como "su grupo no se esquiva a sí mismo".
- Probado:
  - 1 prueba nueva (106 en total), que falla con la regla anterior;
  - el revisor de encimados da 0 en los 12 eventos del respaldo;
  - en `prueba.localhost`, en Retiro Ameca, el Octapad de Manu se fue a un lugar libre y ningún nombre queda tapado; Gabo se ve como "Voz [Alámbrica]" y "Guitarra acústica".

### D-128 · 2026-11-28 · Arrastre suave para ordenar Integrantes
- **Pedido (Memo):** "la función de arrastrar está muy glitchy, no me encantó. Quiero que sea muchísimo más suave y que se vea verdaderamente bien diseñada y programada".
- **Qué fallaba (D-127):** mientras se arrastraba, la lista se reacomodaba de golpe, y la tarjeta no seguía al dedo; brincaba de lugar en lugar.
- **Decisión:**
  - la tarjeta que se arrastra **sigue al dedo o al mouse en todo momento**: va levantada, con sombra y un poco más grande;
  - las demás **se hacen a un lado con una animación suave** para abrirle espacio; la lista no se reacomoda hasta soltar;
  - **al soltar**, la tarjeta se desliza a su lugar y el orden se guarda una sola vez;
  - **con las flechas ↑ ↓** también se desliza, sin saltar, y el asa no pierde el foco;
  - **cerca de la orilla** la página se desplaza sola, de forma continua y más rápido entre más cerca, aunque el dedo esté quieto;
  - **Esc** cancela: todo regresa deslizándose y no cambia nada;
  - mientras se arrastra no se selecciona texto, la mano se queda "agarrando" y las otras tarjetas no reaccionan al mouse;
  - el lector de pantalla anuncia el nuevo lugar ("Gabo: 10 / 13");
  - con "reducir movimiento" activado en el sistema, se mueve sin animación;
  - código: `app/src/ordenar.ts` (`useOrdenar`), usado por `Roster`.
- **Cambia:** D-127 en cuanto a cómo se arrastra.
- Probado en `prueba.localhost` con una copia del respaldo (Kayros):
  - a medio arrastre, Gabo sigue al puntero y Karla, luego Caro, se mueven para abrirle espacio, hacia arriba y hacia abajo;
  - al soltar se anima y no quedan estilos sueltos;
  - Esc regresa todo sin cambiar el orden;
  - las flechas animan y guardan;
  - con el puntero quieto en la orilla, la página bajó 210 px en menos de un segundo;
  - pasan las 105 pruebas.
  - Los arrastres fueron simulados en el navegador de prueba; falta probarlo con el dedo en un celular real.

### D-127 · 2026-11-28 · Ordenar a las personas en Integrantes
- **Pedido (Memo):** "en la parte de integrantes poder reordenar el orden para que así, relativamente a su posición como músico, yo pueda elegir cuáles son los que quiero que vayan primero y cuáles después".
- **Decisión:**
  - en **Integrantes**, cada persona tiene una **asa (⠿)** a la izquierda de su nombre. Se arrastra con mouse o con el dedo, y se suelta donde va;
  - con el teclado, con el asa enfocada, las flechas ↑ ↓ la mueven un lugar;
  - cerca de la orilla de la pantalla la página se desplaza sola, para llegar a los de arriba o abajo;
  - el orden se guarda una sola vez al soltar;
  - una línea arriba de la lista explica que ese orden es el que manda en las mezclas, el input list y el escenario (D-125);
  - los planos de escenario que arma la app se reacomodan con el nuevo orden al abrir cada evento (D-113); lo movido a mano se respeta;
  - el equipo técnico no se ordena: no entra a mezclas, input list ni escenario.
- Probado en `prueba.localhost` con una copia del respaldo (Kayros):
  - arrastrar a Gabo arriba de Willy;
  - regresarlo con ↓ ↓ ↓ hasta después de Karla, sin que el asa pierda el foco;
  - en la vista de celular, arrastrar a Mani arriba de Chester;
  - el orden se guardó cada vez;
  - pasan las 105 pruebas.
  - No probé un arrastre largo con desplazamiento automático en un celular real.

### D-126 · 2026-11-28 · En el input list, los cantantes antes que los coros
- **Pedido (Memo):** a mi pregunta "En el input list, ¿las voces de los cantantes van antes que los coros?", respondió "Sí, cantantes primero".
- **Decisión:**
  - en la familia de voces del input list van primero las voces de los cantantes, incluidas las invitadas, en el orden de la lista de Integrantes;
  - después, los coros de quien está marcado como "Músico que también canta" (D-125);
  - es como en Live Planner, donde Alf era la última voz cableada.
- Probado:
  - 1 prueba nueva (105 en total);
  - con los datos de Memo y Alfred marcado como músico, las voces de Kayros quedan Willy, Gabo, Alfred, y las mezclas no cambian (Manu, Ivan, Alfred, Mani, Diego, Willy, Gabo).

### D-125 · 2026-11-28 · La voz va antes que el instrumento, y manda el orden de Integrantes
- **Pedido (Memo):** "el hecho de que sea voz es prioridad antes que el instrumento que toca"; Gabo "sale con los músicos cuando realmente es una voz principal" y "es el último de los cantantes de Kayros". También: "me gusta tener muy bien organizados el orden en el que van las personas, y si quito una, nomás se recorre todo".
- **Aclaró:** Alfredo es "músico antes que cantante": canta, pero solo arreglos vocales, "más como un instrumento". Pidió "una forma fácil de definir qué músico sí es cantante y qué músico no".
- **Decisión:**
  - **Orden de las mezclas:** primero los músicos, luego los cantantes y al final las voces invitadas.
    - Los músicos incluyen a quien canta coros o arreglos.
    - Ya no existe el grupo aparte de "tocan y cantan".
  - **La voz manda:** quien canta es cantante, aunque también toque.
  - En la ficha de quien canta y toca aparece **"¿Es cantante?"**, con **Cantante** o **Músico que también canta (coros, arreglos)**. Empieza en "Cantante".
  - **El orden es el de la lista de Integrantes**, no el orden en que se agregaron al evento. Aplica a:
    - las mezclas;
    - el input list, dentro de cada familia;
    - la tabla por persona y "Quién va";
    - "lo mismo que el primero que ya va", al agregar a alguien o al pasar a "todos igual".
  - Si alguien no va, los demás se recorren.
- **Cambia:**
  - D-086, en el orden de las mezclas;
  - D-095, en cuanto a que el orden de las mezclas y del input list ya no es el de Live Planner, sino el de la lista;
  - D-080, en cuanto a "el primero que ya va".
- **Probado:**
  - 3 pruebas nuevas (104 en total);
  - con los datos de Memo, Kayros queda Manu, Ivan, Mani, Diego, Alfred, Willy, Gabo: Gabo es el último cantante;
  - en `prueba.localhost`, la pregunta solo sale a quien canta y toca, y guarda la elección;
  - lo revisó el subagente `revisor-decisiones`. Con eso se corrigió que la opción por omisión dependía de un orden que no se ve, y "el primero que ya va".
- **Para Memo:**
  - marcar a **Alfred** (y a Alf en "Kayros · Live Planner", si lo conserva) como "Músico que también canta";
  - en "Kayros · Live Planner", la "Guitarra acústica 2 (rotacional)" ahora sale después de las eléctricas en el input list, porque está al final de esa lista; se sube en Integrantes si debe ir junto a Gabo.

### D-124 · 2026-11-28 · Archivar y eliminar ministerios
- **Pedido (Memo):** poder eliminar un ministerio "que se duplicó y ya no lo estoy usando"; luego: "debe haber ambas, tanto la opción de archivar como de eliminar".
- **Decisión:**
  - en **Ministerio**, hasta abajo, una tarjeta aparte, **"Archivar o eliminar este ministerio"**;
  - **Archivar:**
    - lo esconde del selector de ministerios sin borrar nada, y se abre otro ministerio activo;
    - el único ministerio activo no se puede archivar, y la tarjeta dice por qué;
    - los archivados se ven en **Perfil → Tus ministerios**, marcados "archivado", con "Sacar de archivados" y "Abrir";
    - si abres uno archivado, su página lo avisa arriba y tiene el mismo botón para sacarlo;
  - **Eliminar:**
    - botón en rojo discreto;
    - pregunta antes, diciendo cuántos eventos e integrantes se borran con él;
    - antes de borrar, descarga un respaldo de todo; con "Restaurar" se puede recuperar;
    - después abre otro ministerio activo, o la pantalla de inicio si era el último.
- Probado en `prueba.localhost` con una copia del respaldo (Kayros y Kayros · Live Planner):
  - archivar Live Planner: sale del selector y se abre Kayros;
  - Kayros, como único activo, no se deja archivar;
  - Live Planner se saca de archivados desde Perfil;
  - eliminar Kayros: cancelar no borra nada; aceptar descarga el respaldo y abre Live Planner;
  - eliminar el último lleva a la pantalla de inicio, sin errores;
  - pasan las 101 pruebas.
  - La lógica vive en `App.tsx` (`archivarMinisterio`, `eliminarMinisterio`) y no tiene prueba automática; la cubre la prueba en el navegador.

### D-123 · 2026-11-28 · Listas desplegables con el diseño de TdD
- **Pedido (Memo):** "que los drop lists que salen, en vez de ser como el genérico de la Mac, fueran o coincidieran con nuestro diseño".
- **Decisión:**
  - las 16 listas desplegables de la app abren una lista propia con el diseño TdD en lugar del menú del sistema:
    - mismos colores y letra, modo oscuro y una palomita en la opción elegida;
    - el botón se ve igual que los campos de antes;
  - los 6 campos con sugerencias (modelo preferido, alternativas, base, función del equipo técnico, PA y consolas) usan la misma lista:
    - al entrar al campo se ven todas las sugerencias;
    - al escribir, solo las que coinciden;
    - se puede escribir cualquier otra cosa;
  - funcionan con mouse, dedo y teclado:
    - flechas, Inicio/Fin y Enter o espacio;
    - Esc cierra sin cambiar nada;
    - escribir una letra salta a la opción que empieza así;
  - la lista se abre debajo y, si no cabe, arriba; nunca se sale de la pantalla. También funciona en pantalla completa;
  - en el stage plot, con una lista enfocada, Borrar y las flechas ya no mueven ni borran imágenes;
  - código: `Desplegable` y `ConSugerencias` en `app/src/ui.tsx`; los estilos de los campos de antes se aplican también a los nuevos.
- Probado en `prueba.localhost` con una copia del respaldo:
  - el monitoreo por persona de Hermosillo, con mouse y con teclado;
  - las sugerencias del modelo preferido de Manu (filtrar "aud" → Audix D6 y elegir con Enter);
  - el cambio de ministerio y el cierre al tocar afuera;
  - en celular, la lista se abrió hacia arriba y quedó dentro de la pantalla;
  - pasan las 101 pruebas.
  - No probé la lista "Ligado a" del stage plot en pantalla completa.

### D-122 · 2026-11-28 · Herramientas de Claude para trabajar en Riders
- **Pedido (Memo):** revisar con Claude Code Setup qué nos sirve, y luego "Ármalas todas".
- **Decisión:**
  - **Historial con git** en `proyectos/app-riders` (rama `main`). Quedan fuera la llave de Maps, los respaldos, `node_modules`, `dist` y las copias de prueba. Primer commit: el estado hasta D-121.
  - **Formato parejo:** `app/.prettierrc` (comillas simples, 200 columnas) y Prettier fijo en `devDependencies`. Todo el código se formateó una vez, en un commit aparte.
  - **Hooks** (`Sol/.claude/settings.json`, scripts en `Sol/.claude/hooks/`):
    - uno impide abrir, copiar, mover o borrar la llave de Maps, y escribir o borrar en `respaldos/`. Copiar desde `respaldos/` sí se puede, y mencionarlos en un texto no se bloquea;
    - el otro formatea solo cada `.ts`/`.tsx` que se edite.
  - **Skills:**
    - `/probar-riders`: probar con una copia del respaldo en `prueba.localhost`, sin tocar los datos de Memo, y limpiar al final;
    - `/decision`: registrar la D-NNN, poner al día la memoria y hacer commit.
  - **Subagente `revisor-decisiones`:** revisa un cambio contra `DECISIONES.md` y las reglas de Memo ("no suponer reglas", una regla en un solo lugar).
  - **`CLAUDE.md` propio de Riders** con la forma de trabajar, y **README al día** (sin modo Pro, drum fill ni niveles Básico/Técnico).
- Probado:
  - el hook de formato arregló solo un error de formato puesto a propósito;
  - el de protección pasa 17 casos (bloquea leer la llave y escribir en respaldos; deja copiar desde ahí y mencionarlos en textos);
  - pasan las 101 pruebas;
  - las skills ya aparecen en la sesión.
  - La primera versión del hook bloqueaba cualquier comando que solo mencionara la llave; se afinó.

### D-121 · 2026-11-28 · La reserva de in-ears se pide solo si se marca
- **Pedido (Memo):** sobre si la reserva de in-ears se pide como sistema: "debería ser algo más como que checo en el caso de que lo necesite, pero no veo por qué implementarlo de manera absolutista".
- **Decisión:**
  - en **El sonido → Detalle técnico**, debajo de "Mezclas de in-ear de reserva", aparece la casilla **"Pedir también un sistema de in-ear para cada reserva (y que coordinen su frecuencia)"**;
  - la casilla solo aparece cuando la consola es del lugar y hay al menos una reserva, y empieza **apagada**;
  - marcada, cada reserva se pide como sistema de in-ear y cuenta para la coordinación de frecuencias. Sin marcar, la reserva es solo una mezcla y no se pide ni se coordina;
  - una sola regla para las dos cosas (`inearReserva` en `calc.ts`).
- **Cambia:** antes la reserva siempre contaba para la coordinación de frecuencias. Ahora no cuenta hasta que se marca.
- Probado: 1 prueba nueva (101 en total). En `prueba.localhost`, en Hermosillo, la casilla aparece al poner 1 reserva, y al marcarla la coordinación pasa de 15 a 16 equipos.

### D-120 · 2026-11-28 · Pendientes de la auditoría (12 a 20)
- **Pedido (Memo):** "Sí, sigue" (con los pendientes de D-119).
- **Arreglos:**
  - **12 · Escenario mínimo:** cuenta también lo ancho del acomodo guardado de cada quien. Un acomodo abierto ya no deja piezas fuera del escenario.
  - **13 · Talkback:** ya no sale como "instrumento que llevamos". Ahora usa la misma regla que la tabla por persona.
  - **14 · Varios días:** la condición y `{dias}` usan la misma regla. Un fin anterior al inicio es un error de captura, no varios días.
  - **15 · Perfil:** una pieza de backline en cantidad 0 ya no se pide.
  - **18 · Código repetido:** el sonido "parte y parte", el detalle de los micrófonos de palabra, el monitoreo por persona y su botón "todos igual / cada quien distinto" quedan en una sola versión (`Evento.tsx`). La usan la vista del evento y el Asistente, y cada pantalla conserva sus propios textos. "Editar persona y reacomodar plots" queda en una sola función (`useEditar` de `Ficha.tsx`) en lugar de tres copias.
  - **19 · Código muerto:**
    - quitados `ELEMENTOS_PLOT`, `textoEscenario`, `CATEGORIAS` y `RequerimientoTecnico`;
    - quitado el modo "no completo" del documento;
    - quitados de las formas los interruptores que siempre valían lo mismo, y dos props sin uso;
    - el link "Ir a Ministerio" de Condiciones del evento no se borró: nunca se había conectado y ahora ya funciona.
  - **20 · Abrir un evento** ya no guarda si el reacomodo del escenario no cambia nada.
- **Sin código, para Memo:**
  - **16:** restringir la llave de Google Maps al dominio de la app (y a Places API) en la consola de Google antes de publicar.
  - **17:** decidir si la reserva de in-ears se pide como sistema o sale del conteo de frecuencias.
- Probado: 4 pruebas nuevas (100 en total). La del escenario falla sin el arreglo. En `prueba.localhost`: la sección Sonido y el Asistente (parte y parte, monitoreo por persona y de regreso) funcionan igual, y al abrir un evento dice "Guardado" sin escribir.

### D-119 · 2026-11-28 · Arreglos de la auditoría (1 al 11)
- **Pedido (Memo):** después de la auditoría de la app, "Sí, del 1 al 11".
- **Arreglos:**
  1. **Guardado honesto:** si el navegador no deja guardar (lleno o bloqueado), arriba dice "No se pudo guardar" en vez de "Guardado", y sugiere descargar un respaldo. Las versiones emitidas ya no copian el logo (pesaba cientos de KB por versión). Al verlas se usa el logo actual del ministerio, y una migración quita las copias que ya había.
  2. **Restaurar pregunta:** si ya hay datos, pregunta antes de cambiarlos por el respaldo y descarga primero un respaldo de lo de ahora.
  3. **Sin instrumentos repetidos:** la batería que lleva el baterista ya no sale dos veces ("batería, batería" / "Además llevamos: batería").
  4. **Frecuencias (RF):** los inalámbricos con excepción "lo pone el ministerio" ya no se le piden coordinar al proveedor; se usa la misma regla que pide el micrófono.
  5. **"Micrófonos (n)" y "Cajas directas (n)"** cuentan como se piden: un canal estéreo son dos, y no entran los canales con excepción.
  6. **"El lugar pone el backline"** solo sale si de verdad se le pide alguna pieza.
  7. **Evento nuevo "igual que" uno archivado** ya no nace archivado.
  8. **Emitir sin cambios:** ni el botón de arriba ni el del Asistente crean una versión igual a la anterior. El Asistente solo lleva al rider.
  9. **Duplicar persona:** la copia conserva su acomodo del escenario (por cada forma) con sus propios ids, y su imagen lleva su nombre.
  10. **Link de Maps:** solo se usa si empieza con `https://` (un respaldo ajeno podría traer `javascript:`).
  11. **Dirección mal escrita** (`#/evento/%E0%A4`): va a Inicio en vez de dejar la pantalla en blanco.
- Probado: 6 pruebas nuevas (96 en total). En `prueba.localhost`, con una copia del respaldo: dirección mal escrita, duplicar a Manu con acomodo, "No se pudo guardar" con el almacenamiento bloqueado, y restaurar (cancelar no cambia nada; aceptar descarga un respaldo antes).
- Quedan de la auditoría, sin hacer: 12 al 20 (escenario mínimo con acomodo ancho, talkback como instrumento, varios días, piezas en 0, llave de Maps por dominio, reserva de in-ears, código duplicado y código muerto).

### D-118 · 2026-11-28 · Tres arreglos: el primer movimiento en la ficha, la página que brinca y la barra del plot
- **Pedido (Memo):** "la primera vez que lo mueves como que todo se resetea"; "cuando cierro la ficha de un integrante como que toda la página se mueve de lugar"; "le picas menos y se te mueve de lugar ese mismo menos".
- **Causas y arreglos:**
  - **El primer movimiento se perdía:** sin acomodo guardado, la ficha muestra el que arma la app, y cada vez que se dibujaba le ponía ids nuevos a las imágenes. Al soltar, la app ya no encontraba la que se movió y guardaba el acomodo sin el movimiento. Ahora las imágenes que arma la app tienen un id fijo, sacado de su clave, y lo que se arrastra es lo mismo que se guarda.
  - **La página brincaba:** al abrir una persona con otra tarjeta larga abierta más arriba, la de arriba se cerraba y todo subía. También pasaba al abrir o cerrar el acomodo o los canales. Ahora la tarjeta que abres o cierras se queda en el mismo lugar de la pantalla, y si su orilla de arriba ya no se veía, queda arriba, a la vista. Aplica a Integrantes, al equipo técnico, al acomodo y a los canales (`enSuLugar` en `ui.tsx`).
  - **El "−" se movía:** la barra seguía a la orilla de la imagen, y la imagen crecía desde su esquina. Ahora la barra se queda quieta mientras el mouse está sobre ella o mientras se usa con el dedo, y se reacomoda al salir o al tocar otra cosa. Además, una imagen crece o se achica desde su centro.
- Probado en `prueba.localhost` con una copia del respaldo: el primer arrastre del acomodo de Manu se guarda; tres clics en "−" sin que el botón se mueva; abrir a Alex con Manu abierto arriba deja a Alex en su lugar. 90 pruebas.

### D-117 · 2026-11-28 · Elegir varias imágenes del escenario y cambiarlas juntas
- **Pedido (Memo):** poder "seleccionar varias imágenes al mismo tiempo para moverlas todas juntas", por ejemplo "todo el setup de Manu, el baterista", y moverlo, agrandarlo o achicarlo sin hacerlo una por una.
- **Decisión:**
  - **tres formas de elegir varias:**
    - arrastrar un recuadro sobre el escenario vacío; entra toda imagen que el recuadro toque;
    - Shift + clic (o ⌘/Ctrl + clic) suma o quita una imagen;
    - al elegir una imagen ligada a alguien aparece **"Todo lo de {nombre}"**, que elige todo su setup de un toque;
  - también ⌘/Ctrl + A elige todo y Esc suelta;
  - **con varias elegidas**, un marco rodea al grupo y su barra dice cuántas son:
    - arrastrar cualquiera mueve todo el grupo, que se detiene junto en las orillas sin deformarse;
    - **−/+** (y las teclas −/+) agrandan o achican todo en proporción: tamaños y distancias. Se detiene cuando alguna llegaría a 40 % o 400 %;
    - **girar** gira el grupo completo alrededor de su centro (en metros, para que no se deforme);
    - **voltear** lo voltea completo como espejo, útil para pasar un setup al otro lado;
    - **duplicar**, **quitar**, las flechas del teclado y deshacer funcionan con todo el grupo;
  - el nombre, las capas y el menú ⋯ siguen siendo de una sola imagen;
  - un toque, sin arrastrar, sobre una imagen del grupo deja elegida solo esa;
  - mover o cambiar en grupo cuenta como acomodo propio, igual que una por una (D-076).
- Probado en `prueba.localhost` con una copia del respaldo: recuadro, mover, agrandar, girar, voltear, Shift + clic y "Todo lo de Manu". 90 pruebas.

### D-116 · 2026-11-27 · Logo y colores de cada ministerio en sus riders
- **Pedido (Memo):** "que cada ministerio pudiera subir su logo y la paleta de colores que le gustaría usar en sus riders".
- **Decisión:**
  - en **Ministerio** hay una tarjeta nueva, **"Logo y colores de tus riders"**:
    - se sube el logo (PNG, JPG, WebP o SVG). Se guarda reducido a 480 px y en PNG para no perder la transparencia;
    - se eligen **dos colores**: principal (barra de arriba, números, títulos chicos, enlaces y orilla del recuadro) y de apoyo (línea bajo el encabezado);
    - los primeros colores sugeridos **salen del logo**, sin blancos, negros ni mezclas de las orillas; luego los del manual TdD y algunos sobrios, y "Otro color" para cualquiera;
    - la tarjeta muestra una vista previa del encabezado;
    - "Volver a los colores de Riders" quita los colores elegidos;
  - en el rider, las dos hojas llevan el logo a la izquierda del nombre y usan esos colores. Sin elegir nada, quedan como antes;
  - si el color principal es muy claro para leerse sobre blanco, en los textos se usa un tono más oscuro del mismo color (contraste 4.5:1), y la tarjeta lo avisa;
  - el logo viaja en el respaldo y en las versiones emitidas.
- Probado con un logo de prueba (azul y amarillo): salen solo esos dos colores sugeridos, y el rider queda con logo, barra y números azules y línea amarilla, en computadora y en celular. 90 pruebas.

### D-115 · 2026-11-27 · Lo que necesita en su puesto el equipo técnico
- **Pedido (Memo):** "vamos a necesitar una mesa especial para sala y letras… es lo normal en la mayoría de los eventos y no viene como requerimiento". El ingeniero de sonido y quien opera letras también tienen cosas que pedirle al proveedor u organizador. Aprobó la propuesta: "Sí, constrúyelo".
- **Decisión:**
  - cada persona del equipo técnico tiene **"Lo que necesita en su puesto"** con fichas y cantidad: mesa para sala (FOH) 2 × 1.5 m, mesa para letras / ProPresenter, silla, contacto, circuito eléctrico dedicado (20 A), luz de lectura y mesa pequeña, más "Agregar pedido" para lo demás;
  - según su función se ofrece **"Agregar lo típico de sala / de letras"**, que nunca se agrega solo. Sala: mesa para sala, 2 circuitos y silla. Letras: mesa para letras, silla, contacto y luz de lectura;
  - en cada evento, lo de quien va del equipo sale en **"Lo que le pedimos al lugar"** con su nombre y función, y se puede desmarcar si ya hay o lo llevan (`equipoLleva`);
  - entra en "Lo que necesitamos del lugar". En la sección "Equipo técnico" del rider, junto a cada persona, sale lo que necesita, para que se entienda que la mesa es para sala;
  - si sala y letras comparten mesa, basta con no ponerle mesa a letras (sin "puesto compartido").
- Probado en Hermosillo con Memo (FOH). 89 pruebas.

### D-114 · 2026-11-27 · El acomodo de cada quien pasa al rider tal cual
- **Problema (Memo):** al actualizar el acomodo de Manu, en el stage plot del rider algunas cosas cambiaron de tamaño y de posición.
- **Causa (medida pieza por pieza, en metros, ficha contra evento):** si en el evento ya se habían movido a mano las piezas de esa persona, al cambiar su acomodo se quedaban congeladas con la posición, el tamaño y el giro viejos. Por ejemplo, la batería seguía al 130 % y girada aunque en la ficha ya estaba normal. Además, el tamaño solo se actualizaba si tenía valor; al regresarlo a normal no se quitaba.
- **Decisión:**
  - cada pieza que viene de un acomodo guarda con qué versión se puso (`firmaAcomodo`);
  - **lo que se mueve a mano en el evento se respeta hasta que cambie el acomodo de esa persona; entonces manda el acomodo nuevo, tal cual**;
  - imagen, volteo, giro y tamaño se copian exactos del acomodo, también cuando se quitan;
  - al esquivar lo que está fijo, ahora cuenta también el nombre debajo de cada imagen, para que nada lo tape (en Ameca, la toma de Manu tapaba "Ivan").
- Verificado: misma distancia entre piezas y mismo tamaño en la ficha y en el evento (±2 cm); en pantalla, el Octapad de Manu agrandado 152 % y movido sale igual en Ameca. Los 12 eventos sin encimados. 88 pruebas.

### D-113 · 2026-11-27 · El stage plot del rider nunca se encima, aunque se cambie un acomodo después
- **Problema (Memo):** al actualizar el acomodo individual de Manu, en el stage plot del evento muchas cosas se encimaron. Pidió que, sin importar el orden en que se actualice, el plot quede siempre estético, sin encimados y proporcional.
- **Causa (reproducida con sus datos):** lo que se movió a mano en un evento se respeta en su lugar, pero al reacomodar a alguien con su acomodo nuevo, la app no lo tomaba en cuenta y lo ponía encima. En Ameca, Iván estaba movido a mano, y Manu quedaba 29 % encima de él. Con todos los demás movidos, en Hermosillo llegaba a 86 %.
- **Decisión:**
  - al acomodar, lo que está fijo (movido o agregado a mano) cuenta como ocupado: cada grupo busca lugar alrededor;
  - si cerca no hay lugar, se busca en todo el escenario, del más cercano al más lejano. Si de plano no cabe (escenario real muy chico), va donde se encime lo menos posible, nunca encima a ciegas;
  - el escenario mínimo ahora cuenta lo que de verdad ocupa el acomodo de cada quien, incluidas cosas abiertas o agrandadas, para que haya lugar;
  - al abrir un evento se reacomoda solo lo que lleva la app, para que un cambio de acomodo hecho antes no deje nada encimado. Lo movido a mano se respeta;
  - herramienta: `scripts/revisar-encimados.ts <respaldo>` revisa todos los eventos.
- Verificado: los 12 eventos de su respaldo y 9 simulaciones del acomodo de Manu (3 formas × moverlo, agrandarlo, ensancharlo) sin encimados. Prueba nueva con el caso de Ameca. 86 pruebas.

### D-112 · 2026-11-27 · Un acomodo del escenario por cada forma de tocar
- **Pedido (Memo):** "tenemos que poner un acomodo de stage plot del integrante por cada una de sus formas en las que puede ir". Ejemplo: Manu con batería acústica, electrónica u Octapad ocupa distinto en el escenario.
- **Decisión:**
  - cada integrante guarda **un acomodo por forma de tocar** (`acomodos`). La forma es la combinación de sus formas que cambian el escenario; click, pistas y talkback no cuentan;
  - en "Su lugar en el escenario" (Integrantes y "Llena tu ficha"), si toca de varias formas, arriba se elige **"¿Para qué forma de tocar?"**. Cada forma dice si ya tiene su acomodo (✓) o si la acomoda la app;
  - el resumen dice "1 de 3 formas acomodadas; las demás las acomoda la app";
  - "Que la app acomode esta forma" borra solo el de esa forma;
  - el escenario de cada evento usa el acomodo de la forma que se eligió para esa persona en ese evento. Si esa forma no tiene acomodo, la app la acomoda sola;
  - al abrir una forma se ve lo que arma la app, pero **no se guarda hasta que se mueve algo**. Antes, con solo abrir el editor ya quedaba guardado;
  - el tamaño de cada imagen (D-111) también viaja del acomodo al evento;
  - en la ficha técnica sale un plano por cada forma acomodada;
  - el acomodo de antes (uno solo) pasa a la forma de siempre al abrir la app.
- 85 pruebas.

### D-111 · 2026-11-27 · Tamaño de cada imagen del escenario y eventos archivados
- **Pedido (Memo):**
  - poder cambiar el tamaño de las imágenes del stage plot;
  - poder quitar eventos de la página principal sin perderlos, en "una tabla de archivados donde estén escondidos", para quitar basura visual.
- **Tamaño de cada imagen:**
  - al tocar una imagen, su barrita tiene **− y +**, y también se usan las teclas + y −;
  - en "⋯" hay una barra de **Tamaño** (40 % a 400 %) y "Volver al tamaño real";
  - el tamaño se guarda por imagen (`escala`), se ve igual en el plano del rider y cuenta como acomodo a mano: la app ya no la reacomoda sola;
  - la barrita de controles se alinea a la derecha cuando la imagen está de ese lado, para no salirse del escenario.
- **Eventos archivados:**
  - en la lista de eventos, al pasar el mouse, aparece **"Archivar"** en el lugar de la etiqueta de estado. En el evento, el menú "⋯" tiene "Archivar evento";
  - los archivados salen del inicio y del conteo, y van al final en **"Archivados (N)"**, cerrado, con "Sacar de archivados";
  - no se borra nada: se pueden abrir, y adentro un aviso dice que está archivado;
  - en la barra izquierda, la lista de eventos no los muestra (salvo el que esté abierto).
- 83 pruebas.

### D-110 · 2026-11-27 · Revisión de diseño a fondo: alineación, simetría y menos ruido
- **Pedido (Memo):** revisar a fondo diseño, acomodo y simetría, y arreglar lo que sea solo de diseño para tener "menos basura visual". No se cambió el funcionamiento.
- **En el evento:**
  - la banda de arriba pasó de seis controles a tres: Asistente, Ver el rider y el menú. Emitir e imprimir viven en la página del rider;
  - en computadora la banda ya no repite "Guardado", fecha y lugar, porque están en la barra izquierda;
  - "Le falta", la tarjeta de la sección y "anterior / siguiente" tienen el mismo ancho;
  - en "El día del evento" todo el texto salía amarillo por un choque de estilos; corregido. Fecha, termina y aforo van en una fila;
  - "¿Quiénes van?": tres columnas alineadas (nombre, lo que toca, editar) y "Editar" discreto;
  - "Lo que le pedimos al lugar": nombre a la izquierda y sus cosas a la derecha; fichas tranquilas en lugar de un bloque rojo;
  - Viaje: la primera pregunta es de una línea como las demás; hospedaje y avión tienen su título y su respuesta en el mismo renglón; los botones de opciones ya no se estiran a todo el ancho;
  - escenario: una sola línea de ayuda; barra de botones sin emojis ni rayitas.
- **En el resto:**
  - plurales de verdad: "11 eventos", "1 aviso" (antes "evento(s)", "aviso(s)");
  - Integrantes: tarjetas más juntas y botones que no compiten con el nombre;
  - Ministerio: las condiciones tienen su propia tarjeta; ya no están como "opciones avanzadas";
  - rider: el contacto sale un dato por renglón, sin partir el teléfono.
- **En celular:**
  - el evento ya no repite su nombre tres veces ni el título dos: la barra de arriba dice ministerio › evento › sección y la banda queda compacta;
  - el idioma se quitó de la barra de arriba (se cambia en Mi perfil), y el nombre del ministerio se lee completo;
  - la página del rider acomoda emitir y el menú en un renglón, y elegir hojas e imprimir en otro.
- Revisado con el detector a 1280, 1000 y 375 px: dos eventos con todas sus secciones, inicio, Integrantes, Ministerio, Perfil y una ficha. 83 pruebas.

### D-109 · 2026-11-27 · Lo de viaje de cada persona, solo cuando se vuela
- **Problema (Memo):** "asumiste… los objetos personales de las personas que viajan, pero no siempre es necesario… muchas veces viajamos… en van". Lo de viaje de cada ficha, como "objeto personal" (venía de Live Planner), salía en el rider en cualquier evento, incluso en los locales.
- **Decisión:**
  - lo de viaje de cada persona (objeto personal, maletas, etc.) solo sale cuando el evento es **en avión**, igual que la tabla de equipaje;
  - si van en van o el evento es local, no sale;
  - en la ficha, esa opción ahora dice "Solo si viajamos en avión";
  - lo que se pide para un evento en particular sigue saliendo como antes.
- Probado: Tapalpa (en van) ya no lo muestra; Hermosillo (en avión) sí. 83 pruebas.

### D-108 · 2026-11-27 · Las salidas se eligen a la vista
- **Pedido (Memo):** "las salidas, esas como sidefills, también deben de ser algo que puedes decidir si los vas a incluir o no".
- **Lo que pasaba:** ya eran opcionales, pero la casilla estaba escondida en "Detalle técnico", que viene cerrado. Además, el convertidor de Live Planner las dejó encendidas en los eventos donde el proveedor pone el audio, porque Live Planner las listaba.
- **Decisión:**
  - en "El sonido", a la vista, va la pregunta **"¿Qué salidas van, además del Main L/R?"**, con fichas que se prenden y apagan: Sidefills L/R, Program L/R (grabación o transmisión) y, si la consola es nuestra, "Todas nuestras mezclas en la lista";
  - ninguna se agrega sola; Main L/R siempre va;
  - en "Detalle técnico" solo quedan las salidas de reserva (mezclas spare y colchón).
- Probado en Hermosillo: al apagar los sidefills, el output list baja de 26 a 24 salidas. 82 pruebas.

### D-107 · 2026-11-27 · Sin drum fill
- **Pedido (Memo):** "¿qué es el drum fill? … no me hace sentido, elimínalo por completo".
- **Origen:** lo agregué en D-086 como salida opcional (una bocina o sub de monitor para el baterista), al pedir Memo "main, fills, etcétera". No venía de Live Planner.
- **Decisión:** se quitó de la app: opción, salida, cálculo y texto. El dato viejo se borra solo al abrir la app. Los sidefills se quedan.
- 82 pruebas.

### D-106 · 2026-11-27 · Notas para el organizador y notas internas
- **Problema:** en el rider salían las notas de Live Planner sin limpiar. Se mezclaban particularidades para el organizador, perfil sonoro, pendientes vacíos ("Pendiente: Pendiente:…", porque el convertidor leía mal los campos) y comentarios internos. Además, el "Alcance" largo del ministerio repetía la condición "Qué cubre este rider".
- **Decisión (Memo: "Sí, límpialas"):**
  - cada evento tiene dos notas: **"Notas para quien organiza"** (salen en el rider) y **"Notas internas"** (pendientes, recordatorios, perfil sonoro; no salen). Las dos están en "El día del evento";
  - de lo que venía de Live Planner, al rider solo van las particularidades. Las que ya dicen las condiciones (prioridad pastoral, varios días, letras, shield) no se repiten. Las líneas "PENDIENTE…", el perfil sonoro, los pendientes y los comentarios van a notas internas;
  - el convertidor ya lee bien los pendientes: "Pendiente (organizador, 2026-09-29): Confirmar…";
  - el "Alcance" de Live Planner se vacía, porque lo dice la condición 1;
  - en tu usuario se corrige solo al abrir la app. Los pendientes que ya se habían importado vacíos no se pueden recuperar ahí; con el convertidor salen completos.
- 82 pruebas.

### D-105 · 2026-11-27 · Navegación desde la izquierda, una sección a la vez, y condiciones resumidas
- **Pedido (Memo):**
  - "lo de las 3 columnas ya me dejó de gustar". Quiere todas las páginas en la barra izquierda y saber dónde está: en qué ministerio y en qué evento;
  - las cláusulas son "muy complicadas": que sean igual de específicas, pero más resumidas y entendibles.
  - Aprobó la maqueta (`maqueta-navegacion.html`): "Sí, las dos".
- **Navegación:**
  - en la barra izquierda, debajo de "Eventos", aparece el evento abierto. Se cambia de evento con su lista, con fecha y lugar, y debajo vienen sus secciones con su estado (✓ lista, ! le falta, ○ opcional): ¿Quiénes van?, El escenario, El sonido, El día del evento, Viaje y hospedaje, Condiciones y "Ver el rider y emitir";
  - cada sección es su propia página a lo ancho (`#/evento/<id>/<sección>`), con "← anterior" y "Siguiente →". El escenario ocupa todo el ancho y el rider es una página;
  - se quitaron las tres columnas y las tarjetas que se abrían. El nombre del evento se edita en "El día del evento";
  - en celular, arriba dice "Ministerio › Evento / Sección ▾" y al tocarlo se despliega el mismo menú. El Asistente queda solo como botón flotante;
  - las direcciones viejas siguen funcionando: `/plot` lleva a El escenario.
- **Condiciones:**
  - las 40 cláusulas de Live Planner pasan a **10 condiciones** cortas, en puntos. La licencia Waves (LV1) queda como una más, para elegir a mano;
  - las 40 originales se guardan en Ministerio → "Cláusulas anteriores", con "+ Volver a agregar";
  - la app pone sola algunos datos: `{dias}`, `{comitiva}`, `{foh}`, `{mon}` (del equipo técnico que va). Con `{si:condición}` un punto sale solo en ese caso. Un punto con un dato que no aplica no sale, y tampoco salen las plantillas viejas como `{N}`;
  - condición nueva: "El lugar pone batería acústica";
  - en el evento, cada condición muestra sus puntos ya con los datos; en el rider salen como lista.
  - Sin respuesta de Memo, quedó así: 5 h de tiempos técnicos; fuera Alcance, Modo de producción, Perfil sonoro y Superficie.
  - Los textos de Kayros viven en `src/clausulasLP.ts` solo para pasarlos a su usuario: **quitar antes de publicar**.
- **Diseño:**
  - las etiquetas del stage plot en la orilla ya no se salen de la página;
  - los puntos de estado tienen nombre propio de estilo, para no chocar con "Le falta".
- Revisado en 1280 px y 375 px: todas las secciones de Tapalpa y Hermosillo, inicio, Integrantes, Ministerio y Perfil. 81 pruebas.

### D-104 · 2026-11-27 · Coordinar frecuencias solo de lo que pone el proveedor
- **Problema (Memo, revisando el PDF):** "¿por qué le estamos pidiendo que el evento coordine frecuencias cuando vamos a llevar nuestros propios in-ears?". La app contaba como equipos del proveedor también nuestros in-ears y micrófonos.
- **Decisión:**
  - la coordinación de frecuencias (RF) se le pide al proveedor solo por lo que él pone: micrófonos inalámbricos si los pone el lugar (y no los lleva la persona) e in-ears del lugar;
  - condición nueva para cláusulas, **"In-ear del lugar"**;
  - "Earphones IEM" y "Reglas de antenas IEM" de Live Planner pasan a esa condición, porque hablan del sistema del proveedor. Se corrige solo al abrir la app.
- **Propuesto, sin construir** (`maqueta-navegacion.html`): navegación con el evento y sus secciones en la barra izquierda y una sola columna; y las 40 cláusulas de Live Planner resumidas en 10 condiciones con datos que pone la app. Esperando la decisión de Memo.
- 79 pruebas.

### D-103 · 2026-11-27 · El equipo que no toca es integrante del ministerio, y revisión de diseño
- **Pedido (Memo):** el ingeniero de sala (Memo), el de monitores y letras (Alan) y demás "deberían ser partes integrantes del ministerio". Estaban escondidos en Viaje y hospedaje. Es importante para decirle al organizador quiénes van y para pasar la comitiva.
- **Decisión:**
  - **Integrantes** tiene dos secciones: **Músicos** y **Equipo técnico y de producción**. Cada persona del equipo tiene nombre, función (con lista: sala FOH, monitores, letras / ProPresenter, producción, backline, luces, video, fotografía, u otra) y teléfono opcional. Se ve como tarjeta, igual que los músicos;
  - en cada evento, **"¿Quiénes van?"** tiene debajo de los músicos la lista "Equipo técnico" con casillas, viajen o no. "Todos / Ninguno" también los incluye;
  - el rider muestra **"Equipo técnico"** con nombre, función y teléfono en las dos hojas: quien organiza y quien opera el sonido;
  - Viaje y hospedaje ya no tiene ese espacio: la comitiva los cuenta solos;
  - por dentro siguen guardados aparte de los músicos (`Ministerio.equipo`, `logistica.equipo`), para que nunca entren al stage plot, las mezclas ni el input list.
- **Revisión de diseño (captura de Memo):**
  - los botones de opciones ya no se salen de su tarjeta: se acomodan en dos renglones si no caben;
  - en celular, la barra de "Ver el rider" y la del escenario se acomodan sin salirse ni dejar separadores sueltos, y el botón del Asistente ya no tapa lo último de la página;
  - revisado con un script que busca todo lo que se sale de su tarjeta. Se recorrieron inicio, dos eventos con todo abierto, Integrantes, Ministerio, Perfil, dos fichas, "Ver el rider" y los pasos del Asistente, a 1280, 1000, 768 y 375 px de ancho.
- 78 pruebas.

### D-102 · 2026-11-27 · Una sola lista: "Lo que le pedimos al lugar"
- **Problema (Memo):** cada caso nuevo agregaba otro control ("Parte y parte", "¿Alguien lleva algo suyo?", reglas escondidas). Pidió "una forma fácil, directa y sencilla" sin complicar la app. Aprobó la propuesta: "Sí, ármala".
- **Decisión:**
  - en "El sonido" quedan dos preguntas grandes, **quién pone el sonido** y **quién pone el backline** (Nosotros / El lugar). Son solo lo de entrada;
  - debajo, **"Lo que le pedimos al lugar"**: por persona, cada cosa que se pediría según su ficha, con ✓ = se le pide. Al tocarla cambia a "lo llevamos", o al revés;
  - entran los instrumentos de backline (con sus piezas, para quitar las que lleva la persona), los micrófonos y las cajas (si de entrada son del lugar), lo que usa en su lugar (bases, banco, alfombra, contactos, mesas) y lo que escribió aparte en su ficha;
  - funciona **hacia los dos lados**. Ejemplo: backline nuestro, pero en este evento el lugar pone el banco de batería;
  - lo que se ve en la lista es lo que sale en el rider. Cambiar la pregunta grande del backline borra las excepciones de instrumentos de antes;
  - se quitaron "Parte y parte" y "¿Alguien lleva algo suyo?". El Asistente usa la misma lista.
- **Modelo:** `Participacion.pide` (lo que de entrada sería nuestro y se pide) y `llevaSuyo.pedidos`. Regla única en `instrumentoSePide`, `necesidadSePide` y `loQuePedimos` (`calc.ts`).
- 77 pruebas.

### D-101 · 2026-11-27 · Llevar el instrumento no es llevar sus muebles
- **Problema (Memo):** "el hecho de que llevemos los instrumentos no significa que llevemos los muebles del instrumento". D-100 dejaba de pedir el banco, la alfombra o la base cuando el instrumento era nuestro.
- **Decisión:**
  - los muebles de backline vuelven a ir con quien pone el backline, sin importar quién lleve cada instrumento;
  - si en un evento también los llevamos, se marcan en "¿Alguien lleva algo suyo?".
- Se resolvió de fondo en D-102.

### D-100 · 2026-11-27 · Cada evento decide qué se pide: backline por instrumento, sonido corto y cláusulas que salen solas
- **Problema (Memo):**
  - en el Retiro Ameca se le pedía al organizador un teclado de 88 teclas que llevamos nosotros, y no había dónde decirlo;
  - había demasiadas cláusulas encendidas;
  - "El sonido" era largo. Pidió que las opciones y las condiciones aparezcan según lo que se va eligiendo, porque "cada evento es muy diferente a otro".
- **Backline, instrumento por instrumento:**
  - "¿Y la batería, amplificadores y teclados?" ahora tiene tres opciones: **Todo nosotros / Todo el lugar / Parte y parte**;
  - con "Parte y parte" sale una línea por instrumento (batería, teclado, bajo…) con "Lo llevamos / El lugar";
  - lo que cada instrumento necesita vive en la ficha (memoria). Quién lo pone se decide en cada evento (`llevaSuyo.instrumentos`);
  - ~~si llevamos un instrumento, tampoco se piden sus muebles~~ · quitado en D-101;
  - el Asistente usa el mismo control.
- **"El sonido", más corto:**
  - cada pregunta es una línea con sus opciones, y debajo una frase sobre lo elegido;
  - "¿Alguien lleva algo suyo?" queda cerrado, y se abre solo si hay algo marcado;
  - "Detalle técnico" queda cerrado.
- **Cláusulas que salen solas:**
  - en Ministerio, cada cláusula tiene **"Cuándo aplica"**: siempre, llevamos consola, consola del lugar, el lugar pone backline, hay batería acústica, in-ear, monitores de piso, hay viaje, avión, varios días, micrófonos de palabra;
  - en el evento hay una tarjeta nueva, **"Cláusulas"**. Las que aplican salen ya encendidas y se pueden apagar; las que no tienen condición quedan en "Otras cláusulas" para agregarlas a mano;
  - el rider imprime solo las encendidas.
- **Lo de Live Planner** (`src/clausulasLP.ts`, el convertidor y un arreglo que corre una sola vez al abrir la app):
  - 30 de las 40 cláusulas reciben su condición; las otras 10 se eligen a mano;
  - el "piano de tecla pesada 88 teclas" era una necesidad fija de Diego y se pedía en todos los eventos. Ahora es el backline de su teclado;
  - Live Planner solo rentaba la batería y, en Congreso Mérida, Hermosillo y Rise Up, el piano. Los demás instrumentos quedan como "lo llevamos";
  - en el usuario ya cargado no se sabe en qué eventos se pedía el piano: quedó como "lo llevamos" y en esos tres eventos se cambia a mano.
- 73 pruebas.

### D-099 · 2026-11-27 · Nombres de formas traídos de Live Planner, sin lo técnico
- **Problema (captura de Memo):** algunas formas de tocar importadas mostraban texto interno de Live Planner, como "Guitarra eléctrica estéreo (gear.stereo=true, default) + voz alámbrica". Pasaba con Alf, Chester y Diego. La limpieza solo quitaba el paréntesis si estaba al final.
- **Decisión:**
  - el convertidor quita todos los paréntesis técnicos, lo que va después de "—", el "+ voz" (la voz es su propia parte) y el nombre de la persona ("Octapad de Manu" → "Octapad");
  - al abrir la app o restaurar un respaldo, los nombres que todavía tengan "(algo=algo)" se limpian solos;
  - un nombre escrito a mano, como "Guitarra + voz", no se toca.
- **Quedan:** Alf "Guitarra eléctrica estéreo / mono", Chester "Solo shakers / Octapad + shakers", Diego "Solo keys estéreo / Keys + Synth estéreo", Gabo "Guitarra acústica", Manu "Batería acústica / Batería electrónica / Octapad".
- Se actualizó la copia del panel y el respaldo `respaldos/riders-memo-2026-11-27.json`.

### D-098 · 2026-11-27 · El click: se pregunta quién lo lanza, y pide caja directa con XLR
- **Problema:** "Con click / Sin click" se leía como "¿el baterista toca con click?". Además, Riders trataba el click como línea directa y no pedía la caja directa que hace falta para llegar a la consola desde una laptop o un teléfono.
- **Decisión:**
  - La parte se llama **"Lanza el click"** y ya no está escondida: aparece junto a voz, batería, etc. en "¿Qué hace?". En la ficha, la pregunta es "¿Tú lanzas el click?".
  - Quien lo lanza tiene el canal **Click por caja directa (y cable XLR)**, solo a in-ears. Cuenta como caja directa, así que se le pide al lugar cuando el lugar pone las cajas.
  - En el evento, si alguien tiene las dos formas, se elige **"Sí, lo lanza"** o **"No en este evento"**.
  - **Datos guardados:** al abrir la app o restaurar un respaldo, el click viejo pasa a caja directa y "Con click / Sin click" se renombra solo (`migrar` en `store.ts`).
  - **Caso fijo del solista:** pide 4 cajas directas, no 3 (la cuarta es la del click).
- **Kayros · Live Planner:** el click lo lanza **Manu**, el baterista ("el baterista usualmente pone el clic"), en todos los eventos. Ya no lo tiene Diego. Se actualizó la copia del panel y el respaldo `respaldos/riders-memo-2026-11-27.json`.
- **Por qué:** Memo: "lo que debemos de preguntar es si esta persona pone el clic, y si pone el clic, evidentemente tenemos que poner los requerimientos para que eso suceda".

### D-097 · 2026-11-27 · Los datos viven en cada navegador: cómo pasarlos
- **Qué pasó:** Memo abrió Riders en su navegador y no vio lo mismo que en el panel de Claude. Mientras no haya servidor, cada navegador guarda sus propios datos (D-093). Su usuario, su perfil y "Kayros · Live Planner" estaban solo en el navegador del panel.
- **Decisión:**
  - Mientras la app corre en la Mac, puede guardar un respaldo en `proyectos/app-riders/respaldos/` (ayuda local en `vite.config.ts`; no existe en la versión publicada).
  - Se guardó `respaldos/riders-memo-2026-11-27.json`, con los dos ministerios de Memo.
  - En su navegador, Memo entra con su correo y lo restaura en Mi perfil → Tus datos → Restaurar respaldo.
- **Desde aquí:** Memo usa su navegador. Claude prueba en `prueba.localhost:5178` y no toca los datos de Memo.
- **Lo que lo arregla de verdad:** cuentas en un servidor, para que los mismos datos se vean en cualquier navegador o teléfono.

### D-096 · 2026-11-27 · Mi perfil
- **Decisión:** cada usuario tiene **"Mi perfil"** (`#/perfil`, color Lavanda). Se entra tocando el nombre abajo de la barra lateral (avatar con la inicial, nombre y correo); en celular, con el avatar de arriba. La página tiene:
  - **Tu cuenta:** el nombre se puede cambiar y el correo identifica al usuario. Dice desde cuándo existe, y que es maqueta.
  - **Tus ministerios:** cada uno con sus integrantes y eventos; "Abrir" lo vuelve el ministerio actual, y "+ Nuevo ministerio".
  - **Preferencias:** el idioma de la app.
  - **Tus datos:** el respaldo (descargar, restaurar).
  - **"Salir"**, en la banda. Ya no está suelto en la barra lateral.
- **Entrar:** al escribir un correo conocido, el botón dice "Entrar como Memo". También se puede entrar con un clic desde "Usuarios en esta computadora".
- **Probado:** salir, entrar con el correo y ver el perfil. El perfil de Memo (memoreyes@tiempodedios.mx) muestra sus dos ministerios: Kayros (13 integrantes, 1 evento) y Kayros · Live Planner (18 integrantes, 11 eventos).
- **Por qué:** Memo: "quiero que implementes bien mi usuario para que yo pueda entrar y ver exactamente mi perfil".

### D-095 · 2026-11-27 · Program, canales de reserva y output list completo: opciones, no obligación
- **Regla de Memo para todo lo que viene de Live Planner:** "que sean cosas opcionales, no quiero que obliguemos que todas las personas tengan que usar estas mismas cosas que yo usaba, sino que la aplicación tenga la plasticidad para yo también incluir estas cosas". Cada hueco se llena con una opción que empieza apagada; el uso normal no cambia.
- **Opciones nuevas del evento** (en el detalle técnico de El sonido):
  - **"Canales de reserva (spare), antes del click":** número; por omisión 0. Son entradas libres ("Spare 1", "Reserva, sin conectar"), en el lugar de Live Planner: talkback del MD → Spare → Click → Talkback MON → Program.
  - **"Program L/R como salida (grabación o transmisión)":** casilla; por omisión apagada. Va después de Main y de los fills, y cuenta en las salidas del stagebox.
  - **"Listar todas las mezclas en las salidas, aunque salgan de nuestra consola":** casilla; solo aparece si la consola es nuestra y empieza apagada.
    - Encendida: el output list trae todas las mezclas en L/R, como Live Planner, cada una con "Desde nuestra consola", y la mezcla de reserva si la hay.
    - Apagada: queda como D-086 (solo lo que va al equipo del lugar, y nuestras mezclas en su propia tabla).
  - "Mezclas de reserva" se puede poner con cualquier consola. Con la nuestra solo se lista si se piden todas las salidas.
- **Kayros · Live Planner:** las opciones quedaron como las usaba Memo:
  - en unpacked, Program de salida;
  - en packed, 1 Spare y todas las mezclas;
  - la reserva, donde Live Planner la tenía;
  - el click lo lanza el director musical que va (Diego; si no va, Manu).
  - **Ahora los 11 eventos cuadran exacto** con Live Planner en número de canales y de salidas, y en el orden de la cola.
  - Se reemplazó el ministerio importado (mismo id) con respaldo previo (`riders-respaldo-antes-lp2`); no tenía versiones emitidas.

### D-094 · 2026-11-27 · Live Planner completo dentro del usuario de Memo
- **Decisión:** todo lo que Memo tenía en Live Planner se pasó a su usuario como el ministerio **"Kayros · Live Planner"**, sin cambiar nada de la página. Incluye 12 integrantes más 6 voces invitadas, 11 eventos, 40 cláusulas, el equipo que no toca, el backline y los catálogos de micrófonos.
- **Cómo:**
  - un agente extrajo Live Planner completo, corriendo de solo lectura sus motores `channels.py` y `outputs.py`;
  - `app/scripts/liveplanner-a-riders.ts` lo convierte con el código de Riders;
  - se cargó en el navegador del usuario, con un respaldo previo (`riders-respaldo-antes-lp`).
  - El script no guarda datos personales: los lee de la extracción.
- **Resultado:** cuando el proveedor pone el audio (unpacked), la lista de canales queda idéntica en número y orden en los 5 eventos. Diferencias:
  - Program L/R no existe como salida;
  - con nuestra consola (packed), Riders no tiene el canal Spare y solo lista las salidas que van al equipo del lugar.
- **Lo que falta y las 15 contradicciones de Live Planner:** `liveplanner-en-riders.md`.
- **Por qué:** Memo: "que todas las opciones y cosas que haya guardado estén guardadas en mi usuario y que me funcione de la misma manera que yo usaba Live Planner… como para saber si yo puedo usar esta aplicación de la misma manera".

### D-093 · 2026-11-27 · Entrar con usuario (cuentas de mentira)
- **Decisión:** la app pide entrar con correo y contraseña. **Es maqueta:** no hay servidor; la contraseña no se revisa ni se guarda, y todo vive en el navegador.
- **Cada usuario guarda sus datos aparte** (`riders-v0:u:<id>`). Con un correo nuevo se pide el nombre y se crea el usuario.
- **La primera vez** se ofrece "Pasar a mi usuario lo que ya está guardado en esta computadora". Se copia y el original (`riders-v0`) no se borra.
- Abajo de la barra lateral están el nombre y "Salir"; en celular, "Salir" va arriba. La pantalla de entrar muestra los usuarios de esta computadora para entrar con un clic.
- **El usuario de Memo:** memoreyes@tiempodedios.mx ("Memo"), con su Kayros de antes ("Retiro Ameca").
- **Por qué:** Memo: "empecemos a implementar, aunque sea falso, una manera de poder ingresar mi usuario y que en mi usuario esté todo, tanto ministerios como todo lo que yo quiera guardar".

### D-092 · 2026-11-27 · No hay "siempre lo llevo": lo que alguien lleva suyo se decide en cada evento
- **Decisión:** se quita de la ficha todo lo que decía "siempre":
  - sus micrófonos, sus cajas, su backline completo;
  - cada cosa de su lugar;
  - el "lo llevo" de cada pieza de backline.
  Memo: "No hay nada que siempre lleve, todo va a depender si es un evento donde nosotros vamos a llevar cosas o donde vamos a pedir cosas".
- **La ficha solo dice qué usa cada quien.** Debajo, "Cómo se usa en los eventos" muestra, sin casillas, qué se llevaría y qué se pediría en los dos casos: cuando llevamos el equipo (ej. un evento local) y cuando lo pone el lugar (ej. un evento fuera).
- **En cada evento,** dentro de "El sonido" (y como paso del Asistente), aparece **"¿Alguien lleva algo suyo en este evento?"**, solo si algo se le pide al lugar.
  - Por persona, salen como fichas lo que el lugar pondría: sus micrófonos, sus cajas directas, su backline completo o pieza por pieza (crash, ride…), y lo de su lugar (atril, soporte para iPad…).
  - Lo que se marca no se le pide al lugar y sale en "Además llevamos" y en "Lleva lo suyo" de ese rider.
  - Se guarda en la participación (`Participacion.llevaSuyo`). "Igual que la última vez" lo copia; un evento nuevo empieza sin nada marcado.
- **Datos viejos:** `Integrante.propio`, `Integrante.llevaSiempre` y `PiezaBackline.lleva` se conservan, pero ya no cuentan. Si alguien los tenía marcados, ahora se le pide al lugar hasta que se marque en el evento.
- **Se mantiene:** la excepción "Lo pone" por canal, en el detalle técnico de cada canal (D-079).
- **Cambia:** D-079 ("Lleva lo suyo" en la ficha), D-084 ("lo llevo" por pieza) y la parte "siempre lo llevo" de D-091.

### D-091 · 2026-11-27 · Fichas con listas para no escribir, y claro qué lleva cada quien y qué se pide
- **Octapad / batería electrónica es una sola forma de tocar.** La batería queda con dos formas: "Acústica" y "Octapad / batería electrónica".
  - Usa la imagen y el espacio del octapad (2 m²); en el plot se puede cambiar por la imagen de batería electrónica.
  - Las fichas que ya tenían "Electrónica" u "Octapad" siguen igual.
  - El caso fijo de Kayros usa la forma unida, con los mismos canales y conteos.
- **Backline con listas desplegables:**
  - la pieza se elige de una lista por instrumento (batería: bombo, tarola, toms, hi-hat, crash, ride, splash, china, atriles, pedal, banco, alfombra, shield; también bajo, guitarra, teclado y percusión);
  - la medida, de las más comunes para esa pieza (bombo 18"–24", tarola 13"–14" con profundidades, toms, platillos…);
  - las dos tienen "Personalizar…" para escribir lo que sea, y "▾" regresa a la lista.
- **Marcas y condiciones con opciones listas:** fichas que se marcan (baterías y platillos por separado; amplificadores; teclados; percusión) más "+ Otra" para agregar las propias. Se guardan como texto, así que lo escrito antes se conserva.
- **Qué lleva y qué se pide.** En la ficha (y en "Llena tu ficha", en ese orden):
  1. **"Lo que usa en su lugar, además de su instrumento"** (atril, banco, soporte para iPad…).
  2. **"Qué lleva y qué se pide":**
     - una lista de su equipo (sus micrófonos, sus cajas directas, cada cosa de su lugar y su backline completo) con casillas para marcar lo que **siempre lleva**, aunque el lugar ponga el equipo;
     - debajo, los dos casos: **"Cuando llevamos nuestro equipo"** (ej. un evento local: qué llevamos y qué se pide) y **"Cuando el lugar pone el equipo"** (ej. un evento fuera: qué se pide y qué lleva de todos modos).
  - Lo que siempre lleva (`Integrante.llevaSiempre`) no se le pide al lugar y aparece en "Además llevamos" y en "Lleva lo suyo".
- **Por qué:** Memo: "darle una lista ya prehecha de datos más específicos… ciertas baterías, ciertos platillos"; "Octapad/batería electrónica… implica lo mismo"; "una forma muy sencilla y muy práctica de poder definir qué es lo que llevas tú cuando tú llevas las cosas y qué es lo que vas a pedir"; "no debo de escribir bombo, sino que más bien debe de haber un drop list… y una opción de personalizar".

### D-090 · 2026-11-27 · Una sola vista, siempre técnica completa, con un Asistente
- **Decisión:** se quitan los niveles "Básico / Técnico completo". **Siempre se ve todo y siempre se imprime todo:** modelos, alternativas, 48V, stagebox y consolas aceptables, cuando se llenaron. Memo: "quiero que siempre se vea el técnico completo… siempre tengo la habilidad de llenar y de ser lo más explícito y técnico posible, pero… está el asistente que te ayuda a llenarlo".
- **La pantalla del evento es una sola vista**, con el diseño del manual TdD:
  - **arriba**, en la banda: "✦ Asistente" (en Baby blue), "Ver el rider", "Emitir", imprimir y más;
  - **"Le falta"**: una línea con lo indispensable que falta (fecha, lugar) y los avisos; cada uno lleva a su lugar. Si no falta nada: "No le falta nada indispensable";
  - **tres columnas:** "¿Quiénes van?", el **escenario grande y editable ahí mismo** (la paleta de imágenes se abre con "Imágenes"), y las tarjetas **El sonido, El día del evento y Viaje y hospedaje**, que se abren en su lugar;
  - en pantallas medianas, dos columnas con las tarjetas abajo; en celular, una sola columna y el Asistente flotando abajo.
- **El Asistente** es el recorrido de D-089 en una ventana encima:
  - una pregunta por pantalla;
  - lo indispensable no se salta;
  - lo que no aplica se salta solo;
  - termina en la revisión y "Emitir el rider", que emite y abre el rider;
  - al cerrarlo y volverlo a abrir, retoma donde se quedó.
  - En un evento nuevo, arriba aparece "¿Te ayudo a llenarlo?" con "Sí, ayúdame" o "Lo lleno yo". No se abre solo.
- **"Ver el rider"** abre las dos hojas encima de la vista, con "Volver a editar" e imprimir. Al imprimir, el rider sale siempre, esté abierto o no.
- **Integrantes:** "Editar todo" y "✦ Asistente" (la página "Llena tu ficha") en cada persona.
- **Cambia:** D-078 (el rider ya no está siempre al lado, ahora se abre con un botón; las preguntas ya no son un acordeón) y D-089 (ya no hay nivel Básico; su recorrido es ahora el Asistente). El campo `modo` de los eventos queda sin uso.
- **Por qué:** al ver la maqueta de D-089, Memo: "se me hace muy complicado visualmente… mantener solo una vista… y que haya claramente un botón como de un guía". La propuesta, con su respaldo (Shopify, Squarespace, Stripe, TurboTax, Ridermaker), está en `propuesta-vista-unica.md`.

### D-089 · 2026-11-27 · Básico se llena de la mano; Técnico completo, a tu manera (maqueta)
- **Decisión:** los dos niveles incluyen todo; cambia **cómo se llena** (`propuesta-dos-niveles.md` v2, aprobada para maqueta). La v1, que separaba qué entraba en cada nivel, no se aprobó.
- **Básico:** el lado izquierdo del rider es un **recorrido guiado**, una pregunta por pantalla, con el rider a la derecha.
  - Las preguntas:
    1. nombre y fechas;
    2. lugar;
    3. quiénes van;
    4. quién pone el sonido;
    5. backline, con lo que pide cada quien;
    6. cómo se escuchan;
    7. talkback ("¿Alguien da indicaciones a la banda por micrófono?");
    8. micrófonos de palabra;
    9. contacto del día;
    10. horarios;
    11. viaje;
    12. escenario;
    13. revisión antes de mandarlo.
  - Lo que no aplica se salta solo: sin instrumentos de backline no se pregunta el backline; con consola del lugar no se preguntan los micrófonos de palabra.
  - **Indispensables que no se pueden saltar:** nombre y fecha, lugar, quién va, cómo se escuchan y contacto del día. "Quién pone el sonido" ya trae respuesta. Lo opcional dice "Lo dejo para después".
  - **Revisión final:** lo indispensable que falta y los avisos; cada uno lleva a su pregunta. "Emitir el rider" no se activa mientras falte algo indispensable.
  - **Al volver** a un rider ya empezado: "Tus respuestas", una línea por pregunta con "Cambiar", y "Seguir donde me quedé" o "Revisar y emitir".
  - En el talkback, marcar a alguien le agrega el micrófono de comunicación y lo marca como quien dirige.
- **Técnico completo:** la pantalla de antes, con "Detalle técnico" abierto.
- **El interruptor de nivel explica qué cambia:** "Te lleva paso a paso, sin que se pase nada" / "Lo llenas tú, todo a la vista".
- **Integrantes:** cada persona tiene "Paso a paso" (la página de "Llena tu ficha") y "Editar todo". Primero va el que corresponde al nivel del rider más reciente.
- **Se mantiene:** un ministerio nuevo empieza en Básico, y "Igual que la última vez" copia el nivel.
- **Es maqueta:** falta probarla con músicos y ajustar el orden o las palabras de las preguntas.
- **Por qué:** Memo: "en el técnico… yo lo tengo que llenar por mi cuenta y el modo sencillo sea algo que te lleve de la mano paso a paso sin que se te pase nada… sencilla y genérica y que no haya fallas". Respaldo: TurboTax ("Paso a paso" y "Formularios") y Nielsen Norman Group (dar las dos rutas).

### D-088 · 2026-11-27 · Viaje, hospedaje y comitiva (como la carta de Live Planner)
- **Decisión:** el rider tiene un paso nuevo, **"Viaje y hospedaje"**, entre "El día del evento" y "El escenario". Es opcional y no queda pendiente. Empieza con "¿Hay que viajar o quedarse a dormir?".
  - **No, es local:** solo comidas, green room y hospitalidad.
  - **Sí, viajamos:** además, quiénes viajan, hospedaje, avión, traslados y contacto para hotel y transporte.
- **Comitiva** = integrantes que van + **equipo que no toca** (FOH, MON, coordinación…). El equipo se guarda una vez en el ministerio (`Ministerio.equipo`) y en cada evento se marca quién va.
- **Hospedaje:** quién lo cubre (organizador o nosotros); si es el organizador, cuántos cuartos y cómo se reparten.
- **Avión:** sin vuelo, lo cubre el organizador (con boletos; por omisión, el tamaño de la comitiva) o lo cubrimos nosotros.
  - Si lo cubre el organizador, la hoja dice, como Live Planner: "Los boletos deben incluir el equipaje documentado de los instrumentos. Es no negociable".
  - Abajo va la tabla de equipaje por persona.
- **Equipaje por integrante** (`Integrante.equipaje`): maletas documentadas, de mano e instrumentos documentados. Va en su ficha, en "Llena tu ficha" (paso nuevo) y en su ficha técnica.
- **Traslados:** del aeropuerto al hotel y del hotel al lugar.
- **Alimentos:** comidas por día por persona y restricciones.
- **Green room:** con notas.
- **Fecha de fin** en "El día del evento", para eventos de varios días. Se ve como rango ("… al …"). Al copiar un evento se borra.
- **En la hoja de quien organiza:** sección "Viaje, hospedaje y alimentos". La hospitalidad libre de antes vive ahí.
- **Por qué:** Memo eligió "Logística y comitiva" de la lista de lo que Live Planner hacía y Riders no. La referencia es `20-Events/_template.yaml` (secciones 6 y 7) y la carta al organizador de `docgen.py`.

### D-087 · 2026-11-27 · Micrófonos de palabra cuando llevamos la consola
- **Decisión:** si la consola es nuestra, "El sonido" pregunta si conectamos los micrófonos de palabra (maestro de ceremonias, predicador, anuncios). Se elige cuántos y si son inalámbricos o alámbricos.
- **En el rider:**
  - entran al input list como "MC 1", "MC 2"…, en la familia "Palabra", después de las voces y antes de la comunicación;
  - van a la sala, no solo a in-ears;
  - el alcance agrega: "Excepción en este evento: sí conectamos N micrófonos de palabra en nuestra consola".
- **Si la consola es del lugar**, no se pregunta: la palabra es del lugar, como en Live Planner, cuyo rider decía que estos micrófonos no eran parte del requerimiento.
- **Por qué:** Memo: "tú podías decidir también si tú te ibas a encargar de los micrófonos de los maestros de ceremonias en caso de que nosotros lleváramos la consola".

### D-086 · 2026-11-27 · El plot usa el acomodo de cada quien, talkback por integrante y output list completo (como Live Planner)
- **Stage plot desde el acomodo:** si alguien guardó cómo acomoda sus cosas (en "Llena tu ficha" o desde Integrantes), el plot de cada evento usa ese acomodo tal cual, como un bloque. La app solo decide dónde va ese bloque en el escenario (batería atrás a la izquierda, etc., D-077).
  - Si el evento usa monitor de piso y el acomodo no lo trae, se agrega.
  - Si cambia su acomodo, los plots automáticos se vuelven a acomodar. Lo movido a mano en un evento se respeta.
  - En Integrantes, cada ficha tiene "Su lugar en el escenario" con "Acomodar" y "Que lo acomode la app".
- **Micrófono de comunicación interna:** casilla en la ficha y en "Llena tu ficha" (agrega o quita "Talkback / comunicación").
- **Orden del input list en la cola**, igual que Live Planner: voces → palabra → comunicación de cada quien (primero quien dirige) → pistas → click → talkbacks de FOH y MON → Program L/R.
- **Output list completo**, un renglón por salida física:
  - Main L/R siempre (ya no es opción), luego sidefills y drum fill si se marcan, y cada mezcla: in-ear en dos renglones L/R, monitor de piso en uno;
  - las salidas físicas de reserva van como nota debajo, igual que en Live Planner;
  - con consola del lugar va todo;
  - con nuestra consola solo lo que sale hacia equipo del lugar (su PA, sus fills, sus monitores o sus in-ears). Nuestras mezclas propias se describen aparte.
- **Orden de las mezclas** (de Live Planner): ~~quienes solo tocan, quienes solo cantan, quienes tocan y cantan, y las voces invitadas~~ (cambió en D-125: músicos, cantantes y voces invitadas, en el orden de la lista de Integrantes).
- **Conteos:** las salidas suman Main L/R. Kayros evento 2: 22. Ministerio chico evento 2: 6. Solista evento A: 4.
- **Por qué:** Memo: "quiero que el stage plot se arme dependiendo del stage plot que cada integrante guardó", "que cada integrante tenga la opción de ponerle si usa micrófono de comunicación interna… en el orden que funciona el Live Planner" y "que en el output list también estén las salidas del main, fills, etcétera".

### D-085 · 2026-11-26 · Ficha técnica de cada integrante y la página "Llena tu ficha" (maqueta)
- **Decisión:** cada integrante tiene una **ficha técnica** con todo lo suyo, y hay una **página aparte** para que la llene él mismo, con una pregunta por pantalla, pensada para el teléfono.
- **La ficha técnica** (en Integrantes, "Ver ficha técnica"): qué hace y cómo, con sus canales; qué lleva siempre; qué necesita en su lugar; el backline que pide si lo pone el lugar; y **su lugar en el escenario**.
- **Su lugar en el escenario:** el mismo editor del stage plot, con un escenario solo para esa persona (el mínimo para lo suyo, con un metro más de ancho). Lo que acomoda se guarda en su ficha (`Integrante.acomodo`).
- **"Llena tu ficha"** (`#/ficha/<id>`, sin barra lateral):
  - bienvenida;
  - cómo se llama y qué hace;
  - una pregunta por instrumento ("¿Cómo cantas?", "¿Cómo tocas la batería?"…), con las formas del catálogo como respuestas grandes y los canales que se pedirían;
  - qué lleva siempre;
  - qué necesita en su lugar;
  - qué pide si el lugar pone su backline;
  - cómo acomoda sus cosas;
  - si dirige la banda;
  - al final ve su ficha completa y la "envía".
  - Lo que no sepa se puede saltar.
- **"Pedir su ficha"** (en la ficha de Integrantes) muestra el link que se le mandaría y "Abrir como la vería".
- **Es maqueta:**
  - el link todavía no viaja, porque la app no está en línea;
  - lo que se llena se guarda directo en la ficha. En la versión real llegaría a quien arma el rider para revisarlo antes de que cuente.
- **No se hizo:**
  - exportar o imprimir la ficha, porque Memo dijo que no hace falta;
  - que el plot de cada evento use el acomodo de cada quien.
- **Por qué:** Memo pidió "una ficha técnica muy específica por cada uno de los integrantes… un acomodo de su parte del stage plot… mandarles un link para que ellos puedan llenar su ficha… una página especialmente solo para eso, que haga preguntas muy concretas". Después: "ahorita simplemente estamos diseñándolo… quiero nomás tener al menos una maqueta de cómo se va a ver".

### D-084 · 2026-11-26 · Cada quien dice qué backline pide cuando lo pone el lugar
- **Decisión:** en la ficha de cada integrante, cada instrumento de backline (batería, bajo, guitarra eléctrica, teclado y percusión) tiene "Backline que pide al lugar":
  - piezas con cantidad, nombre y medida o modelo;
  - "lo llevo" por pieza (ej. el baterista lleva sus platillos): esa pieza no se pide y aparece en "lo que llevamos";
  - marcas o modelos que prefiere, y condiciones (afinada, parches en buen estado…);
  - "Usar lo típico" llena la lista de cada instrumento. La de batería sale del rider de batería de Kayros (Live Planner, `backline.yaml`): bombo 22", tarola 14", tom aéreo, tom de piso 16", hi-hat, dos crash, ride 22", atriles y pedal.
- **"Lleva lo suyo"** suma "Su backline": quien siempre lleva el suyo no pide nada.
- **En el rider** (solo cuando el evento dice que el lugar pone el backline):
  - hoja de quien organiza: una línea por instrumento ("Batería para Diego: bombo, tarola…");
  - hoja técnica: sección "Backline que pone el lugar" con la lista, medidas, marcas, condiciones y lo que lleva cada quien;
  - el lugar pone el instrumento mismo en batería, teclado y percusión; en bajo y guitarra solo el amplificador, y el músico sigue llevando su instrumento.
- **Sin detalle:** a la batería se le pide "batería completa" y sale un aviso. A los demás instrumentos no se les pide nada hasta que lo llenen.
- **Por qué:** Memo: "en caso de que el backline no lo llevemos nosotros deberíamos de tener una forma de poner sus requerimientos específicos, por ejemplo en el caso del baterista".

### D-083 · 2026-11-26 · La app se viste con el Manual de diseño de Tiempo de Dios
- **Decisión:** se rediseña todo lo visual con el manual de TdD **sin cambiar cómo funciona**. Solo se reacomoda y se reestiliza.
- **Colores:** solo los 7 del manual (Night, Flame, Baby blue, Deep sea, Sol, Lavanda, Rosa) y sus variantes `-ink` / `-soft`. Se quitaron el verde y el serif provisionales.
- **Letras:** Archivo para títulos y texto, IBM Plex Mono para etiquetas, estados y contadores.
- **Color por sección:** Eventos = Flame, Integrantes = Deep sea, Ministerio = Rosa. Se ve en la banda, en los botones y en la navegación.
- **Estructura:**
  - En computadora, barra lateral fija (marca, ministerio, secciones con contador, indicador de guardado e idioma).
  - En celular (≤900 px), una barra compacta arriba y la navegación abajo, respetando las zonas seguras del teléfono.
  - Cada pantalla abre con una **banda** Night con su etiqueta de sección, título grande y una línea de 8 px del color de la sección. En el evento, la banda lleva el nombre editable, el estado, la fecha, el nivel del rider y los botones de emitir, imprimir y más.
- **Componentes:** botones, campos, chips, tarjetas, estados vacíos, avisos (Sol), "listo" (Deep sea) y foco con anillo Baby blue, como dice el manual.
- **Modo oscuro:** sigue al sistema. Las hojas del rider y el escenario del stage plot **se quedan en papel blanco**, porque eso es lo que se imprime y se manda.
- **Impresión:** igual que antes (las dos hojas, solo la del organizador o solo la técnica).
- **Por qué:** Memo: "diseñar con estos lineamientos la página, sin cambiar funcionamiento pero reacomodar y rediseñar estéticamente todo".

### D-082 · 2026-11-26 · Se quita "suple a" de la ficha
- **Decisión:** la ficha del integrante ya no tiene "Suple a". Su papel queda solo en "Dirige la banda (director musical)".
- **Modelo:** `Integrante.rol` queda como `{ md?: boolean }`.
- **Por qué:** Memo: "no es necesario en la generalidad, es una particularidad de Kayros".

### D-081 · 2026-11-26 · Nadie empieza con bocinas de piso: cómo se escuchan lo elige cada ministerio
- **Decisión:** un evento nuevo ya no da por hecho cómo se escuchan.
  - "El sonido" queda marcado como pendiente, con "falta elegir cómo se escuchan", y sale el aviso "Falta elegir cómo se escuchan en el escenario".
  - Al elegir una opción para todos, o al elegir por persona, deja de estar pendiente.
  - Con "Igual que la última vez", el evento nuevo copia lo que el ministerio eligió en el anterior, así que en la práctica cada ministerio lo elige una vez.
- **Cambia D-080:** antes los eventos nuevos empezaban con todos en bocinas de piso.
- **Modelo:** `Evento.monitoreoSinElegir`.
- **Por qué:** Memo: "no me gusta empezar todo con bocinas de piso, que eso lo elija cada ministerio".

### D-080 · 2026-11-26 · Cómo se escuchan se decide siempre en el evento
- **Decisión:** se quita de la ficha del integrante "¿Cómo se escucha normalmente?" (D-079). El monitoreo se decide solo en cada evento, en "El sonido", como antes: "Todos igual" o "Cada quien se escucha distinto".
- **Cómo empieza un evento nuevo:** ~~todos igual, con bocinas de piso~~ (cambió en D-081: queda por elegir). Quien se agrega después toma lo del evento: si es "todos igual", eso; si es por persona, lo mismo que el primero que ya va, para que solo se ajuste al que es distinto.
- **Modelo:** se quita `Integrante.monitoreo`.
- **Por qué:** Memo: "no me hace sentido que la ficha personal tenga el cómo se escucha, eso debe ser por evento con la opción de todos iguales o decidir por persona como lo teníamos antes".

### D-079 · 2026-11-26 · La ficha de cada integrante, con sus canales a la vista
- **Decisión:** Memo aprobó la propuesta de `investigacion-necesidades-musico.md` ("Sí, así"), empezando por lo básico y los canales a la vista.
  - ~~Cómo se escucha normalmente~~: se quitó en D-080; se decide en cada evento.
  - **Lleva lo suyo:** su micrófono y sus cajas directas. Lo que lleva no se le pide al lugar aunque el lugar ponga lo demás, y sale en "Además llevamos".
  - **Qué necesita en su lugar:** soporte para iPad o tableta, atril, silla, banco alto, mesa, contacto, base de micrófono, de guitarra o de teclado, con cantidades. Se ve lo que ya pide su forma de tocar, para no pedirlo dos veces.
  - **Su papel:** dirige la banda (director musical); "a quién suple" se quitó en D-082. Si dirige y no tiene micrófono de comunicación, sale un aviso.
  - **Canales a la vista:** debajo de cada forma de tocar, la lista de sus canales con su número; "Editar canales" abre la tabla completa.
  - **Presets:** se llenan los canales con un clic, con "Deshacer". Hay presets de voz, guitarra acústica, guitarra eléctrica, bajo, teclado, percusión, pistas (con guía solo a in-ear) y batería de 4, 7, 9 o 12 canales, o electrónica.
  - **Quién pone cada canal:** cada canal puede decir "lo llevamos nosotros" o "lo pone el lugar", como excepción a lo del evento.
- **En el rider:**
  - la hoja de quien organiza tiene una tabla "Por persona": quién, qué hace, qué necesita en su lugar y qué lleva;
  - la lista de canales tiene la columna "Lo pone".
- **Orden de prioridad** al decidir quién pone un canal: la excepción del canal, luego lo que lleva propio la persona, luego "quién pone qué" del evento.
- **Modelo:**
  - `Integrante.propio`, `Integrante.necesidades` e `Integrante.rol` (`Integrante.monitoreo` se quitó en D-080);
  - `Canal.loPone`;
  - las necesidades nuevas `soporte_ipad` y `banco`.
- **Pendiente** (segunda parte de la propuesta): su mezcla de monitores (estéreo, alámbrico, qué quiere oír), talkback del director musical, backline que pide al lugar, equipaje, y canales reservados para voces extra a nivel ministerio.

### D-078 · 2026-11-26 · Rediseño de la experiencia: el rider siempre a la vista
- **Decisión:** Memo aprobó implementar las siete reglas de `investigacion-ux.md` ("implementa las 7") y dio libertad en lo visual.
  1. **El rider siempre a la vista.** La pantalla del evento tiene las preguntas a la izquierda y el rider a la derecha, actualizándose solo. En celular, un botón alterna entre "Preguntas" y "Ver el rider".
  2. **Nunca en blanco.**
     - Primer uso: se elige cómo es el grupo (solista, dúo o trío, banda, otro) viendo al lado cómo queda el rider; con un clic se entra a un rider ya armado con gente de ejemplo.
     - Evento nuevo: "Igual que la última vez" viene elegido (mismos que van, mismo sonido y mismo escenario; lo del día empieza limpio). La otra opción es "Empezar de cero", donde van todos y el lugar pone el sonido.
  3. **Preguntas claras con la respuesta más común ya elegida:**
     - ¿Quiénes van? (van todos);
     - ¿Quién pone el sonido? ("El lugar pone el sonido", "Nosotros llevamos todo" o "Parte y parte");
     - ¿Y la batería, amplificadores y teclados? (backline, aparte);
     - ¿Cómo se escuchan en el escenario?
  4. **De la mano y en una sola página.** Las cuatro secciones (Quiénes van, El sonido, El día del evento, El escenario) son pasos numerados con "Siguiente". Cerradas, muestran su respuesta en una línea; se abre cualquiera sin seguir orden.
  5. **Sin modo global.** Se quitó el interruptor Sencillo / Pro de la barra. Ahora:
     - cada rider tiene su **nivel**: "Básico" o "Técnico completo" (es el mismo dato `modo` de antes);
     - el detalle técnico está a un clic en cada sección ("Detalle técnico"), nunca en más de dos niveles;
     - en Integrantes, lo básico de una persona es su nombre, qué hace y cómo; los canales viven en "Detalle técnico".
  6. **Idioma de músico, con el término técnico al lado:** "Integrantes" (antes Roster), "Bocinas para el público (PA)", "Mezcladora (consola)", "Bocinas de piso (monitores)", "Audífonos propios (in-ear)", "Plano del escenario (stage plot)", "Lista de canales (input list)".
  7. **Una hoja por lector.** El rider tiene dos hojas con fecha, versión y contacto:
     - **para quien organiza:** qué necesitamos del lugar en cantidades, espacio, quiénes vamos, qué llevamos, horarios y hospitalidad;
     - **para quien opera el sonido:** plano del escenario primero, lista de canales y cómo se escucha cada quien.
     Se imprimen las dos o cada una por separado. Lo vacío no se imprime.
- **Diseño visual:** lo que contestas va a la izquierda como pasos; lo que se manda va a la derecha como hojas de papel, con letra de imprenta en los títulos. Verde para lo resuelto y lo elegido; ámbar solo para lo que falta revisar.
- **Otros cambios:**
  - navegación en tres lugares: Eventos (inicio), Integrantes y Ministerio;
  - "Guardado" visible junto al nombre del evento;
  - una persona se corrige o se agrega dentro del rider, sin ir a Integrantes;
  - el stage plot se arma solo al crear el evento; su editor queda en "Ajustar el escenario".
- **Cambia:** D-022 y D-024 (los modos pasan a ser nivel de detalle del rider), D-057 y D-061 (la primera pantalla ya no pide datos), D-073 (pestañas del evento) y la estructura del documento de D-038 (sigue siendo un solo rider, ahora en dos hojas).
- **Por qué:** en el recorrido de primer uso hacían falta 16 acciones para ver un rider, que además salía sin pedir nada al lugar. La investigación está en `investigacion-ux.md`.
- **Pendiente:** probarlo con tres a cinco músicos que no conozcan la app, y las secciones de Live Planner que faltan en "Técnico completo" (lista en `propuesta-modos.md`).

### D-077 · 2026-11-26 · El acomodo sigue la costumbre de Memo: batería a la izquierda, percusión a la derecha, lados parejos
- **Decisión:** cambia D-076 en dónde va cada quien (lo demás sigue: metros reales, sin encimarse, se respeta lo hecho a mano).
  - **Atrás a la izquierda:** la batería, con el bajo junto a ella hacia el centro.
  - **Atrás a la derecha:** la percusión, con los teclados junto a ella hacia el centro, girados 14° hacia el centro.
  - **Frente:** quien dirige al centro. A sus lados, primero las voces y luego quienes tocan (guitarra acústica), alternando derecha e izquierda con una sola cuenta, para que cada lado tenga la misma cantidad de voces y de guitarras (o una de diferencia).
  - **Flancos:** las guitarras eléctricas, una a la derecha, una a la izquierda, y así. Su amplificador va detrás de quien lo usa (ya no en la línea de atrás).
- **Deducido por Claudio, a confirmar con Memo:** dónde van el bajo (junto a la batería) y los teclados (junto a la percusión); Memo solo habló de batería, percusión, guitarristas y vocalistas.
- **Por qué:** Memo: "normalmente yo pondría batería a la izquierda, percusiones a la derecha, y en general una distribución simétrica en cuanto a guitarristas y vocalistas en cada lado del escenario".

### D-076 · 2026-11-26 · Acomodo automático del stage plot como un escenario de verdad
- **Decisión:** el armado automático se rehízo. Ahora calcula en metros reales dentro del escenario y sigue la costumbre de los escenarios (público abajo):
  - **Atrás al centro:** la batería. Su monitor de piso va a un lado del kit, no enfrente.
  - **Bajo:** junto a la batería, del lado del hi-hat (a la derecha visto desde el público), con su amplificador al lado. Sin batería, va a un flanco.
  - **Percusión:** del otro lado de la batería. Sin batería, atrás al centro.
  - **Frente:**
    - quien dirige va al centro. La app lo deduce: la primera persona que canta y toca guitarra acústica; si no hay, la primera voz;
    - las demás voces van a sus lados, alternando derecha e izquierda en el orden del roster, juntas (de 25 a 70 cm entre cada quien) y con las bases de los micrófonos en una misma línea;
    - si no caben en una línea, las voces de las orillas pasan a una segunda línea, detrás.
  - **Flancos:** teclados a la izquierda, girados 14° hacia el centro; guitarras eléctricas repartidas entre los dos lados para equilibrar, un poco atrás de la línea de voces. Su micrófono, si cantan, queda del lado que mira al centro.
  - **Amplificadores de guitarra:** en la línea de atrás, detrás de quien los usa.
  - **Monitores de piso:** frente a cada quien.
  - **Mesas de laptop y tomas:** junto a su dueño.
  - **Sin encimarse:** cada pieza busca el lugar libre más cercano a su lugar ideal; cuenta también el espacio del nombre. Todo queda dentro del escenario.
- **Se respeta lo hecho a mano:** lo movido, quitado o girado a mano no se reacomoda (girar ahora cuenta como acomodo propio).
- **Pruebas:** en los tres casos fijos nada se encima y todo queda dentro; batería al centro, bajo a su derecha, percusión a su izquierda, teclado girado a la izquierda y quien dirige al centro del frente.
- **Por qué:** Memo: "una forma más efectiva y más acercada a lo real de acomodar a las personas de manera default en el stage plot, algo realmente inteligente, que pueda moverlo pero que default ya funcione".
- **Abierto:** quién dirige se deduce; si la deducción falla seguido, se puede agregar una marca "va al centro" por persona o por evento.

### D-075 · 2026-11-26 · Versiones emitidas, aviso de cambios, duplicar persona y flechas en el plot
- **Decisión:** Memo aprobó seguir con la ronda 3 de `revision-app.md` ("Sí, sigue"). Se hicieron los puntos 17 a 20; el 21 (cuentas, link público y subirla) sigue en su propia fase.
  - **Versiones (17):**
    - al emitir se guarda el evento y también el ministerio con su roster, tal como estaban;
    - en Documento, "Ver" elige entre el borrador actual y cada versión emitida;
    - una versión vieja se muestra con el roster de ese momento;
    - las versiones emitidas antes de este cambio no traen roster: se muestran con el de hoy y lo dicen.
  - **Cambios después de emitir (18):**
    - si el evento o el roster cambian después de la última versión, se avisa en el título del evento, en la pestaña Documento (punto ámbar), en la lista de eventos ("v1 con cambios") y en el tablero de inicio;
    - el documento dice "Borrador con cambios desde la versión N";
    - si no hay cambios, el botón dice "Sin cambios desde la vN" y no deja emitir otra igual.
  - **Duplicar persona (19):** botón "Duplicar" en el editor de persona. La copia queda justo debajo, con ids nuevos para todo, se llama "<nombre> (copia)" y se abre sola.
  - **Flechas en el plot (20):** con una imagen elegida, las flechas la mueven medio punto; con Shift, dos. Se puede deshacer.
- **Modelo:** `VersionEmitida.ministerio` (opcional). La lógica vive en `app/src/versiones.ts`.

### D-074 · 2026-11-26 · Guardar sin trabar, pestañas al día y direcciones por pantalla
- **Decisión:** Memo aprobó seguir con los puntos 10 a 12 de `revision-app.md` ("Sí, sigue").
  - **Guardar sin trabar (10):** los datos se guardan en el navegador 0.4 s después del último cambio, no en cada tecla. Si cierras o escondes la pestaña, lo pendiente se guarda al momento. Al arrastrar una imagen del plot, se mueve solo en pantalla y se guarda una vez al soltarla.
  - **Pestañas al día (11):** si la app está abierta en dos pestañas, lo que se guarda en una aparece en la otra. Si las dos cambiaron al mismo tiempo, sale un aviso para elegir con cuáles cambios quedarse.
  - **Direcciones (12):** cada pantalla tiene su dirección (`#/roster`, `#/eventos`, `#/evento/<id>/plot`…). Recargar te deja donde estabas y "atrás" del navegador regresa a la pantalla anterior. Cambiar de pestaña dentro de un evento no llena el historial.
- **Por qué:** en la revisión se vio que una pestaña podía borrar lo de otra (pasó con el evento de prueba) y que recargar o "atrás" sacaba de donde estabas.

### D-073 · 2026-11-26 · Ronda 1 de la revisión: más amigable y organizada
- **Decisión:** Memo aprobó la ronda 1 de `revision-app.md` ("Sí, ronda 1"). Se hizo completa:
  1. **Inicio:** cuando ya hay roster y eventos, es un tablero: el próximo evento (o el último), cuántos van, sus avisos y si ya se emitió, más los atajos "Roster" y "Nuevo evento". "Cómo empezar" queda solo para quien empieza.
  2. **Un solo interruptor de modo:** arriba a la derecha. Dentro de un evento cambia el modo de ese rider; fuera, el modo del roster y de los eventos nuevos. Se quitó el de la pestaña Datos.
  3. **Pestañas con avance:** ✓ si está lista, punto gris si falta algo, punto ámbar si tiene un aviso. Al final de cada pestaña, "← anterior" y "Siguiente: … →".
  4. **Quién va en renglones:** casilla, nombre, forma de tocar (y monitoreo si es "cada quien"). Los que no van, al final y en gris. Con Kayros bajó de unos 1,850 a 1,180 px de alto.
  5. **Editor de persona:** la lista del roster empieza cerrada; dentro de una persona, cada forma de tocar va plegada con su resumen ("Acústica · 7 canales") y solo se abre la que editas. Una forma nueva se abre sola.
  6. **Mapa plegable:** "Ver mapa" bajo el lugar.
  7. **Borrar evento:** pasó a un menú "⋯" junto al título del evento, con confirmación que explica que no se puede deshacer.
  8. **Regreso:** "← Eventos" (antes decía el nombre del ministerio).
  9. **Respaldo:** descargar, restaurar y "Nuevo ministerio" viven en la sección Ministerio. Al pie solo queda restaurar, cuando aún no hay ministerio.
- **Por qué:** Memo pidió hacer la app "más amigable, organizada y al mismo tiempo completa"; la revisión del mismo día encontró estos puntos.

### D-072 · 2026-11-26 · Editor del stage plot con lo que hace Ridermaker
- **Decisión:** se toma de Ridermaker lo que Claudio recomendó y Memo aprobó ("tu recomendación me gusta de lo que sí implementar y de lo que no, dale"). Análisis en `analisis-ridermaker.md`.
  - **Distribución:**
    - paleta a la izquierda: buscador, columna de categorías con franja de color y, junto a ella, la cuadrícula de la categoría elegida;
    - fichas de subcategoría (por ejemplo, Batería: Sets, Partes, Percusión);
    - botón para esconder la paleta;
    - el lienzo toma la proporción del escenario (ya no 16:9 fijo), así el escenario lo llena.
  - **Favoritos:** estrella en cada imagen; quedan en la categoría "★ Favoritos" y se guardan en los datos de la app (entran en el respaldo).
  - **Controles sobre la imagen elegida:** quitar, duplicar, escribir nombre, girar ±15° (con ⌘, ±1°), voltear, subir o bajar de capa y "⋯". El panel de la derecha se quitó.
  - **Menú "⋯":** otra versión de la imagen, ligar a una persona, color del texto e invertido.
  - **Nombres:** se escriben en el lugar, debajo de la imagen (botón T o doble clic), con color e invertido (letra clara sobre fondo oscuro).
  - **Textos sueltos:** categoría "+ Texto", para notas en el escenario.
  - **Barra:** deshacer y rehacer (también ⌘Z y ⇧⌘Z), bloquear, medidas del escenario, volver a armar y pantalla completa. Supr o Borrar quita lo elegido.
  - **Escenario:**
    - cuadrícula de 1 m, ejes de centro punteados y medidas en metros en las orillas;
    - se puede escribir el ancho × fondo real del lugar; si es más chico que el mínimo, avisa;
    - al cambiar la medida, lo que armó la app se reacomoda dentro.
  - **Imprimir:** todo el rider, solo el stage plot o solo la lista de canales.
- **No se toma:** imágenes de personas (D-069), lista de canales escrita a mano (se calcula sola), tamaño − / + (rompe la escala real de D-069), cuentas y link (fase de cuentas).
- **Modelo:**
  - `ElementoPlot`: `rot`, `voltear`, `colorEtiqueta` e `invertida`; el tipo `texto` para textos sueltos;
  - `Evento.escenarioReal`;
  - `AppData.favoritos`.

### D-071 · 2026-11-26 · La paleta del plot no muestra imágenes hasta que las buscas
- **Decisión:**
  - Al abrir el stage plot no se ve ninguna imagen. La paleta muestra un buscador y una lista de categorías (Esenciales, Batería y percusión, Guitarras y cuerdas, Teclados, Vientos, Micrófonos, Audio y monitoreo, Escenario e iluminación).
  - Las imágenes salen solo al elegir una categoría (se cierra tocándola otra vez) o al escribir en el buscador.
  - Son miniaturas de tamaño fijo (56 a 64 px), sin nombre (el nombre sale al pasar el mouse), como en Ridermaker.
  - En pantallas angostas el escenario va primero y la paleta después, con las categorías en fila.
- **Por qué:** Memo: "no me gusta que cuando abres el stage plot te salen todas las imágenes en gigante, de hecho no las deberías de ver a menos que lo busques". En la vista angosta la paleta ocupaba todo el ancho y cada imagen salía enorme.
- **Siguiente:** se aprobó y se hizo en D-072.

### D-070 · 2026-11-26 · Escenario mínimo calculado por instrumento
- **Decisión:** el escenario mínimo se calcula solo, en cuanto se marca quién va, según lo que toca cada quien en ese evento (la variante elegida). Reemplaza los 4 m² por persona.
  - **Espacio por persona:**
    - batería acústica 6.25 m² (2.5 × 2.5); batería electrónica 4; octapad 2;
    - percusión 4; cajón o pads 2;
    - teclado 3; dos teclados 4;
    - guitarra eléctrica o bajo 3;
    - guitarra acústica 2.25; solo voz (u otro instrumento) 2.
  - **Extras:** +0.5 m² por monitor de piso y +1 m² por mesa con laptop de pistas.
  - **Pasillos:** +25 %.
  - **Medidas:** el fondo es de 4 m si hay batería o percusión y de 2.5 m si no; el ancho sale del área, redondeado hacia arriba al metro. El mínimo absoluto es 3 × 2 m.
  - **Dónde se ve:**
    - contador en vivo en "Quién va" (al pasar el mouse muestra cuánto suma cada quien);
    - primera línea de los requerimientos del documento, en Sencillo y en Pro;
    - en el stage plot, como rectángulo punteado. El plot se dibuja a la escala de ese escenario (cierra lo abierto en D-069) y el armado automático acomoda todo dentro de él.
  - Las medidas viven en `ESPACIO_M2` de `app/src/plotAuto.ts`.
- **Casos de prueba:** Kayros, evento 2: 10 × 4 m (39.7 m²); ministerio chico y solista: 3 × 2 m.
- **Por qué:** Memo: "deberíamos de establecer un mínimo de metros cuadrados de escenario que vaya acorde a las necesidades de los músicos que van y los requerimientos de sus instrumentos".

### D-069 · 2026-11-26 · Stage plot a escala real, sin personas y con la biblioteca escondida
- **Decisión:**
  - **Escala real:** cada imagen se dibuja con el ancho real del objeto sobre un escenario de **10 m de ancho** (16:9). Por ejemplo, la batería mide 1.9 m y el monitor 0.65 m. Las medidas viven en `app/scripts/medidas.py`, que regenera `src/biblioteca.json`. Ya no se ajustan tamaños a mano.
  - **Mínimo visible:** lo muy chico (un micrófono suelto, una DI, un in-ear) se dibuja con un mínimo de 25 cm para que se vea.
  - **Regla:** en el plot hay una regla de "1 m".
  - **Sin personas:** se borraron las 31 imágenes de personas (cantantes, músicos con instrumento, bailarines, DJ). En el armado automático, quien solo canta es su micrófono con su nombre; quien toca es su instrumento con su nombre (y su micrófono al lado si canta).
  - **Biblioteca escondida:** la paleta muestra solo los esenciales; el resto (387 imágenes) va en "Más imágenes (biblioteca)", cerrado.
  - **Cuadrícula pareja:** la paleta es una cuadrícula de cuadros iguales, y cada imagen cabe dentro de su cuadro.
- **Cambia:** D-067 y D-068 en las imágenes de personas y los tamaños.
- **Por qué:** Memo: "quiero que todas las imágenes tengan una relación de tamaño proporcional a lo que en realidad miden, para no gastar tiempo en reajustar tamaños".
- **Cerrado por D-070:** el plot ya no usa 10 m fijos; usa el ancho del escenario mínimo del evento.

### D-044 · 2026-11-25 · Español e inglés
- **Decisión:** la app estará en español y en inglés.
- **Cierra:** P-07.
- **Por qué:** Memo: "sí estaría bien que hubiera tanto en español que en inglés, no veo por qué habría problema con eso".

### D-045 · 2026-11-25 · Lo que la app NO hace
- **Decisión:** se aprueba la lista de límites:
  1. No contrata ni cobra: no maneja pagos a músicos o proveedores ni contratos.
  2. No arma el programa completo del evento; solo los tiempos del ministerio.
  3. No negocia con el proveedor dentro de la app; el contrarider llega por fuera.
  4. No coordina frecuencias inalámbricas (RF) en la v1.
  5. No diseña el sistema de sonido; pide el PA, no calcula colocación ni cobertura.
  6. No genera archivos de consola en la v1.
  7. No vende boletos ni material.
- **Por qué:** Memo: "Aprobada". Aplica el principio D-041.

### D-046 · 2026-11-25 · La app se llama Riders
- **Decisión:** el nombre es **Riders**, igual que el subdominio (D-042).
- **Cierra:** P-02. Las dos rondas de opciones quedan en `F2-producto/producto.md` solo como registro.
- **Por qué:** Memo: "se queda riders como nombre".
- **Por qué:** Memo: "quiero que la app sea sencilla, sin tampoco demasiadas opciones externas… pero siempre pueda abarcar todas tus necesidades y que no se pase nada".
