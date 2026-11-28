# e-mylover — DESIGN.md

> Complemento visual de `CONTEXT.md` (sección 15). Define **cómo se ve y se siente** la app. El comportamiento y los datos viven en `CONTEXT.md`.
> Los tokens están en `theme.css` (bloque `@theme` de Tailwind v4). Las maquetas `maqueta-inicio.html` y `maqueta-estadisticas.html` son la referencia visual.

---

## 1. Concepto

**El cielo de la era Lover, en papel.** La app es sobria y silenciosa: papel claro, tinta oscura, mucho aire. El cielo (degradé celeste → rosa) aparece en **un solo lugar: la carta**. Cuando ella la abre, el papel se vuelve cielo. Todo lo demás es plano y tranquilo para que ese momento destaque.

**Elemento memorable:** la carta (papel que se vuelve cielo, texto serif que se escribe, pétalos al final).

### Principios

1. **Un solo foco por pantalla.** Si hay dos cosas compitiendo, se quita una.
2. **La audacia vive en la carta.** El resto no lleva degradés, sombras grises, vidrio ni decoración.
3. **El trazo del sticker es el lenguaje.** Contorno de tinta de 2 px y relleno plano; solo en el botón principal y el corazón. No se pone en cada tarjeta.
4. **Predecible.** Mismos patrones, mismas posiciones, mismos nombres para las mismas acciones.
5. **Nada se mueve ni suena solo.** Solo se anima lo listado en la sección 8.
6. **Frases cortas y cálidas.** Los botones dicen lo que hacen.

---

## 2. Fuentes (Google Fonts)

Cargar en `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&display=swap" rel="stylesheet">
```

| Familia | Token | Uso |
|---|---|---|
| **Atkinson Hyperlegible Next** | `font-sans` | Interfaz, cuerpo, botones, cifras, campos. Diseñada para que cada letra sea inconfundible. |
| **Newsreader** | `font-serif` | Carta, mensaje de cumpleaños, títulos de página y de sección. |

Ambas incluyen acentos y ñ. Si Atkinson Next no cargara, el `font-family` cae a Atkinson Hyperlegible y luego a la fuente del sistema.

### Escala

| Token | Tamaño / interlínea | Familia | Uso |
|---|---|---|---|
| `text-sm` | 14 / 20 | sans | Fechas, notas, contadores |
| `text-base` | 17 / 28 | sans | Cuerpo |
| `text-lg` | 20 / 30 | sans, 600 | Botones, títulos de tarjeta |
| `text-xl` | 24 / 32 | serif, 500 | Título de página y de sección |
| `text-2xl` | 30 / 38 | serif, 500 | "Feliz cumpleaños" |
| `text-3xl` | 40 / 44 | sans, 600, `tabular-nums` | Cifras del cronómetro |
| `text-letter` | 19 / 34 | serif, 400 | Texto de la carta |

Reglas:
- Nunca menos de 14 px (`text-xs` es igual a `text-sm` a propósito).
- Frase normal (sentence case). **Sin mayúsculas sostenidas** para etiquetas.
- Líneas de lectura de unos 36–40 caracteres (la carta) y máximo 60 en otros textos.
- Texto alineado a la izquierda al leer; centrado solo en momentos contemplativos (carta cerrada, título de cumpleaños, corazón, cifras).
- No resaltar una sola palabra de un título con otro color o cursiva.

---

## 3. Color

Los tokens ya están en `theme.css`. La paleta por defecto de Tailwind está desactivada: solo existen estos colores.

| Token | Hex | Uso |
|---|---|---|
| `surface` | `#FBF8FC` | Fondo de página |
| `ink` | `#2A2438` | Texto, trazo, íconos |
| `ink-soft` | `#5B5470` | Texto secundario |
| `sky` | `#BFE3F5` | Insignias, puntos del carrusel, selección |
| `sky-soft` | `#EAF5FB` | Fondo de tarjetas |
| `accent` | `#EDB5D8` | Botón principal, corazón, pétalos |
| `accent-soft` | `#FBEAF4` | Carta cerrada, opción elegida |
| `accent-ink` | `#A8386F` | Texto o enlace rosa sobre `surface` |
| `sky-ink` | `#1F6C9C` | Texto azul, foco, cifras de cuenta regresiva |
| `line` | `#E3DCEC` | Divisores decorativos |
| `line-strong` | `#8A83A0` | Bordes de campos y controles (3,4:1) |
| `error` / `error-soft` | `#B3261E` / `#FBE6E4` | Errores, vencidas |
| `success` / `success-soft` | `#26704F` / `#E4F4EC` | Éxito, respondida a tiempo |
| `disabled` / `disabled-ink` | `#ECE8EF` / `#6E6880` | Controles deshabilitados |
| `letter-sky`, `letter-mid`, `letter-rose` | `#D2EAF8`, `#F3E6F3`, `#FBE3F0` | Degradé de la carta |
| `scrim` | `rgb(42 36 56 / .4)` | Fondo detrás del menú |

