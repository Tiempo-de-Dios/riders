# Live Planner dentro de Riders

**Fecha:** 2026-11-27 · **Actualizado con D-095:** los 11 eventos cuadran exacto en canales y salidas · **Pedido de Memo:** que todo lo que tenía en Live Planner esté en su usuario de Riders, como si lo hubiera llenado desde cero, para saber si puede trabajar igual que antes. "Al pie de la letra" en los requisitos, no en el formato.

**Dónde quedó:** en el usuario **memoreyes@tiempodedios.mx**, como un ministerio aparte, **"Kayros · Live Planner"**. Tu Kayros de antes ("Retiro Ameca") no se tocó.

**Cómo se hizo:**
1. Un agente leyó Live Planner completo: 12 fichas, catálogos, backline, políticas, contactos, 11 eventos y los documentos que generaba.
2. Para cada evento corrió los motores reales de Live Planner (`channels.py`, `outputs.py`) solo para leer, sin cambiar nada.
3. `app/scripts/liveplanner-a-riders.ts` lo convierte con el mismo código de Riders, y se cargó en tu usuario. El script no lleva datos tuyos: los lee de la extracción.
4. Antes de cargarlo se guardó una copia de tu usuario en el navegador (`riders-respaldo-antes-lp`).

---

## Lo que se pasó

| Live Planner | En Riders |
|---|---|
| **12 integrantes** (Manu, Chester, Iván, Gabo, Alf, Edgar, Mani, Diego, Willy, Caro, Karla y el lugar de Gtr Ac 2 rotacional) | Integrantes, con todas sus formas de tocar y canales: micrófono preferido, alternativas, base, 48V e insert (en notas). Ejemplos: batería acústica, electrónica y octapad; Chester solo shakers u octapad + shakers; Iván con o sin synth bass; eléctricas estéreo o mono; Diego solo keys o keys + synth |
| Voces: Alf alámbrica (la última vocal), las demás inalámbricas | Su forma de cantar. En los eventos donde el proveedor pone micrófonos, Alf "lleva su micrófono" (D-092) |
| MD 1 Diego y MD 2 Manu, con su CC solo a in-ears | "Dirige la banda" y su talkback, ordenados como Live Planner (D-086) |
| Click desde la laptop del MD | Parte "Click" de Diego, solo a in-ears |
| Voces invitadas de cada evento (Invitada 1–3, Ale, Ariel, Alex) | Integrantes marcados como invitados, en los eventos donde aparecían |
| Necesidades de escenario (mesa auxiliar, etc.) | "Lo que usa en su lugar"; lo que no tiene tipo va como pedido extra |
| Necesidades de viaje (maleta documentada, carry-on, objeto personal) | Equipaje de cada quien; el objeto personal va como pedido de viaje |
| Equipo que no toca: Memo (FOH), Alan (MON), Fernanda (ProPresenter) y Mani cuando viaja como técnico | Equipo del ministerio, y en cada evento, quién va |
| Backline de batería rentada (`backline.yaml`): medidas, hardware, platillos, marcas aceptadas, parches, shield, condiciones | Backline de Manu: piezas con medida, marcas y condiciones |
| **40 cláusulas y políticas:** alcance, audio montado antes, palabra y programa, tiempos técnicos, salidas físicas, posición FOH, shield, prioridad pastoral, equipaje no negociable, eléctrico, crew, grabación, foto, gear frío, IEM, antenas… | Cláusulas del ministerio, con su texto completo y su "cuándo aplica" (D-100): 30 salen solas según el evento (siempre, consola nuestra o del lugar, batería acústica, avión…) y 10 se eligen a mano. **Revísalas** en Ministerio → Cláusulas |
| **11 eventos** (Pentecostés, SLP mayo y octubre, Tapalpa, Irapuato, Colima I y II, Congreso Mérida, Eleva tu Música, Rise Up, Hermosillo) | Eventos con fechas de inicio y fin, lugar, quién va (y quién no), forma de tocar de cada quien según el evento, quién pone qué, cómo se escuchan, horarios técnicos, hospedaje, comidas, green room, avión, traslados, talkback de MON, program, fills, reservas, cláusulas, y en notas las particularidades, el perfil sonoro y los pendientes |

**"Packed" y "unpacked" en Riders:**
- **Unpacked** (el proveedor pone todo): el lugar pone PA, consola, micrófonos y cajas, y los in-ears son del lugar.
- **Packed** (llevamos consola, stagebox e in-ears): el lugar pone el PA; la consola y las cajas son nuestras; los micrófonos los pone el lugar si el enlace es inalámbrico, o nosotros si es alámbrico; los in-ears son nuestros.
- **Backline (D-100):** el lugar pone solo lo que Live Planner rentaba: la batería (cuando se rentaba el kit) y el piano de Diego en Congreso Mérida, Hermosillo y Rise Up. Los demás instrumentos quedan como "lo llevamos".

---

## Cuánto cuadra, evento por evento

| Evento | Canales LP → Riders | Salidas LP → Riders | Por qué la diferencia |
|---|---|---|---|
| Pentecostés 2026 (unpacked) | 37 → **37** | 30 → 28 | Program L/R |
| Congreso Mérida (unpacked) | 37 → **37** | 30 → 28 | Program L/R |
| Eleva tu Música (unpacked) | 38 → **38** | 32 → 30 | Program L/R |
| Rise Up Mérida (unpacked) | 35 → **35** | 30 → 28 | Program L/R |
| Hermosillo (unpacked) | 32 → **32** | 26 → 24 | Program L/R |
| Irapuato (packed) | 32 → 31 | 18 → 2 | Canal Spare · salidas, ver abajo |
| Tapalpa (packed) | 29 → 28 | 18 → 2 | Canal Spare · salidas |
| Retiro Colima (packed) | 36 → 35 | 26 → 2 | Canal Spare · salidas |
| SLP octubre (packed) | 27 → 26 | 18 → 2 | Canal Spare · salidas |
| SLP mayo (packed, alámbrico) | 24 → 22 | 16 → 2 | Canal Spare y uno más por revisar · salidas |
| Colima II (packed) | 24 → 22 | 16 → 2 | Igual que SLP mayo |

