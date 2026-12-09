---
name: Puerto con Hambre
description: Dónde pedir hoy en San Antonio, en un mapa pintado como la caleta.
colors:
  casco-rojo: "#d8342b"
  casco-rojo-hondo: "#b8261e"
  casco-turquesa: "#1aa09b"
  mar: "#0f7c8c"
  marino: "#16324f"
  sal: "#fbfaf6"
  amarillo: "#f4c02f"
  madera: "#a8774a"
  pizarra: "#1f3a2e"
  acento: "#0f6f7d"
  verde: "#167a42"
  ambar-texto: "#8a5a00"
  tinta-media: "#3d5868"
  tinta-suave: "#5a7280"
  superficie-baja: "#eef3f1"
  superficie-hundida: "#dfe9e6"
  linea: "#c6d4d1"
  asa: "#9fb3b0"
  blanco: "#ffffff"
  noche-barra: "#0c3c47"
  noche-carga: "#0a3440"
  noche-superficie: "#0f2230"
  noche-superficie-baja: "#15303f"
  noche-superficie-hundida: "#1c3b4c"
  noche-linea: "#2a4a5c"
  noche-borde: "#4f7486"
  noche-contorno: "#04121a"
  noche-tinta: "#eef5f3"
  noche-tinta-media: "#a9c0c6"
  noche-tinta-suave: "#8aa3aa"
  noche-rojo-texto: "#ff7a6b"
  noche-acento: "#6fd3cc"
  noche-verde: "#4fd08a"
typography:
  letra-marca:
    fontFamily: "Alfa Slab One, Rockwell, Figtree Variable, system-ui, sans-serif"
    fontSize: "25px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.005em"
  display:
    fontFamily: "Alfa Slab One, Rockwell, Figtree Variable, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.05
  headline:
    fontFamily: "Alfa Slab One, Rockwell, Figtree Variable, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1.05
  title:
    fontFamily: "Alfa Slab One, Rockwell, Figtree Variable, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.1
  precio:
    fontFamily: "Alfa Slab One, Rockwell, Figtree Variable, system-ui, sans-serif"
    fontSize: "29px"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  nombre-pin:
    fontFamily: "Alfa Slab One, Rockwell, Figtree Variable, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "0.01em"
  body:
    fontFamily: "Figtree Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Figtree Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1
  caption:
    fontFamily: "Figtree Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.3
rounded:
  pizarra: "8px"
  control: "12px"
  boton: "14px"
  panel: "22px"
  pildora: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.casco-rojo}"
    textColor: "{colors.blanco}"
    typography: "{typography.body}"
    rounded: "{rounded.boton}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.casco-rojo-hondo}"
  button-secondary:
    backgroundColor: "{colors.superficie-baja}"
    textColor: "{colors.marino}"
    rounded: "{rounded.boton}"
    height: "48px"
  chip-filter:
    backgroundColor: "{colors.sal}"
    textColor: "{colors.marino}"
    typography: "{typography.label}"
    rounded: "{rounded.pildora}"
    padding: "0 15px 0 13px"
    height: "40px"
  chip-filter-active:
    backgroundColor: "{colors.casco-rojo}"
    textColor: "{colors.blanco}"
  input-search:
    backgroundColor: "{colors.sal}"
    textColor: "{colors.marino}"
    rounded: "{rounded.control}"
    height: "44px"
  map-control:
    backgroundColor: "{colors.sal}"
    textColor: "{colors.marino}"
    rounded: "{rounded.control}"
    size: "44px"
  action-secondary:
    backgroundColor: "{colors.superficie-baja}"
    textColor: "{colors.marino}"
    rounded: "{rounded.control}"
    height: "64px"
  header-hull:
    backgroundColor: "{colors.casco-turquesa}"
    textColor: "{colors.sal}"
    typography: "{typography.letra-marca}"
  promo-pizarra:
    backgroundColor: "{colors.pizarra}"
    textColor: "{colors.sal}"
    rounded: "{rounded.pizarra}"
    padding: "11px 16px 12px"
  pin-tabla:
    backgroundColor: "{colors.sal}"
    textColor: "{colors.casco-rojo}"
    typography: "{typography.nombre-pin}"
    padding: "5px 17px 5px 5px"
  pin-tabla-selected:
    backgroundColor: "{colors.marino}"
    textColor: "{colors.sal}"
  sheet:
    backgroundColor: "{colors.sal}"
    textColor: "{colors.marino}"
    rounded: "{rounded.panel}"
