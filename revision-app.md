# Revisión completa de Riders

Fecha: 2026-11-26. Pedida por Memo: "una revisada completa a la app… maneras de eficientar la página y poder hacerla más amigable, organizada y al mismo tiempo completa".

Cómo se revisó:
- Se recorrió cada pantalla con los datos reales de Kayros, solo mirando (no se cambió nada).
- Se leyó el código y se midió el peso de la app compilada.

Nada de esto está implementado. Son recomendaciones para que Memo elija.

## Lo que ya funciona bien

- **El cálculo:** input list, salidas, conteos, pedidos al lugar y escenario mínimo salen solos del roster. Hay 33 pruebas automáticas que lo cuidan.
- **El peso del código:** la app compilada pesa 302 kB (94 kB comprimida). Es ligera.
- **La pestaña Equipo:** se entiende de un vistazo.
- **Las opciones avanzadas:** están escondidas y no estorban.

## Ronda 1 · Más amigable y organizada (lo que más se nota)

**Estado: hecha el 2026-11-26 (D-073).**

1. **Inicio que cambie cuando ya empezaste.**
   - Hoy: "Bienvenido a Riders" y "Cómo empezar" siguen ocupando la pantalla aunque ya tengas 13 personas y un evento.
   - Propuesta: cuando el roster y el primer evento existan, el inicio se vuelve un tablero con el próximo evento, lo que le falta (avisos, sin emitir) y los botones "Nuevo evento" y "Ver roster".
2. **Un solo interruptor de modo.**
   - Hoy hay dos: "Sencillo / Pro" arriba de toda la app y "Modo de este rider" dentro de Datos. No queda claro cuál manda.
   - Propuesta: dentro de un evento, solo el del evento. El de arriba queda como "modo para eventos nuevos" o se quita.
3. **Pestañas del evento con avance.**
   - Hoy: seis pestañas iguales; no se ve qué falta.
   - Propuesta: una marca en cada pestaña (lista, incompleta, con aviso) y un botón "Siguiente" al final de cada una.
4. **"Quién va" en renglones.**
   - Hoy: una tarjeta por persona. Con 13 personas la pantalla mide 1,850 px de alto.
   - Propuesta: un renglón por persona (casilla, nombre, forma de tocar, monitoreo). Los que no van, en gris y al final.
5. **Editor de persona más corto.**
   - Hoy: al abrir a Manu salen todas sus formas de tocar abiertas: 1,600 px y 77 campos.
   - Propuesta: mostrar solo la forma que estás editando; las demás, cerradas con su resumen ("Acústica · 9 canales").
6. **Mapa chico.**
   - Hoy: el mapa de Datos ocupa media pantalla.
   - Propuesta: mapa pequeño o plegable ("Ver mapa").
7. **"Borrar evento" lejos de "Ver documento".**
   - Hoy: están juntos en el panel lateral. Sí pide confirmación, pero es fácil tocarlo sin querer.
   - Propuesta: moverlo a un menú "⋯" del evento.
8. **Regreso con el nombre correcto.**
   - Hoy: el enlace dice "← Kayros" pero regresa a la lista de eventos.
   - Propuesta: "← Eventos".
9. **Respaldo en su lugar.**
   - Hoy: "Nuevo ministerio", "Descargar respaldo" y "Restaurar respaldo" salen al pie de todas las pantallas.
   - Propuesta: moverlos a la sección Ministerio.

## Ronda 2 · Más eficiente y segura (se nota menos, evita problemas)

**Estado: puntos 10, 11 y 12 hechos el 2026-11-26 (D-074).** Faltan 13 a 16.

10. **Guardar sin trabar.**
    - Hoy: cada cambio copia todos los datos y los escribe completos al navegador. Al arrastrar una imagen del plot eso pasa decenas de veces por segundo.
    - Propuesta: mover la imagen en pantalla y guardar al soltarla; en lo demás, guardar con un pequeño retraso.
11. **Dos pestañas no se deben pisar.**
    - Hoy: si la app está abierta en dos pestañas, la última que guarda borra lo de la otra. Pasó hoy con el evento de prueba.
    - Propuesta: que cada pestaña se entere cuando la otra guarda, o que avise "hay cambios en otra pestaña, recarga".
12. **Direcciones propias para cada pantalla.**
    - Hoy: al recargar regresas al inicio, y el botón "atrás" del navegador te saca de la app.
    - Propuesta: que cada pantalla tenga su dirección (por ejemplo, evento → stage plot). Así recargar te deja donde estabas y "atrás" funciona.
13. **Imágenes más ligeras.**
    - Hoy: la biblioteca pesa 10 MB en PNG (387 archivos; la más grande, 210 kB).
    - Propuesta: pasarlas a WebP y hacer miniaturas para la paleta. Se espera bajar más de la mitad; hay que medirlo.
14. **Partir los archivos grandes.**
    - Hoy: el editor del plot tiene 647 líneas en un archivo y el evento 582.
    - Propuesta: separarlos por pieza (paleta, controles, barra; datos, quién va, equipo). No cambia nada a la vista; hace los cambios futuros más rápidos y seguros.
15. **Todos los textos en el diccionario.**
    - Hoy: hay 31 textos en español e inglés escritos fuera del diccionario (19 en el documento, 12 en el cálculo).
    - Propuesta: pasarlos al diccionario para que la traducción sea pareja.
16. **Pruebas de pantallas.**
    - Hoy: las 33 pruebas son del cálculo; ninguna abre una pantalla.
    - Propuesta: tres o cuatro pruebas de recorrido (crear evento, marcar quién va, emitir).

## Ronda 3 · Más completa (lo que falta)

**Estado: puntos 17 a 20 hechos el 2026-11-26 (D-075).** El 21 sigue en su propia fase.

17. **Ver versiones anteriores.** Cada versión emitida se guarda, pero no hay dónde verla ni compararla.
18. **Avisar si cambió después de emitir.** Hoy la etiqueta dice "v1 emitida" aunque después cambies el roster.
19. **Duplicar una persona del roster.** Sirve para músicos parecidos (dos guitarristas con el mismo equipo).
20. **Mover con el teclado en el plot.** Flechas para mover lo elegido; hoy solo se puede con el mouse.
21. **Cuentas, link público y subirla a riders.tiempodedios.mx.** Ya están en el plan; siguen pendientes.

## Orden sugerido

1. Ronda 1 completa: es lo que más cambia la sensación de uso.
2. De la ronda 2, los puntos 10, 11 y 12: evitan perder trabajo.
3. Ronda 3, puntos 17 y 18, antes de mandar riders reales a proveedores.
4. Lo demás, cuando se prepare la subida a internet.