### Contraste (WCAG)

| Texto sobre fondo | Ratio |
|---|---|
| `ink` sobre `surface` | 14,2:1 |
| `ink` sobre `sky` | 11,0:1 |
| `ink` sobre `accent` | 8,7:1 |
| `ink-soft` sobre `surface` | 6,8:1 |
| `accent-ink` sobre `surface` | 5,8:1 |
| `sky-ink` sobre `surface` | 5,4:1 |
| `error` sobre `surface` | 6,2:1 |
| `success` sobre `surface` | 5,7:1 |
| `disabled-ink` sobre `disabled` | 4,4:1 (los deshabilitados están exentos de AA) |

### Reglas de uso

- Sobre `sky`, `sky-soft`, `accent`, `accent-soft` y la carta, el texto es **siempre `ink`**. `accent-ink` y `sky-ink` van solo sobre `surface` (o sobre su propia insignia suave, ver estados).
- Error y éxito **siempre llevan ícono y texto**, nunca solo color.
- El degradé (`bg-letter-sky`) se usa solo en la carta.
- Sin modo oscuro en la v1.

---

## 4. Espaciado y layout

- Base de 4 px. Margen lateral de página: **20 px** (`px-gutter`). Contenido útil a 390 px: 350 px.
- Separación entre secciones: 32 px. Entre elementos de una misma sección: 16 px. Dentro de tarjetas: padding 20 px.
- Una sola columna. Sin scroll horizontal salvo el carrusel.
- Header 56 px (`h-header`) más `pt-safe`. Páginas con barra fija abajo: `pb-` suficiente (≈ 96 px) más `pb-safe`.
- Alto de pantalla con `min-h-dvh`.
- Áreas táctiles ≥ 44 px (`tap-target`); botones principales 52–56 px. Separación mínima entre controles táctiles: 8 px.
- Texto de página: `px-gutter`, título de página (`text-xl`, serif) a 24 px del header.

---

## 5. Radios

Cambian según la jerarquía; no hay un solo radio para todo.

| Token | Valor | Uso |
|---|---|---|
| `rounded-chip` | 12 | Insignias |
| `rounded-field` | 16 | Campos, opciones de regalo, pines |
| `rounded-card` | 24 | Tarjetas, imágenes del carrusel |
| `rounded-letter` | 32 | La carta |
| `rounded-sheet` | 28 | Hoja del menú (solo esquinas superiores) |
| `rounded-pill` | 9999 | Botones, controles circulares |

---

## 6. Sombras y trazo

- Sin sombras grises. Las tarjetas se separan por espacio y por un fondo celeste muy suave.
- `shadow-edge`: borde inferior de tinta de 2 px. Solo botón principal y el botón de play. Imita el grosor del sticker.
- `shadow-soft`: sombra rosada suave. Solo la carta (`rounded-letter`).
- `shadow-sheet`: solo la hoja del menú.
- Trazo de sticker: contorno `ink` de 2 px (`border-2 border-ink`), solo en botón principal, play y corazón.

---

## 7. Íconos

`lucide-react`, trazo 2 px, 24 px, color `ink`. Solo los necesarios: `Menu`, `X`, `Play`, `Pause`, `SkipBack`, `SkipForward`, `Heart`, `Clock`, `ClockAlert`, `Check`, `CircleAlert`, `Pencil`, `Trash2`, `Plus`, `Eye`, `EyeOff`. Cada ícono que actúa como botón lleva `aria-label`.

---

## 8. Movimiento

**Animaciones permitidas (todas respetan "reducir animaciones"):**

