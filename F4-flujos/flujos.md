# F4 · Mapa de flujos

**Fecha:** 2026-11-25 · **Estado: APROBADO (D-054)**, con P-08, P-16 e invitados.

**Wireframes (blanco y negro):** <https://claude.ai/artifact/PsHtiZSAisesC2eF1XbKZ7> · fuente en `F4-flujos/wireframes/`

| # | Pantalla | Caso que recorre |
|---|---|---|
| 1 | Página del ministerio | Caso 2 |
| 2 | Roster en vista directa, con el recordatorio de caja directa como nota (D-055) | Caso 2 · Persona A |
| 2b | "¿Necesitas ayuda?": la guía paso a paso, opcional | Caso 2 · Persona A |
| 3 | Nuevo evento: ¿desde dónde? | Caso 2 · el retiro parte de la adoración |
| 4 | ¿Quién pone qué?, con lo que se le pide al lugar calculado | Caso 2 · evento 2 |
| 5 | Revisión con avisos y emisión | Caso 2 · evento 2 |
| 6 | Roster en Pro: tabla con alternativas del catálogo | Caso 1 · Kayros |
| 7 | Evento en Pro: quién va, variantes, consolas y lo que se calcula (25 canales, 20 salidas, 14 micrófonos, 7 cajas directas) | Caso 1 · evento 2 |
| 8 | Stage plot a mano, ligado a personas y con aviso | Caso 1 · evento 2 |
| 9 | El rider que recibe el lugar, con lo interno incluido | Caso 3 · evento A |

**Qué es esto:** el camino que sigue la persona dentro de la app, paso por paso, **antes de dibujar pantallas**. Si el camino está bien, las pantallas salen casi solas.

**Regla de diseño (D-041):** sencilla en los dos modos, sin opciones de más, pero sin que se pase nada.

---

## Vista general

```mermaid
flowchart TD
  A[Entrar: cuenta] --> B{¿Tienes ministerio?}
  B -- No --> C[Crear ministerio]
  B -- Me invitaron --> D[Unirme por invitación]
  C --> E[Página del ministerio]
  D --> E
  E --> F[Armar o editar el roster]
  E --> G[Nuevo evento]
  G --> H{¿Desde dónde?}
  H -- De cero --> I[Checklist del evento]
  H -- Partir de un evento anterior --> I
  I --> J[Stage plot]
  J --> K[Revisión: avisos]
  K --> L[Emitir rider: versión, link y PDF]
  L --> M[Quien lo recibe lo abre]
```

---

## Flujo 1 · Entrar (D-021)

1. Crear cuenta o iniciar sesión, y elegir idioma (ES/EN, D-049).
2. ¿Tienes ministerio?
   - **No:** se crea con nombre, contacto, descripción breve (opcional) y texto de alcance, que trae un texto propuesto editable (D-023).
   - **Me invitaron:** se entra por el link de invitación.
3. Se llega a la **página del ministerio**: roster, eventos y riders emitidos.

## Flujo 2 · Armar el roster (la memoria) (D-013, D-029)

**Modo Sencillo: vista directa, ayuda opcional (D-055)**
- **Por defecto:** una lista de personas con "Agregar persona". Por persona, chips con lo que hace (Voz, Guitarra acústica, Teclado…) y sus opciones a la vista. Los recordatorios siempre aparecen como nota corta junto al campo (D-055, confirmado).
- **Botón "¿Necesitas ayuda?":** abre la guía paso a paso descrita abajo.

**La guía paso a paso (solo si se pide)**
1. ¿Cuántas personas hay en tu ministerio?
2. Por persona:
   - ¿cómo se llama?
   - ¿qué hace? Se pueden marcar varias partes: canta, guitarra acústica, teclado…
3. Por cada parte, las preguntas y los **recordatorios** del catálogo. Por ejemplo: "¿Tu guitarra se conecta? → necesita caja directa o entrada de instrumento".
4. "¿A veces lo hace distinto?" → se guarda como **variante**. Por ejemplo: a veces en estéreo, a veces con dos teclados.
5. Resumen del roster, en lenguaje claro.

