# Borrador de unslop para Riders (sin aplicar)

**Fecha:** 2026-11-28 · **Método:** unslop de @heydamir (CC BY 4.0), pasos 1 a 4: mirar, auditar, decidir cuánto cambiar y proponer la dirección. **No se cambió ningún archivo.**
**Visto en:** Inicio, El sonido, El rider (1440 px) y ¿Quiénes van? (celular), con una copia del respaldo de Kayros, más una revisión de `app/src/styles.css` y de los textos.

## Veredicto: poca basura de IA → modo "pulido"

La app no tiene la basura típica de IA:
- ni degradados morados;
- ni brillos;
- ni emojis (se quitaron en D-110);
- ni textos exagerados;
- ni animaciones de adorno.

Ya tiene una marca real: el manual de TdD, la letra Archivo y la flama naranja.

Por eso unslop **no rediseña**: conserva la paleta, la letra, el orden de las secciones y lo que hace cada pantalla, y solo corrige lo que encontró la auditoría. Las ideas más grandes van como sugerencias.

## Lo que encontró (auditoría)

### Color: todo resalta, así que nada resalta
- **El naranja está en todas partes a la vez.** En "El sonido" hay más de 12 cosas naranjas en una sola pantalla:
  - la línea gruesa bajo el encabezado;
  - la etiqueta "RETIRO AMECA";
  - el elemento activo del menú;
  - el botón principal;
  - las 5 opciones elegidas de "Nosotros / El lugar";
  - los contornos de "✓ Contacto eléctrico…".
- **Dos botones naranjas juntos en El rider:** "Emitir versión 1" e "Imprimir o guardar PDF". Debe haber uno solo principal.
- **Muchos colores de acento compitiendo:**
  - naranja (acciones);
  - verde azulado y rosa (los íconos de Integrantes y Ministerio);
  - azul bebé (Asistente);
  - amarillo ("Sin emitir");
  - verde ("Guardado").
- **Degradados de adorno:** el fondo de las tarjetas vacías (`.empty`) y el desvanecido sobre la barra de abajo en el Asistente.

### Letra
- **Muchas etiquetas en MAYÚSCULAS con letras separadas:** "MINISTERIO", "EVENTOS", "TIEMPO DE DIOS", los encabezados de tabla ("QUIÉN", "QUÉ HACE"…), "RIDER · PARA QUIEN ORGANIZA", "CONTACTO" y los títulos de la ficha técnica. Hay 8 estilos así en `styles.css` (`.label`, `.eyebrow`, `.side-label`, `.tabla th`, `.marca-sub`, `.area-tag`, `.doc-para`, `.doc-contacto strong`).
- **21 tamaños de letra distintos** (9, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 16, 17, 18, 20, 22, 24, 26, 34 px). Con 6 o 7 basta.
- **Pesos muy gruesos fuera de los títulos:** 700 a 900 en etiquetas, botones y nombres. Unslop deja 400–500 y 600 para lo excepcional, pero con la marca de TdD se conservaría el título grande en Archivo gruesa.

### Íconos
- No hay emojis, pero **se usan signos de texto como íconos**, con tamaños y grosores distintos:
  - ✦ (Asistente), ✓, ✕ y ⋯;
  - ⧉ (duplicar), ⟲ (volver a armar) y ⛶ (pantalla completa);
  - ◧ y ▤ (paleta), ↶ ↷ (deshacer y rehacer), ↺ ↻ (girar) y ⇋ (voltear);
  - ▲ ▼ (capas) y ★ ☆ (favoritos);
  - → ← en los botones.

  Los íconos del menú lateral (Eventos, Integrantes, Ministerio) sí son de línea; la barra del stage plot y los botones no.

### Espaciado y esquinas
- **222 de 512 medidas no caen en la cuadrícula de 4 px:** valores sueltos como 6, 7, 9, 10, 14 y 18. Por eso unas filas y tarjetas quedan un poco más apretadas que otras.
- **12 radios de esquina distintos** (3, 4, 6, 7, 8, 9, 10, 12, 14, 16, 18 y 99 px). Debería haber uno por tamaño: control, tarjeta y panel.

### Textos
- Un solo signo de admiración: "¡Listo, gracias!" en la ficha que llena cada integrante. Todo lo demás está bien escrito: claro y sin exageraciones.

### Acomodo
- **Inicio queda casi vacío** en pantalla grande: con un evento, el 70 % de la pantalla es espacio muerto.
- **En computadora, las secciones del evento usan una columna angosta** (unos 600 px) en una pantalla de 1440, y queda una franja vacía a la derecha.
- **En celular:**
  - el encabezado (ruta, estado, fecha, lugar y botones) ocupa más de un tercio de la pantalla antes de que empiece el contenido;
  - el botón flotante "✦ Asistente" tapa los campos (en la captura tapa la lista de forma de Iván).

