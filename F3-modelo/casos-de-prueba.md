# F3 · Los tres casos de prueba

**Fecha:** 2026-11-25 · **Estado: FIJOS (D-052).** Armados por Claudio (D-051) y aprobados por Memo.

**Regla 5 del plan:** estos casos quedan fijos. El modelo de datos, las pantallas y el código se miden contra ellos. Si un caso no cabe, el que está mal es el diseño, no el caso.

**Cómo se armaron (D-051):** cuando Memo contestó "depende", eso se volvió una **variante que se elige en cada evento**. Los eventos de cada caso están escogidos para que **cada lado de cada "depende" aparezca al menos una vez** (ver la tabla de cobertura al final). No son eventos reales; son combinaciones para probar el diseño.

**Regla general que salió de aquí:** donde haga falta una caja directa, el pedido genérico dice **"caja directa o entrada de instrumento en la consola"**, porque algunas consolas la traen (Memo, D-051).

---

## Caso 1 · Kayros, roster que rota (Modo Pro)

**Base:** la consola imaginaria y Live Planner de Memo. Al revisar, Memo confirma nombres y roles.

### Memoria del ministerio (roster con variantes)

| Persona / rol | Variantes guardadas |
|---|---|
| Batería | acústica (8 canales: kick in/out, snare top/bottom, 2 toms, OH L/R) · electrónica (6 por caja directa) · octapad (6 por caja directa) |
| Percusión | shakers estéreo (siempre) · pads estéreo (opcional) |
| Bajo | bajo por caja directa · con o sin bajo sintetizado |
| Guitarra acústica 1 | + voz |
| Guitarra acústica 2 | + voz |
| Guitarras eléctricas: **3 posibles para 2 lugares** | cada una estéreo o mono · una de ellas también canta, con voz alámbrica |
| Teclados | keys estéreo · con o sin synth estéreo |
| Voces | 2 voces fijas + voces extra que rotan |
| Técnicos | FOH · MON (o FOH opera los dos) |
| In-ear | una mezcla estéreo **por persona**, no por rol |

### Evento 1 · Kayros lleva su equipo
- **Qué trae el ministerio:** consolas, stagebox e in-ear **propios**.
- **Qué pone el lugar:** PA, eléctrico y escenario.
- **Variantes elegidas:**
  - batería con octapad y percusión con pads;
  - eléctricos: el que canta + uno más;
  - teclados con synth.
- **Lo que prueba:**
  - in-ear propios, así que al lugar no se le piden salidas de in-ear;
  - variantes finas por músico;
  - micrófonos con alternativas estándar (D-035).

### Evento 2 · El lugar pone todo, **partiendo del evento 1** (D-017)
- **Qué trae el ministerio:** instrumentos.
- **Qué pone el lugar:** PA, consolas, stagebox, micrófonos e **in-ear**.
- **Cambios respecto al evento 1:**
  - batería **acústica**, rentada por el lugar;
  - otro par de eléctricos (rota el que canta);
  - sin pads.
- **Consolas (D-040):** dos opciones aceptables (sala + monitores, o una sola). El proveedor responde en su contrarider.
- **Lo que prueba:**
  - "partir desde aquí" cambiando solo lo distinto;
  - el roster rota, y la voz del eléctrico que no viene desaparece junto con su guitarra;
  - **salidas calculadas:** 10 personas con in-ear = 10 mezclas estéreo = **20 salidas** de consola, sin escribirlo a mano.

---

## Caso 2 · Ministerio chico de músicos evangelizadores (Modo Sencillo)

**Respuestas de Memo:** 2 personas, 2 voces, una guitarra acústica electroacústica, sin ritmo. El monitoreo depende del evento.

### Memoria del ministerio

| Persona | Qué hace | Variantes guardadas |
|---|---|---|
| **Persona A** | Canta y toca guitarra acústica electroacústica | Guitarra: caja directa o entrada de instrumento · monitoreo: sin monitor / piso / in-ear (propio o del lugar) |
| **Persona B** | Solo canta | Monitoreo: igual que A |

### Los dos eventos

| | Evento 1 · Adoración local en su parroquia | Evento 2 · Retiro en una casa de retiros |
|---|---|---|
| Equipo de sonido | **Lo lleva el ministerio** (dato de Memo) | **Lo pone el lugar** (dato de Memo) |
| Monitoreo | **Sin monitor** (dato de Memo) | **In-ear del lugar** (variante elegida para cubrir ese lado) |
| Qué prueba | Que el documento sirva aunque no se pida nada técnico: contacto, horarios, espacio, corriente y hospitalidad | Pedidos genéricos: 2 micrófonos de voz, caja directa o entrada de instrumento, 2 sistemas de in-ear con sus mezclas |

- **Prueba extra (D-037):** después de estos dos eventos, el ministerio pasa al Modo Pro **sin recapturar** a sus dos personas.

---

## Caso 3 · Solista con pista

**Respuestas de Memo:** canta y toca guitarra, con pista. El click, quién reproduce la pista y la conexión de la guitarra dependen del evento o de la consola.

### Memoria del solista

| Pieza | Variantes guardadas |
|---|---|
| Voz | micrófono de voz |
| Guitarra | caja directa o entrada de instrumento en la consola |
| Click | con click (**solo a su in-ear, nunca a la sala**) / sin click |
| Pista | desde su computadora (2 líneas estéreo) / desde teléfono o tableta / la reproduce el sonidista del lugar |
| Monitoreo | in-ear propio / in-ear del lugar / monitor de piso / sin monitor |

### Tres eventos, uno por cada forma de pista

| | Evento A | Evento B | Evento C |
|---|---|---|---|
| Pista | Su computadora: 2 líneas | La reproduce el sonidista del lugar (la manda antes) | Su teléfono: 1 línea estéreo |
| Click | **Sí**, solo a su in-ear | No | No |
| Monitoreo | In-ear propio | Monitor de piso | Sin monitor |
| Qué prueba | Click aislado de la sala y pistas estéreo | La pista como archivo entregado, no como canal propio | El caso mínimo: voz, guitarra y teléfono |

---

## Cobertura: cada "depende" aparece de los dos lados

| Lo que depende | Lado 1 | Lado 2 | Lado 3 / 4 |
|---|---|---|---|
| Quién pone el equipo de sonido | Ministerio (C1-E1, C2-E1) | Lugar (C1-E2, C2-E2) | — |
| In-ear | Propios (C1-E1, C3-A) | Del lugar (C1-E2, C2-E2) | Sin in-ear: piso (C3-B) · nada (C2-E1, C3-C) |
| Click | Sí (C3-A) | No (C3-B, C3-C) | — |
| Quién reproduce la pista | Computadora (C3-A) | Sonidista (C3-B) | Teléfono (C3-C) |
| Caja directa o entrada de instrumento | Pedido genérico con las dos opciones (C2, C3) | Pro: se especifica (C1) | — |
| Roster que rota | Mismo roster (C2, C3) | Rota entre eventos (C1) | — |
| Variantes finas (estéreo/mono, octapad/acústica) | C1-E1 | C1-E2 | — |
| Partir desde aquí | C1-E2 parte de C1-E1 | — | — |
| Sencillo → Pro sin recapturar | C2 | — | — |
| Salidas calculadas por mezclas de in-ear | 20 salidas (C1-E2) | 0 salidas porque los in-ear son propios (C1-E1) | 4 salidas (C2-E2) |