**Modo Pro: sandbox (D-027)**
- Una tabla editable con integrante → partes → variantes → canales.
- En cada canal: micrófono o DI preferido y **alternativas propuestas por el catálogo** (D-035), base, 48V y notas.
- Se puede saltar directo a cualquier pieza; no hay un paso obligatorio.

**Los dos modos usan el mismo roster (D-037).** Cambiar de Sencillo a Pro no borra nada; el Pro solo muestra más campos.

## Flujo 3 · Nuevo evento: el checklist (D-012, D-014, D-016, D-017)

1. **¿Desde dónde?**
   - **De cero**, o
   - **partir de un evento anterior** (D-017). Se copia todo y solo se cambia lo distinto.
2. **Datos del evento:** nombre, fecha, lugar, tamaño o aforo, contacto del día y tipo de evento (solo como etiqueta, D-020).
3. **¿Quién va?** Se marcan integrantes del roster.
4. **Por persona, qué variante usa en este evento**, incluido el monitoreo:
   - Si la parte tiene **una sola variante**, no se pregunta.
   - Si tiene varias, se elige.
5. **¿Quién pone qué?** Ministerio o lugar, en una lista corta por categoría: sonido de sala, consola, micrófonos, cajas directas, in-ear, backline (D-012). **Ver la propuesta P-08 abajo.**
6. **Horarios del ministerio:** llegada, montaje, prueba de sonido y su participación (D-045: no el programa completo).
7. **Hospitalidad básica** (D-018).
8. **Solo en Pro:** PA requerido, configuraciones de consola aceptables (D-040) y backline detallado.

**Para que no sea tedioso (D-016):** si partes de un evento anterior, todo llega contestado y solo revisas. Lo que ya está en la memoria no se vuelve a preguntar.

**Cómo se ve (D-055):** el evento es **una página con secciones** (datos, quién va, quién pone qué, horarios, hospitalidad) que se llenan en cualquier orden. "¿Necesitas ayuda?" convierte esas secciones en preguntas una por una.

## Flujo 4 · Stage plot (D-015, D-053)

1. Lienzo con la forma del escenario, con el público abajo (convención de la industria).
2. Biblioteca de imágenes estandarizadas: arrastrar y soltar.
3. Al colocar una imagen, se puede **ligar a un integrante** del evento.
4. Si partes de un evento anterior, el plot también se copia.

## Flujo 5 · Revisión y emisión (D-038, D-053)

1. **Avisos automáticos (no bloquean):**
   - alguien del roster no aparece en el plot, o al revés;
   - in-ear sin salidas;
   - click que no va a in-ear;
   - datos que faltan, como el contacto del día.
2. **Vista previa** del documento único: identidad y alcance, quiénes van, lo que se pide al lugar, input list, output list, plot, horarios y hospitalidad.
3. **Emitir:** se crea la versión con fecha y "sustituye a las anteriores", el link y el PDF, en el idioma elegido.
4. Si después cambias algo, se emite **una versión nueva**, y el link muestra siempre la vigente.

## Flujo 6 · Quien lo recibe (organizador o proveedor)

- Abre el link y ve el documento, o descarga el PDF.
- **Ver la propuesta P-16 abajo:** ¿necesita cuenta para abrirlo?

---

## Propuestas que necesitan tu visto bueno

### P-08 · "¿Quién pone qué?": ¿la app sugiere o arranca en blanco?

**Propuesta:**
- Si **partes de un evento anterior**, llega con lo que contestaste esa vez. No es una deducción: es tu propia respuesta anterior (D-017).
- Si es un **evento de cero**, **arranca en blanco** y se contesta. No se deduce nada del tipo de evento (D-020).

### P-16 · ¿Quien recibe el link necesita cuenta para abrirlo?

**Propuesta: no.**
- Quien **hace** el rider necesita cuenta (D-021).
- Quien lo **recibe** lo abre sin registrarse.
- Los ingenieros se quejan de documentos que piden login o que solo viven en la nube (investigación F1), por eso además siempre está el PDF.

### Una pregunta abierta, solo para anotar

**Invitados de un solo evento** (un músico que no es del roster): propuesta, se agrega al roster marcado como "invitado". Así entra en el input list sin crear algo nuevo. *(Si te parece de más, se queda fuera; D-041.)*