---

# Design System: Puerto con Hambre

<!-- impeccable:design-map -->
Name: Puerto con Hambre
Colors: primary: casco-rojo #d8342b; primary: marino #16324f; secondary: casco-turquesa #1aa09b; secondary: mar #0f7c8c; tertiary: amarillo #f4c02f; tertiary: pizarra #1f3a2e + madera #a8774a (solo promo); neutral: sal #fbfaf6 (+24 more in the sidecar)
Fonts: Alfa Slab One a 800 sin negrita sintética (marca, títulos, nombres de pin, precios); Figtree Variable (body, label, caption, botones)
Spacing: xs 4px, sm 8px, md 12px, lg 16px, xl 20px, 2xl 24px
Radius: pizarra 8px, control 12px, boton 14px, panel 22px, pildora 999px; tabla del pin 6px 22px 22px 6px (popa recta, proa redonda)
North Star: "Caleta de botes pintados"
Elevation:
- Flotante: 0 2px 4px rgb(22 50 79 / .12), 0 4px 12px rgb(22 50 79 / .12)
- Aviso: 0 4px 10px rgb(22 50 79 / .14), 0 16px 36px rgb(22 50 79 / .22)
- Contorno marino de 2 a 3 px antes que sombra; la sombra solo para lo que flota sobre el mapa
Exceptions (no "arreglar"):
- La sombra dura de letrista (text-shadow 2px 2px 0 marino; 1.5px en nombres de pin) es el recurso nativo de la pintura de botes y va solo en letra Alfa Slab.
- Las franjas de casco (cabecera: sal/rojo/marino abajo; hoja: turquesa/rojo arriba) son las bandas del casco, no bordes decorativos.
- El meceo del bote al entrar (950 ms) y de la pizarra al elegir (850 ms) es el único momento sobre 300 ms.
Don't:
- Don't volver al mapa gris de app de delivery con pines de gota y tarjetas blancas.
- Don't cambiar los colores de los botes con el tema; solo cambian el agua, la tierra y las superficies.
- Don't usar Alfa Slab One en párrafos, botones, chips ni etiquetas de interfaz.
- Don't aplicar sombras duras desplazadas a cajas, botones o tarjetas: la sombra dura es solo de la letra.
- Don't poner pulsos infinitos en los pines ni en la promo; el bote se mece una vez.
- Don't usar vidrio esmerilado sobre el mapa ni tarjetas dentro de tarjetas.
Do:
- Do mostrar el estado siempre con texto ("Abierto hasta 23:30", "Cierra pronto", "Cerrado · abre 12:00").
- Do usar precios reales con números tabulares y una sola acción principal por local, en rojo casco.
- Do contornear en azul marino (2 a 3 px) todo objeto nuevo de la caleta.
- Do escribir la promo en la pizarra: plato primero, "Promo del <día>" debajo, precio en Alfa Slab.
- Do dejar el foco visible en todos los controles (3 px; marino de día, amarillo de noche).
- Do limitar el hover a `@media (hover: hover) and (pointer: fine)` y dar respuesta de presión con `:active`.
- Do mantener las animaciones de interfaz bajo 300 ms con `cubic-bezier(0.23, 1, 0.32, 1)`; la hoja usa un resorte.
- Do respetar el movimiento reducido: sin meceo ni entradas escalonadas, la cámara salta sin volar.
- Do dibujar la ruta como franja de casco (rojo con borde marino, sal de noche; segmentada a pie) y encuadrarla mirando hacia el local.
- Do marcar en amarillo boya con borde marino lo que se acaba de elegir en el mapa (el tramo de una indicación, el lugar buscado); la franja del recorrido es una tabla marino con filete sal.
- Do que el mapa se pueda usar con teclado y se anuncie: ayuda visible al enfocarlo, / para buscar, giros y llegada para lectores de pantalla.
Map: src/components/mapa/estilo.js
Full: .impeccable/design-full.md (read a section when you need its detail)