| Momento | Qué pasa | Duración |
|---|---|---|
| Efecto de escritura | La carta se escribe (la lógica está en CONTEXT) | `TYPEWRITER_MS_PER_CHAR` |
| Pétalos | Canvas, 30 s, luego se detiene | `PETAL_DURATION_MS` |
| Corazón | Crece una sola vez al entrar en pantalla | 1200 ms, `ease-soft` |
| Respuestas a un toque | Menú sube desde abajo, botón se hunde 2 px, fade-in de imagen cargada | 150–250 ms |
| PageLoader | El corazón pulsa suavemente | 1,6 s, en bucle mientras carga |

**Todo lo demás es estático.** Sin entradas escalonadas, sin efectos al pasar el dedo, sin shimmer en skeletons, sin cursor parpadeante, sin rebotes.

**Con "reducir animaciones" (`html[data-reduce-motion="true"]`):**
- Se desactivan todas las animaciones y transiciones (regla global en `theme.css`).
- La carta aparece completa de inmediato.
- Los pétalos no se muestran.
- El corazón aparece ya en su tamaño final.
- El PageLoader muestra el corazón quieto.
- **Propuesta:** el cronómetro oculta los segundos y se actualiza solo cada minuto, porque un número que cambia cada segundo es movimiento continuo.

---

## 9. Textos de interfaz (guía)

Español latino, tono cálido, frases cortas, frase normal. El mismo nombre para la misma acción en todo el flujo.

| Contexto | Texto |
|---|---|
| Abrir la carta | "Una carta para ti" · "Ábrela cuando estés lista." · botón "Abrir carta" |
| Controles de la carta | "Pausar" / "Reanudar" · "Saltar" |
| Música | "Reproducir música" |
| Regalo | "Guardar elección" · "Marcar como entregado" · "Entregado" |
| Estado de carga | "Cargando…" |
| Error | Qué pasó y qué hacer: "No pudimos cargar tus pines. Revisa tu conexión e inténtalo de nuevo." + botón "Intentar de nuevo" |
| Vacío | Una invitación: "Aún no hay pines. Cuando él agregue uno, aparecerá aquí." |
| Conflictos | Siempre "conflictos", nunca "peleas" · sección "Lo que aprendimos" |

Los errores no se disculpan ni usan lenguaje técnico.

---

## 10. Componentes

### Button

| Variante | Aspecto | Uso |
|---|---|---|
| **Principal** | Relleno `accent`, texto `ink` 18/600, borde `ink` 2 px, `shadow-edge`, `rounded-pill`, alto 52 px (56 en "Abrir carta"), padding x 28 | **Una por pantalla** |
| **Secundario** | Fondo `surface`, borde `line-strong` 1,5 px, texto `ink` 500, sin sombra | Acciones alternas (Pausar, Saltar, Ver estadísticas) |
| **Texto / enlace** | `sky-ink` subrayado, alto táctil 44 px | Acciones leves |
| **Peligro** (admin) | Fondo `surface`, borde y texto `error` | Eliminar |
| **Icono** | 44 × 44, circular, sin relleno | Menú, editar, eliminar |

Estados:
- Presionado: baja 2 px y pierde `shadow-edge` (150 ms).
- Foco: anillo `sky-ink` de 3 px con separación de 3 px.
- Deshabilitado: `disabled` / `disabled-ink`, borde `line`, sin sombra.
- Cargando: el texto cambia ("Guardando…") y lleva `aria-busy`. Sin spinner.

### Card

| Variante | Fondo | Uso |
|---|---|---|
| `soft` (por defecto) | `sky-soft` | Cronómetro, tarjetas informativas |
| `plain` | `surface` + borde `line` 1 px | Conflictos, preguntas, listas |
| `rose` | `accent-soft` | Carta cerrada, opción elegida |

`rounded-card`, padding 20 px, sin sombra. Nunca una tarjeta dentro de otra.

### Header y menú

- **Header** (excepto en `/login`): sticky, 56 px, `surface`, línea inferior `line`.
  - Izquierda: corazón de 28 px + "e-mylover" (serif, 600, 22 px).
  - Derecha: botón de menú de 44 px.
  - En móvil no se muestra el usuario aquí; vive en el menú. Con ancho de escritorio (admin), se agrega el usuario y "Cerrar sesión" a la derecha.
- **Menú** (hoja desde abajo): al tocar abre una hoja que sube (250 ms) sobre un `scrim`.
  - `rounded-sheet` arriba, `shadow-sheet`, agarrador de 4 × 36 px.
  - Filas de 56 px: Inicio, Estadísticas, Preguntas, Juego, Swiftie, Pines y Admin (solo él).
  - Fila activa: fondo `sky-soft` y barra de 4 px `accent-ink` a la izquierda, además de `aria-current`.
  - Al final, separado por una línea: interruptor **"Reducir animaciones"** (52 × 32) y "Cerrar sesión" (secundario).
  - Se cierra tocando el fondo, la X o al elegir una fila.

