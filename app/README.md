# Riders · v0 (local)

App de riders de Tiempo de Dios. Esta primera versión corre en la Mac, como Radio MP3 (D-056).

## Abrirla

Doble clic en **`Abrir Riders.command`**. Se abre el navegador en <http://localhost:5178>. Deja abierta la ventana de Terminal mientras la usas.

La primera vez instala lo necesario y tarda un poco más.

## Qué hay

- **Diseño de Tiempo de Dios (D-083):** colores, letras y componentes del Manual de diseño de TdD. Barra lateral en computadora y navegación abajo en celular: Eventos · Integrantes · Ministerio, cada sección con su color. Modo oscuro según el sistema; las hojas del rider siempre en blanco.
- **Inicio:** para qué sirve la app y los 3 pasos para empezar, con su estado y el siguiente paso resaltado.
- **Ministerio:** datos y alcance del rider.
- **Roster:**
  - Personas, lo que hace cada una (chips) y sus formas de hacerlo (variantes), con recordatorios de lo obvio siempre visibles.
  - Cada forma describe sus propios canales: agregar, quitar, nombre, mono o estéreo y tipo de canal. También hay una forma personalizada desde cero (D-058).
- **Equipo recomendado (D-059):** el modelo preferido y las alternativas tienen lista desplegable (micrófonos por uso, cajas directas, procesadores) y se puede escribir uno propio. El PA y las consolas del evento también tienen lista.
- **Monitoreo (D-060):** en "Quién va", "Todos igual" (un solo selector) o "Cada quien".
- **Opciones avanzadas (D-063)**, cerradas por defecto. Cubren lo que hacía Live Planner:
  - **Por canal (botón ⋯):** base o soporte, y notas.
  - **Por persona:** pedidos extra de escenario o de viaje, con marca de "no negociable".
  - **Talkback / comunicación** como chip en "¿Qué hace?".
  - **Por evento (El sonido → Detalle técnico):**
    - talkback de FOH y de MON;
    - Program estéreo;
    - qué salidas van: Main, sidefills, program (D-108);
    - mezclas de reserva, y si cada una lleva su in-ear del lugar (D-121);
    - pedidos extra del evento.
  - **Condiciones (D-105):** 10 condiciones resumidas en Ministerio, cada una con "cuándo aplica"; en cada evento salen solas las que aplican y se pueden apagar.
  - **Se calcula solo:** coordinación RF por parte del proveedor cuando hay inalámbricos suyos (D-062, D-104) y los mínimos del stagebox.
