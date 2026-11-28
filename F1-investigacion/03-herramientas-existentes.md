# F1 · Paso 3 — Herramientas existentes de riders, stage plots e input lists

**Fecha:** 2026-11-25 · **Estado:** investigación de escritorio terminada, falta revisión de Memo
**Método:** páginas oficiales, páginas de precios, fichas de App Store, directorios (AlternativeTo) y foros que se dejaron leer (Hispasonic, ProSoundWeb). **Reddit, TalkBass y MusicPlayer bloquearon la lectura automática**, así que no hay citas directas de r/livesound. Las quejas vienen de reseñas de App Store, de Hispasonic y de ProSoundWeb.
**Nota:** las funciones y precios se tomaron tal como aparecen en las páginas el 2026-11-25. "Sin confirmar" quiere decir que el dato no aparece en la fuente oficial.

---

## Resumen (5 líneas)

1. Hay muchas herramientas, casi todas web y en inglés, y resuelven bien el **dibujo del stage plot** y el **input list** (muchas generan el input list a partir del dibujo).
2. Ninguna modela la idea **"memoria de la banda + variación por evento"**: la reutilización se queda en "guardar", "duplicar" o "proyectos ilimitados", y no existe una plantilla base de la que salgan riders por fecha.
3. **El roster por evento casi no existe.** Lo más cercano es Planning Center (gente programada en un plan), y StageOn Team, que la importa para generar plot e input list, pero en inglés, a USD 620/año y atado a Planning Center.
4. **Hospitalidad, logística y la carta al organizador quedan fuera** de las herramientas técnicas, y las de gira (Master Tour, Daysheets) no hacen el rider técnico. Nadie une las dos mitades.
5. El español es escaso (Ridermaker, SaveYourBand, LiveTechPack, BandHelper) y **ninguna habla el idioma ni atiende la realidad de un ministerio** (parroquia con equipo propio, sin proveedor, roster rotativo de voluntarios).

---

## Tabla comparativa

Leyenda de secciones: **IL** input list · **SP** stage plot · **Mon** monitores · **BL** backline · **Hosp** hospitalidad · **Log** logística · **Cont** contactos · **Hor** horarios. ✓ = lo cubre · ~ = parcial o solo mencionado · ✗ = no aparece.
Brújula (D-010): **1** ¿sirve a cualquier ministerio o banda? · **2** ¿hay memoria fácil? · **3** ¿se adapta a eventos, tamaños y rosters?