### PageLoader

Pantalla completa `surface`. Corazón sticker de 96 px centrado, pulsando suave (`animate-heart-pulse`), y debajo "Cargando…" en `text-sm` `ink-soft`. Se muestra solo si la carga supera 200 ms, para evitar parpadeos. `role="status"`.

### CloudImage

- Skeleton: bloque `sky-soft`, **sin shimmer**, con el `aspect-ratio` reservado y el radio de su contenedor.
- Al cargar: fade-in de 200 ms (`animate-fade-in`).
- Error: el mismo bloque con "No pudimos cargar la imagen" en `text-sm` `ink-soft`, centrado.

### Botón "Abrir carta"

Botón principal grande (56 px alto, ancho 100 %, máx. 280 px, texto 19/600), centrado dentro de la carta cerrada. Es el único botón principal de la pantalla de Inicio cerrada.

### Carrusel

- Una imagen por vez, ancho completo (350 px), `aspect-ratio` 4 / 3, `rounded-card`, separación 12 px, `scroll-snap-x`. Sin autoplay y sin vista previa de la siguiente.
- Sin texto encima ni filtros. La imagen lleva `alt` descriptivo.
- Puntos indicadores: 10 px dentro de un área táctil de 44 px. Activo en `accent-ink`; inactivos en `sky`. Se tocan para saltar.
- Orden recomendado: las dos imágenes pastel primero y la naranja-rosa del escenario al final.

### Carta

**Cerrada:** tarjeta `rose`, `rounded-letter`, padding 32 × 24, centrada. Corazón sticker de 72 px, título "Una carta para ti" (serif `text-xl`), subtítulo `ink-soft` y botón "Abrir carta".

**Leyendo y terminada (el momento audaz):**
- Papel con `bg-letter-sky`, `rounded-letter`, `shadow-soft`, padding 32 × 24.
- Título centrado: serif `text-xl`, 600, 24 px de separación del texto.
- Párrafos en serif `text-letter` (19/34), alineados a la izquierda, 20 px entre párrafos. Los párrafos terminados son estáticos; solo el actual cambia.
- Cursor: una barra fija de 2 px en `accent-ink` (sin parpadeo) al final del texto mientras se escribe.
- Firma: serif cursiva, alineada a la derecha.
- Texto siempre `ink`.
- **Barra de controles fija abajo** (solo mientras se lee): Pausar / Reanudar y Saltar, secundarios, 50 / 50, alto 52 px, fondo `surface`, línea superior `line`, `pb-safe`.
- Al terminar: la barra desaparece y aparece, si hace falta, el botón secundario "Reproducir música".

### Cumpleaños y GiftPicker

- **Título:** "Feliz cumpleaños" en serif `text-2xl`, centrado; el mensaje debajo, `text-base`, centrado.
- **Opciones:** lista vertical, cada una 56 px mínimo, `rounded-field`, borde `line-strong` 1,5 px y un círculo de radio a la izquierda.
  - Elegida: fondo `accent-soft`, borde `ink` 2 px y radio relleno de `ink`.
- **Campo de detalle** (solo si la opción lo pide): etiqueta arriba (15/600), campo de 52 px, `rounded-field`, borde `line-strong`; contador "14/120" a la derecha del texto de ayuda.
- **Aviso:** "Si cambias tu elección, el plazo de una semana se reinicia." (`text-sm`, `ink-soft`).
- **Acciones:** "Guardar elección" (principal) y "Ver estadísticas" (secundario), centradas.
- **Elección guardada:** tarjeta `soft` con "Tu elección: …" y "Te quedan 6 días 22 h". Si ya se entregó, una insignia de éxito "Entregado" con ícono de check.
- **Vista de él:** la elección en solo lectura y botón principal "Marcar como entregado".

### Pétalos

Canvas a pantalla completa, `pointer-events: none`, debajo de los controles.
- 30 pétalos en tonos `petal-1`, `petal-2` y `petal-3`; forma de gota/pétalo de 10–18 px, rotación lenta y deriva lateral suave.
- Caen de forma lenta (aprox. 20–30 s para cruzar la pantalla), con opacidad 0,9.
- Tras 30 s no nacen más y los restantes terminan de caer. Se pausan con la pestaña oculta.
- Con "reducir animaciones" no se muestran.

