---
name: Puerto con Hambre
description: Dónde pedir hoy en San Antonio, en un mapa que sigue al sol.
colors:
  senal-azul: "#1e46b4"
  senal-azul-hondo: "#183a96"
  senal-rojo: "#d2281e"
  senal-rojo-hondo: "#b52119"
  senal-amarillo: "#f2c230"
  boya-verde: "#167a42"
  ambar-texto: "#8a5a00"
  tinta: "#13203b"
  tinta-media: "#4a5872"
  tinta-suave: "#5d6a82"
  superficie: "#fbfcfe"
  superficie-baja: "#f1f4f9"
  superficie-hundida: "#e5eaf2"
  linea: "#dce2ec"
  blanco: "#ffffff"
  noche-superficie: "#101a2e"
  noche-superficie-baja: "#17233b"
  noche-superficie-hundida: "#1f2d48"
  noche-linea: "#27354f"
  noche-tinta: "#eef2f8"
  noche-tinta-media: "#a7b3c8"
  noche-tinta-suave: "#8e9ab0"
  noche-azul-texto: "#7fa2ff"
  noche-azul-relleno: "#2b55c9"
  noche-rojo-texto: "#ff6b5b"
  noche-verde: "#4fd08a"
typography:
  wordmark:
    fontFamily: "Big Shoulders Stencil Variable, Big Shoulders Variable, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  price-pin:
    fontFamily: "Big Shoulders Stencil Variable, Big Shoulders Variable, sans-serif"
    fontSize: "21px"
    fontWeight: 800
    lineHeight: 1
  display:
    fontFamily: "Big Shoulders Variable, Atkinson Hyperlegible Next Variable, sans-serif"
    fontSize: "36px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Big Shoulders Variable, Atkinson Hyperlegible Next Variable, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1
  body:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1
  caption:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  pin: "8px"
  control: "10px"
  panel: "14px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.senal-azul}"
    textColor: "{colors.blanco}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.senal-azul-hondo}"
  button-secondary:
    backgroundColor: "{colors.superficie-baja}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    height: "48px"
  promo-block:
    backgroundColor: "{colors.senal-rojo}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.panel}"
    padding: "14px 18px 14px 16px"
  promo-block-hover:
    backgroundColor: "{colors.senal-rojo-hondo}"
  chip-filter:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "40px"
  chip-filter-active:
    backgroundColor: "{colors.senal-azul}"
    textColor: "{colors.blanco}"
  chip-promo-active:
    backgroundColor: "{colors.senal-rojo}"
    textColor: "{colors.blanco}"
  input-search:
    backgroundColor: "{colors.superficie-baja}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    height: "44px"
  action-secondary:
    backgroundColor: "{colors.superficie-baja}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    height: "64px"
  map-control:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    size: "44px"
  pin-tag:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pin}"
    padding: "5px 12px 5px 5px"
  pin-tag-selected:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.superficie}"
  pin-price:
    backgroundColor: "{colors.senal-rojo}"
    textColor: "{colors.blanco}"
    typography: "{typography.price-pin}"
    height: "34px"
---

# Design System: Puerto con Hambre

## Overview

**Creative North Star: "Señales: la carta náutica que sigue al sol"**

Una carta náutica de San Antonio que cambia con la hora. La interfaz está anclada al borde (barra superior y panel lateral sólidos en el escritorio; hoja inferior en el teléfono) y el mapa ocupa el resto. Es una superficie para operar: el vecino tiene hambre y quiere decidir en menos de un minuto, así que la marca vive en detalles precisos y no en adornos.

Las formas vienen del puerto real. La marca son las banderas P, C y H del Código Internacional de Señales, izadas en ese orden. El precio de la promo cuelga de cada pin como una bandera roja de cola de golondrina. El logotipo y los precios de los pines usan una condensada en esténcil, como las marcas de los contenedores. El verde de las boyas laterales significa "abierto" y el amarillo de las marcas especiales, "cierra pronto".