| Herramienta | Tipo | Precio | Español | IL | SP | Mon | BL | Hosp | Log | Cont | Hor | Comparte | Reutilización / variación | No técnico | Brújula 1·2·3 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Ridermaker** | Web | Gratis (1 rider) · Pro 19 €/año · Premium 29 €/año | **Sí (EN/ES)** | ✓ | ✓ | ~ | ~ | ✗ | ✗ | ✗ | ✗ | PDF + link permanente | Riders guardados, carpetas (Premium). Sin plantilla base ni roster | Media | ~ · ~ · ✗ |
| **TecRider** | Web | Gratis sin registro · USD 0.99 (2 días) · 15/año · 19 de por vida (precios de oferta) | Blog en ES; interfaz sin confirmar | ✓ | ✓ | ~ | ~ | ✗ | ✗ | ✗ | ✗ | PDF + link | Plots ilimitados en pago. Sin perfil ni versiones | Alta | ✓ · ~ · ✗ |
| **StageOn** | Web + app de escritorio | Gratis (1 proyecto) · Pro ≈ USD 84/año · Sync USD 349/año · Team USD 620/año | Landing en ES; interfaz sin confirmar | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ~ (Team) | Link vivo + PDF + XLSX/CSV | Proyectos ilimitados, historial (Team), **importa roster de Planning Center (Team)** | Media | ~ · ~ · **~** |
| **Stagediver** | Web (3D) | Gratis en beta; USD 9–20/mes según directorio (sin confirmar) | No indicado | ✓ | ✓ (3D) | ~ | ✓ | ✗ | ✗ | ✗ | ✗ | Link + PDF | Proyectos sincronizados. "Planes para distintos lineups" solo en un directorio (sin confirmar) | Media-baja | ~ · ~ · ~? |
| **miked.live** | Web | Gratis, sin cuenta | No indicado | ✓ | ✓ (3D) | ~ | ~ | ✗ | ~ | ✓ | ~ (soundcheck) | PDF + link | No describe guardado ni versiones | Alta | ✓ · ✗ · ✗ |
| **Stage-Plan** | Web | Gratis + planes de pago (precios no publicados) | No indicado | ✓ (pago) | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | Compartir directo; PDF en pago | Guardar/editar en pago; colaboración con permisos | Media | ~ · ~ · ✗ |
| **STAGEPLOTTR** | Web | Gratis (1 plot) · Pro £6.99/mes | No indicado | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | PDF + link | Plantillas por género (rock, jazz, solo); colores por integrante | Alta | ~ · ~ · ✗ |
| **StageMap** | Web | Gratis (1 plot) · Pro USD 25/mes · Venue USD 79/mes | No indicado | ✗ | ✓ | ✓ (planeador de mezclas) | ~ | ✗ | ~ (Venue) | ✗ | ~ (Venue) | PDF + link | Historial de versiones (Pro) | Media | ✗ · ~ · ✗ |
| **SaveYourBand** | Web + IA | Gratis (sin planes de pago visibles) | **Sí (ES)** | ✓ | ✓ | ✓ | ✓ | ✗ | ~ (eléctrico) | ✓ | ✗ | Link único (PDF no mencionado) | Guardar. Sin perfil ni versiones | **Alta** (texto o foto) | ✓ · ~ · ✗ |
| **StagePlot Guru** | iPhone/iPad | Gratis demo · Pro USD 4.99 pago único | No (solo EN) | ✓ | ✓ | ~ | ~ | ✗ | ✗ | ✓ | ✗ | Imprimir, correo, AirDrop | Plots ilimitados, "Guardar como", "Hacer copia" | Media | ~ · ~ · ✗ |
| **LiveTechPack** | iPhone/iPad (+Mac) | Gratis · Pro USD 9.99 pago único | **Sí (ES y 6 más)** | ✓ | ✓ | ✓ | ✓ | ✗ | ~ (energía) | ✗ | ✗ | PDF, **DOCX editable**, CSV, PNG | Plantillas (Pro), iCloud. Sin versiones por evento | Media | ~ · ~ · ✗ |
| **Stage Plot Pro** | Escritorio (Mac/PC) | USD 39.99 según MacUpdate (sin confirmar) | No | ✓ | ✓ | ✓ | ~ | ✗ | ✗ | ✗ | ✗ | Imprimir, JPEG | Archivos locales | Baja | ✗ · ✗ · ✗ |
| **BandHelper** | App + web (gestión de banda) | USD 18–94/año según plan y tamaño | **Sí (app)** | ✗ | ✓ | ✗ | ~ | ✗ | ~ | ✓ | ✓ (gigs) | Exportar o imprimir | Varios plots por tipo de show, copiar/pegar grupos, archivo histórico; "subs" reciben material | Media-baja | ~ · ✓ · ~ |
| **Planning Center Services** | Web + app (planeación de culto) | Sin confirmar (no revisado) | Sin confirmar | ✗ | ✓ (stage layout) | ✗ | ✗ | ✗ | ✗ | ~ | ✓ | PDF en archivos del plan | **Plantillas compartidas entre servicios + layout por plan con la gente programada** | Alta (para iglesias) | ~ · ✓ · **✓ (personas)** |
| **Master Tour** | Escritorio + web + móvil (gira) | Precios no publicados; prueba 14 días | No indicado | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | App y portal | Por gira | Baja (para tour managers) | ✗ · ~ · ~ |

---

## Fichas por herramienta