- **Lo que coincide:** cuando el proveedor pone el audio, la lista de canales es idéntica en número y orden.
- **Las salidas en packed:** Riders solo le pide al lugar lo que va hacia su equipo (Main L/R a su PA), y lista aparte "Mezclas de monitoreo (en nuestra consola)". Live Planner listaba todas las mezclas aunque salieran de la consola de Kayros. Ver la decisión 2.

---

## Lo que Riders todavía no cubre

**Regla (D-095):** todo lo que se agregue de Live Planner es opcional; nadie está obligado a trabajar como Kayros.

**Cambian los números del rider:**
1. ~~Program L/R como salida~~ · **hecho en D-095** (opción del evento).
2. ~~El canal "Spare" físico en packed~~ · **hecho en D-095** (opción "Canales de reserva").
3. ~~El output list completo en packed~~ · **hecho en D-095** (opción "Listar todas las mezclas").
4. **Talkbacks técnicos del proveedor** (`vocal_talkback_count`: 4, 3, 2 o 0 según el evento).

**Datos que entraron, pero solo como texto:**

5. **Insert y VCA por canal.** El insert va en las notas del canal; los grupos VCA (VCA-DRUMS, VCA-VOX…) no aparecen.
6. **Perfil sonoro (SPL)**, **pendientes con responsable y fecha**, y **contactos de organizador y proveedor** por separado: entraron en las notas del evento y en el contacto de logística.
7. **Los modelos aceptados por categoría** (consolas modo A/B, protocolos de stagebox, PA por escala, modelos de IEM) viven en las cláusulas como texto, no como opciones.

**Cómo nombra y presenta:**

8. **Nombres por función** ("Gtr Elec 1", "Vox 3", "MD 1"). Riders nombra el canal y pone a la persona al lado.
9. **Voces invitadas sin nombre** en los documentos externos.
10. **Input list partido en dos** en packed (stagebox propio y Wing Rack).

**Documentos y herramientas:**

11. **Carta al organizador** como documento aparte. Hoy es la "hoja de quien organiza".
12. **Excel del input y output list, Word del rider, plan RF, notas de advance, diagrama de posición FOH y versión vN.N.**
13. **Cambios por evento en las necesidades de alguien** (`musician_needs_override`).
14. **Guitarra rotacional como concepto.** Hoy es una persona más, sin mezcla propia.

---

## Contradicciones dentro de Live Planner (para que tú decidas)

El agente las encontró entre los archivos. En Riders se usó lo que decían los eventos.
1. **Orden de MD:** las fichas dicen Diego principal y Manu secundario; el Changelog dice que esa jerarquía se quitó; el código pone MD 1 = tecladista y MD 2 = baterista.
2. **Necesidades:** un rider viejo de Colima pide contactos para Quad Cortex (Iván, Alf), DIs (Manu, Chester, Diego) y una base para Willy que el catálogo actual no tiene.
3. **Talkback de MON:** la regla R7 dice que nunca va en el input list, pero el código lo agrega.
4. **In-ears:** la política dice que siempre los pone el proveedor; los eventos packed dicen que Kayros lleva 12 transmisores y 12 receptores.
5. **Tiempos:** "mínimo 5 h" en los documentos, 6 h en la política y en el PDF de SLP octubre, "3 h firmes" en comentarios.
6. **SPL:** 95–100 dBA con picos de 105 en la nota de PA, y 100 con picos de 103 en los eventos.
7. **Batería electrónica:** la nota de backline habla de 6 a 8 canales; el motor siempre arma 6.
8. **Platillo de efecto:** opcional en `backline.yaml`; la nota dice que no se declare.
9. **Hermosillo:** los comentarios dicen "consolas separadas, Mani en MON", pero el layout es de una consola y Mani va como técnico.
10. **SLP octubre:** el enlace es inalámbrico, pero Kayros lleva todos los micrófonos de voz (el PDF se editó a mano, con 6 h).
11. **SLP mayo:** el PDF del proveedor tiene un renglón "Mixer para el Programa" agregado a mano.
12. **Eleva tu Música:** dice "sin Carta", pero existe una Carta.
13. **Tamaño del input list:** el Changelog salta entre 31, 32 y 34 canales.
14. **Talkbacks del proveedor:** 4, 3, 2 o 0 según el evento.
15. **Micrófonos de bombo:** la nota de backline dice que el Beta 52A y el Beta 91A son obligatorios; el catálogo da alternativas solo para Kick Out.

## Decisiones que son de Memo
1. ¿Qué de "Lo que Riders todavía no cubre" quieres primero? Recomendación: 1–4 (cambian los números del rider), luego 5 (VCA e insert) y 9 (invitados sin nombre).
2. **Salidas cuando llevamos consola:** ¿Riders debe listar todas las mezclas en L/R, como Live Planner, o solo lo que va al equipo del lugar, como ahora (D-086)?
3. Las 15 contradicciones: ¿cuál es la versión buena de cada una?
