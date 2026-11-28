# App de Riders — Definición del producto (Fase 2)

**Fecha:** 2026-11-25 · **Estado: APROBADO (D-050), compuerta F2 cerrada.** Armado con las decisiones D-001 a D-049.

---

## Qué es

Una app web pública, ofrecida desde la página de Tiempo de Dios (D-001), para que cualquier ministerio de música arme sus riders:
- **Modo Sencillo:** la app te lleva de la mano y sale un gran rider básico, con todo lo necesario, para quien organiza el evento.
- **Modo Pro:** un sandbox técnico, fácil y siempre flexible, del que sale un rider técnico completo para el proveedor o el equipo de sonido.

## Para quién

- **Usuario principal: músicos evangelizadores** (bandas, solistas y ministerios que sirven en eventos) (D-019).
- Sirve a cualquier ministerio: el coro o la banda de parroquia lo arman con las mismas piezas, sin funciones especiales.
- **Se asume que el usuario sabe al nivel del modo que elige** (D-022).

## Qué problema resuelve

- Hoy casi nadie tiene un documento: se improvisa, se arregla por WhatsApp o lo resuelve el lugar (paso 5).
- Lo que más falla el día del evento (paso 5):
  1. El equipo del lugar no cumple.
  2. Los in-ears no tienen salidas suficientes.
  3. El PA no es adecuado para el tamaño del evento.
  4. La hospitalidad básica no está resuelta.
- Ninguna herramienta existente guarda la memoria del ministerio ni arma el rider desde el roster de la fecha (investigación F1).

## La brújula (D-010)

1. ¿Le sirve a cualquier ministerio?
2. ¿Es sencillo tener memoria?
3. ¿Se adapta al evento (escenario, tamaño, roster)?

**Principio de diseño (D-041):** sencilla de usar en los dos modos, sin demasiadas opciones, pero que abarque todo y no deje pasar nada.

## Cómo funciona

1. **Cuenta y ministerio** (D-021): cada persona tiene su cuenta. El ministerio puede usar un usuario compartido o tener miembros individuales, y se invita a nuevos miembros.
2. **Memoria del ministerio** (D-013, D-029, D-037): sus músicos, con sus canales, necesidades y **variantes**. Es **una sola memoria para los dos modos**: lo capturado en Sencillo sirve en Pro sin recapturar, y el Pro solo agrega detalle.
3. **Checklist del evento** (D-014, D-016):
   - quién toca y qué variante usa cada uno;
   - qué trae el ministerio y qué pone el lugar, **preguntado, no deducido** (D-012, D-020).

   Pregunta todo sin volverse tedioso.
4. **Partir desde aquí** (D-017, D-028): cualquier evento o rider anterior sirve de punto de partida, en los dos modos.
5. **El documento se genera:**
   - input list y output list automáticos, sin escribir nada dos veces;
   - stage plot dibujado a mano con imágenes estandarizadas (D-015).
6. **Se comparte** como link y PDF.

## Los dos modos (detalle en `F1-investigacion/06-definicion-modos.md`)

| | Sencillo | Pro |
|---|---|---|
| Cómo se usa | Te lleva de la mano; recuerda lo obvio | Sandbox; decides todo |
| Qué pide | Pedidos genéricos que no fallan | Micrófonos, PA, consolas, con alternativas estándar propuestas por la app |
| Documento | **Uno solo**, claro y sin relleno, que sirve al organizador, al proveedor de audio y al propio ministerio (D-038, D-039) | **Uno solo**, igual, con todo el detalle técnico (D-038, D-039) |

## Dónde vive, cuánto cuesta, idiomas

- **Dirección:** `riders.tiempodedios.mx`, como las demás herramientas de TdD (D-042).
- **Modelo (D-043, D-047):**
  - El Sencillo es gratis hasta cierto número de personas en el roster.
  - El Pro siempre tiene costo.
  - Los números se definen en la Fase 6 (P-15).
  - **No se cobra en la v1** (D-048).
- **Valor extra (D-043):** además del rider, la app es el registro del ministerio de quién va a cada evento y qué necesita.
- **Idiomas:** español e inglés (D-044).

## Nombre: **Riders** (D-046)

Las opciones de abajo quedan solo como registro.

### Opciones de nombre que se consideraron (P-02, cerrada)

| Nombre | Idea | En inglés |
|---|---|---|
| **Rider TdD** | Directo; dice qué es y de quién. Combina con `riders.` | Igual |
| **Tarima** | Palabra cotidiana en México para el escenario; corta y fácil de recordar | Necesita explicación |
| **Montaje** | Lo que el rider resuelve: que todo esté montado antes de llegar | Se pierde |
| **Listos** | La promesa: llegar y que todo esté listo | "Ready" (genérico) |
| **Rider de Servicio** | Une lo técnico con el tono humilde de servicio (D-018) | "Service Rider" |