### 1. Ridermaker — ridermaker.com
- **Qué es:** constructor web de stage plot, lista de canales y rider técnico. Hecho en España: se presentó en Hispasonic en enero de 2024, en beta.
- **Para quién:** músicos y técnicos que mandan riders a venues y festivales.
- **Precio:** gratis con 1 plot guardado y PDFs ilimitados. Pro 19 €/año (5 plots). Premium 29 €/año (ilimitados + carpetas). Prueba de 7 días.
- **Idiomas:** inglés y español.
- **Secciones:** input list en todos los planes. Output list, columnas propias y colores en Pro y Premium. Más de 400 objetos de sonido e iluminación. No menciona hospitalidad, logística, contactos ni horarios.
- **Stage plot:** arrastrar y soltar; redimensionar, rotar, voltear, ordenar capas.
- **Comparte:** PDF sin cuenta. Con cuenta gratis, link público que no caduca.
- **Reutilización:** guardar riders, carpetas en Premium. No hay perfil de banda, versiones por evento ni roster.
- **Extra Pro:** exporta nombres y colores de canal a consolas Behringer, Yamaha, Allen & Heath, PreSonus y Soundcraft.
- **Quejas (Hispasonic, beta 2024):** faltaba duplicar objetos y seleccionar varios a la vez, faltaban iconos propios, y el rider se perdía al recargar tras iniciar sesión (el autor dijo que lo corrigió).

### 2. TecRider — tecrider.com
- **Qué es:** rider y stage plot en línea, gratis y sin registro.
- **Precio:** gratis para construir. Pago: USD 0.99 por 2 días, USD 15/año o USD 19 de por vida (precios mostrados como rebaja de USD 49 y 99).
- **Idiomas:** la portada solo está en inglés. Tiene artículos de blog en español (ej. "Rider técnico vs plano de escenario"). La interfaz en español no está confirmada.
- **Secciones:** stage plot, input list y setlist. Monitores y backline solo se mencionan como contenido del rider, sin sección propia.
- **Stage plot:** más de 500 iconos por categoría, iconos propios e iconos generados con IA (plan anual).
- **Comparte:** PDF (pago) y link para colaborar.
- **Reutilización:** autoguardado y plots ilimitados en pago. Nada de perfil, versiones ni roster.
- **Fácil para no técnicos:** alta, empieza sin cuenta.

### 3. StageOn — stageon.app
- **Qué es:** stage plot + input list + rider con ruteo automático de canales al arrastrar. Incluye app de escritorio gratuita (Connect) para cargar archivos a consola.
- **Para quién:** ingenieros, músicos de gira, estudio y **equipos de alabanza** (aparecen en testimonios).
- **Precio:** Free (1 proyecto, 12 a 16 canales según la sección de la página, PDF con marca de agua). Pro con precio regular de USD 84/año (con cupón de temporada, 42). Sync USD 349/año (sincroniza con X32/M32, DM7/CL1, Ui24R). Team USD 620/año. Los botones de la página muestran otros montos mensuales (9.99 / 39 / 69), así que **el precio mensual queda sin confirmar**.
- **Idiomas:** tiene una sección "Rider Técnico Online" en español. Los idiomas de la interfaz no están confirmados.
- **Secciones:** input list, stage plot y ruteo. No menciona monitores, backline ni hospitalidad.
- **Stage plot:** más de 110 iconos, configurador de batería (6 presets) y plantillas de ensamble (sinfónica, jazz, big band, banda de vientos).
- **Comparte:** link vivo que siempre muestra la última versión, sin login para quien lo ve. También PDF y XLSX/CSV.
- **Reutilización:** proyectos ilimitados, "reset" de ruteo, historial de cambios con restauración (Team), y **filtros de visibilidad** para que cada miembro del crew vea solo lo suyo.
- **Roster:** el plan Team **lee Planning Center Services, importa el servicio y los integrantes programados y genera plot e input list desde el plan**. Es lo más parecido a "roster del evento → rider" que encontré, pero es caro y depende de Planning Center.

