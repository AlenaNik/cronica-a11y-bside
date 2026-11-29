# ACCESSIBILITY.md — La Crónica Diaria

> [!TIP]
> **Cómo usar este archivo**
>
> 1. **En cada clase**, céntrate en la auditoría y en las correcciones del checkpoint que toque.
>    Apunta aquí lo que encuentres y lo que corrijas en la tabla de ese checkpoint.
> 2. **Al final del bloque** (opcional), completa las secciones finales: limitaciones, cómo informar
>    de barreras y reflexión. Así tendrás un `ACCESSIBILITY.md` real para tu portfolio.
>
> No hace falta rellenarlo todo. Borra lo que no uses y busca `{{` para encontrar los campos pendientes.
> Si quieres ver ejemplos más completos, consulta el proyecto
> [ACCESSIBILITY.md](https://mgifford.github.io/ACCESSIBILITY.md/) de Mike Gifford, en el que se inspira esta plantilla.

## Datos del proyecto

| Campo | Valor |
|---|---|
| Proyecto | La Crónica Diaria (proyecto de prácticas) |
| Autor/a de la auditoría | Marta Gurrea Hernández |
| Objetivo | WCAG 2.2, nivel AA |
| Páginas auditadas | Portada (`#/`), Artículo (`#/articulo/...`), Contacto (`#/contacto`) |
| Herramientas | WAVE, axe, HeadingsMap, Web Developer, VisBug, lector de pantalla, Chrome DevTools y Claude (propuestas, revisadas a mano) |
| Última revisión | 2026-11-29 |

## Uso de la IA y verificación manual

Las propuestas de Claude (textos alternativos, colores, criterios, código y redacción) se han revisado con herramientas manuales antes de aplicarse: teclado, zoom, lector de pantalla, WAVE, axe, HeadingsMap y la comprobación de contraste. Ninguna propuesta se ha dado por buena solo porque la herramienta automática no marcara errores.

Algunas decisiones han salido de la persona auditora y no de la IA. Se indican en la fila correspondiente como «autoría propia» (textos alternativos, colores y decisiones de tamaño que ha detectado la persona y ha pedido corregir).

## Nuestro compromiso

Queremos que cualquier persona pueda leer las noticias y contactar con la redacción, use teclado, lector de pantalla, zoom o el dispositivo que use. Tratamos la accesibilidad como parte del diseño, no como un añadido, y dejamos constancia de lo que corregimos y de lo que queda pendiente.

---

## Registro de auditoría por checkpoint

En cada tabla, usa una fila por barrera:

- **Gravedad:** Crítica (impide completar una tarea), Alta, Media o Baja.
- **Estado:** Pendiente, Corregida o Descartada (explica por qué).

En el apartado **IA vs. criterio** apunta qué propuso Claude (o Copilot), qué aceptaste y qué tuviste
que corregir o descartar. Es la parte más importante de la entrega.

### Checkpoint 1 · Color y contraste

**Qué revisar**

- Contraste de texto: 4,5:1 para el texto normal y 3:1 para el texto grande. ([1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum))
- Contraste de los elementos no textuales (bordes de los campos, iconos, foco): 3:1. ([1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast))
- Información que se transmite solo con color. ([1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color))

**Herramientas:** [Colour Contrast Checker](https://colourcontrast.cc/), [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/), VisBug y la emulación de visión de Chrome DevTools.

**Prompt de ejemplo:**
> «Evalúa el contraste entre el color de texto `#xxxxxx` y el fondo `#xxxxxx` según WCAG 2.2 AA. Dime la relación de contraste y propón la alternativa más cercana que cumpla, manteniendo el estilo de la marca.»

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado |
|---|---|---|---|---|---|---|
| 1.1 | Textos secundarios en grises claros (de `#aaa`–`#ddd`, entre 1,4:1 y 2,9:1) | `src/styles.css`, por ejemplo `.edition`, `.credit`, `.meta`, `.kicker`, `.footer-bottom` | 1.4.3 Contraste (mínimo) | Alta | Un único gris secundario `#555`: 7,46:1 sobre `#fff` y 7,14:1 sobre `#fafafa` | Corregida |
| 1.2 | Placeholders de campos demasiado claros (`#cfcfcf`, `#ddd`) | `.field::placeholder`, `.popup-input::placeholder`, `.search-box input::placeholder` | 1.4.3 Contraste (mínimo) | Media | `#707070`: 4,74:1 sobre `#fafafa`, más claro que el texto secundario | Corregida |
| 1.3 | Bordes de campos casi invisibles (`#ececec`, ≈1,2:1) | `.field`, `.fake-select`, `.fake-options`, `.search-box input`, `.popup-input`, `.fake-check` | 1.4.11 Contraste de elementos no textuales | Media | `#8a8a8a`: 3,31:1 sobre `#fafafa` | Corregida |
| 1.4 | Textos de estado en colores claros (rojo ≈2,3:1, verde 2,78:1, error ≈2,0:1) | `.ticker-label`, `.market-down`, `.live-tag`, `.market-up`, `.form-error-top` | 1.4.3 Contraste (mínimo) | Media | Rojo `#c62828` (5,62:1 sobre `#fff`; 4,94:1 sobre `#ffecec`) y verde `#2e7d32` (5,13:1) | Corregida |
| 1.5 | Enlaces en azul claro (`#9fbfd6`, `#a3c4dc`, ≈1,7–1,9:1) | `.read-more`, `.share-btn.text`, `.check-row a` | 1.4.3 Contraste (mínimo) | Media | `#2b5873`: 7,65:1 sobre `#fff` | Corregida |
| 1.6 | Texto sobre botones de color con poco contraste (blanco o azul claro sobre azul claro, ≈1,5–2,7:1) | `.search-go`, `.btn-subscribe`, `.btn-submit`, `.btn-reset`, `.popup-btn`, `.paywall-btn`, `.ad-text`, `.game-btn` | 1.4.3 Contraste (mínimo) | Alta | Azules con fondo `#2b5873` y texto `#fff` (7,65:1); amarillo y verde con texto `#121212` (de 8,7:1 a 13:1). Hover más oscuro en los azules (`#1f4257`) | Corregida |
| 1.7 | Texto sobre fotos (carrusel y bloque de juegos) sin fondo que proteja la lectura | `.carousel::before`, `.games-promo::before` | 1.4.3 Contraste (mínimo) | Alta | Degradado negro de abajo arriba, `rgba(0,0,0,0.95)` → transparente al 100 %. Depende de la foto: hay que comprobarlo a ojo | Corregida (revisar visualmente) |
| 1.8 | Tiempo del reproductor en gris oscuro sobre fondo oscuro (`#666` sobre `#222`, ≈2,5:1) | `.pc-time` | 1.4.3 Contraste (mínimo) | Baja | Texto blanco: 15,91:1 sobre `#222` | Corregida |
| 1.9 | Texto de los botones de la casilla de privacidad (blanco sobre `#9fbfd6`) | `.fake-check.on` | 1.4.11 Contraste de elementos no textuales | Baja | Fondo `#2b5873`, a la misma paleta de los botones | Corregida |
| 1.10 | Bordes de error de los campos demasiado claros (`#ff9a9a`, ≈2,3:1 sobre blanco) | `.field.invalid`, `.fake-select.invalid`, `.fake-check.invalid` | 1.4.11 Contraste de elementos no textuales | Media | Borde `#c62828`: 5,62:1 sobre `#fff`, 5,39:1 sobre `#fafafa` | Corregida |
| 1.11 | Borde del botón «Iniciar sesión» en gris claro (`#707070`), distinto del de los campos | `.btn-login` | 1.4.11 Contraste de elementos no textuales | Baja | Mismo borde que los campos (`#8a8a8a`, 3,31:1) para mantener la coherencia visual | Corregida |
| 1.12 | Leyenda del gráfico de emisiones: la previsión se distingue solo por el color | `EmissionsChart.jsx` | 1.4.1 Uso del color | Media | La barra de previsión lleva un patrón de rayas, y la leyenda también | Corregida (revisar a ojo) |
| 1.13 | Variaciones del mercado (subidas y bajadas) solo con color verde o rojo | `Home.jsx`, barra de mercados | 1.4.1 Uso del color; 1.3.3 Características sensoriales | Media | Flecha ▲ o ▼ visible, con «Sube» o «Baja» para lectores de pantalla | Corregida |
| 1.14 | Leyenda del mapa del artículo que se entiende solo por el color | `Article.jsx`, pie del mapa; texto del párrafo | 1.4.1 Uso del color; 1.3.3 Características sensoriales | Media | La leyenda tiene texto («Más afectadas», «Han reducido sus emisiones»). El párrafo ya no dice «en rojo» ni «mapa de abajo a la izquierda» | Corregida |
| 1.15 | Formulario: «los campos en rojo son obligatorios» depende del color | `Contact.jsx` | 1.4.1 Uso del color; 1.3.3 Características sensoriales | Media | «Los campos marcados con * son obligatorios», asterisco en cada campo obligatorio y `aria-required` | Corregida (limitación: el asterisco está en el placeholder, que desaparece al escribir) |
| 1.16 | Instrucción de los juegos que depende del color: «Pulsa el botón verde para jugar» | `Home.jsx`, bloque de juegos | 1.3.3 Características sensoriales; 1.4.1 Uso del color | Media | «Pulsa el botón de play para jugar.» (el botón lleva el símbolo ▶) | Corregida |

**Pendiente de este checkpoint:**
- Texto `paywall-fade`: el degradado hace el texto transparente a propósito y no se lee. Hay que decidir si se mantiene.
- Revisión manual de los degradados sobre las fotos: hecha por la persona auditora y aprobada.

**Verificación:** `npm run build` sin errores. Pendiente: volver a escanear con axe, revisar visualmente la portada y el artículo (en especial las fotos con degradado) y probar la página con zoom al 200 %.

**IA vs. criterio:** Claude propuso agrupar las incidencias por tipo de texto y calcular cada relación de contraste, en vez de corregir las 99 una a una. Se aceptó el enfoque y se aplicó por grupos. Cambios de criterio de la persona: el gris secundario pasó de `#6b6b6b` a `#555` (texto principal sin tocar); el borde de campos se aclaró de `#707070` a `#8a8a8a` para que tenga menos peso visual manteniendo 3:1; el degradado sobre las fotos se hizo más fuerte (`0.95`); y el hover más oscuro se extendió a los demás botones de color. Claude añadió estados hover (`#1f4257` y `#e0ac2e`) que no se habían pedido explícitamente y se mantuvieron tras revisarlos. Los ratios son cálculos de Claude con la fórmula de WCAG: conviene confirmarlos con una herramienta como [WebAIM](https://webaim.org/resources/contrastchecker/) antes de darlos por buenos.

### Checkpoint 2 · Encabezados y landmarks

**Qué revisar**

- Un `h1` que describa la página y una jerarquía sin saltos. ([1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships), [2.4.6](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels))
- Landmarks: `header`, `nav`, `main`, `aside` y `footer`.
- Enlace para saltar al contenido. ([2.4.1](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks))
- `<title>` de cada página e idioma (`lang`). ([2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled), [3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page))

**Herramientas:** HeadingsMap, el panel de landmarks de WAVE y el rotor de VoiceOver o la lista de elementos de NVDA.

**Prompt de ejemplo:**
> «Esta es la lista de encabezados de mi página: [pega la salida de HeadingsMap]. ¿Es una jerarquía lógica? Propón una estructura de encabezados y landmarks y explica cada decisión.»

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado |
|---|---|---|---|---|---|---|
| 2.1 | No hay forma de saltar la barra superior, la navegación ni el ticker para llegar al contenido con el teclado | `App.jsx` | 2.4.1 Evitar bloques | Alta | Enlace «Saltar al contenido» como primer elemento enfocable, que lleva al `<main id="contenido">`. Usa JavaScript para mover el foco, para no cambiar el hash de la ruta | Corregida (revisar con teclado) |
| 2.2 | En la página de artículo, Tab se saltaba «Portada» (migas de pan), «Regalar este artículo» y «Continuar» (paywall), porque eran `span` y `div` con clic. Además, los botones de compartir no tenían nombre | `Article.jsx` | 2.1.1 Teclado; 4.1.2 Nombre, función, valor; 2.4.4 Propósito de los enlaces | Alta | Migas como enlace (`<a href="#/">`). Botones reales con nombre: «Compartir artículo», «Guardar artículo», «Regalar este artículo» y «Continuar» | Corregida (revisar con teclado) |
| 2.3 | Sin h1 en ninguna página, y niveles que saltan (h3 → h5 → h1 → h4 → h2 → h6 en la portada; el título del artículo era un `div`) | `Home.jsx`, `Article.jsx`, `Contact.jsx` | 1.3.1 Información y relaciones; 2.4.6 Encabezados y etiquetas | Alta | h1 oculto en la portada («Portada de La Crónica Diaria») y título del artículo y de contacto como h1. Secciones como h2 y noticias o tarjetas como h3. El resumen del artículo pasa a párrafo | Corregida (revisar con HeadingsMap) |
| 2.4 | Faltaban los landmarks: la cabecera, la navegación, el pie, las migas y los datos de la redacción eran `div` sin función para la tecnología de apoyo | `App.jsx`, `NavBar.jsx`, `Footer.jsx`, `Article.jsx`, `Contact.jsx` | 1.3.1 Información y relaciones; 2.4.1 Evitar bloques | Media | `<header>` con la barra superior, la cabecera, la navegación y el ticker; `<nav aria-label="Secciones">`; `<main>`; `<footer>`; `<nav aria-label="Migas de pan">`; `<aside aria-label="Datos de la redacción">` | Corregida (revisar con HeadingsMap y el rotor del lector de pantalla) |

**Jerarquía de encabezados (antes → después):**

```
Portada, ANTES (HeadingsMap):
  h3  Titular principal
  h5  Noticias laterales (×3)
  h1  Lo último
  h4  Tarjetas (×6)
  h2  Fotografía
  h6  Opinión (×4)

Portada, DESPUÉS:
  h1  Portada de La Crónica Diaria (oculto visualmente)
  h2  Titular principal
  h2  Más noticias
    h3  Noticias laterales (×3)
  h2  Lo último
    h3  Tarjetas (×6)
  h2  Fotografía
  h2  Opinión
    h3  Artículos de opinión (×4)
  h2  Lo más leído
  h2  Juegos
  h2  El podcast de la mañana

Artículo, ANTES: h2 resumen, h4 «Qué dice el texto», h2 «Reacciones», título en un div (sin h1).
Artículo, DESPUÉS: h1 título, p resumen, h2 «Qué dice el texto», h2 «Reacciones».

Contacto, ANTES: sin encabezados.
Contacto, DESPUÉS: h1 «Contacta con la redacción», h2 «Nuestra redacción».
```

**IA vs. criterio:** Claude propuso una estructura de encabezados y landmarks a partir de la lista de HeadingsMap. Yo he usado mi criterio para decidir la jerarquía (un h1 por página, secciones como h2 y titulares como h3) y para unificar los estilos de texto de cada nivel. He modificado la lista de HeadingsMap con ayuda de Claude y he revisado cada cambio a mano en la página.

### Checkpoint 3 · Contenido

**Qué revisar**

- Lenguaje claro: frases cortas, sin jerga y con la idea principal primero.
- Instrucciones que dependen de la posición, la forma o el color («a la derecha», «el botón verde»). ([1.3.3](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics))
- Texto truncado que oculta información importante.
- Enlaces que se entienden por sí mismos (nada de «Leer más» o «aquí» sin contexto). ([2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context))

**Prompt de ejemplo:**
> «Reescribe este párrafo con lenguaje claro para un público general, sin perder información: [texto]. Explícame qué has cambiado y por qué.»

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado |
|---|---|---|---|---|---|---|
| 3.1 | Enlace «haz clic aquí» en el pie, sin información sobre su destino | `Footer.jsx:32` | 2.4.4 Propósito de los enlaces (en contexto) | Media | Enlace con el propósito en el propio texto: «consulta nuestras condiciones de uso» | Corregida |
| 3.2 | Iconos de redes del pie con nombre que describe el icono y no el destino («Icono de Instagram») | `Footer.jsx:26-29` | 2.4.4 Propósito de los enlaces (en contexto) | Baja | Nombre con el destino: «Instagram de La Crónica Diaria», «Correo electrónico de…», «RSS de…», «Vídeos de…» | Corregida (los iconos se asignan por orden s1–s4: comprobar) |
| 3.3 | Enlaces de la portada y del pie con `href="#"`: el enlace se entiende, pero no lleva a ninguna parte (Aviso legal, Privacidad, Cookies, Comentarios, Suscríbete, Iniciar sesión, secciones del menú) | `Footer.jsx`, `TopBar.jsx`, `Article.jsx`, `NavBar.jsx` | 2.4.4 Propósito de los enlaces (en contexto); 2.1.1 Teclado | Media | Pendiente: crear destinos reales o convertir en botones si solo ejecutan una acción | Pendiente |

**Texto original → texto reescrito:**
- «haz clic aquí» → «consulta nuestras condiciones de uso»
- «según los expertos» → «según personas especialistas»
- «los agricultores a cambiar de cultivos» → «cambiar de cultivo a quienes trabajan la tierra»
- «para toda tu familia» → «para compartir en casa»

**IA vs. criterio:** Claude propuso las reescrituras anteriores. Las he aceptado después de revisarlas: el genérico masculino y la familia se resuelven con un cambio de texto. He dejado fuera «Retratos de la España vaciada» y el DNI, porque son decisiones editoriales y de producto que sigo pendientes.

### Checkpoint 4 · Imágenes y gráficos

**Qué revisar**

- Todas las imágenes tienen `alt`. ([1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content))
- Las imágenes informativas describen lo que aportan, no solo lo que se ve.
- Las imágenes decorativas tienen `alt=""`.
- Los gráficos y mapas tienen los datos también en texto.

**Herramientas:** WAVE, la extensión Web Developer (Images → Display Alt Attributes) y un lector de pantalla.

**Prompt de ejemplo:**
> «Esta imagen aparece junto a la noticia "[titular]". Propón un borrador de texto alternativo y dime si crees que es decorativa o informativa y por qué.»

> [!IMPORTANT]
> Claude solo genera **borradores**. Tú decides qué comunica la imagen en su contexto.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado |
|---|---|---|---|---|---|---|
| 4.1 | Imágenes decorativas con alt genérico o inexistente (icono del sol, juegos, podcast, newsletter) | `Masthead.jsx:15`, `Home.jsx:98`, `Home.jsx:111` | 1.1.1 Contenido no textual | Media | `alt=""` en las imágenes cuyo significado ya está en el texto cercano | Corregida |
| 4.2 | Foto principal sin alt | `Home.jsx:31` | 1.1.1 Contenido no textual | Alta | «Tres personas caminando hacia la salida iluminada de un túnel oscuro, en blanco y negro.» | Corregida |
| 4.3 | Anuncio sin alt, con el texto de la imagen solo visible | `Home.jsx:124` | 1.1.1 Contenido no textual | Media | «Anuncio de Hoteles Brisa: escapadas junto al mar desde 49 €» | Corregida |
| 4.4 | Mapa del artículo con alt igual al nombre del archivo (`mapa.png`) | `Article.jsx:31` | 1.1.1 Contenido no textual | Alta | Describe qué representan los colores del mapa. El texto del párrafo siguiente lo amplía | Corregida |
| 4.5 | Iconos de redes en el pie sin nombre (dentro de enlaces) | `Footer.jsx:26-29` | 2.4.4 Propósito de los enlaces (en contexto) y 4.1.2 | Alta | «Icono de correo electrónico», «Icono de RSS», «Icono de Instagram», «Icono de reproducción de vídeo» | Corregida (comprobar que el orden s1–s4 coincide con cada icono) |
| 4.6 | Galería del carrusel con `alt="foto"` genérico | `Carousel.jsx:15`, `src/data/articles.js` | 1.1.1 Contenido no textual | Media | Un alt por foto, asignado por orden de aparición (ver «IA vs. criterio») | Corregida (comprobar que cada alt coincide con su foto) |

| 4.7 | Popup de la newsletter con imagen decorativa | `NewsletterPopup.jsx:18` | 1.1.1 Contenido no textual | Baja | `alt=""`: el título del popup ya explica el contenido | Corregida |
| 4.8 | Imágenes de «Más noticias», «Lo último» y avatares de opinión con alt inadecuado (generado desde la ruta, «imagen» o una descripción demasiado larga) | `Home.jsx:39`, `Home.jsx:55`, `Home.jsx:75` | 1.1.1 Contenido no textual | Media | `alt=""`: el titular o el nombre de la persona autora ya están junto a la imagen. Las imágenes son placeholders, así que sus textos no describen lo que muestran | Corregida (ver criterio abajo) |

**Criterio para las imágenes con `alt=""`:** la imagen solo puede quedar sin alt si el texto que tiene al lado ya describe lo que muestra. Si una noticia no describe su imagen, hay que escribir un `alt` específico para ella. Las imágenes de los titulares de esta web son placeholders, por eso no coinciden con el texto y el alt vacío es una solución provisional: en una web real, el texto debería describir la imagen, o la imagen necesitaría su propio alt.

| 4.9 | Mapa de la redacción sin alt y con una indicación que depende de la posición («a la derecha del mapa») | `Contact.jsx:132-133` | 1.1.1 Contenido no textual y 1.3.3 Características sensoriales | Media | Alt «Mapa de la ubicación de la redacción, en Calle Ficticia, 123, Valencia». Figura con pie de texto: «Estamos en Calle Ficticia, 123, 46001 Valencia, cerca del río. El edificio tiene la puerta azul.» (sin referencia a la posición) | Corregida |
| 4.10 | Foto de la redacción (un bosque) que no aporta información | `Contact.jsx:128` | 1.1.1 Contenido no textual | Baja | `alt=""` | Corregida |
| 4.11 | Imágenes de los artículos de «Más noticias» sin alt (alquiler, hospital, tren) | `src/data/articles.js`, `Article.jsx:23` | 1.1.1 Contenido no textual | Media | Alt por artículo: «Coche entrando en un túnel…» (alquiler), «Huella de una mano hundida en la arena…» (hospital), «Primer plano de unas espigas…» (tren). Las imágenes no coinciden con los titulares, son placeholders: el alt describe la imagen, no el titular | Corregida (revisar cuando haya fotos reales) |

**Pendiente de este checkpoint:**
- Enlace «Cómo llegar en Google Maps» (añadido con la dirección ficticia, `Calle Ficticia, 123, Valencia`): comprobar que el texto del enlace se entiende fuera de contexto y que el enlace funciona.
- Captcha: ver la fila 6.1 del checkpoint 6.
- Comparar la lista de 10 imágenes que marca axe con esta tabla. Todavía no se ha hecho.

**Verificación:** `npm run build` sin errores. Pendiente: escaneo con axe y revisión de los alt con lector de pantalla.

**IA vs. criterio:** Claude propuso un borrador de alt por cada imagen y señaló cuáles eran decorativas. La persona validó la mayoría y reescribió la foto principal con su propia descripción. Los iconos del pie y la galería se asignaron por orden (s1–s4, y las cuatro fotos en el orden del carrusel): es una suposición que hay que comprobar, porque los pies de la galería no siempre describen la foto (por ejemplo, «Retratos de la España vaciada» tiene un alt de tronco). Un alt tiene que describir lo que se ve, no lo que dice el pie.

**Anotado fuera de este checkpoint:** el texto del anuncio en la imagen («desde 49 €») no coincide con el texto de debajo («-50 %»). No es de accesibilidad, pero conviene revisarlo con quien lo publica.

### Checkpoint 5 · Interactividad

**Qué revisar**

- Foco visible en todos los elementos interactivos. ([2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible))
- Un orden de foco lógico, que siga el orden visual. ([2.4.3](https://www.w3.org/WAI/WCAG22/Understanding/focus-order))
- Botones y enlaces de verdad (`<button>`, `<a href>`), con un nombre accesible. ([4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value))
- El contenido que se mueve se puede pausar. ([2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide))

**Herramientas:** la tecla Tab, taba11y y axe.

**Prompt de ejemplo:**
> «Este componente usa un `div` con `onClick` como botón: [código]. ¿Qué problemas de accesibilidad tiene? Propón la versión con HTML nativo.»

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado |
|---|---|---|---|---|---|---|
| 5.1 | Botón de búsqueda sin nombre accesible (solo icono de lupa) | `src/components/TopBar.jsx:13` | 4.1.2 Nombre, función, valor (A) | Alta | `aria-label="Buscar"` | Corregida |
| 5.2 | Botón de reproducir sin nombre accesible (solo icono de triángulo) | `src/pages/Home.jsx:113` | 4.1.2 Nombre, función, valor (A) | Media | `aria-label="Reproducir episodio"` | Corregida |
| 5.3 | Botón de sonido sin nombre accesible (solo icono de altavoz) | `src/pages/Home.jsx:116` | 4.1.2 Nombre, función, valor (A) | Media | `aria-label="Silenciar sonido"` (nombre fijo; el botón todavía no silencia) | Corregida |
| 5.4 | Orden de tabulación roto en la portada: `tabIndex` positivos en la barra superior (3 y 1), y titulares, tarjetas, opinión, noticias laterales, menú de secciones, flechas y puntos del carrusel eran `div` o `span` con clic, invisibles para el teclado | `TopBar.jsx`, `Home.jsx`, `Carousel.jsx`, `Masthead.jsx`, `NavBar.jsx` | 2.4.3 Orden del foco; 2.1.1 Teclado; 4.1.2 Nombre, función, valor | Alta | Quitados los `tabIndex` positivos. Titulares, noticias laterales y opiniones son enlaces (`<a href="#/articulo/…">`). Menús, flechas y puntos son `<button>` con nombre. Enlace «Leer más» con el título oculto para lectores de pantalla | Corregida (revisar con teclado: orden de tabulación de la portada) |
| 5.5 | Carrusel de fotos que cambia solo cada 3,5 s sin forma de pausarlo | `src/components/Carousel.jsx` | 2.2.2 Pausar, parar, ocultar | Media | El carrusel deja de avanzar solo: la persona elige la foto con las flechas o los puntos. Se quita el botón de pausa | Corregida (revisar con teclado) |
| 5.8 | Titulares de «EN DIRECTO» que se mueven solos sin forma de pausarlos | `src/components/Ticker.jsx` | 2.2.2 Pausar, parar, ocultar | Media | Botón «Pausar los titulares» al final de la barra; detiene la animación | Corregida (revisar con teclado) |
| 5.6 | Menú de secciones (solo con ratón) de la barra de navegación, que no se abre con el teclado | `src/components/NavBar.jsx` | 2.1.1 Teclado; 1.4.13 Contenido al pasar el cursor o enfocar | Alta | Las secciones son botones con `aria-expanded` que se abren con Intro o Espacio; Esc los cierra y el foco que sale de la barra cierra el menú. El panel de cada sección va justo después de su botón, así Tab sigue el orden lógico Los enlaces del menú llevan `href="#"` hasta que existan páginas | Corregida (revisar con teclado) |
| 5.7 | El anuncio era una imagen sin enlace, así que no se podía seguir con el teclado | `src/pages/Home.jsx` (bloque `.ad-slot`) | 2.1.1 Teclado; 2.4.4 Propósito de los enlaces (en contexto) | Media | La imagen está dentro de un enlace con el texto alternativo del anuncio como nombre. Destino provisional `https://example.com`: pendiente de la URL real del anunciante | Corregida parcialmente (falta el destino real) |

**Verificación:** `npm run build` sin errores. Pendiente: volver a escanear con axe (la categoría «Los botones deben tener texto discernible» debería pasar de 3 a 0 incidencias) y comprobar los nombres con VoiceOver.

**IA vs. criterio:** Claude propuso los textos «Buscar», «Reproducir episodio» y «Silenciar/Activar sonido» según el estado. Se aceptaron los dos primeros. Para el botón de sonido se descartó el nombre que cambia con el estado, porque el control no tiene lógica de silenciar y el nombre sería engañoso; se eligió un nombre fijo. Observación sin corregir: el botón de reproducir no cambia a pausa, así que tampoco hay forma de pausar el episodio desde él (criterio 4.1.2 y comportamiento esperado).

### Checkpoint 6 · Formularios

**Qué revisar**

- Cada campo tiene una etiqueta visible y asociada (`label` + `for`/`id`). ([1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships), [3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions))
- Los campos obligatorios y los formatos se explican antes de rellenar.
- Errores en texto, junto al campo y con una indicación de cómo corregirlos. ([3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification), [3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion))
- Grupos de opciones con `fieldset` y `legend`. `autocomplete` en los datos personales. ([1.3.5](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose))
- Sin límites de tiempo, o que se puedan ampliar. ([2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable))

**Prompt de ejemplo:**
> «Revisa este formulario como si fueras una persona que usa lector de pantalla: [código]. ¿Qué escucharía en cada campo y al enviarlo con errores?»

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado |
|---|---|---|---|---|---|---|
| 6.1 | El captcha no tiene descripción accesible ni alternativa para quien no puede leer la imagen | `Contact.jsx` (bloque `.captcha`) | 1.1.1 Contenido no textual; 3.3.8 Autenticación accesible (mínimo, AA) | Alta | Descripción de la imagen con su finalidad (sin revelar el código), botón «Escuchar el código» que lo lee con la API de voz del navegador, y campo con nombre accesible («Código de la comprobación») | Corregida (revisar con lector de pantalla) |
| 6.2 | Los errores de los campos se indican solo con el borde rojo; el campo de documento tenía un `id` duplicado (`telefono`) y su etiqueta apuntaba a otro `id` | `Contact.jsx` (campos, mensajes de error) | 1.4.1 Uso del color; 3.3.1 Identificación de errores; 3.3.3 Sugerencia de error | Alta | Mensaje de error junto a cada campo con la corrección que hay que hacer. Cada campo lo enlaza con `aria-describedby` y marca `aria-invalid`. Corregido el `id` del documento a `dni` | Corregida (falta revisar con lector de pantalla y con el teclado) |
| 6.3 | Campos sin etiqueta asociada (solo placeholder), etiqueta de teléfono sin `for`, motivo y casilla fingidos con `div`, radios sin agrupar y sin etiqueta asociada, y formulario sin `<form>` ni botón de envío real | `Contact.jsx` (todo el formulario) | 1.3.1 Información y relaciones; 3.3.2 Etiquetas o instrucciones; 4.1.2 Nombre, función, valor | Alta | Etiqueta visible asociada con `htmlFor`/`id` en cada campo. Motivo como `<select>` nativo. Preferencias en `<fieldset>` con `<legend>`, y cada radio dentro de su `<label>`. Privacidad como `<input type="checkbox">` con `<label>`. Formulario en `<form>` con `<button type="submit">`. Los placeholders solo dan ejemplos (p. ej. «12345678Z») | Corregida (revisar con lector de pantalla) |
| 6.5 | El botón para cambiar el captcha (↻) era un `div` sin nombre accesible, así que no se podía usar con teclado | `Contact.jsx` (`.captcha-refresh`) | 2.1.1 Teclado; 4.1.2 Nombre, función, valor | Alta | Convertido en `<button type="button">` con `aria-label="Cambiar el código de la comprobación"`. Pendiente: el captcha es una imagen fija, así que el botón todavía no cambia el código | Corregida parcialmente (revisar con teclado) |
| 6.6 | Ventana emergente de la newsletter sin forma de cerrarla con el teclado: el «×» y «Quiero recibirla» eran `div` sin foco, no había tecla Esc y el foco podía quedar detrás del diálogo | `src/components/NewsletterPopup.jsx` | 2.1.1 Teclado; 2.1.2 Sin trampas de teclado; 4.1.2 Nombre, función, valor | Alta | Botones reales («Cerrar» y «Quiero recibirla»), diálogo con `role="dialog"` y `aria-modal`, título y texto asociados, Tab que no sale del diálogo, Esc para cerrar y foco que vuelve al elemento anterior | Corregida (revisar con teclado y lector de pantalla) |
| 6.4 | Los campos, radios y botones no mostraban foco visible (la web quita el contorno con `*:focus { outline: none; }`) | `src/styles.css` | 2.4.7 Foco visible | Alta | Contorno azul `#2b5873` con `:focus-visible` en campos, radios, casilla, botones y enlaces | Corregida (revisar con teclado) |

**IA vs. criterio:** Claude propuso la estructura del formulario (etiquetas visibles, `fieldset`, `select` nativo, casilla nativa), los mensajes de error y el diálogo de la newsletter. Yo he decidido qué mensajes se muestran y el orden de los botones: «Enviar» como acción principal y «Borrar» como enlace simple, por petición mía. He comprobado la navegación con teclado; el lector de pantalla queda por probar.

### Checkpoints 7 y 8 · Layout, reflujo y navegación con teclado

**Qué revisar**

- Se puede hacer zoom. Al 200 % el texto sigue siendo legible. ([1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text))
- A 320 px de ancho no hay scroll horizontal. ([1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow))
- Objetivos táctiles de al menos 24 × 24 px. ([2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum))
- Todo se puede usar solo con el teclado y sin trampas. ([2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard), [2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap))
- Los menús, modales y pop-ups se abren y se cierran con el teclado (Esc), y el foco vuelve a su sitio.
- Nada fijo tapa el elemento que tiene el foco. ([2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum))

**Prueba manual:** aparta el ratón e intenta leer una noticia y enviar el formulario de contacto solo con Tab, Mayús+Tab, Intro, Espacio, flechas y Esc. Repite con el navegador a 320 px de ancho y con zoom al 200 %.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado |
|---|---|---|---|---|---|---|
| 7.1 | La etiqueta viewport impedía el zoom (`maximum-scale=1` y `user-scalable=no`) | `index.html` | 1.4.4 Cambio de tamaño del texto (AA) | Alta | Se quitan `maximum-scale` y `user-scalable`; queda `width=1200, initial-scale=1`. Pendiente: la web tiene un ancho mínimo de 1200 px (`min-width` en `styles.css`), así que a 320 px hay desplazamiento horizontal ([1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)) | Corregida parcialmente (revisar zoom al 200 % y a 320 px) |

**IA vs. criterio:** Claude propuso quitar el bloqueo del zoom y ampliar los controles pequeños a 24 px. Yo he revisado la navegación con teclado. Queda pendiente comprobar el zoom al 200 % y el reflujo a 320 px, porque la web tiene un ancho mínimo de 1200 px.

---

## Al final del bloque (opcional)

### Limitaciones conocidas

Barreras que quedan sin resolver, a quién afectan y si hay alguna alternativa.

| Barrera | A quién afecta | Alternativa | Prioridad |
|---|---|---|---|
| Las fotos de las noticias son imágenes de muestra: su texto alternativo no describe la foto real | Personas que usan lector de pantalla | Describir cada foto cuando existan las definitivas | Media |
| Los enlaces de navegación y del pie apuntan a `#`: se entienden, pero no llevan a ninguna página | Todas las personas | Crear las páginas o convertir en botones las acciones sin destino | Media |
| El podcast no tiene transcripción | Personas sordas o con dificultades auditivas | Publicar la transcripción del episodio | Alta |
| El campo de documento exige un DNI español | Personas sin DNI español (residentes extranjeros, menores) | Aceptar otros documentos (decisión de producto) | Alta |
| El formulario tiene un límite de 120 segundos | Personas que necesitan más tiempo para leer o escribir | Permitir ampliar el tiempo (2.2.1) | Alta |
| El captcha de audio depende de las voces que tenga instaladas el navegador | Personas con discapacidad visual sin voz en español | Ofrecer una grabación de audio o un texto de ayuda | Baja |

> Si no hay limitaciones documentadas, escribe: «No hay limitaciones documentadas. Eso no significa
> que no existan: si encuentras una barrera, avísanos».

### Cómo informar de una barrera

`{{Por ejemplo: abre un issue en este repositorio describiendo qué intentabas hacer, en qué página,
qué ocurrió y qué navegador o tecnología de apoyo usabas. No hace falta que nos cuentes si tienes
una discapacidad.}}`

### Cómo se ha probado

| Navegador | Tecnología de apoyo | Qué se probó | Fecha |
|---|---|---|---|
| Chrome (portátil) | Ninguna. Navegación solo con teclado | Portada, artículo y contacto: recorrido con Tab y Mayús + Tab, revisión con las extensiones WAVE, axe, HeadingsMap, Web Developer (sin CSS) y VisBug | 2026-11-29 |

> No afirmes que la web «cumple WCAG» por haber pasado una herramienta automática. Indica qué has
> probado tú y qué no.

### Reflexión: IA y criterio humano

- **¿Qué resolvió bien la IA?** Me ayudó a ordenar el trabajo: agrupar las 99 incidencias de contraste por tipo de texto en lugar de corregirlas una a una, calcular las relaciones de contraste de cada color y detectar patrones de código, como los `tabIndex` positivos o los `div` con clic que no se podían usar con teclado. También propuso textos alternativos y mensajes de error que luego pude ajustar.
- **¿Qué tuviste que corregir o descartar, y por qué?** Descarté el nombre del botón de sonido que cambiaba con el estado, porque el control no hacía nada y el nombre habría sido engañoso. Corregí varios textos alternativos que no describían la imagen real, y ajusté colores y tamaños con mis propios criterios. Revisé los ratios que me dio la IA con herramientas, porque algunos eran aproximados. Y en la galería, el alt de cada foto se asignó por orden, así que tuve que comprobarlo a mano.
- **¿Qué solo pudiste comprobar tú (con teclado, lector de pantalla o probando con personas)?** El orden de tabulación real de la portada, el foco visible en cada control y si el menú de navegación se entiende con el teclado. Con el filtro en blanco y negro comprobé que las leyendas se distinguen sin color. Lo que queda por comprobar con lector de pantalla y con personas que usan estas tecnologías es si los textos alternativos y los mensajes de error se entienden de verdad.
- **¿Qué harías distinto desde el primer boceto (shift left)?** Revisaría el contraste de la paleta antes de programar, definiría la jerarquía de encabezados y los landmarks en el diseño, y pediría textos alternativos para cada imagen cuando se diseñe, no al final. Y evitaría usar `div` con clic para cualquier acción desde el principio.

### Historial de cambios

| Fecha | Cambio | Checkpoint |
|---|---|---|
| 2026-11-29 | Nombres accesibles en los botones de búsqueda, reproducir y sonido (`aria-label`) | 5 |
| 2026-11-29 | Contraste: grises de texto, placeholders, bordes de campos, colores de estado, enlaces, botones, degradado sobre fotos y tiempo del reproductor | 1 |
| 2026-11-29 | Contraste: bordes de error (`#c62828`) y borde del botón «Iniciar sesión» (`#8a8a8a`). Axe reporta 15 incidencias en total, con las de contraste ya corregidas según la revisión | 1 |
| 2026-11-29 | Texto alternativo: imágenes decorativas (`alt=""`), foto principal, anuncio, mapa del artículo, iconos del pie y galería del carrusel | 4 |
| 2026-11-29 | Texto alternativo: popup de la newsletter, noticias laterales, tarjetas de «Lo último» y avatares de opinión con `alt=""` | 4 |
| 2026-11-29 | Texto alternativo: alt de la foto principal y del artículo de la cumbre, de las noticias de «Más noticias», mapa de la redacción (figura con pie) y foto de la redacción con `alt=""` | 4 |
| 2026-11-29 | Instrucciones que dependían del color: leyenda del gráfico, flechas en los mercados, leyenda del mapa, asteriscos en el formulario y texto de los juegos | 1 |
| 2026-11-29 | Contraste: texto de estado en rojo y verde, enlaces `#2b5873`, botones de color con texto `#fff` y hover, y tiempo del reproductor en blanco | 1 |
| 2026-11-29 | Formulario de contacto: mensaje de error junto a cada campo, etiquetas visibles, `fieldset` para las preferencias, `select` nativo, casilla nativa, `<form>` y botón de envío real | 6 |
| 2026-11-29 | Captcha: descripción accesible, botón de audio que lee el código y botón de refresco convertido en `<button>` | 6 |
| 2026-11-29 | Ventana de la newsletter: botones reales, diálogo con `aria-modal`, Tab que no sale del diálogo, Esc para cerrar y foco que vuelve al elemento anterior | 6 |
| 2026-11-29 | Foco visible en campos, radios, botones y enlaces (`:focus-visible`), porque la web quitaba el contorno | 6 |
| 2026-11-29 | Enlace de salto «Saltar al contenido» y `<main id="contenido">` | 2 |
| 2026-11-29 | Página de artículo: migas como enlace, botones con nombre para compartir, «Regalar» y «Continuar» | 2 |
| 2026-11-29 | Portada: quitados los `tabIndex` positivos; titulares, noticias laterales, opiniones y el logotipo son enlaces; menús, flechas y puntos son botones | 5 |
| 2026-11-29 | Carrusel sin avance automático; pausa de los titulares «EN DIRECTO»; menú de navegación con teclado y panel junto a su botón | 5 |
| 2026-11-29 | Imagen del anuncio convertida en enlace (destino provisional) | 5 |
| 2026-11-29 | Jerarquía de encabezados: h1 en todas las páginas, secciones como h2 y titulares como h3 | 2 |
| 2026-11-29 | Enlaces del pie con texto claro («consulta nuestras condiciones de uso») y nombres de redes con destino; botones de compartir del artículo con texto visible junto al icono | 3 |
| 2026-11-29 | Escala de estilos de encabezados (h1 36 px, h2 13 px en mayúsculas, h3 16 px serif) y botones del formulario: Enviar como acción principal a la derecha y Borrar como secundario | 6 |
| 2026-11-29 | Botones del formulario alineados a la izquierda: «Enviar» y, a continuación, «Borrar» como enlace simple | 6 |
| 2026-11-29 | Botones de compartir, guardar y regalar del artículo como botones terciarios: icono y texto, sin borde y con fondo al pasar el ratón | 2 |
| 2026-11-29 | Enlaces dentro de texto (política de privacidad y pie) subrayados; movimiento del ticker y del punto en directo desactivado con `prefers-reduced-motion`. Según la persona auditora, axe no muestra incidencias | 1 |
| 2026-11-29 | Iconos de redes del pie sin opacidad (contraste 1.4.11) y aviso de «se abre en una pestaña nueva» en su nombre accesible | 3 |
| 2026-11-29 | Idioma de la página corregido (`lang="es"`) y título de la pestaña («La Crónica Diaria» en lugar de «Home») | 2 |
| 2026-11-29 | Controles pequeños con área de pulsación de 24 × 24 px (2.5.8): puntos del carrusel, botón de silencio del podcast, botón del captcha, iconos de la barra superior y del pie | 2 |
| 2026-11-29 | Enlaces del pie con área de pulsación de 24 px de alto (2.5.8) y subrayados para indicar que son enlaces (1.4.1) | 2 |
| 2026-11-29 | Banner de cookies con botones reales («Rechazar», «Aceptar y continuar») y enlace con texto claro; selector de edición sin cursor de mano; botón de adjuntar falso retirado del formulario | 4 |
| 2026-11-29 | Botón de cerrar el menú de secciones con área de 24 × 24 px (2.5.8) | 7 y 8 |
| 2026-11-29 | Alertas de WAVE: textos muy pequeños (8–11 px subidos a 12 px) y párrafos justificados (alineados a la izquierda, 1.4.8 AAA) | 1 |
| 2026-11-29 | Enlaces redundantes del pie: los cuatro iconos de redes apuntaban al mismo destino. Ahora cada uno tiene el suyo (correo `mailto:`, RSS, Instagram y vídeos, con destinos de ejemplo) | 3 |
| 2026-11-29 | Texto alternativo del mapa del artículo acortado: «Mapa de zonas afectadas por el aumento de la temperatura. En rojo, las más afectadas; en verde, las que han reducido sus emisiones.» | 4 |
| 2026-11-29 | Landmarks: `header`, `nav` (secciones y migas), `main`, `aside` (datos de la redacción) y `footer` | 2 |
| 2026-11-29 | Lenguaje inclusivo: «según personas especialistas» (antes «según los expertos»), titular de la sequía sin genérico masculino y «para compartir en casa» (antes «para toda tu familia») | 3 |
