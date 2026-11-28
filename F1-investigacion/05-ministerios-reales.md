# F1 · Paso 5 — Cómo trabajan los ministerios (según lo que ha visto Memo)

**Fecha:** 2026-11-25 · **Método:** una pregunta a la vez a Memo (D-011). Aquí solo se anota lo que él dice, sin suponer nada.

## Ruta de preguntas

Va en este orden para que cada respuesta prepare la siguiente. Memo puede saltar, cambiar o agregar preguntas.

1. **Tipos y tamaños:** ¿qué tipos de ministerio de música ves más seguido?
2. **Quién lo arma:** en cada tipo, ¿quién se encarga hoy de decir lo que se necesita para tocar? ¿Existe algo parecido a un rider?
3. **Equipo:** ¿qué tienen propio y qué esperan que ponga el lugar?
4. **Gente que rota:** ¿qué tan fijo o rotativo es su roster? ¿Cómo se enteran de quién toca?
5. **Eventos:** ¿en qué eventos tocan y cómo cambia lo que necesitan entre uno y otro?
6. **Qué sale mal:** ¿qué falla más seguido el día del evento por falta de información?
7. **Coro:** ¿cuántos micros se usan y cómo se resuelve el retorno del director? (Quedó sin confirmar en la investigación.)
8. **Quién llenaría la app:** ¿qué tanto sabe de audio la persona que usaría el Modo Sencillo?

## Respuestas

### 1 · Tipos y tamaños (2026-11-25)
Memo ve los cuatro tipos con frecuencia:
- **Coro parroquial:** voces, quizá con guitarra o teclado, que sirven en misa en su parroquia.
- **Banda de parroquia o grupo:** batería, bajo, guitarras, teclado y voces, ligada a una parroquia, un grupo juvenil o una comunidad.
- **Solista o dúo:** un cantante con guitarra, teclado o pista; muchas veces invitado a eventos.
- **Ministerio que viaja:** banda organizada que va a congresos, retiros o conciertos fuera de su ciudad (del estilo de Kayros).

→ La app tiene que servir a los cuatro. Son el punto de partida para los casos de prueba de la Fase 3.

### 2 · Quién lo arma y cómo se comunica hoy (2026-11-25)
Memo: hoy es **una combinación** de tres cosas:
- **Se improvisa:** llegan y se acomodan con lo que haya.
- **De palabra o por WhatsApp:** el coordinador lo dice, sin documento.
- **Lo resuelve el lugar:** el organizador o su sonidista se encarga.

**No marcó "documento propio"** para coro, banda ni solista.

**Aclaración de Memo:** las respuestas son improvisar, WhatsApp y que el lugar lo resuelva. Claudio había leído que el ministerio que viaja sí tiene documento propio; esa lectura se descarta.

→ **Hallazgo para la Fase 2:** para la mayoría, la app no compite contra otra herramienta de riders. **Compite contra WhatsApp y la improvisación.** El Modo Sencillo tiene que ser más fácil que mandar un mensaje.

### 3 · Equipo: qué traen y qué pone el lugar (2026-11-25)
Memo: **depende muchísimo del evento**, más que del tipo de ministerio.
- En una **adoración local**, el ministerio suele llevar su propio equipo.
- En un **retiro, congreso o concierto**, el equipo suele ponerlo el lugar.

**Regla de diseño (D-012):** quién pone cada cosa **se pregunta en cada evento y queda como opción**. La app **no lo deduce** del tipo de evento.

→ Es la versión general de lo que Live Planner llamaba *packed / unpacked*, pero elegida pieza por pieza y evento por evento.

### 4 · Gente que rota (2026-11-25)
Memo: **suele rotar bastante.** De ahí sale su idea de cómo debe funcionar la app:
- **Registro de músicos del ministerio:** cada músico con sus canales.
- **Variantes por músico, guardadas en la memoria.** Ejemplos de Memo:
  - un músico puede ir en estéreo o en mono;
  - el baterista puede ir con octapad o con batería acústica.
- **De ese registro parten** el input list, el output list y el stage plot.
- **En cada evento se llena una especie de checklist con preguntas.** Con eso y la memoria del ministerio, la app genera **un documento profesional, sin fallas y efectivo**.

→ D-013 y D-014. Refina D-003: la "plantilla del artista" es, en concreto, el registro de músicos con sus variantes.

### 5 · Qué cambia entre eventos (2026-11-25)
Memo: **"cambia todo realmente"**.
- Por eso el checklist **tiene que preguntar todo, sin volverse tedioso**.
- Si un evento tiene los mismos requerimientos que otro anterior, debe poder usarse **como plantilla**: se guarda en la memoria de la página del ministerio y se ofrece la opción de **"partir desde aquí"**.

Además Memo aclaró sobre el stage plot:
- **Se crea manualmente**, no se genera.
- Debe usar una **estandarización de imágenes fáciles de entender, con su grado de realismo**. Esto se ve poco a poco.

→ D-015, D-016 y D-017.

### 6 · Qué sale mal el día del evento (2026-11-25)
Lo que más falla, según Memo:
1. **El equipo técnico del lugar no cumple** los requerimientos del ministerio.
2. **In-ear individuales sin salidas suficientes** en la consola para manejarlos, cuando el evento y el ministerio los requieren.
3. **El PA no es adecuado o está mal colocado** para el tamaño del evento.
4. **Hospitalidad y necesidades básicas** del ministerio. No es un tema de rockstar: tiene que ser humilde, porque se trata de un servicio religioso.

→ Estos cuatro puntos son lo que el documento **no puede dejar pasar**. Tienen que verse claros y pronto, no perdidos en una lista.

**Notas para fases siguientes (sin decidir nada):**
- **Fase 3:** las salidas que necesita la consola dependen de cuántas mezclas de in-ear hay y de si son estéreo. Es un dato que se puede **calcular** del roster del evento, no escribirse a mano.
- **Fase 3:** para pedir un PA adecuado, el checklist necesita saber el tamaño del evento (aforo, tipo de lugar).
- **Compuerta F1:** en la matriz, Claudio había propuesto "Sistema de sala (PA)" como *Solo Pro*. Esta respuesta dice que es una de las fallas más comunes, así que hay que revisarlo.

→ D-018 (tono de la hospitalidad).

### 7 · Coro (2026-11-25)
Memo:
- **Todo se tiene que elegir;** depende mucho de cada caso. No siempre hay director de coro.
- **Duda que enfocarse en coros sirva de mucho.** La mayoría de quienes van a usar la app son **músicos evangelizadores**.

→ D-019 (usuario principal) y D-020 (todo se elige).

**Ajuste a la respuesta 1:** los cuatro tipos existen, pero el foco son los músicos evangelizadores (bandas, solistas y ministerios que sirven en eventos). El coro no lleva funciones especiales; si lo usa, lo arma con las mismas piezas que cualquiera.

### 8 · Quién llena la app y qué sabe (2026-11-25)
Memo:
- **Abierto:** cada persona que entra tiene **cuenta**. El ministerio puede **compartir un usuario** o tener **personas individuales**, y se puede **invitar** a alguien a ser parte del ministerio.
- **Nivel de conocimiento:** no hay que preocuparse por cuánto saben. Se parte de la suposición de que **saben al nivel del rider que eligen llenar**. Por eso hay dos opciones, **Sencillo** y **Pro**. **No vale la pena un nivel intermedio.**

→ D-021 y D-022.

---

**Paso 5 cerrado (2026-11-25).** Las 8 preguntas quedaron contestadas. Sigue la compuerta de la Fase 1.