### 4. Stagediver — stagediver.app
- **Qué es:** plot en 3D a escala real, ligado a hojas técnicas y a un rider de varias páginas.
- **Precio:** gratis durante la beta, con cuenta para guardar. AlternativeTo dice USD 9–20/mes (sin confirmar en la fuente oficial).
- **Secciones:** input list generado desde el escenario y actualizado cuando cambia el montaje. Salidas y backline en las hojas técnicas. Monitores como parte del rider.
- **Comparte:** link público o PDF. Los proyectos son privados por defecto.
- **Reutilización:** la página oficial solo dice "guardado y sincronizado". AlternativeTo menciona "guardar y reutilizar planes para distintos lineups y shows" (sin confirmar).
- **No técnicos:** el 3D se ve bien, pero es más exigente.

### 5. miked.live
- **Qué es:** rider de banda (stage plot + input list + notas), sin cuenta y gratis.
- **Destaca:** **asigna micrófonos y DIs estándar según el instrumento elegido**, y define el equipo por integrante (ampli, DI, línea directa).
- **Secciones:** input list, plot 3D (integrantes, monitores, tomas de corriente, tarimas), dimensiones del escenario, duración del show, hora de soundcheck, redes sociales y contacto.
- **Comparte:** paquete técnico en PDF y link de ejemplo.
- **Reutilización:** la página no dice cómo se guarda sin cuenta, ni si hay versiones o perfiles. La página de FAQ no existe (404).
- **No técnicos:** alta, porque el usuario elige instrumentos y la herramienta pone los micros.

### 6. Stage-Plan — stage-plan.com
- **Qué es:** creador de stage plot y rider en navegador, en escritorio y móvil.
- **Precio:** plot gratis "siempre"; guardar, PDF, listas de entradas y monitores y colaboración son de pago. **Precios no publicados.**
- **Secciones:** instrumentos, micros y monitores, energía y voltaje, backline, instrucciones especiales, entradas y salidas.
- **Stage plot:** más de 200 elementos, plantillas de banda y orquesta, cuadrícula opcional.
- **Reutilización:** guardar y editar después (pago). Colaboración con permisos por artista (Pro).

### 7. STAGEPLOTTR — stageplottr.com
- **Qué es:** stage plot rápido para bandas, que "reemplaza Excel y PowerPoint". Genera el input list con micros, DIs y atriles.
- **Precio:** gratis (1 plot, PDF básico, input list). Pro £6.99/mes con 14 días de prueba.
- **Reutilización:** **plantillas por estilo** (rock, jazz, solo) y grupos de color por instrumento o integrante. No hay versiones ni roster.

### 8. StageMap — stagemap.riverun.app
- **Qué es:** stage plot con **planeador de mezclas de monitor por posición**, para mandar a FOH y a monitores antes del montaje.
- **Precio:** gratis (1 plot). Pro USD 25/mes (ilimitados, planeador de mezclas, historial de versiones). Venue USD 79/mes (multiescenario, solicitudes de plot a artistas, hojas de advance, call sheets).
- **Notas:** la página no menciona el input list. Se integra con SetFlow (no revisado).

### 9. SaveYourBand — saveyourband.com/crea-tu-rider
- **Qué es:** generador de rider y stage plot **en español, con IA**. Crea el rider desde una descripción de la banda o desde una foto o boceto del escenario. También se puede arrastrar a mano.
- **Precio:** gratis. No pide registro para generar.
- **Secciones:** stage plot, lista de canales, monitores (wedge o in-ear por músico), backline, requisitos eléctricos, contacto e iluminación "si aplica".
- **Comparte:** link único por rider. El destinatario ve plot y canales sin registrarse. No menciona PDF.
- **Cambios:** se piden en lenguaje natural ("mueve al bajista…").
- **Reutilización:** guardar. No hay perfiles ni versiones.
- **No técnicos:** la más accesible de todas en la entrada de datos.

