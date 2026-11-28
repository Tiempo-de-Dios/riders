# F3 · Modelo de datos

**Fecha:** 2026-11-25 · **Estado: APROBADO (D-053), compuerta F3 cerrada.** Incluye las propuestas de P-04 y P-09.

**Para qué sirve:** antes de dibujar pantallas o escribir código, definir **qué información guarda la app y cómo se conecta**. Si el modelo está bien, el input list, el output list y los conteos salen solos y no se contradicen. Ese era el error número uno de la investigación.

---

## La idea en una línea

**Memoria del ministerio** (quiénes son y qué puede usar cada uno) **+ evento** (quién va, qué variante usa cada quien y quién pone qué) **→ documento** (todo lo que se pueda calcular se calcula; el stage plot se dibuja a mano).

## Diagrama

```mermaid
erDiagram
  CUENTA }o--o{ MINISTERIO : "es miembro de"
  MINISTERIO ||--o{ INTEGRANTE : "tiene en su roster"
  INTEGRANTE ||--o{ PARTE : "aporta"
  PARTE ||--o{ VARIANTE : "puede ir como"
  VARIANTE ||--o{ CANAL : "ocupa"
  VARIANTE ||--o{ NECESIDAD : "pide"
  CATALOGO ||--o{ NECESIDAD : "da nombre genérico y opciones"
  MINISTERIO ||--o{ EVENTO : "tiene"
  EVENTO |o--o| EVENTO : "partió de"
  EVENTO ||--o{ PARTICIPACION : "quién va"
  PARTICIPACION }o--|| INTEGRANTE : "es"
  PARTICIPACION }o--o{ VARIANTE : "elige"
  EVENTO ||--o{ QUIEN_PONE : "qué trae cada quien"
  EVENTO ||--|| STAGE_PLOT : "tiene"
  STAGE_PLOT ||--o{ ELEMENTO : "dibuja"
  ELEMENTO }o--o| INTEGRANTE : "puede ligarse a"
  EVENTO ||--o{ RIDER : "emite versiones"
```

---

## Las piezas

### 1 · Lo de la cuenta (D-021)

| Pieza | Qué guarda | Nota |
|---|---|---|
| **Cuenta** | Una persona que entra a la app: nombre, correo, idioma (ES/EN, D-049) | Puede ser compartida por un ministerio |
| **Ministerio** | Nombre, contacto, descripción breve, texto de alcance por defecto (D-023) | La "página del ministerio" donde vive la memoria (D-017) |
| **Membresía** | Qué cuentas pertenecen a qué ministerio; invitaciones | Una cuenta puede estar en varios ministerios |

### 2 · La memoria del ministerio (D-013, D-029, D-037)

Una sola memoria para Sencillo y Pro.

| Pieza | Qué guarda | Ejemplo |
|---|---|---|
| **Integrante** | Una persona del roster. **No necesita cuenta** | "Gabo" |
| **Parte** | Lo que esa persona aporta al escenario. Una persona puede tener varias partes | Gabo: *voz* + *guitarra acústica* |
| **Variante** | Una forma posible de esa parte. Se guardan todas; el evento elige una | Batería: *acústica* / *electrónica* / *octapad* · Teclado: *mono* / *estéreo* / *dos teclados* |
| **Canal** | Lo que la variante ocupa en la consola: nombre, **ancho (mono o estéreo)**, cómo se conecta | *Keys* · estéreo · caja directa o entrada de instrumento |
| **Necesidad** | Lo que la variante pide además del canal: base, contacto eléctrico, silla, atril, alfombra… | Teclado → base para teclado + contacto |

**Lo que pide el Pro además, por canal (D-027, D-033, D-035):** micrófono o DI preferido, **alternativas aceptadas** (propuestas por el catálogo), tipo de base, 48V y notas.

**Variantes que no son de un instrumento, pero sí de la persona** (D-051): el **monitoreo** (sin monitor, piso, in-ear propio, in-ear del lugar). Se elige en cada evento, igual que las demás.

### 3 · El catálogo (de la app, no del ministerio) (D-026, D-030, D-035)

| Qué contiene | Para qué |
|---|---|
| **Necesidades genéricas** con su nombre claro ("micrófono de voz", "caja directa o entrada de instrumento") | El pedido sin falla del Sencillo |
| **Recordatorios** por tipo de parte ("¿tu guitarra se conecta?") | El "te lleva de la mano" del Sencillo (borrador en `F1-investigacion/07-recordatorios-sencillo.md`) |
| **Opciones estándar de la industria** por necesidad (voz: Shure Beta 58A, SM58, Sennheiser e935…) | Las alternativas del Pro, sin escribirlas a mano |
| **Imágenes estandarizadas** del stage plot (D-015) | Biblioteca para dibujar |
| Todo en **español e inglés** (D-049) | |

Lo mantiene TdD. Los ministerios lo usan; no lo editan.

### 4 · El evento (D-012, D-014, D-016, D-017)

