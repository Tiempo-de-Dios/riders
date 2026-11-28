# F1 · Síntesis de la investigación y matriz para la compuerta

**Fecha:** 2026-11-25 · **Estado:** pasos 2 y 3 terminados; falta el paso 5 (ministerios reales) y la compuerta

Junta lo encontrado en:
- `01-live-planner.md`: el sistema anterior de Memo, solo como referencia;
- `02-riders-por-nivel.md`: unas 30 fuentes y 7 riders reales;
- `03-herramientas-existentes.md`: 15 herramientas.

Los detalles y las fuentes están en esos archivos. Aquí solo va lo que sirve para decidir.

---

## Lo que aprendimos, en siete puntos

1. **Todos los riders comparten el mismo núcleo**, del coro de 3 micros a la gira de 40 canales: input list, stage plot, monitores y contacto. Entre el sencillo y el profesional cambia la profundidad, no la forma.
2. **El error número uno es la información que no cuadra:**
   - el plot dice una cosa y el input list otra;
   - los conteos no coinciden;
   - circula un rider viejo, o llega la versión equivocada.

   Le pasa a la industria, le pasó a Live Planner, y ninguna herramienta lo resuelve de raíz.
3. **Ninguna herramienta guarda la memoria de la banda.** Guardan documentos, que se duplican y se desincronizan. Ninguna guarda personas con su equipo como piezas reutilizables.
4. **Casi nadie arma el rider a partir del roster de la fecha.** Solo Planning Center y StageOn Team se acercan: están en inglés, cuestan USD 620/año y dependen de Planning Center.
5. **Hoy la variación se resuelve a mano**, con:
   - versiones por formato (solo / 2–3 / completa);
   - reglas en prosa ("si viene el bajista…");
   - lo que trae la banda contra lo que pone el proveedor;
   - canales fijos por rol que se apagan cuando esa persona no toca;
   - canales de reserva para invitados;
   - "indispensable" contra "deseable".

   Casi nadie pone un **mínimo contra ideal** lado a lado.
6. **Nadie une lo técnico con lo del organizador.** Las herramientas técnicas no hacen hospitalidad ni la carta al organizador, y las de gira no hacen el rider técnico. Ninguna saca un documento por destinatario ni aclara el alcance ("esto no cubre altar, palabra ni iluminación").
7. **Español e iglesia:**
   - Hay poco en español y nada con vocabulario mexicano.
   - Ninguna herramienta parte de la realidad de un ministerio: equipo propio, sin proveedor, voluntarios que rotan, misa, retiro, concierto o congreso.
   - En worship aparecen necesidades propias: pistas y click (el click solo a in-ear), talkback del director musical, proyección de letras, mesa de material, "enfoque del servicio".

## Lo que esto le dice a la brújula (D-010)

| Pregunta | Lo que dice la investigación |
|---|---|
| **1 · ¿Sirve a cualquier ministerio?** | Sí, si se arma sobre el núcleo común y se pide por **mínimos con alternativas**, no por marcas. Lo propio de cada ministerio (shofar, coro, guitarra del líder) entra como canal con nombre. |
| **2 · ¿Memoria sencilla?** | La memoria debe ser de **la banda y sus personas**, no de documentos. Todo lo que se pueda calcular (conteos, plot contra lista, mezclas) se **calcula**, no se escribe a mano. Esta es la oportunidad más clara: nadie la resuelve. |
| **3 · ¿Se adapta al evento?** | Los mecanismos reales: roles fijos que se encienden o apagan según el roster, formatos de la banda, qué trae la banda y qué pone el lugar, reserva para invitados, y mínimo contra ideal. Encaja con D-003. |

## Ideas probadas que vale la pena llevar a la Fase 2 (sin decidir nada todavía)

- **El dibujo y la lista salen de la misma fuente**, para que no se contradigan.
- **Elegir el instrumento, no el micro:** la app propone micro o DI. Encaja con el Modo Sencillo.
- **Revisión antes de mandar:** avisos de canales duplicados, monitores sin dato o conteos que no cuadran.
- **Link vivo** que siempre muestra la versión vigente, **y además PDF**, porque los ingenieros piden algo que funcione sin internet en el venue.
- **Empezar sin cuenta;** la cuenta solo para guardar.
- **Versión, fecha y "sustituye a las anteriores"** visibles en todo documento.
- **Una vista por destinatario:** el ingeniero ve lo técnico y el organizador ve lo suyo, sin jerga.
- **Alcance al principio del rider.**
- **Tono de servicio**, no de exigencia ("con gusto nos adaptamos"). Coincide con el "profesionales pero humildes" de Memo.
- **Para el Modo Pro, a futuro:** exportar nombres y colores de canal a la consola.

---

## La matriz para la compuerta

> **2026-11-25 · Ya no se usa para decidir (D-024).** Memo descartó repartir las secciones entre Sencillo y Pro. Los modos se definen por propósito: Sencillo = resolver dudas y mandar necesidades básicas al organizador; Pro = rider técnico completo. La matriz queda como insumo: qué existe en los riders reales y qué tan seguido. El bloque A (D-023) se vuelve a confirmar al definir el documento de cada modo.

Para cerrar la Fase 1, Memo decide en qué modo va cada sección. Las opciones son: **Sencillo** (y por lo tanto también Pro), **Solo Pro**, **Después** (no en la v1) o **No va**.