### 10. StagePlot Guru — stageplotguru.com (iOS)
- **Qué es:** app veterana de iPhone/iPad (versión 8.8.4) para plots y listas técnicas. Menciona iglesias entre sus usuarios.
- **Precio:** demo gratis. Pro USD 4.99 pago único, sin suscripción.
- **Idiomas:** solo inglés (App Store).
- **Secciones:** input list, lista de equipo, notas, contacto y stage manager.
- **Stage plot:** más de 250 objetos (21 micrófonos estándar), mover, rotar y bloquear, con info técnica por objeto.
- **Reutilización:** plots ilimitados, respaldo en la nube, "Guardar como" (v7.9.3) y "Hacer copia" (v8.6).
- **Quejas (App Store, 2.5/5 con 121 calificaciones):** la impresión se descentra, el PDF salía borroso (2018, corregido), cuesta ordenar micros, monitores y DIs en la página de entradas, faltan objetos (percusión, amps, teclados) y hay quejas de que "no es gratis".

### 11. LiveTechPack (iOS, iPadOS, Mac)
- **Qué es:** tech pack completo: plot 2D con vista 3D, input list y patch, output list, mezclas de monitor, backline y tomas de corriente. Dice estar hecho para "actos chicos, **bandas de iglesia**, salas de ensayo y venues".
- **Precio:** gratis. Pro USD 9.99 pago único (tech packs ilimitados, sin marca de agua, plantillas, iCloud).
- **Idiomas:** **español**, inglés, japonés, coreano, portugués y chino.
- **Comparte:** PDF completo, plot de una página, **DOCX editable** para venues, CSV y PNG.
- **Destaca:** **preflight** que revisa canales duplicados, fuentes sin colocar y monitores sin datos. Funciona sin cuenta y sin conexión.
- **Reutilización:** plantillas de input y output (Pro). No hay versiones por evento.
- **Madurez:** muy nueva (1 reseña en App Store, poca tracción en Product Hunt).

### 12. Stage Plot Pro (escritorio)
- **Qué es:** el software clásico de escritorio. Pone stage plot, input list y mezclas de monitor en una sola hoja.
- **Precio:** USD 39.99 según MacUpdate (sin confirmar: el sitio oficial cargó vacío).
- **Estado:** MacUpdate lista la versión 2.9.5 y procesador Intel de 32 bits. Un reseñador dice que el desarrollador ya no da soporte (sin confirmar).
- **Opiniones:** un artículo español de 2016 lo llama "muy potente y configurable". Reseñas en MacUpdate: caro, edición torpe, no maneja tarimas.
- **Lección:** el formato de una sola hoja funciona, pero la herramienta de escritorio y sin nube quedó atrás.

### 13. BandHelper — bandhelper.com
- **Qué es:** suite de gestión de banda (canciones, setlists, gigs, contactos, finanzas) con un módulo de stage plots.
- **Precio (App Store):** Basic desde USD 18/año (solista) y Pro hasta USD 14/mes (6–20 usuarios). Prueba de 30 días.
- **Idiomas:** la app incluye español y otros 10 idiomas.
- **Stage plots:** dibuja **las entradas, no los instrumentos** (el micro de la guitarra acústica, la "DI del teclado"), más lo que el venue debe poner (bancos, atriles, contactos de corriente).
- **Reutilización:** **varios plots por tipo de show**, copiar y pegar grupos entre plots, archivo histórico. Los "subs" reciben partituras y grabaciones del gig.
- **Huecos:** no genera input list. El plot no está ligado al roster del gig.
- **Quejas:** curva de aprendizaje (reseñas de 2019 y 2025).

### 14. Planning Center Services — planningcenter.com/services
- **Qué es:** el estándar de planeación de cultos en iglesias evangélicas de EE. UU.: canciones, equipos, voluntarios programados y ensayo.
- **Stage layout:**
  - Plantillas por defecto, o una propia subiendo una foto o dibujo del templo.
  - **La plantilla se comparte entre tipos de servicio.**
  - **Cada plan (cada servicio) tiene su layout, con las personas programadas** colocadas como etiquetas (nombre o iniciales, color por equipo).
  - Panel de objetos: instrumentos y equipo.
  - Sale como PDF en los archivos del plan.