Ninguna de estas usa vocabulario religioso fuerte, a propósito (D-006). Si Memo quiere ese tinte en el nombre, se ve en la Fase 5.

### Ronda 2 — más creativas (Memo pidió más opciones)

**Con doble sentido, de audio y de misión:**

| Nombre | Idea | En inglés |
|---|---|---|
| **Envío** | En audio, un *envío* es lo que alimenta un monitor. También es mandar el rider. Y en lo ministerial, ser *enviado* es la misión. Tres sentidos y ninguno es de vocabulario fuerte | "Send" |
| **Altavoz** | La bocina que lleva el sonido lejos, y "alzar la voz", que es lo que hace un músico evangelizador | "Loudspeaker" (se pierde) |
| **Afinados** | Llegar "afinados": en tono y de acuerdo con el organizador antes del evento | "In Tune" |
| **Señal** | La señal de audio que viaja por el cable y una señal que se da | "Signal" |

**Con lo que la app hace (memoria y roster):**

| Nombre | Idea | En inglés |
|---|---|---|
| **Plantilla** | En México la *plantilla* es el equipo de jugadores (el roster) y también una plantilla para partir de ella (D-017). Las dos funciones centrales en una palabra | "Lineup" |
| **Pase de Lista** | La frase de escuela: quién va hoy y qué necesita cada uno | "Roll Call" |
| **Lineup** | Corto, bilingüe y ya se usa en México para quién toca en un evento | Igual |
| **La Mochila** | Lo que el ministerio siempre carga: su memoria de lo que necesita | "Backpack" (se pierde) |

**Con la promesa:**

| Nombre | Idea | En inglés |
|---|---|---|
| **Puente** | El documento es el puente entre el ministerio y quien lo recibe | "Bridge" |
| **Line Check** | El momento en que se revisa que todo llegue; la app hace ese chequeo antes del evento | Igual |

**Recomendación de Claudio:**
- **Envío:** es el más rico en sentido sin caer en vocabulario fuerte, y suena a herramienta.
- **Plantilla:** si el nombre debe decir qué hace.
- **Lineup:** si importa más el inglés.

La dirección puede seguir siendo `riders.` aunque el nombre sea otro.

## Lo que la app NO hace — APROBADO (D-045)

**Para qué sirve esta lista:** dejar por escrito los límites evita que la app crezca sin control y que en la Fase 4 aparezcan pantallas que nadie pidió (D-041).

1. **No contrata ni cobra:** no maneja pagos a músicos ni a proveedores, ni contratos.
2. **No arma el programa completo del evento:** solo los tiempos del ministerio (montaje, prueba de sonido, su participación). El cronograma general y la liturgia son del organizador.
3. **No negocia con el proveedor dentro de la app:** el contrarider llega por fuera (D-040).
4. **No coordina frecuencias inalámbricas (RF)** en la v1.
5. **No diseña el sistema de sonido:** pide el PA que se necesita, pero no calcula su colocación ni su cobertura.
6. **No genera archivos de consola** en la v1 (exportar nombres y colores de canal queda como idea para después).
7. **No vende** boletos ni material.

## Tono

- Profesional pero humilde. La hospitalidad cubre necesidades básicas; nada de pedidos de estrella (D-018).
- Lo católico entra por capas, cuando Memo lo indique (D-006).

---

## Por decidir en esta fase

| # | Pregunta |
|---|---|
| — | **Alcance de la v1:** aprobar o ajustar la propuesta de abajo |

## Alcance de la v1 — propuesta de Claudio, decide Memo

**Entra en la v1** (todo ya está decidido; aquí solo se junta):
1. Cuentas, ministerio e invitaciones (D-021).
2. Memoria única del ministerio: roster con variantes (D-013, D-029, D-037).
3. **Modo Sencillo:** preguntas guiadas, recordatorios de lo obvio y pedidos genéricos (D-026, D-030, D-034).
4. **Modo Pro:**
   - input list y output list al detalle;
   - micrófonos con alternativas estándar propuestas por la app (D-035);
   - PA, consolas (D-040) y backline.
5. Checklist del evento y "partir desde aquí" (D-016, D-017, D-028).
6. Stage plot a mano, con un primer juego de imágenes estandarizadas (D-015).
7. Un solo documento por rider, para todos, compartido por link y PDF (D-038, D-039).
8. Hospitalidad básica y humilde (D-018).

9. **Español e inglés desde el inicio** (D-049).

**No entra en la v1:** el cobro. El modelo de D-047 queda guardado para después; ahora la prioridad es dejar la app al 100 (D-048).

**Queda para después** (además de lo que la app no hace, D-045):
- Exportar nombres y colores de canal a la consola.
- Coordinación de frecuencias (RF).
- Las capas del tinte católico que Memo vaya definiendo (D-006, Fase 5 en adelante).
