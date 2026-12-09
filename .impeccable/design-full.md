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

## Overview

**Creative North Star: "Caleta de botes pintados"**

El mapa es la caleta de San Antonio. Cada local es un bote pintado con su nombre en la tabla de proa; la promo del día cuelga del casco como la pizarra de una picada, escrita con tiza blanca dentro de un marco de madera. Quien abre la app reconoce el puerto antes de leer: mar turquesa petróleo con espuma blanca en la costa, la cabecera pintada como el costado de un bote turquesa con sus franjas, y la hoja inferior como otro casco blanco sal.

El mundo vive de la pintura esmaltada de los botes de pescadores: colores planos y saturados (rojo casco, turquesa, amarillo) sobre blanco sal, siempre contorneados en azul marino de 2 a 3 px, como se repasa un casco. La letra de rotulista (Alfa Slab One con su sombra de letrista) nombra cosas: la marca, los locales, los precios. Todo lo demás se lee en Figtree, clara y sin adornos. La densidad es de app de mapa: el mapa manda y la interfaz es una franja arriba y una hoja abajo (o un panel a la izquierda en escritorio).

El tema sigue al sol real de San Antonio: de día la caleta clara, al atardecer el Pacífico ámbar, de noche un puerto en tinta azul petróleo. Los colores de los botes no cambian con la hora; un bote es del mismo color de noche. Se rechaza el mapa gris de app de delivery con pines de gota y tarjetas blancas.

**Key Characteristics:**
- Colores esmaltados planos con contorno azul marino en todo objeto de la caleta (controles, chips, pines, hoja).
- Franjas de casco (blanca, roja, línea de flotación marina) como borde de la cabecera y del tope de la hoja.
- Letra de bote Alfa Slab One con sombra dura de letrista, solo en nombres y precios.
- La promo es siempre una pizarra verde con marco de madera y tiza.
- Un solo momento de movimiento con autor: el bote llega meciéndose y la pizarra se balancea al tocarlo.
- Tema claro u oscuro según la altura real del sol; el mapa mezcla tres paletas (día, atardecer, noche).

## Colors

Pintura de bote sobre sal: tres esmaltes saturados, un azul marino que contornea y nombra, y neutros verdosos tomados del agua baja.

### Primary
- **Rojo Casco** (casco-rojo): la acción principal ("Ver carta"), el filtro activo, el casco de cada pin, la franja roja de cabecera y hoja, el edificio de cada local en el mapa y la aguja norte de la brújula. Rellena igual de día y de noche; como texto en tema oscuro sube a Coral Noche (noche-rojo-texto). Hover con Rojo Casco Hondo.
- **Azul Marino** (marino): el contorno de todo, la tinta del tema claro, la línea de flotación, la sombra de letrista y la tabla del pin elegido. Es el color que dibuja; no es un relleno de botón.

### Secondary
- **Turquesa Casco** (casco-turquesa): el costado del bote que es la cabecera, la caseta del bote de la marca, el fondo del símbolo y el `theme-color` del navegador de día. De noche la cabecera baja a Turquesa Noche (noche-barra).
- **Mar de la Caleta** (mar): el agua del mapa de día, el mar del símbolo y el fondo de la pantalla de carga (de noche, noche-carga).