### Movimiento
- Está bien: no hay nada que parpadee ni rebote.

## Dirección propuesta (las 5 líneas de unslop)

- **Producto:** arma los riders técnicos que un ministerio de música le manda al organizador y al proveedor de sonido.
- **Carácter:** preciso, de oficio, cálido.
- **Mundo:** el backstage antes de la prueba de sonido: la hoja impresa del rider, la cinta en el piso del escenario, la consola en penumbra. Neutros grafito; la flama de TdD como único acento.
- **Momentos** (donde sí va el color y el detalle):
  1. **la hoja del rider**, en papel blanco con el logo y los colores del ministerio. Ya es lo mejor de la app;
  2. **el stage plot**, con sus imágenes a escala.

  Todo lo demás se calla para que esos dos luzcan.
- **Sello** (un detalle propio y constante): los **números en letra mono, como la tira de nombres de una consola**, para canales, conteos y "1 / 13". Ya está a medias; se usaría siempre igual y en ningún otro lado.

## Qué cambiaría, en orden (las 9 pasadas)

1. **Espaciado:**
   - todo a la cuadrícula de 4 px;
   - filas de menú de 32–36 px con 2–4 de separación;
   - las mismas medidas internas en todas las tarjetas;
   - más espacio entre grupos que dentro de ellos.
2. **Color:**
   - el naranja solo para la acción principal y lo elegido de verdad;
   - las opciones elegidas de "Nosotros / El lugar" pasan a un relleno neutro más claro con texto blanco;
   - la línea naranja gruesa del encabezado se adelgaza a una línea fina o se quita;
   - un solo botón naranja por pantalla ("Imprimir o guardar PDF" pasa a secundario junto a "Emitir");
   - los colores por sección (verde azulado, rosa) quedan solo en el puntito o ícono del menú;
   - el amarillo y el verde, solo para estados ("Sin emitir", "Guardado"), más tenues;
   - se quitan los dos degradados de adorno.
3. **Íconos:**
   - los signos ✦ ⧉ ⟲ ⛶ ◧ ▤ ↶ ↷ ↺ ↻ ⇋ ▲ ▼ ★ → ← pasan a íconos de línea de un solo juego (lucide), a 16 px con trazo 1.5 y del color del texto;
   - ✓ y ✕ también, para que todo se vea igual.
4. **Textos:**
   - quitar "¡…!";
   - revisar que botones y etiquetas no terminen en punto.

   Lo demás se queda: ya está en el tono de TdD.
5. **Letra:**
   - de 21 tamaños a una escala de 7 (11, 12, 13, 14, 16, 20 y el título);
   - etiquetas en mayúscula y minúscula normal, sin espaciado extra ("Ministerio", "Quién", "Qué hace");
   - pesos 400–500 en el cuerpo y 600 para nombres;
   - Archivo gruesa solo en el título grande de cada página (marca TdD);
   - números con cifras de ancho fijo en tablas y conteos.
6. **Acomodo:**
   - en computadora, que las secciones del evento usen el ancho (dos columnas en El sonido y El día, o la columna más ancha);
   - Inicio sin el gran vacío: la tarjeta del evento más completa o los eventos en rejilla;
   - en celular, un encabezado compacto de una línea (nombre de la sección y estado), con fecha, lugar y botones en el menú ⋯;
   - el Asistente como botón en la barra de arriba o de abajo, no flotando sobre los campos.
7. **Detalles:**
   - esquinas: 8 px en controles, 12 en tarjetas y 16 en paneles, y las de adentro siempre más chicas que las de afuera;
   - los conteos ("Van 7", "13") en mono tenue en vez de pastillas;
   - foco visible al navegar con teclado en todos los controles.
8. **Visuales:**
   - no hace falta agregar imágenes; los momentos ya existen (la hoja y el stage plot);
   - solo sugeriría una ilustración tranquila para las pantallas vacías (sin eventos o sin integrantes), del mundo del backstage.
9. **Movimiento:**
   - está bien;
   - solo unificar la curva y las duraciones, y que los cambios de estado sean de color, sin animar tamaños.

## Lo que NO cambiaría
- La paleta de TdD, la letra Archivo y la flama.
- El orden de las secciones y lo que hace cada pantalla.
- La hoja del rider. Al contrario: el resto se calla para que luzca más.
- El arrastre, el stage plot y las listas desplegables recién hechas, salvo ajustar su espaciado y sus íconos.

## Riesgo y tamaño del cambio
- Casi todo es CSS (`styles.css`). Lo único que toca componentes es cambiar los signos por íconos (Plot, Evento, App, Roster) y el encabezado compacto en celular.
- Toca muchas pantallas, así que conviene hacerlo por pasadas y revisar cada una en computadora y celular antes de seguir.