- **Backline por instrumento (D-084):** en la ficha, lo que cada quien pide al lugar cuando no lleva el suyo (piezas, medidas, marcas, "lo llevo"), con una lista típica por instrumento. Sale en el rider solo si el lugar pone el backline.
- **Ficha técnica y "Llena tu ficha" (D-085, maqueta):** en Integrantes, "Ver ficha técnica" muestra todo lo de una persona, incluido su lugar en el escenario. "Pedir su ficha" abre la página de preguntas que llenaría cada integrante desde su teléfono. El link todavía no viaja.
- **Detalles de Live Planner (D-086, D-087):** el plot de cada evento usa el acomodo que guardó cada quien; casilla de micrófono de comunicación por integrante, ordenado como en Live Planner; output list completo con Main L/R, fills e in-ears en renglones L/R; micrófonos de palabra cuando llevamos la consola.
- **Viaje y hospedaje (D-088):** paso nuevo del rider con comitiva (banda + equipo que no toca), hospedaje, avión con equipaje por persona, traslados, comidas, green room y fecha de fin.
- **Vista única con Asistente (D-090):** el rider se edita en una sola vista (quiénes van, escenario editable, sonido, día y viaje), siempre técnico completo. "Le falta" señala lo pendiente, y el botón ✦ Asistente lo llena con preguntas, una por pantalla. "Ver el rider" abre las dos hojas encima.
- **Fichas con listas (D-091):** piezas y medidas de backline en listas con "Personalizar…", marcas y condiciones como fichas con "+ Otra", y "Qué lleva y qué se pide" con los dos casos (llevamos el equipo / lo pone el lugar).
- **Lo que alguien lleva suyo es por evento (D-092):** la ficha dice qué usa cada quien; cada evento decide, en "El sonido" o en el Asistente, quién lleva algo suyo cuando el lugar pone el equipo.
- **Usuarios (D-093, maqueta):** se entra con correo; cada usuario guarda sus datos aparte en el navegador.
- **Live Planner importado (D-094):** `scripts/liveplanner-a-riders.ts` convierte la extracción de Live Planner en un ministerio de Riders. Lo que falta está en `../liveplanner-en-riders.md`.
- **Primer uso (D-078):** eliges cómo es tu grupo viendo cómo queda el rider, y entras a uno ya armado con gente de ejemplo.
- **Español / English**, en la barra lateral (en celular, arriba).
- **Pantalla del evento (D-105):** las secciones (Quién va, El escenario, El sonido, El día, Viaje, Condiciones y el rider) están en la barra lateral, con un punto que dice si les falta algo. Un evento nuevo parte "igual que la última vez". Los eventos se pueden archivar (D-111).
- **Equipo técnico (D-103, D-115):** quien no toca (sala, monitores, letras) es parte del ministerio, va por evento y pide lo de su puesto (mesa de sala, de letras…).
- **Logo y colores (D-116):** cada ministerio sube su logo y dos colores para sus riders.
- **El rider tiene dos hojas:** una para quien organiza (en palabras sencillas) y otra para quien opera el sonido (plano y lista de canales).
- **Stage plot:**
  - Se arma solo con quien va: cada persona con su instrumento, micrófono si canta, monitor si usa piso y toma si la necesita.
  - El acomodo sigue la costumbre de Memo (D-076, D-077): batería y bajo atrás a la izquierda, percusión y teclados atrás a la derecha, quien dirige al centro del frente con voces y guitarras parejas a sus lados, y eléctricas a los flancos. Nada se encima.
  - Lo movido a mano se respeta; "Volver a armar desde el roster" empieza de nuevo.
  - Imágenes de Ridermaker (D-068), a escala real (D-069). Las medidas de cada imagen están en `scripts/medidas.py`.
  - Escenario mínimo (D-070): se calcula por lo que toca cada quien, se ve en "Quién va" y en el documento, y el plot se dibuja a esa medida.
  - Editor al estilo Ridermaker (D-072): paleta con categorías, subcategorías y favoritos; controles sobre la imagen (quitar, duplicar, nombre, girar, voltear, capas); textos sueltos; deshacer y rehacer; bloquear; medidas reales del escenario; pantalla completa.
  - Imprimir: todo, solo el stage plot o solo la lista de canales.
  - La paleta muestra los esenciales; la biblioteca completa (387 imágenes, por categoría o búsqueda) está en "Más imágenes".
  - Al tocar una imagen se puede elegir otra versión, cambiar la etiqueta, ligarla a alguien, cambiarle el tamaño (D-111) o quitarla.
  - Varias imágenes a la vez (D-117): con un recuadro, Shift + clic o "Todo lo de {nombre}", se mueven, agrandan, giran o voltean juntas.
  - Cada integrante guarda un acomodo por cada forma de tocar (D-112), y el rider lo usa sin encimar nada (D-113, D-114).
- **Lo que se calcula solo:** input list, output list, entradas, salidas, micrófonos, cajas directas, lo que se le pide al lugar y avisos.
- **Documento:** "Emitir versión" guarda una versión con fecha y con el roster de ese momento; "Ver" muestra cualquier versión emitida, y si algo cambió después de emitir, la app lo avisa. "Imprimir o guardar PDF" lo exporta.
- **Respaldo:** abajo de la página. Los datos viven en el navegador de esta Mac, así que conviene descargar un respaldo de vez en cuando.
- **Ejemplos:** con `?demo` en la dirección (D-061), "Cargar los 3 ejemplos de prueba" mete los tres casos fijos (Kayros, ministerio chico y solista).

## Todavía no

- Cuentas, link público y subirla a `riders.tiempodedios.mx`.
- Tono de voz de la marca en los textos (Fase 5). Lo visual ya sigue el manual (D-083).

## Para desarrollo

```bash
npm install
npm run dev      # servidor local
npm test         # los 3 casos de prueba como pruebas automáticas
npm run typecheck
```

Cómo trabaja Claude en este proyecto: `../CLAUDE.md`. Lo decidido: `../DECISIONES.md`.
