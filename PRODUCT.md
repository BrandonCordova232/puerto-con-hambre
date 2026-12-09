# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Vecinos de San Antonio (Región de Valparaíso), sobre todo de Llolleo y alrededores, con el celular en la mano y hambre. Lo usan a la hora de almuerzo (en el trabajo o en la casa) y en la noche (en el sillón, en el paradero, volviendo del puerto). Quieren decidir en menos de un minuto qué pedir y a quién.

Segunda audiencia: los dueños de locales de comida de San Antonio que evalúan sumarse a la red.

## Product Purpose
Puerto con Hambre muestra en un mapa 3D de San Antonio los locales de comida asociados, qué está abierto ahora, la promo del día de cada uno y un camino directo para pedir por WhatsApp, llamar o llegar. El primer local es Saikoon Sushi (Del Canelo 382, Plaza de Llolleo); los demás pines son espacios reservados para locales que se sumarán.

Éxito: que un vecino abra el mapa, vea en segundos qué está abierto y cuál es la promo de hoy, y termine en la carta o en WhatsApp con el local.

## Positioning
- **Sin comisión por pedido.** El pedido llega directo al WhatsApp del local; nadie cobra un porcentaje de cada venta, como sí lo hacen las apps de delivery.
- **Solo San Antonio.** Es la vitrina de los locales de la zona, hecha para los vecinos de aquí: horarios, distancias y lugares conocidos de la ciudad.

## Operating Context
- El vecino arma su pedido en la página de cada local y lo envía por WhatsApp con un mensaje ya escrito; el local responde y coordina por ese chat.
- **Despacho:** cada local hace su propio delivery o retiro. Puerto con Hambre solo conecta al vecino con el local; no coordina repartidores ni recibe pagos.
- **Modelo con los locales:** los locales pagan una mensualidad fija por aparecer en el mapa y tener su página de pedidos (confirmado por el usuario el 6 de diciembre de 2026; el monto no está definido).
- El estado abierto o cerrado y la promo del día se calculan con la hora real de Chile.

## Capabilities and Constraints
- Mapa 3D de San Antonio (MapLibre con datos de OpenStreetMap y OpenFreeMap; terreno de Mapzen). La luz del mapa sigue la hora real o el modo que elija el vecino (Auto, Día, Tarde, Noche).
- Por local: horario con estado abierto/cerrado, promo del día, carta, pedido por WhatsApp, llamar, cómo llegar (la ruta a pie y en auto dibujada en el mapa con sus minutos, calculada con el servidor de rutas de OpenStreetMap de FOSSGIS, con indicaciones paso a paso en español y un recorrido en vivo que sigue tu ubicación hasta el local; y Google Maps o Waze para navegar), compartir con enlace directo (`#/?local=<id>`) y distancia desde la ubicación del vecino.
- Buscador de locales y de lugares de la ciudad (plaza, playa, puerto, paseo, cerro), sin importar las tildes. Opciones del mapa guardadas en el teléfono: mapa liviano para teléfonos lentos y nombres más grandes. El mapa se usa con teclado (ayuda al enfocarlo, / para buscar) y anuncia la ruta a los lectores de pantalla.
- Página de pedidos de Saikoon (`#/saikoon`) con carrito y mensaje de WhatsApp al +56 9 9064 7526.
- Aplicación web estática (Vite + React), pensada primero para el celular.
- **Medios de pago de Saikoon** (confirmados el 6 de diciembre de 2026): el delivery se paga solo por transferencia (el local envía los datos por WhatsApp); al retirar en el local se acepta transferencia, efectivo o tarjeta. Efectivo y tarjeta son solo en el local.
- **Despacho de Saikoon** (confirmado el 6 de diciembre de 2026): no tiene tarifa fija; el costo depende de la dirección y el local lo confirma al responder por WhatsApp.
- **Pendiente de confirmar con Saikoon:** precios de las bebidas y opciones de "Arma tu roll" (marcados CONFIRMAR en `src/data/saikoon.js`).
- **No decidido:** el monto de la mensualidad y el proceso para que un local se sume.

## Brand Commitments
- Nombre: **Puerto con Hambre**.
- Voz: portuaria, directa y cercana. Habla como un vecino de San Antonio: frases cortas y datos concretos (abre a las 12:00, está a 1,1 km, la promo cuesta $17.000), sin adornos ni promesas.
- La página de cada local conserva la marca de ese local (Saikoon usa su propio logo, colores y fotos).

## Evidence on Hand
- Saikoon Sushi: logo y fotos de productos en `public/img/saikoon/`, carta con precios en `src/data/saikoon.js`, dirección y teléfono confirmados por el usuario, horario tomado de su ficha de Google Maps (diciembre de 2026).
- **No existen todavía:** reseñas, testimonios, calificaciones, cantidad de pedidos ni otros locales confirmados. Los pines "Pronto" no tienen nombre ni ubicación real. Nada de esto debe inventarse.

## Product Principles
1. Lo de hoy primero: abierto o cerrado, la promo del día y la distancia van antes que cualquier descripción.
2. Una acción clara por local: ver la carta y pedir. Lo demás (llegar, llamar, WhatsApp, compartir) queda a un toque, sin competir.
3. El pedido es del local: el vecino habla directo con el local, sin comisión y sin intermediarios en la conversación.
4. Hecho para San Antonio: la hora, los lugares y las distancias son los de la ciudad real.
5. Nada inventado: datos reales del local o marcados como pendientes de confirmar.

## Accessibility & Inclusion
WCAG 2.1 AA. Contraste de texto de 4,5:1 o más en tema claro y oscuro, objetivos táctiles de 44 px, foco visible en todos los controles, estados que no dependen solo del color (siempre con texto), movimiento reducido respetado (los vuelos de cámara se vuelven saltos) y uso con lector de pantalla (pines con nombre, estado y promo).