### GrowingHeart

- Corazón sticker plano (el mismo de `public/heart.svg`), renderizado a 192 px.
- **Escala:** `scale = 0,5 + 0,5 × progress` (progress 0–1, con tope en 1). Va de 96 a 192 px visuales.
- Contenedor de alto fijo (208 px) para que no cambie el layout al crecer.
- Etapas visuales (solo cambia el tamaño, sin decoraciones):

| Progreso | Tamaño | Texto |
|---|---|---|
| 0 – 0,33 | 96 – 128 px | "Nivel N de 121" |
| 0,33 – 0,66 | 128 – 160 px | "Nivel N de 121" |
| 0,66 – <1 | 160 – 192 px | "Nivel N de 121" |
| 1 (tope) | 192 px | "Llegó a su tamaño completo" |

- Debajo: "Falta N día(s) para que crezca" (`text-sm`, `ink-soft`); con el tope se omite.
- **Animación:** al aparecer en pantalla por primera vez crece una sola vez desde `--heart-from` (80 % de su escala final) hasta `--heart-to` en 1200 ms (`animate-heart-grow`). Sin bucle. Con "reducir animaciones" aparece en su tamaño final.

### Cronómetro y cuentas regresivas

- **Cronómetro:** tarjeta `soft` con rejilla de 3 columnas (años, meses, días / horas, minutos, segundos). Cifra 40/44 en `ink`, 600, `tabular-nums`; etiqueta `text-sm` `ink-soft` debajo. Debajo, centrado: "Llevamos N días juntos".
- **Cuentas regresivas:** filas con la etiqueta a la izquierda y el valor ("131 días") a la derecha en `sky-ink` 20 px. Separadas por línea `line`, sin tarjeta.

### Tarjeta de conflicto

- Tarjeta `plain`. Orden: fecha (`text-sm`, `ink-soft`), título (`text-lg` 600), descripción, y "Lo que aprendimos".
- "Lo que aprendimos": barra de 4 px en `sky-ink` a la izquierda, etiqueta `text-sm` 600 en `sky-ink` y el texto en `ink`. No es una tarjeta dentro de otra.
- **Resumen** arriba de la lista: dos bloques `sky-soft` ("2 en total", "40 días desde el último").
- **Admin:** al pie de la tarjeta, dos botones de ícono de 44 px (editar, eliminar). El formulario de alta es una tarjeta `soft` con campos apilados y un botón principal "Guardar conflicto".

### Tarjeta de pregunta

Tarjeta `plain`. Arriba, la insignia de estado con ícono y texto; debajo, la pregunta (`text-base`) y la cuenta regresiva o la respuesta.

| Estado | Insignia | Colores | Contenido extra |
|---|---|---|---|
| **Pendiente** | `Clock` · "Pendiente" | `sky` + `ink` | "Quedan 2 h 10 min" (`tabular-nums`). Admin: campo y botón "Responder" |
| **Respondida** | `Check` · "Respondida" | `success-soft` + `success` | Respuesta y hora |
| **Tardía** | `ClockAlert` · "Respondida tarde" | `accent-soft` + `accent-ink` | Respuesta y, si hay castigo, bloque de castigo |
| **Vencida** | `CircleAlert` · "Venció" | `error-soft` + `error` | Bloque de castigo |

- **Bloque de castigo:** el texto "Castigo: …" y una casilla de 44 px "Castigo cumplido" (solo ella la marca; él la ve solo lectura).
- **Formulario de ella:** campo de pregunta (hasta 500), fila de plazos rápidos (1, 3, 6, 12, 24 h) como botones secundarios de 44 px y un campo "Otro valor", campo de castigo opcional (hasta 200) y botón principal "Enviar pregunta".

### Reproductor de Swiftie (AudioControls)

- **Página:** "Canción N de M" (`text-sm`, `ink-soft`), título (serif `text-xl`) y la imagen de la letra en tarjeta `plain` (`rounded-card`, ancho completo, alto natural; la página hace scroll).
- **Barra fija abajo** (`surface`, línea superior `line`, `pb-safe`), dos filas:
  - **Fila 1:** anterior (48 px), **play / pausa** (64 px, circular, relleno `accent`, borde `ink` 2 px, `shadow-edge`), siguiente (48 px).
  - **Fila 2:** control de volumen de 44 px de alto. Pista de 6 px en `sky`, parte llena en `sky-ink`, tirador de 28 px en `accent` con borde `ink`. Etiqueta accesible "Volumen".
