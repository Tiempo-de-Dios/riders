# Revisión 5 — Visión general (Zoom Out) de PLAN.md

**Documento:** `proyectos/app-riders/PLAN.md` (completo)
**Contexto:** `DECISIONES.md`, `diagrama.html`
**Revisores:** `egm-zoom-out` (estándar `zoom-out-standard`) y `egm-inventive-catalyst` (modo REVIEW), en paralelo, sin contexto de la conversación.
**Fecha:** 2026-11-28

---

## A. Zoom Out

**Veredicto del revisor:** no se aprueba como está. El plan es simple y está a buena altura, pero ya no orienta.

**Contexto (sección 0 del estándar):** se cumple. Objetivo claro; altura correcta. Los problemas son de vigencia y de rumbo.

### 1. 🔴 Blocker — El plan ya no dice qué sigue
- Dónde: encabezado (l. 3), regla 1, definición de Compuerta (l. 21), Fases 5–7 (l. 69–87), "Después" (l. 89–91).
- El plan dice que su trabajo es decir "qué se hace y en qué orden" (l. 7), y desde D-056 ya no se cumple:
  - las Fases 5–7 siguen escritas como fases con compuerta, aunque D-056 las disolvió;
  - la compuerta de la F7 dice "empieza el código", con más de 70 decisiones de código ya hechas;
  - "Después" se detalla "al cerrar la Fase 7", que nunca va a cerrar;
  - la regla 1 y la compuerta no describen cómo se trabaja hoy;
  - D-075 dice que cuentas, link público y subirla "siguen en su propia fase", y esa fase no existe.
- Arreglo mínimo: cambiar F5–F7 y "Después" por dos bloques: **Ahora** (la v0 se itera con Memo contra los 3 casos) y **Siguiente: publicar (v1)** con su compuerta. Lo vivo de F5–F6 se vuelve la lista de temas de "publicar".

### 2. 🟡 Major — La v0 no tiene un "terminado"
- Dónde: encabezado y "Después"; comparado con `F2-producto/producto.md` l. 146–161 y D-048.
- "Dejar la app al 100" (D-048) no tiene fin, y la F7 que daba el criterio de terminado se cayó.
- De los 9 puntos de la v1 faltan justo los que la definen como app pública (D-001): cuentas e invitaciones (punto 1) y link sin cuenta y subirla a `riders.tiempodedios.mx` (punto 7).
- Riesgo: pulir detalles sin fin mientras lo central nunca llega.
- Arreglo mínimo: compuerta de publicar = los 9 puntos de `producto.md`, los 3 casos pasando, y Memo usándola desde otro navegador o teléfono sin respaldos (D-097).

