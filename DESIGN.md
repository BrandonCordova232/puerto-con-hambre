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

<!-- impeccable:design-map -->
Name: Puerto con Hambre
Colors: primary: senal-azul #1e46b4; secondary: senal-rojo #d2281e; tertiary: boya-verde #167a42; neutral: tinta #13203b; primary: senal-azul-hondo #183a96; primary: noche-azul-texto #7fa2ff (+20 more in the sidecar)
Fonts: Big Shoulders Stencil Variable (wordmark, price-pin); Big Shoulders Variable (display, headline); Atkinson Hyperlegible Next Variable (body, label, caption)
Spacing: xs 4px, sm 8px, md 12px, lg 16px, xl 20px, 2xl 24px
Radius: pin 8px, control 10px, panel 14px
North Star: "Señales: la carta náutica que sigue al sol"
Elevation:
- Sombra 1: 0 1px 2px rgb(19 32 59 / .08), 0 2px 8px rgb(19 32 59 / .10)
- Sombra 2: 0 2px 6px rgb(19 32 59 / .10), 0 14px 36px rgb(19 32 59 / .20)
Don't:
- Don't imitar las apps de delivery genéricas: fondos blancos con una tarjeta tras otra y un rojo o naranjo de marca sin historia.
- Don't caer en el cliché del puerto: azul marino con naranjo, anclas y timones decorativos.
- Don't usar vidrio esmerilado sobre el mapa, brillos de neón ni degradados violeta.
- Don't usar fondos crema o arena con tipografía serif "editorial".
- Don't poner pulsos infinitos en los pines ni en la promo.
- Don't usar degradados en el texto, etiquetas en mayúsculas sobre cada sección, flechas "→" en los botones, bordes laterales de color ni tarjetas dentro de tarjetas.
Do:
- Do mostrar el estado siempre con texto ("Abierto hasta 23:30", "Cierra pronto", "Cerrado · abre 12:00").
- Do usar precios reales con números tabulares y una sola acción principal por local.
- Do dejar el foco azul visible en todos los controles (3 px de contorno).
- Do limitar el hover a `@media (hover: hover) and (pointer: fine)` y dar respuesta de presión con `:active`.
- Do mantener las animaciones de la interfaz bajo 300 ms con `cubic-bezier(0.23, 1, 0.32, 1)`; la hoja usa un resorte.
- Do respetar el movimiento reducido: la cámara salta sin volar y no hay entradas escalonadas.
Map: src/components/mapa/estilo.js
Full: .impeccable/design-full.md (read a section when you need its detail)