- Si el navegador rechaza el audio: botón secundario "Reproducir música" bajo el título.
- Estados: cargando (skeleton del tamaño de la imagen), error ("No pudimos cargar la canción" + "Intentar de nuevo") y vacío.
- Sin barra de progreso ni visualizador.

### Tarjeta de pin

- Imagen con `CloudImage`, `rounded-field`, respetando `width`/`height` (aspect-ratio reservado).
- Debajo: pie opcional a la izquierda (`text-base`, `ink-soft`) y botón de corazón de 44 × 44 a la derecha.
- Corazón: contorno `ink` 2 px; con like, relleno `accent`. Solo cambia de color (150 ms), sin rebote. `aria-pressed` y `aria-label` "Me gusta".
- Separación de 24 px entre pines.

### Panel admin

Sobrio y funcional, pensado para escritorio pero usable en móvil.
- Contenedor centrado de 880 px máximo. Título de página en serif; el resto en sans.
- Navegación entre secciones (Textos, Carrusel, Swiftie, Pines): enlaces horizontales de 44 px; el activo con subrayado de 2 px `accent-ink`.
- Cada bloque es una tarjeta `plain`. Formularios con etiqueta arriba, campos de 52 px, un botón principal por vista.
- **Textos:** lista de párrafos reordenable con botones de ícono (subir, bajar, quitar) y "Agregar párrafo" (secundario). Confirmación "Guardado" con insignia de éxito.
- **Carrusel:** cinco ranuras en rejilla, miniatura `rounded-field` (o vacía con `sky-soft`) y "Reemplazar" (secundario).
- **Swiftie:** filas de 56 px con título, subir/bajar y eliminar (peligro, con confirmación).
- **Pines:** cuadrícula de miniaturas con botón eliminar.
- **ImageUploader:** zona con borde discontinuo `line-strong` 2 px, `rounded-field`, vista previa, barra de progreso (6 px, `sky-ink` sobre `sky`) y errores en `error` con ícono.
- Sin degradé, sin pétalos y sin ilustraciones.

---

## 11. Uso de las ilustraciones y el corazón

- **Ilustraciones de Taylor:** solo en el carrusel de Inicio (5 ranuras). Sin texto encima, sin filtros, sin fondo de pantalla.
- **Corazón sticker (tu asset):**
  - Header: silueta rosa de 28 px.
  - PageLoader: 96 px.
  - Carta cerrada: 72 px.
  - GrowingHeart: 96–192 px.
  - Favicon / `apple-touch-icon`: versión **sin la palabra "LOVER"**, porque a tamaños pequeños no se lee.
- El PNG del sticker tiene halo blanco: conviene un SVG limpio y transparente (`public/heart.svg`).

---

## 12. Accesibilidad (resumen operativo)

- Contraste AA mínimo en todo texto (tabla de la sección 3).
- Foco visible: anillo `sky-ink` 3 px en todo control.
- Áreas táctiles ≥ 44 px.
- `aria-label` en controles de solo ícono; `aria-current` en la página activa del menú; `aria-pressed` en el corazón de pines; `aria-busy` en botones que guardan.
- Estado nunca solo por color.
- Tamaño base 17 px, interlínea ≥ 1,6, líneas cortas.
- Respetar `prefers-reduced-motion` y el interruptor propio (sección 8).

---

## 13. Decisiones tomadas donde el brief era ambiguo

| # | Decisión | Alternativa |
|---|---|---|
| 1 | Menú como hoja desde abajo (7 entradas no caben en una barra de pestañas a 390 px) | Barra inferior con "Más" |
| 2 | El corazón crece una vez al aparecer en pantalla | Crece al tocar un botón |
| 3 | Con "reducir animaciones" el cronómetro oculta los segundos | Mostrarlos siempre |
| 4 | Tipografía: Atkinson Hyperlegible Next (UI) + Newsreader (carta y títulos) | Una sola familia |
| 5 | Controles de la carta en barra fija inferior | Botones dentro de la carta |
| 6 | Estadísticas mantiene el orden de CONTEXT (cronómetro, cuentas, conflictos, corazón) | Corazón arriba como hero |