### 3. 🟡 Major — Riesgo de callejón sin salida en cómo se guardan los datos
- Dónde: temas "almacenamiento" y "cuentas" de la F6 (l. 79), hoy sin fase.
- `AppData` (`app/src/model.ts` l. 363–373) es un bloque por usuario con los ministerios dentro (`riders-v0:u:<id>`); D-021 pide que el ministerio sea compartido. La unidad de datos debería ser el ministerio.
- Señales de límite: logos que llenaban el almacenamiento (D-119 #1); datos que no se ven en otro navegador (D-097).
- No recomienda montar servidor ni cuentas ahora. Sí recomienda fijar en el plan: **el ministerio es la unidad de guardado y permisos** (como JSON, sin tablas) y **el link público sirve una versión emitida** (D-075).

### 4. 🟡 Major — Lo pendiente "antes de publicar" está regado
- No hay sección en el plan. Pendientes sueltos en decisiones:
  - restringir la llave de Google Maps (D-120 #16);
  - quitar `src/clausulasLP.ts` con textos de Kayros;
  - permiso por escrito de Ridermaker y si pide crédito (D-068);
  - las cuentas de mentira no revisan contraseña (D-093);
  - la ayuda local de respaldos de `vite.config.ts` no existe en la versión publicada (D-097).
- Arreglo mínimo: una lista corta dentro del bloque "publicar".

### 5. 🟢 Nit — La tabla de preguntas abiertas no está al día
- P-10 sigue abierta, pero D-067/D-068 la cerraron. La tabla no se ha tocado desde D-056: mantenerla o decir que ya no se usa.

### 6. 🟢 Nit — Tres fuentes de estado que no coinciden
- En `diagrama.html`: "Cero código hasta cerrar la Fase 7" sin tachar (l. 232), P-05 abierta (l. 242), "de la investigación al primer código" (l. 114).
- Propuesta: que el diagrama muestre solo el camino de fases y remita al plan para el estado.

### 7. 🟢 Nit — La regla 2 quedó corta
- "Una pregunta a la vez" cambió en la práctica: cuando la respuesta es "depende", se arman ejemplos de cada lado (D-051, CLAUDE.md). Registrar el matiz, como la regla 6.

### Lo que conviene conservar
- Regla 5 (tres casos fijos, hoy pruebas automáticas): el mejor ancla para el "terminado".
- Regla 3 (registrar toda decisión): se cumple con rigor.
- Regla 7 (tinte católico por capas): decir si alguna capa entra antes de publicar.

**Límites del revisor:** buscó decisiones por tema, no leyó las 129; del código revisó `model.ts`, `cuentas.ts` y `store.ts`.

---

## B. Catalizador inventivo (TRIZ)

**Resultado:** sí hay compromisos falsos; encontró tres.

### Hallazgo 1 — 🟡 Major — Rigor contra rapidez
- Alcance: reglas 1 y 6, Fases 5–7, "Después".
- Antes de D-056 todo era cascada; con D-056 todo pasó a iterar. La regla 1 sigue escrita pero no se cumple; la compuerta de la F7 ya no puede pasar; piloto, cuentas, link y subida no tienen condición de entrada.
- Iterar según el uso solo muestra lo que Memo ve en su Mac. No aparecen así: privacidad de contactos, cuentas y permisos (D-021), hosting, costo, migración de datos del navegador al servidor, ni la experiencia del ministerio chico o el solista.
- Propuesta (segmentación): (a) lo que sale del uso sigue iterando; (b) lo que el uso local no muestra se junta en una "compuerta de salida de la v0" (cuentas y permisos, privacidad del link, hosting y costo, migración, idiomas), aprobada antes del link público.
- Costo: una compuerta más y una lista que mantener.

### Hallazgo 2 — 🟡 Major — Datos persistentes sin esperar a las cuentas
- Alcance: "Después", P-06, almacenamiento de la v0.
- D-056 junta cuentas, link y subida, y los aplaza. Mientras, los datos viven en `localStorage` y se respaldan a mano; D-097 ya costó una vez. No hay camino escrito de `localStorage` al servidor (`migrar()` cambia la forma de los datos, no su lugar).
- Propuestas: respaldo automático periódico; o un almacén remoto para un solo usuario detrás de `store.ts`, antes de las cuentas completas, y escribir el camino de migración.
- Costos: limpieza de respaldos viejos, hosting y autenticación mínima, y qué pasa si dos navegadores escriben a la vez.

### Hallazgo 3 — 🟡 Major (aviso) — Privacidad del link público
- Alcance: "privacidad de datos de contacto" (F6), D-039, D-054, P-16.
- "Un solo documento para todos" más un link sin cuenta expone teléfonos, contactos y datos de viaje (D-109). D-106 ya separó "Notas internas" sin romper la regla, pero no se volvió principio.
- Propuesta: el link apunta a una versión emitida (D-075) con un token que no se adivina y se puede revocar; y cada dato personal se marca "sale en el rider" o "solo interno".
- Costos: guardar y revocar tokens; el PDF sigue de respaldo; una decisión más por campo, en tensión con D-041.

### Nota fuera de alcance
- `diagrama.html` todavía muestra "Cero código hasta cerrar la Fase 7" (l. 232) y "Cada fase termina en una compuerta…" (l. 114), en contra de PLAN.md.

**Límites del revisor:** no revisó `app/`; leyó solo las decisiones relevantes.