- **Huecos:** no tiene input list, canales, monitores ni rider para terceros. Es interno y no está pensado para mandar a un proveedor.
- **Precio e idioma:** no revisados (sin confirmar).
- **Lección clave:** es el único que separa **plantilla del lugar (reutilizable)** de **layout del día (con la gente que toca hoy)**. Es casi exactamente D-003, pero solo en el plano visual.

### 15. Master Tour — eventric.com
- **Qué es:** gestión de gira para tour managers: itinerarios, viajes, hoteles, contactos, presupuestos, crew. Es desktop con portal web y app móvil.
- **Precio:** no publicado. Prueba de 14 días.
- **Rider técnico:** la página no describe stage plot ni rider. El lado venue (Master Venue) guarda stage plots y datos de la sede, según prensa.
- **Lección:** la logística vive en otro mundo de herramientas, caras y pensadas para giras profesionales.

### Otras que aparecieron sin datos suficientes
- **Daysheets:** gira y viajes. Su glosario dice que están construyendo stage plots dentro de la plataforma (sin confirmar).
- **Major Labl Free Tech Rider Creator:** dice ser gratis y cubrir tech, plot y hospitalidad, según Hypebot. La página oficial no muestra detalles.
- **Musicotec y Stage Plot Designer:** citadas en un artículo español de 2016; no verifiqué si siguen activas.
- **Mooseeka Rider Builder:** el dominio no resolvió.
- **Stage Plot Maker, RevolutionStagePlot, CreateAStage:** apps iOS menores.

---

## Huecos — lo que ninguna resuelve bien

### Memoria de la banda
- **No existe un "perfil de banda" del que salgan riders.** La unidad es el *documento* (un plot, un proyecto), no la *banda*. Para reutilizar hay que duplicar el archivo y editarlo, y así las copias se desincronizan.
- **Nadie guarda a las personas con su equipo** como piezas reutilizables (ej. "Ana: voz + guitarra acústica, trae su DI"). miked.live y BandHelper se acercan (equipo por integrante), pero sin memoria entre eventos.
- **Plantillas = género, no tu banda.** Las plantillas existentes (rock, jazz, big band, orquesta) son genéricas. Ninguna deja que el ministerio guarde *su* formato como plantilla propia de primera clase.

### Variación por evento, tamaño y roster
- **Roster por fecha:** solo Planning Center (en el dibujo) y StageOn Team (importando de Planning Center). Fuera de ese ecosistema, cambiar quién toca obliga a rehacer el plot y el input list a mano.
- **Variantes por tamaño de escenario o formato** (completo, acústico, mínimo): no encontré ninguna herramienta con variantes de una misma banda. Lo más cercano es "varios plots por tipo de show" en BandHelper, que son copias independientes.
- **Packed / unpacked** (qué trae la banda y qué pone el proveedor): ninguna lo modela. Es el corazón de lo que se le pide al proveedor (ver Live Planner).
- **Documentos desactualizados:** los ingenieros se quejan de input lists viejos, lineups que cambian después de mandar el rider, y plot e input list que se contradicen (ProSoundWeb). Los links vivos lo atacan, pero no resuelven la causa: los datos derivados escritos a mano.

### Secciones que nadie integra
- **Hospitalidad y logística** no están en las herramientas técnicas. Las herramientas de gira (Master Tour, Daysheets) no hacen rider técnico. **Nadie une rider técnico + carta al organizador.**
- **Un documento por destinatario** (proveedor de audio vs organizador): ninguna lo separa. Todas sacan un solo PDF.
- **Alcance del rider** ("esto no cubre altar, palabra ni iluminación"): ninguna lo contempla.