El tema lo decide la altura real del sol en San Antonio: claro de día y oscuro de noche, o el modo que elija el vecino (Auto, Día, Tarde, Noche). El mapa tiene paletas propias para día, atardecer y noche en `src/components/mapa/estilo.js`.

**Key Characteristics:**
- Superficies neutras teñidas hacia el azul; el color fuerte solo en acciones y estados.
- Tipografía condensada para nombres y precios; una tipografía de alta legibilidad para todo lo demás.
- Estados siempre con texto, nunca solo con color.
- Interfaz sólida y anclada al borde: sin vidrio esmerilado sobre el mapa.

## Colors

Estrategia contenida: neutros fríos de carta náutica y los cuatro colores de las señales reservados para acciones y estados.

### Primary
- **Azul Señal** (#1e46b4): acción principal ("Ver carta y pedir"), filtro activo, foco, íconos de acciones secundarias y tu ubicación. De noche, #7fa2ff como texto y #2b55c9 como relleno.
- **Azul Señal Hondo** (#183a96): hover del botón principal.

### Secondary
- **Rojo Señal** (#d2281e): lo de hoy. Bloque de la promo del día, bandera de precio en los pines, filtro "Promos de hoy" activo y el edificio y el resplandor de cada local en el mapa. De noche, #ff6b5b como texto; el relleno no cambia.
- **Rojo Señal Hondo** (#b52119): hover del bloque de promo.

### Tertiary
- **Verde Boya** (#167a42): estado "Abierto". De noche, #4fd08a.
- **Amarillo Señal** (#f2c230): punto de "Cierra pronto" y la bandera de la marca. Nunca como texto sobre fondo claro; para el texto de "Cierra pronto" se usa **Ámbar Texto** (#8a5a00), que de noche pasa a #f2c230.

### Neutral
- **Tinta** (#13203b): texto principal; fondo del pin seleccionado y de los avisos. De noche, #eef2f8.
- **Tinta Media** (#4a5872): texto secundario (7:1). De noche, #a7b3c8.
- **Tinta Suave** (#5d6a82): placeholders, bordes punteados de los pines "Pronto", brújula sur. De noche, #8e9ab0.
- **Superficie** (#fbfcfe): barra, panel, hoja, controles y etiquetas de pines. De noche, #101a2e.
- **Superficie Baja** (#f1f4f9): buscador, acciones secundarias, filas seleccionadas. De noche, #17233b.
- **Superficie Hundida** (#e5eaf2): estado presionado y acción abierta. De noche, #1f2d48.
- **Línea** (#dce2ec): divisores y bordes. De noche, #27354f.

### Named Rules
**La regla de las señales.** Azul, rojo, verde y amarillo nunca son decoración: cada uno significa algo (actuar, hoy, abierto, cierra pronto). Una pantalla sin acción ni estado no lleva color fuerte.

**La regla del rojo de hoy.** El rojo es exclusivo de lo que vale hoy: la promo del día y el local en el mapa. No se usa para errores ni para alertas genéricas.

## Typography

**Display Font:** Big Shoulders (variable, condensada), con Atkinson Hyperlegible Next de respaldo
**Body Font:** Atkinson Hyperlegible Next (variable), con system-ui de respaldo
**Label/Mono Font:** Big Shoulders Stencil (variable), solo logotipo y precio de los pines

**Character:** Big Shoulders fue diseñada para Chicago, otra ciudad portuaria e industrial; su versión esténcil recuerda las marcas de los contenedores. Atkinson Hyperlegible está hecha para leerse bien a cualquier tamaño y con baja visión.

### Hierarchy
- **Wordmark** (Stencil 800, 22 px, 1; mayúsculas): logotipo "Puerto con Hambre". 20 px en el teléfono, 18 px bajo 360 px, 36 px en la pantalla de carga.
- **Display** (Big Shoulders 800, 36 px, 1): título del panel "Dónde pedir hoy". 32 px en el teléfono.
- **Headline** (Big Shoulders 800, 30 px, 1): nombre del local en su ficha; 24 px en la fila de la hoja.
- **Body** (Atkinson 400, 16 px, 1.5): resumen y datos del local; 15 px en datos secundarios.
- **Label** (Atkinson 600, 14 px, 1): filtros, botones chicos, nombres en los pines (700).
- **Caption** (Atkinson 700, 12 px): lugares del mapa, etiquetas de los controles, estado en los pines.
- **Precio** (Stencil 800): 21 px en los pines, 30 px en el bloque de promo, con números tabulares.

### Named Rules
**La regla de la escala fija.** Solo 12, 13, 14, 15, 16, 18, 22, 30 y 36 px (36 solo para el título del panel). Mayúsculas solo en el logotipo. Horarios y precios con números tabulares.

## Layout

- **Escritorio (900 px o más):** barra superior en una fila (marca, buscador de hasta 340 px, filtros con desplazamiento horizontal). Debajo, una grilla de 400 px de panel fijo a la izquierda y el mapa en el resto. Controles del mapa arriba a la derecha y avisos arriba al centro.
- **Teléfono (menos de 900 px):** barra en dos filas (marca y botón de búsqueda; filtros a todo el ancho). El buscador se despliega sobre la marca al tocarlo. El mapa ocupa todo y la hoja inferior asoma 97 px más el borde seguro, con el asa y la fila del local. Abierta, la hoja deja 40 px de mapa visibles arriba. Controles del mapa abajo a la derecha, sobre la hoja.
- **Ritmo:** separaciones de 8, 12, 16, 20 y 24 px. Panel con 24 px de margen y 20 px entre bloques; hoja con 16 px de margen (12 px bajo 360 px).
- **Bordes seguros:** la barra suma `env(safe-area-inset-top)` y la hoja `env(safe-area-inset-bottom)`.

## Elevation & Depth

Híbrido sobrio: las superficies ancladas al borde (barra, panel) son planas y se separan con una línea; lo que flota sobre el mapa lleva sombra teñida con la tinta.

### Shadow Vocabulary
- **Sombra 1** (`box-shadow: 0 1px 2px rgb(19 32 59 / .08), 0 2px 8px rgb(19 32 59 / .10)`): controles del mapa, filtros y etiquetas de pines. De noche, `0 1px 2px rgb(0 0 0 / .30), 0 2px 8px rgb(0 0 0 / .32)`.
- **Sombra 2** (`box-shadow: 0 2px 6px rgb(19 32 59 / .10), 0 14px 36px rgb(19 32 59 / .20)`): hoja inferior, pin seleccionado y avisos. De noche, `0 2px 6px rgb(0 0 0 / .30), 0 14px 36px rgb(0 0 0 / .45)`.

### Named Rules
**La regla sin vidrio.** Nada flota con desenfoque ni transparencia sobre el mapa: todo lo que se apoya en él es sólido.

## Shapes

- **Radios:** pines 8 px; controles (botones, campos, filtros, acciones) 10 px; paneles, hoja, fotos y bloque de promo 14 px. No hay píldoras.
- **Bandera de precio:** cola de golondrina con `clip-path: polygon(0 0, 100% 0, calc(100% - 9px) 50%, 100% 100%, 0 100%)`, metida 6 px bajo la etiqueta del pin.
- **Pines "Pronto":** cuadro de 34 px con borde punteado de 1,5 px.
- **Brújula:** dos triángulos de CSS, norte rojo y sur en tinta suave.

## Components

### Buttons
- **Shape:** 10 px de radio.
- **Primary:** fondo azul señal, texto blanco 700 de 16 a 17 px, 52 px de alto a todo el ancho en la ficha ("Ver carta y pedir"); 44 px en la fila de la hoja ("Ver carta"). Sin flechas en el texto. Uno solo visible por local: con la hoja abierta se oculta el de la fila.
- **Hover / Focus:** azul hondo al pasar el mouse (solo con mouse); presión `scale(.97)` en 120 ms; foco con contorno de 3 px en azul.
- **Secondary:** superficie baja con borde de línea ("Ver todos los locales").
- **Icon button:** 44 × 44 px, borde de línea, ícono azul.

### Chips
- **Style:** filtros de 40 px de alto (44 px con pantalla táctil), superficie con borde de línea, ícono del rubro en tinta media.
- **State:** activo en azul señal con texto blanco; "Promos de hoy" activo en rojo señal, con su banderín rojo cuando está inactivo. Semántica con `aria-pressed`.

### Cards / Containers
- **Corner Style:** 14 px en la foto del local, el bloque de promo y la hoja.
- **Background:** la ficha del local no es una tarjeta: es contenido directo del panel, sin borde ni fondo propio.
- **Shadow Strategy:** solo la hoja inferior (sombra 2).
- **Internal Padding:** 14 a 18 px en el bloque de promo.

### Inputs / Fields
- **Style:** buscador de 44 px, superficie baja, borde de línea, 16 px de texto (evita el zoom de iOS), ícono de lupa en tinta media.
- **Focus:** borde azul y un halo azul de 3 px al 28 %.

### Navigation
- **Barra superior:** marca (vuelve a la vista de la ciudad), buscador y filtros. En el teléfono, el buscador plegado en un botón de 44 px; Escape o la X lo cierran.
- **Hoja inferior:** asa de 24 px, fila del local destacado y lista desplazable. Se arrastra hacia arriba o abajo, se abre al tocar el asa y se abre sola si el foco del teclado entra en la lista.

### Pin de local
Etiqueta en superficie con el logo de 34 px, el nombre (14 px, 700) y el estado en texto (12 px con punto de color). Al lado cuelga la bandera roja con el precio de la promo. Debajo, una aguja de 2 × 14 px en el color que contrasta con el mapa y un punto rojo con anillo. Seleccionado: fondo tinta, texto en superficie y escala 1,06. Fuera del filtro: opacidad 0,35.

### Pin "Pronto"
Cuadro punteado con el ícono del rubro. El nombre aparece en una etiqueta tinta al enfocarlo, seleccionarlo o pasar el mouse.

### Controles del mapa
Grupos verticales de botones de 44 px con divisores: zoom (oculto con pantalla táctil); brújula, 2D/3D y luz (ícono más "Auto", "Día", "Tarde" o "Noche" en 12 px); ubicación y volver a la ciudad.

## Do's and Don'ts

### Do:
- **Do** mostrar el estado siempre con texto ("Abierto hasta 23:30", "Cierra pronto", "Cerrado · abre 12:00").
- **Do** usar precios reales con números tabulares y una sola acción principal por local.
- **Do** dejar el foco azul visible en todos los controles (3 px de contorno).
- **Do** limitar el hover a `@media (hover: hover) and (pointer: fine)` y dar respuesta de presión con `:active`.
- **Do** mantener las animaciones de la interfaz bajo 300 ms con `cubic-bezier(0.23, 1, 0.32, 1)`; la hoja usa un resorte.
- **Do** respetar el movimiento reducido: la cámara salta sin volar y no hay entradas escalonadas.

### Don't:
- **Don't** imitar las apps de delivery genéricas: fondos blancos con una tarjeta tras otra y un rojo o naranjo de marca sin historia.
- **Don't** caer en el cliché del puerto: azul marino con naranjo, anclas y timones decorativos.
- **Don't** usar vidrio esmerilado sobre el mapa, brillos de neón ni degradados violeta.
- **Don't** usar fondos crema o arena con tipografía serif "editorial".
- **Don't** poner pulsos infinitos en los pines ni en la promo.
- **Don't** usar degradados en el texto, etiquetas en mayúsculas sobre cada sección, flechas "→" en los botones, bordes laterales de color ni tarjetas dentro de tarjetas.
