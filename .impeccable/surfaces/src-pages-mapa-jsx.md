---
version: 1
slug: "src-pages-mapa-jsx"
primary_target: "src/pages/Mapa.jsx"
related_targets: ["src/pages/mapa.css","src/components/mapa/estilo.js","src/components/mapa/Marca.jsx"]
---

# Mapa — Puerto con Hambre

Modo: Operate. Quien entra busca dónde comer en San Antonio ahora: ver locales abiertos, la promo de hoy y llegar a la carta en dos toques. Mapa 3D (MapLibre) con cabecera de filtros, pines, panel de escritorio y hoja inferior en el teléfono. La disposición, la navegación y los controles siguen siendo los estándar; el mundo presta tipo, paleta y un gesto propio.

Restricciones: no inventar datos (horarios, promos y precios salen de src/data); el CONFIRMAR se queda como está; foco visible, hover solo con puntero fino, movimiento reducido respetado; el teléfono es el uso principal.

## Direction contract

THESIS: El mapa es la caleta de San Antonio: cada local es un bote pintado con su nombre en la tabla de proa, y la promo del día cuelga como la pizarra de una picada. Rechaza el mapa gris de app de delivery con pines de gota y tarjetas blancas.

OWN-WORLD: Mar turquesa-petróleo #0f7c8c con costa de espuma blanca discontinua; tierra blanco sal #eef3f1; cascos esmaltados rojo #d8342b, turquesa #1aa09b, amarillo #f4c02f, franja blanca #fbfaf6 y línea de flotación azul marino #16324f; bordes marinos de 2–3 px, radios de casco (proa redonda, popa recta). Promo: pizarra verde #1f3a2e con marco de madera #a8774a. Letra de bote: Alfa Slab One; UI: Figtree.

STORY: Quien abre el mapa reconoce el puerto antes de leer: el mar de la caleta, las franjas de casco en la cabecera, su local como bote con nombre. Si hay promo hoy, la pizarra "HOY $9.000" la cuenta de lejos; toca el bote, ve si está abierto y entra a "Ver carta".

FIRST VIEWPORT: Teléfono 390: cabecera turquesa con franjas blanco/rojo/marino abajo, "Puerto con Hambre" en Alfa Slab blanca con sombra marina, buscar a la derecha, chips de filtro con borde marino (activo rojo). Mapa con mar turquesa y costa blanca; el pin de Saikoon al centro como tabla de proa con su pizarra de promo colgando. Hoja inferior blanco sal con franjas de casco arriba, nombre en Alfa Slab, estado en texto y botón rojo "Ver carta" (acción principal). Escritorio: el mismo mundo con panel lateral a la izquierda.

FORM: Caleta de botes pintados, posición 1 de mi lista (IMPECCABLE'S PICK), seed:410f5762507eb5f5; fusionada a pedido del usuario con la pizarra del Letrero de picada para la promo. Gesto propio: el bote se mece una vez al aparecer y la pizarra se balancea al tocarlo.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