- **"En la práctica"** resume qué tan seguido aparece la sección en los riders reales (S = sencillo, I = intermedio, P = profesional).
- **"Propuesta de Claudio"** es solo un punto de partida para la conversación. Decide Memo.

### Bloque A · Identidad del documento

| Sección | En la práctica | Propuesta de Claudio | Decisión de Memo |
|---|---|---|---|
| Nombre del ministerio y contacto (incluido el contacto del día) | Siempre en S, I y P | Sencillo | **Sencillo** ✓ (D-023) |
| Versión, fecha y "sustituye anteriores" | Casi nunca en S; siempre en P | Sencillo (automático, sin que el usuario haga nada) | **Sencillo, automático** ✓ (D-023) |
| Descripción breve del ministerio (quiénes son, link a su música) | A veces | Sencillo, opcional | **Sencillo, opcional** ✓ (D-023) |
| Alcance: qué cubre y qué no | Solo en P (y en Live Planner) | Sencillo, con texto propuesto | **Sencillo, texto propuesto editable** ✓ (D-023) |

### Bloque B · Lo técnico central

| Sección | En la práctica | Propuesta de Claudio | Decisión de Memo |
|---|---|---|---|
| Input list | Siempre (S: 2–5 canales; P: 40+) | Sencillo (generado) · Pro (editable al detalle) | |
| Stage plot | Siempre (en S a veces es solo una foto o una línea) | Sencillo · **dibujado a mano (D-015)** | |
| Monitores (cuántas mezclas, de quién, cuña o in-ear) | A veces en S; siempre en I y P | Sencillo | |
| Output list (salidas y mezclas) | Dentro de monitores en I y P | **Nueva fila (D-014).** Sencillo (generado) · Pro (detalle) | |
| Pistas y click (a dónde va cada uno) | A veces; casi siempre en worship | Sencillo, solo si hay pistas | |
| Talkback / director musical | Nunca en S; a veces en I y P | Solo Pro | |
| Alternativas aceptadas ("o equivalente") | A veces en S; siempre en I y P | Sencillo (automático) · Pro (lista propia) | |
| Canales de reserva para invitados | Nunca en S; a veces en I y P | Solo Pro | |

### Bloque C · Lo que trae la banda y lo que pone el lugar

| Sección | En la práctica | Propuesta de Claudio | Decisión de Memo |
|---|---|---|---|
| Qué trae el ministerio contra qué necesita del lugar | Implícito en todos; explícito en pocos | Sencillo: es la base de todo lo demás | |
| Backline (instrumentos que se piden) | A veces en S; siempre en I y P | Sencillo | |
| Sistema de sala (PA) como mínimos | Nunca en S; siempre en I y P | ~~Solo Pro~~ **Revisar:** Memo lo nombró entre las fallas más comunes (paso 5, respuesta 6) | |
| Consola FOH / monitores | Nunca en S; siempre en P | Solo Pro | |
| Ingeniero (traemos o necesitamos) | A veces en S; siempre en I y P | Sencillo | |
| Eléctrico (tomas, voltaje) | A veces | Sencillo (tomas en el plot) · Pro (detalle) | |
| Escenario (medidas, risers, techo) | A veces en S; siempre en P | Sencillo (medidas mínimas) · Pro (detalle) | |
| Iluminación | Casi nunca en S; siempre en P | Solo Pro | |
| Video / proyección de letras | Nunca en S; a veces en worship | Sencillo, opcional | |
| Inalámbricos y frecuencias (RF) | Solo en P | Después | |

### Bloque D · Variación

| Sección | En la práctica | Propuesta de Claudio | Decisión de Memo |
|---|---|---|---|
| Formatos de la banda (completo, reducido, acústico) | A veces | Sencillo | |
| Mínimo contra ideal | Casi nunca formal | Solo Pro (y nos diferencia) | |

### Bloque E · Lo del organizador

| Sección | En la práctica | Propuesta de Claudio | Decisión de Memo |
|---|---|---|---|
| Horarios (montaje, soundcheck, duración) | A veces en S; siempre en P | Sencillo | |
| Hospitalidad (agua, comida, camerino) | Una línea en S; documento aparte en P | Sencillo (básico) · Pro (completo) | |
| Logística (transporte, hospedaje, estacionamiento) | Nunca en S; siempre en P | Solo Pro | |
| Personal de carga | Solo en P | Después | |
| Mesa de material / venta | A veces en worship | Después | |
| Preguntas al organizador (tipo de evento, enfoque, asistencia) | Solo en worship | Sencillo, opcional | |
| Carta al organizador sin jerga | Solo en Live Planner | Pro | |
| Lista de invitados, promoción, redes | Rara vez | No va | |

---

## Lo que falta para cerrar la Fase 1

1. **Paso 5:** ver cómo trabajan de verdad dos o tres ministerios, sin suponer. Se define con Memo.
2. **Compuerta:** Memo llena la columna "Decisión de Memo", bloque por bloque. Cada bloque queda registrado en `DECISIONES.md`.

**Pendientes sin confirmar en la investigación:** cómo se pide el retorno del director del coro, cuántos micros lleva un coro, y versiones acústicas escritas aparte. Son buenas preguntas para el paso 5.