### Tertiary
- **Amarillo Bote** (amarillo): la boya bajo cada pin, el "HOY" escrito en la pizarra, el subtítulo de la promo, la barra de carga, la selección de texto, el banderín de la marca y el anillo de foco del tema oscuro.
- **Pizarra** (pizarra) y **Madera** (madera): exclusivos de la promo. La pizarra lleva un leve degradado radial (#284a3b al centro, #1a3227 a la orilla) como tiza mal borrada; el marco es madera de 4 a 5 px.
- **Verde Abierto** (verde) y **Ámbar Texto** (ambar-texto): estados "Abierto" y "Cierra pronto", siempre con su texto. Verde Noche y Amarillo Bote los reemplazan en tema oscuro.
- **Petróleo Acento** (acento): íconos de acciones secundarias, enlaces y el botón de ubicación. Noche: noche-acento.

### Neutral
- **Blanco Sal** (sal): superficie del tema claro (hoja, panel, controles, tabla del pin) y la franja blanca de los cascos.
- **Agua Baja** (superficie-baja) y **Agua Honda** (superficie-hundida): botones secundarios, acciones, estados pulsados; también la tierra del mapa de día.
- **Tinta Media** (tinta-media) y **Tinta Suave** (tinta-suave): textos secundarios y placeholders.
- **Línea** (linea) y **Asa** (asa): divisores de 1 px y el asa de la hoja.
- **Noche**: noche-superficie, -baja, -hundida, noche-linea y noche-borde (el contorno de los controles en tema oscuro, más claro que el marino para que se vea); noche-contorno es el borde de botones rellenos y la hoja.

### Named Rules
**La Regla del Bote No Destiñe.** Los colores de casco (rojo, turquesa, amarillo, sal, marino, madera, pizarra) no cambian con el tema. Lo que cambia con la hora es el agua, la tierra y las superficies de la interfaz.

**La Regla del Contorno Marino.** Todo objeto que vive en la caleta (control, chip, buscador, pin, hoja, pizarra) lleva borde azul marino de 2 a 3 px (noche-borde en tema oscuro). Un objeto sin contorno no pertenece a la caleta.

**La Regla del Rojo que Actúa.** El rojo casco relleno marca lo que se toca para avanzar: la acción principal del local y el filtro activo. No se usa como fondo decorativo de secciones.

## Typography

**Display Font:** Alfa Slab One (con Rockwell y Figtree de respaldo)
**Body Font:** Figtree Variable (con system-ui)

**Character:** Alfa Slab es la letra de un rotulista de botes: gruesa, de remates cuadrados, hecha para leerse desde el muelle. Figtree es la voz útil: redonda, clara y callada, para todo lo que se lee de cerca.

### Hierarchy
- **Letra de marca** (800, 25 px; 21 px en teléfono, 18 px bajo 360 px; 1): "Puerto con Hambre" en blanco sal con sombra de letrista marina sobre la cabecera turquesa; 34 px en la pantalla de carga.
- **Display** (800, 32 px; 28 px en teléfono; 1.05): título del panel, con `text-wrap: balance`.
- **Headline** (800, 28 px; 1.05): nombre del local en la ficha.
- **Title** (800, 22 px; 19 px bajo 360 px; 1.1): nombre del local en la fila de la hoja cerrada; 23 px en el llamado a dueños de locales.
- **Precio** (800, 29 px; 24 px en la pizarra chica, 21 px en la pizarra del pin; 1; números tabulares): precios de promo, siempre reales.
- **Nombre del pin** (800, 18 px; 1.15): en rojo casco con sombra de letrista marina de 1.5 px.
- **Body** (400, 16 px; 1.5): textos de la ficha y del panel. Los inputs van a 16 px para que el teléfono no haga zoom.
- **Label** (700, 14 px; 1): chips de filtro y botones (botones a 16 px, 700).
- **Caption** (700, 12 a 13 px): estado del pin, "Promo del martes" bajo el plato, notas y créditos.

### Named Rules
**La Regla del Rotulista.** Alfa Slab One solo nombra cosas: la marca, los locales, los títulos y los precios. Nunca va en párrafos, botones, chips ni etiquetas de interfaz.

**La Regla del Peso Fijo.** Alfa Slab se pide a 800 con `font-synthesis-weight: none`: su única cara (400) sale tal cual, sin negrita sintética, y mientras carga la letra de reemplazo también sale gruesa.

**La Regla de la Sombra de Letrista.** La sombra dura (`text-shadow: 2px 2px 0` marino en la marca y la carga; 1.5 px en los nombres de pin) es el recurso nativo de la pintura de botes y solo se aplica a letra Alfa Slab. En el pin elegido la sombra pasa a rojo casco; en el cerrado, a línea gris.

## Layout

El mapa ocupa todo; la interfaz se ordena en una grilla fija de dos filas (cabecera y cuerpo) sobre la pantalla completa (`position: fixed; inset: 0`).

- **Escritorio (900 px o más):** cabecera en tres columnas (marca, buscador de 200 a 340 px, filtros que se desplazan con borde difuminado). Cuerpo con panel izquierdo de 400 px (padding 24 px, separación 20 px, borde derecho marino de 2 px) y el mapa a la derecha. Controles del mapa arriba a la derecha, 16 px del borde.
- **Teléfono (menos de 900 px):** cabecera en dos columnas (marca y buscar), los filtros en su propia fila a sangre. El mapa llena la pantalla; la hoja inferior se monta encima a `100% - 40px` de alto y asoma lo justo para mostrar asa, fila del local y promo (la hoja mide su asomo y lo publica en `--asomo`). Los controles y los créditos del mapa se paran sobre ese asomo.
- **Cámara del teléfono:** zoom 14.8 e inclinación 56° para que el mar se vea en la primera vista; la niebla se empuja al horizonte.
- **Ritmo:** escala de 4 px (4, 8, 12, 16, 20, 24). Separación de bloques en la ficha 14 a 20 px; padding lateral de la hoja 16 px (12 px bajo 360 px).
- **Zonas seguras:** `env(safe-area-inset-*)` arriba en la cabecera y abajo en hoja, panel y asomo.
- **Toques:** todo control mide al menos 44 px; en puntero grueso los chips suben a 44 px y los botones de zoom se ocultan (se usa el gesto).

## Elevation & Depth

Sistema plano con contorno: la profundidad la da el borde marino y el apilado, no la sombra. Las sombras son suaves, teñidas de marino, y se reservan para lo que flota sobre el mapa (grupos de control, avisos, pines, la hoja). En tema oscuro las sombras pasan a negro con más opacidad.

### Shadow Vocabulary
- **Flotante** (`box-shadow: 0 2px 4px rgb(22 50 79 / .12), 0 4px 12px rgb(22 50 79 / .12)`): grupos de controles del mapa y la pizarra grande.
- **Aviso** (`box-shadow: 0 4px 10px rgb(22 50 79 / .14), 0 16px 36px rgb(22 50 79 / .22)`): avisos sobre el mapa.
- **Hoja** (`box-shadow: 0 0 0 2.5px contorno, 0 -6px 24px rgb(22 50 79 / .2)`): el contorno del casco más una sombra hacia arriba.
- **Pin** (`filter: drop-shadow(0 3px 3px rgb(22 50 79 / .3))`): el bote sobre el agua; se apaga en los locales cerrados.
- **Pizarra** (`box-shadow: 0 0 0 2px contorno, inset 0 0 0 1px rgb(0 0 0 / .3)` más la flotante): el marco de madera contorneado y una sombra interior de tiza.

### Named Rules
**La Regla del Borde Antes que la Sombra.** Un objeto se separa del fondo con su contorno marino. La sombra solo se agrega cuando el objeto flota sobre el mapa.

## Shapes

La forma viene del casco: proa redonda a la derecha, popa recta a la izquierda.

- **Tabla del pin:** `border-radius: 6px 22px 22px 6px` (popa recta, proa redonda). El casco bajo ella: `0 0 28px 6px`, con franja blanca de 5 px arriba, rojo y 4 px de línea de flotación marina abajo.
- **Controles y buscador:** 12 px. **Botones:** 14 px. **Hoja:** 22 px arriba, recta abajo. **Pizarra:** 8 px (7 px la chica, 5 px la del pin). **Chips:** píldora completa. **Logos:** círculo con borde.
- **Franjas de casco:** la cabecera termina en 14 px de franjas (5 px sal, 6 px rojo, 3 px marino); la hoja empieza con 5 px turquesa y 4 px rojo. Son las bandas del casco, no adornos.
- **Bordes:** 2 px en controles, chips, panel y fotos; 2.5 px en pin, casco, boya y hoja; 4 a 5 px de madera en la pizarra. Los "próximamente" van con borde punteado de tinta suave.

## Components

### Buttons
Esmalte rojo con contorno, firmes y planos.
- **Shape:** curva de 14 px; alto 48 px (52 px a lo ancho, 44 px el chico).
- **Primary:** rojo casco con texto blanco y borde de 2 px en contorno (marino de día). Uno solo por local: "Ver carta".
- **Hover / Active:** rojo casco hondo solo bajo `(hover: hover) and (pointer: fine)`; al presionar `scale(.97)` en 120 ms.
- **Secondary:** agua baja con borde marino y tinta marina; hover a agua honda.
- **Enlace:** petróleo acento, subrayado de 2 px (3 px en hover), mínimo 44 px de alto.

### Chips
- **Style:** píldora blanco sal, borde marino de 2 px, Figtree 700 14 px, ícono en tinta media (el de promos en rojo).
- **State:** activo en rojo casco con texto blanco y borde contorno; presión `scale(.97)`. La fila se desplaza con borde difuminado a la derecha.

### Cards / Containers
- **Panel / hoja:** blanco sal; la hoja con radio de 22 px, contorno de 2.5 px y franjas turquesa y roja arriba. No hay tarjetas dentro de tarjetas: la ficha es una columna de bloques separados por líneas de 1 px.
- **Foto del local:** 16 px de radio, borde marino, proporción 700/257; leve zoom 1.03 en hover.

### Inputs / Fields
- **Style:** buscador blanco sal de 44 px, borde marino de 2 px, radio 12 px, texto 16 px 500, cursor rojo casco.
- **Focus:** contorno de 3 px en el color de foco con 2 px de separación (marino de día, amarillo de noche, sal dentro de la cabecera).

### Navigation
- **Cabecera:** el costado de un bote turquesa con las franjas de casco abajo; marca a la izquierda (bote + letra de marca), buscador y filtros. Su color también pinta el `theme-color` (turquesa casco de día, turquesa noche de noche).
- **Controles del mapa:** grupos blanco sal de 44 px con borde marino, divisores de 1.5 px; brújula de dos triángulos (rojo casco al norte); botón "Luz" de 56 px de alto con su texto.

### Pin del local (signature)
Cada local es un bote visto de costado, de arriba abajo: la **tabla de proa** blanco sal con logo circular, nombre en Alfa Slab rojo casco y estado en texto con su punto; el **casco** rojo con franja blanca y línea de flotación; la **pizarra** que cuelga con dos cuerdas y dice "HOY" en amarillo y el precio en tiza; el **mástil** y la **boya** amarilla que marca el punto exacto. Elegido: la tabla se pinta marino, el nombre pasa a sal con sombra roja, el pin crece a 1.06 y la pizarra se mece. Cerrado: casco gris (#8a9aa3), logo en grises, pizarra desaturada; dice cuándo abre. Atenuado por filtro: 35 % de opacidad.

### Promo pizarra (signature)
Pizarra verde con marco de madera, contorno marino y tiza blanca: el plato primero en Figtree 700 (18 px; 16 px la chica), "Promo del martes" debajo como subtítulo amarillo, y el precio en Alfa Slab a la derecha. Hover: `brightness(1.12)`; presión `scale(.98)`.

### Mapa
Base de OpenFreeMap repintada en tres paletas que se mezclan según la altura del sol. Día: mar #0f7c8c, agua somera junto a la orilla, costa de espuma blanca discontinua (`line-dasharray: [2.2, 1.2]`), tierra blanco sal, autopista amarilla, muelles de madera. Casas pintadas: cerca de la mitad de las casas bajas van amarillas, turquesa o coral, elegidas por un hash de razón áurea del id de OpenStreetMap. Botes pintados fondeados junto al muelle de pescadores (capa de símbolos, desde zoom 14, bajo los textos). El edificio de cada local va en rojo casco.

### Ruta (cómo llegar)
Al tocar "Llegar", la ruta desde tu ubicación hasta el local se dibuja como una franja de casco: rojo casco con borde azul marino de día y blanco sal de noche; **a pie va segmentada** (`line-dasharray: [1.5, 1]`) y **en auto continua**. Los tramos cortos entre tu punto o el local y la calle van punteados. La cámara encuadra la ruta **mirando hacia el local desde tu punto**: la ruta sube desde abajo de la pantalla y el bote del local, que crece hacia arriba, nunca la tapa. Los minutos van en dos botones (A pie / En auto) con el tiempo en Alfa Slab; el elegido es rojo casco con texto blanco y es el que está dibujado. En el teléfono la hoja baja y los minutos quedan en la fila de abajo, con una equis para quitar la ruta. Google Maps y Waze siguen debajo para navegar. Rutas de FOSSGIS (OSRM, datos de OpenStreetMap), con su crédito y el enlace "Corregir el mapa". El modo elegido (a pie o en auto) se recuerda en el teléfono.

**Indicaciones paso a paso:** bajo los minutos, "Ver las N indicaciones" abre una lista ordenada en español ("Dobla a la izquierda por Avenida Chile", "En la rotonda, toma la segunda salida…", "Llegas a Saikoon Sushi, a tu derecha") con un ícono de giro en círculo y la distancia a la derecha. Los micro-pasos de las veredas se juntan para que cada línea sea un giro real. Tocar una indicación lleva la cámara a ese tramo mirando hacia donde se avanza y lo pinta **amarillo boya con borde marino**; el ícono del paso elegido también se pinta amarillo. "Ver toda la ruta" vuelve al encuadre completo.

### Recorrido (camino al local)
Con la ruta lista aparece **"Empezar recorrido"**: una tabla azul marino con filete blanco sal y la flecha amarilla, centrada abajo (en el teléfono, sobre la hoja; bajo 360 px dice solo "Empezar"). Al empezar, arriba aparece la **franja del recorrido**, la misma tabla marino: el próximo giro en un cuadro amarillo, la distancia en Alfa Slab amarilla y la indicación en sal; abajo, "Quedan X min, Y km" y los botones "Centrar" (si moviste el mapa) y "Terminar" (sal sobre marino). La cámara sigue tu punto mirando hacia adelante (zoom 17,2 a pie, 16,3 en auto, inclinación 55°). Si te alejas de la ruta dos veces seguidas se calcula otra desde donde estás; al llegar, la ruta se guarda y la cámara muestra el local. La pantalla no se apaga mientras dura (si el navegador lo permite). En el teléfono se ocultan + y − durante el recorrido: se acerca con los dedos.

### Lugares, opciones y escala
- **Lugares de San Antonio:** chips como los filtros (borde marino, ícono turquesa) para la plaza, la playa, el puerto, el paseo y el cerro. El buscador también encuentra lugares y no distingue tildes; Enter va al primer resultado. Al ir a un lugar, su nombre en el mapa se marca unos segundos como **boya amarilla** con borde marino, por encima de los letreros.
- **Opciones del mapa** (se guardan en el teléfono): "Mapa liviano" quita el relieve, los edificios en 3D y los botes de adorno; "Nombres más grandes" agranda 1,3 veces los textos del mapa. Son interruptores de fila completa: riel turquesa con contorno marino cuando están activos.
- **Escala:** regla con los colores de los textos sobre el mapa (marino de día, espuma de noche), abajo a la izquierda; en el teléfono, arriba a la izquierda.

### Accesibilidad del mapa
Al llegar al mapa con Tab aparece una ayuda de teclado sobre el mapa (flechas, + y −, Mayús con flechas) y un borde de foco de 3 px; la tecla **/** lleva al buscador. El resumen de la ruta, los próximos giros y la llegada se anuncian a los lectores de pantalla. Con colores forzados de Windows, los botones elegidos se marcan con contorno del sistema.

### Pantalla de carga
Fondo mar con el bote de la marca llegando meciéndose sobre una ola blanca, la marca en Alfa Slab con sombra de letrista y una barra amarilla que corre. Si el mapa no carga, ofrece salidas en botones con texto.

### Movimiento
- Interfaz: menos de 300 ms con `cubic-bezier(0.23, 1, 0.32, 1)`; presión con `:active` (`scale(.97)`, 120 ms); cambios de tema de superficie en 400 ms de color.
- La hoja usa un resorte (`damping 32, stiffness 300`).
- **El momento con autor:** al abrir el mapa cada bote llega meciéndose una vez (950 ms, `cubic-bezier(0.37, 0, 0.63, 1)`, escalonado 90 ms); al elegirlo la pizarra se balancea (850 ms). El bote de la carga hace lo mismo (1.1 s). Es la única excepción al límite de 300 ms.
- La ruta se dibuja desde tu punto hasta el local mientras vuela la cámara (1.1 s); responde a un toque, como el vuelo.
- En el recorrido la cámara sigue tu punto con transiciones de 900 ms; "Empezar recorrido" entra subiendo 10 px (280 ms) y la boya del lugar elegido crece desde 0.9 (260 ms).
- Movimiento reducido: sin entradas ni balanceo; la cámara salta sin volar (también al seguir el recorrido) y la ruta aparece entera.

## Do's and Don'ts

### Do:
- **Do** mostrar el estado siempre con texto ("Abierto hasta 23:30", "Cierra pronto", "Cerrado · abre 12:00"), con su punto de color como apoyo.
- **Do** usar precios reales con números tabulares y una sola acción principal por local, en rojo casco.
- **Do** contornear en azul marino (2 a 3 px) todo objeto nuevo que viva sobre el mapa o en la interfaz.
- **Do** escribir la promo en la pizarra: plato primero, "Promo del <día>" debajo, precio en Alfa Slab.
- **Do** usar la sombra dura de letrista solo en letra Alfa Slab, como se pintan los nombres de los botes.
- **Do** dejar el foco visible en todos los controles (3 px; marino de día, amarillo de noche).
- **Do** limitar el hover a `@media (hover: hover) and (pointer: fine)` y dar respuesta de presión con `:active`.
- **Do** mantener las animaciones de interfaz bajo 300 ms con `cubic-bezier(0.23, 1, 0.32, 1)`; el meceo del bote y de la pizarra es el único momento largo.
- **Do** respetar el movimiento reducido: sin meceo ni entradas escalonadas, la cámara salta.
- **Do** marcar en amarillo boya con borde marino lo que el vecino acaba de elegir en el mapa (el tramo de una indicación, el lugar buscado).
- **Do** que todo lo del mapa se pueda usar con teclado y se anuncie: ayuda visible al enfocarlo, / para buscar, giros y llegada en voz para lectores de pantalla.

### Don't:
- **Don't** volver al mapa gris de app de delivery con pines de gota y tarjetas blancas.
- **Don't** cambiar los colores de los botes con el tema; solo cambian el agua, la tierra y las superficies.
- **Don't** usar Alfa Slab One en párrafos, botones, chips ni etiquetas de interfaz.
- **Don't** aplicar sombras duras desplazadas a cajas, botones o tarjetas: la sombra dura es solo de la letra.
- **Don't** poner pulsos infinitos en los pines ni en la promo; el bote se mece una vez.
- **Don't** usar vidrio esmerilado sobre el mapa ni tarjetas dentro de tarjetas.