### Español e iglesia
- **Español:** solo Ridermaker (hecho en España), SaveYourBand, LiveTechPack (iOS) y BandHelper (gestión de banda, no rider). Ninguna usa vocabulario mexicano ni latinoamericano.
- **Iglesia:** Planning Center y StageOn Team sirven al mundo evangélico de EE. UU., en inglés y con precios en dólares. StagePlot Guru y LiveTechPack mencionan iglesias, pero no cambian nada para ellas.
- **Nada para un ministerio parroquial:** equipo propio y limitado, sin proveedor, voluntarios que rotan, eventos de distinto tamaño (misa, retiro, concierto, congreso). Ninguna herramienta parte de esa realidad.

### Para el no técnico
- La generación automática del input list ayuda, pero **se equivoca sin que el usuario lo note**. Un artículo español de 2016 reporta que Musicotec asignaba micros no deseados y contaba guitarra y ampli como dos canales. Casi todas siguen asumiendo que el usuario sabe qué es una DI o un wedge.
- Solo SaveYourBand (IA en español, por texto o foto) y miked.live (elige el instrumento y te pone el micro) bajan de verdad la barrera de entrada.

---

## Ideas que funcionan (patrones para estudiar)

1. **Una sola fuente de verdad: el dibujo genera la lista.** Colocar un elemento en el escenario crea su canal (StageOn, STAGEPLOTTR, Stagediver, LiveTechPack). Así el plot y el input list no se contradicen, que es la queja #1 de los ingenieros.
2. **Elegir el instrumento, no el micro.** El usuario dice "guitarra acústica" y la herramienta propone micro o DI (miked.live). Es ideal para el Modo Sencillo, con revisión visible en el Modo Pro.
3. **Revisión previa (preflight).** Antes de exportar se avisa de canales duplicados, fuentes sin colocar o monitores sin datos (LiveTechPack). Así se capturan errores sin exigir conocimiento técnico.
4. **Link vivo para el destinatario.** Siempre muestra la versión actual, sin login para quien lo abre (StageOn, Ridermaker, SaveYourBand, TecRider). Ataca el problema de los riders viejos que siguen circulando.
5. **Empezar sin cuenta; la cuenta solo para guardar.** TecRider, Ridermaker, miked.live y LiveTechPack dejan probar antes de registrarse. Baja la fricción para el primer uso.
6. **Plantilla del lugar + layout del día con la gente programada** (Planning Center). Separa lo fijo (el templo, el escenario) de lo variable (quién toca hoy). Es el patrón más cercano a D-003.
7. **Importar el roster para generar el rider** (StageOn Team). La lista de quién toca se convierte en plot e input list. Valida que la idea es viable y valiosa, aunque aquí esté encerrada en un plan caro.
8. **Dibujar entradas, no instrumentos** (convención de BandHelper). Lo que importa al ingeniero es qué se conecta. También se marca lo que debe poner el venue (bancos, atriles, corriente).
9. **Filtros de visibilidad por rol** (StageOn). Cada quien ve solo lo suyo. Encaja con la idea de Live Planner de vista interna y vista externa del mismo dato.
10. **Plantillas de formato.** Big band, orquesta o rock (StageOn, STAGEPLOTTR, Stage-Plan) como punto de partida. Para nosotros serían formatos ministeriales, definidos por Memo cuando toque el tinte (D-006).
11. **Entrada en lenguaje natural o por foto** (SaveYourBand): "somos voz, guitarra, teclado y cajón" o una foto del boceto. Es potente para el Modo Sencillo.
12. **Exportar a la consola** nombres y colores de canal (Ridermaker Pro, StageOn Sync). Es un diferenciador de Modo Pro y conecta con el trabajo de Memo en showfiles.
13. **DOCX editable además del PDF** (LiveTechPack). El venue puede anotar sobre el documento.
14. **Historial de cambios con restauración** (StageOn Team, StageMap Pro). Es la base para versiones por evento sin miedo a perder la anterior.
15. **Pago único o precios bajos** (StagePlot Guru, LiveTechPack, TecRider de por vida). Las reseñas premian no tener suscripción. Para una app gratuita de TdD es una ventaja natural.

---

## Fuentes