| Pieza | Qué guarda |
|---|---|
| **Evento** | Nombre, fecha, lugar, tamaño o aforo, tipo (solo como etiqueta, **nunca para deducir nada**, D-020), contacto del día, horarios del ministerio, hospitalidad, notas, **modo** (Sencillo o Pro) |
| **Partió de** | El evento o rider anterior del que se copió (D-017, D-028) |
| **Participación** | Quién va a este evento y **qué variante eligió** para cada una de sus partes, incluido el monitoreo |
| **Quién pone qué** | Por cada cosa (PA, consola, micrófonos, cajas directas, in-ear, backline, etc.): **ministerio** o **lugar**. Siempre se pregunta (D-012) |
| **Lo del Pro** | PA requerido, configuraciones de consola aceptables (D-040), backline |

### 5 · El stage plot (D-015)

| Pieza | Qué guarda |
|---|---|
| **Stage plot** | Uno por evento, dibujado a mano |
| **Elemento** | Imagen del catálogo, posición, etiqueta, y **opcionalmente a qué integrante corresponde** (ver la propuesta P-09) |

### 6 · El documento (D-038, D-039, D-023)

| Pieza | Qué guarda |
|---|---|
| **Rider** | Una **versión emitida** del evento: número, fecha, "sustituye a las anteriores", idioma, link público y PDF. Un solo documento para todos, con lo interno incluido |

---

## Lo que NO se guarda: se calcula

Esta es la defensa contra los documentos que no cuadran. Nada de esto se escribe a mano:

| Se calcula | A partir de |
|---|---|
| **Input list** (canales, en orden) | Las variantes elegidas en el evento → sus canales |
| **Output list** | Una mezcla por persona con in-ear (no por rol) → salidas = mezclas × 2 si son estéreo · solo si **el lugar** pone la consola |
| **Conteos** (micrófonos, cajas directas, bases, contactos, sillas) | Necesidades de las variantes elegidas, filtradas por **quién pone qué** |
| **Lo que se le pide al lugar** | Todo lo anterior donde "quién pone" = lugar |
| **Avisos antes de emitir** | Revisiones automáticas: persona en el roster sin lugar en el plot, in-ear sin salidas, click que no va a in-ear… |

---

## Los tres casos, recorridos contra el modelo

**Caso 1 · Kayros**
- **Roster:** 3 eléctricos como integrantes. Cada uno tiene la parte *guitarra eléctrica* (variantes estéreo o mono), y uno además la parte *voz alámbrica*. Batería: una parte con tres variantes.
- **Evento 1:** la participación elige octapad, pads y el par de eléctricos. En quién pone qué, consolas e in-ear van como "ministerio". → El output list no le pide salidas al lugar. ✓
- **Evento 2:** *partió de* el evento 1. Se cambian la batería (acústica), el par de eléctricos y quién pone qué (todo "lugar"). → Como el eléctrico que canta no va, su voz no aparece. 10 participaciones con in-ear → 10 mezclas estéreo → 20 salidas, calculadas. ✓

**Caso 2 · Ministerio chico**
- **Roster:** Persona A (voz + guitarra electroacústica) y Persona B (voz).
- **Evento 1:** quién pone qué = todo "ministerio"; monitoreo = ninguno. → El documento lleva contacto, horarios, espacio, contacto eléctrico y hospitalidad, sin pedidos técnicos. ✓
- **Evento 2:** todo "lugar"; monitoreo = in-ear del lugar. → Pide 2 micrófonos de voz, caja directa o entrada de instrumento, 2 sistemas de in-ear y 4 salidas. ✓
- **Pasar a Pro:** se cambia el modo; los integrantes y sus variantes ya están. Solo se agregan micrófonos y alternativas. ✓

**Caso 3 · Solista**
- **Roster:** un integrante con las partes *voz*, *guitarra*, *pista* (variantes: computadora, teléfono, sonidista) y *click* (sí o no).
- **Evento A:** pista desde computadora → 2 canales; click sí → va solo a su mezcla de in-ear, nunca a la sala. ✓
- **Evento B:** pista que reproduce el sonidista → la pista no es canal del ministerio; queda como una nota de "archivo entregado". ✓
- **Evento C:** pista desde teléfono → 1 canal estéreo; sin monitor. ✓

**Los tres casos caben sin huecos y sin datos repetidos.** Esa es la compuerta de la Fase 3.

---

## Dos propuestas que necesitan tu visto bueno

### P-09 · El stage plot es a mano y el input list se calcula: ¿cómo evitamos que se contradigan?

**Propuesta:**
- Cada imagen del plot puede **ligarse** a un integrante del evento.
- Antes de emitir el rider, la app **avisa** si alguien del roster no aparece en el plot, o si en el plot hay alguien que no va.
- **No bloquea:** solo avisa, porque el plot sigue siendo tuyo (D-015).

### P-04 · ¿El Pro parte de la consola imaginaria de 33 canales?

**Propuesta: no se impone.**
- El input list sigue un **orden fijo por familias**: batería, percusión, bajo, guitarras, teclados, voces, pistas y click, comunicación. Es el orden de tu consola imaginaria y también la convención de la industria (bombo primero, voces al final).
- Cada ministerio tiene sus propios canales según su roster. No hay 33 canales para todos.
- **Sin reordenar a mano**, para que la lista salga siempre igual del mismo dato (D-041).