- https://ridermaker.com — funciones, precios (Free/Pro/Premium), idiomas EN/ES, exportación a consolas.
- https://www.hispasonic.com/foros/nueva-herramienta-creacion-riders/565889 — presentación de Ridermaker (enero 2024), sugerencias y quejas de usuarios en beta.
- https://www.tecrider.com — funciones, precios y planes de TecRider.
- https://tecrider.com/es/rider-tecnico-vs-plano-escenario — evidencia de contenido en español (aparece en resultados de búsqueda; no se abrió).
- https://stageon.app — funciones, público (incluye equipos de alabanza), plantillas, Sync.
- https://stageon.app/pricing — precios por plan, filtros de visibilidad, link vivo, integración con Planning Center (Team).
- https://stagediver.app — plot 3D, input list generado, link/PDF, beta gratis.
- https://alternativeto.net/software/stagediver/about/ — precio USD 9–20/mes y "planes por lineup" (sin confirmar en la fuente oficial).
- https://alternativeto.net/software/ridermaker/ — lista de alternativas (Stage Plan, StagePlot Creator HiveMind, B-Side Band Hub).
- https://miked.live — asignación automática de micros, plot 3D, datos de logística y contacto, gratis sin cuenta.
- https://stage-plan.com — funciones, plantillas de banda y orquesta, modelo gratis + pago.
- https://stageplottr.com — funciones, plantillas por género, precios.
- https://stagemap.riverun.app — planeador de mezclas de monitor, precios, plan Venue.
- https://saveyourband.com/crea-tu-rider/ — generador en español con IA, secciones, link único.
- https://stageplotguru.com — funciones, precio de pago único.
- https://apps.apple.com/us/app/stageplot-guru/id843432883 — calificación 2.5/5, quejas de reseñas, "Guardar como" y "Hacer copia".
- https://apps.apple.com/us/app/livetechpack-stage-plot/id6780525066 — precio, idiomas (incluye español), preflight, formatos de exportación.
- https://www.producthunt.com/products/livetechpack — "bandas de iglesia" en la descripción, poca tracción.
- https://stageplotpro.macupdate.com/ — precio, versión y reseñas de Stage Plot Pro (fuente de terceros).
- https://instalia.eu/aplicaciones_para_hacer_un_buen_rider_tecnico_por_producciones_el_sotano_9227/ — artículo español de 2016: Stage Plot Pro, Musicotec (errores del input list automático), StagePlot Guru.
- https://www.bandhelper.com — módulo de stage plots, archivo para reutilizar, subs.
- https://www.bandhelper.com/tutorials/building_stage_plots.html — varios plots por tipo de show, copiar y pegar, "dibujar entradas, no instrumentos".
- https://apps.apple.com/us/app/bandhelper/id552012927 — precios por plan, idiomas (incluye español), reseñas.
- https://help.planningcenter.com/en/139419-create-stage-layouts.html — stage layouts: plantillas compartidas, layout por plan, personas programadas como etiquetas, PDF.
- https://www.planningcenter.com/blog/2021/01/the-new-stage-layout-editor — editor de layout, equipos visibles, objetos.
- https://churchproduction.com/magazine/simplify-your-workweek-with-these-six-planning-center-tips-f — uso real: layout por plan cuando el escenario cambia cada semana.
- https://www.eventric.com/master-tour — funciones de Master Tour, prueba de 14 días, plataformas.
- https://www.daysheets.com — funciones de Daysheets (gira y viajes, sin rider).
- https://www.hypebot.com/how-to-create-a-tech-rider-and-stage-plot-use-this-free-tool.md — menciona el Free Tech Rider Creator de Major Labl (julio 2025).
- https://www.majorlabl.com/free-tech-rider-creator — página oficial con pocos detalles.
- https://www.prosoundweb.com/hitting-a-chord-reader-responses-regarding-stage-plots-input-lists/ — quejas de ingenieros: documentos viejos, lineups que cambian, plot e input list que se contradicen, perspectiva del público.
- https://wifitalents.com/best/stage-plot-software/ — lista de herramientas y URLs oficiales (ranking comercial, usado solo para descubrir herramientas).
