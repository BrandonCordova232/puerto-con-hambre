// Carta de Saikoon Sushi, transcrita de los flyers entregados por el local.
// Para cambiar un precio, una foto o un producto, se edita solo este archivo.
//
// Supuestos que hay que confirmar con Saikoon (marcados con "CONFIRMAR"):
// - Precios de bebestibles (la carta no los trae): se envían como "a confirmar".
// - Opciones de "Arma tu roll" (proteínas, vegetales y envolturas disponibles).

const F = (n) => `img/saikoon/${n}.webp`; // foto real del local
const I = (n) => `img/ilus/${n}.svg`; // ilustración provisoria (reemplazable por foto)

export const local = {
  id: 'saikoon',
  nombre: 'Saikoon Sushi',
  whatsapp: '56990647526',
  telefono: '+56 9 9064 7526',
  direccion: 'Del Canelo 382, Plaza de Llolleo, San Antonio',
  logo: 'img/saikoon/logo.png',
  // Formas de pago según el tipo de entrega (confirmadas con el local el 6 de diciembre de 2026):
  // el delivery se paga solo por transferencia (el local envía los datos por WhatsApp);
  // efectivo y tarjeta se aceptan solo en el local, al retirar.
  pagos: {
    delivery: ['Transferencia'],
    retiro: ['Transferencia', 'Efectivo', 'Tarjeta'],
  },
  // Despacho: no hay tarifa fija; el costo depende de la dirección y el local lo confirma al
  // responder por WhatsApp (confirmado con el local el 6 de diciembre de 2026).
  despacho: 'El costo de despacho depende de tu dirección: Saikoon te lo confirma al responder.',
  notaPromos: 'Promociones no modificables. No válidas días feriados.',
};

// Tipos de pieza: definen el color en la barra de composición de cada tabla.
export const tiposPieza = {
  tempura: { nombre: 'Tempura', color: '#E7A23F' },
  palta: { nombre: 'En palta', color: '#8DB542' },
  sesamo: { nombre: 'En sésamo', color: '#D8C49B' },
  ciboulette: { nombre: 'En ciboulette', color: '#3E8A3A' },
  queso: { nombre: 'En queso', color: '#F2E6CC' },
  salmon: { nombre: 'En salmón', color: '#F47C4F' },
  nori: { nombre: 'En nori', color: '#2A3A2F' },
  hosomaki: { nombre: 'Hosomaki', color: '#56705C' },
  giosa: { nombre: 'Giosas', color: '#B98550' },
};

const p = (n, texto, tipo) => ({ n, texto, tipo });

// Cómo se dibuja una pieza de un roll especial: su cobertura, el relleno (el primero va al centro) y lo que
// lleva encima ('ceviche', 'salsa' acevichada, 'ciboulette'). Sale de la descripción de la carta.
const dibujo = (tipo, texto, ...encima) => ({ n: 1, tipo, texto, encima });

// Extras que se pueden sumar a tablas y rolls (de la sección Agregados de la carta).
const extrasSushi = {
  id: 'extras',
  titulo: 'Agrega a tu pedido',
  tipo: 'extras',
  valores: [
    { id: 'wasabi', nombre: 'Wasabi', precio: 500 },
    { id: 'jengibre', nombre: 'Jengibre', precio: 500 },
    { id: 'acevichada', nombre: 'Salsa acevichada', precio: 1000 },
  ],
};

const extrasHandroll = {
  id: 'extras',
  titulo: 'Agregados handroll',
  tipo: 'extras',
  valores: [
    { id: 'palta', nombre: 'Palta', precio: 500 },
    { id: 'cebolla', nombre: 'Cebolla morada', precio: 500 },
    { id: 'pimenton', nombre: 'Pimentón rojo', precio: 500 },
  ],
};

const rellenosHandrollPromo = [
  { id: 'pollo', nombre: 'Pollo' },
  { id: 'champinon', nombre: 'Champiñón' },
  { id: 'kanikama', nombre: 'Kanikama' },
  { id: 'palmito', nombre: 'Palmito' },
];

const proteinasBurger = [
  { id: 'pollo', nombre: 'Pollo', precio: 0 },
  { id: 'camaron', nombre: 'Camarón', precio: 0 },
  { id: 'salmon', nombre: 'Salmón', precio: 0 },
  { id: 'palmito', nombre: 'Palmito', precio: 0 },
  { id: 'kanikama', nombre: 'Kanikama', precio: 0 },
];

// ---------- Promos por día (0 = domingo ... 6 = sábado) ----------
export const promos = [
  {
    id: 'promo-lunes', dia: 1, nombre: 'Sushi Burger + papas + bebida 220cc', corto: 'Sushi Burger + papas',
    precio: 7000, img: F('promo-lunes'),
    opciones: [{ id: 'proteina', titulo: 'Proteína del Sushi Burger', tipo: 'uno', requerido: true, valores: proteinasBurger }],
  },
  {
    id: 'promo-martes', dia: 2, nombre: '3 Handrolls', corto: '3 Handrolls',
    descripcion: 'Elige tres: pollo, champiñón, kanikama o palmito.',
    precio: 9000, img: F('handroll'),
    opciones: [{ id: 'handrolls', titulo: 'Elige tus 3 handrolls', tipo: 'reparto', total: 3, valores: rellenosHandrollPromo }],
  },
  {
    id: 'promo-miercoles', dia: 3, nombre: '2 Handrolls', corto: '2 Handrolls',
    descripcion: 'Elige dos: pollo, champiñón, kanikama o palmito.',
    precio: 6000, img: F('handroll'),
    opciones: [{ id: 'handrolls', titulo: 'Elige tus 2 handrolls', tipo: 'reparto', total: 2, valores: rellenosHandrollPromo }],
  },
  {
    id: 'promo-jueves', dia: 4, nombre: '70 piezas mixtas', corto: '70 piezas mixtas', piezas: 70,
    precio: 18000, img: F('tabla-mixta'),
    composicion: [p(20, 'Pollo tempura', 'tempura'), p(10, 'Kanikama tempura', 'tempura'), p(20, 'Hosomaki de palta', 'hosomaki'), p(10, 'Kanikama envuelto en ciboulette', 'ciboulette'), p(10, 'Pollo envuelto en sésamo', 'sesamo')],
  },
  {
    id: 'promo-viernes', dia: 5, nombre: '30 piezas tempura + 2 bebidas individuales', corto: '30 piezas tempura + 2 bebidas', piezas: 30,
    precio: 12000, img: F('tabla-tempura'), notaSugerida: 'Sabor de las bebidas',
    composicion: [p(10, 'Pollo tempura', 'tempura'), p(10, 'Camarón tempura', 'tempura'), p(10, 'Kanikama tempura', 'tempura')],
  },
  {
    id: 'promo-sabado', dia: 6, nombre: '50 piezas mixtas + bebida grande', corto: '50 piezas + bebida grande', piezas: 50,
    precio: 17000, img: F('rolls'), notaSugerida: 'Sabor de la bebida',
    composicion: [p(20, 'Pollo tempura', 'tempura'), p(10, 'Kanikama envuelto en ciboulette', 'ciboulette'), p(10, 'Champiñón envuelto en sésamo', 'sesamo'), p(10, 'Hosomaki de palta', 'hosomaki')],
  },
  {
    id: 'promo-domingo', dia: 0, nombre: '80 piezas mixtas', corto: '80 piezas mixtas', piezas: 80,
    precio: 21000, img: F('tabla-mixta'),
    composicion: [p(20, 'Pollo tempura', 'tempura'), p(10, 'Champiñón tempura', 'tempura'), p(10, 'Camarón en palta', 'palta'), p(20, 'Hosomaki de palta', 'hosomaki'), p(10, 'Kanikama envuelto en ciboulette', 'ciboulette'), p(10, 'Pollo envuelto en sésamo', 'sesamo')],
  },
].map((x) => ({ ...x, esPromo: true }));

// ---------- Carta ----------
// La carta se muestra en tres grupos (pestañas). Cada categoría pertenece a un grupo; las que
// tienen "sub" se muestran como subsección de la categoría anterior, sin pestaña propia.
// Fotos: "encuadre" es qué parte se ve al recortarla (horizontal vertical); "fotoVertical" la muestra
// angosta, al lado del texto; "fotoEnCarta" muestra la foto de una subsección.
export const grupos = [
  { id: 'tablas', nombre: 'Tablas', detalle: 'Barcos y torta' },
  { id: 'rolls', nombre: 'Rolls', detalle: 'Handrolls y burger' },
  { id: 'picoteo', nombre: 'Picoteo', detalle: 'Salsas y bebidas' },
];

const tabla = (piezas, precio, composicion) => ({
  id: `tabla-${piezas}`, nombre: `Tabla ${piezas} piezas`, piezas, precio, composicion, opciones: [extrasSushi],
});

export const categorias = [
  {
    id: 'tablas', grupo: 'tablas', nombre: 'Tablas', icono: 'tabla', diseno: 'tablas', banner: F('tabla-mixta'),
    bajada: 'De 14 a 120 piezas. Toca una tabla para ver el detalle y sumar extras.',
    productos: [
      tabla(14, 6000, [p(10, 'Pollo tempura', 'tempura'), p(4, 'Giosas', 'giosa')]),
      tabla(20, 10000, [p(10, 'Pollo tempura', 'tempura'), p(10, 'Camarón envuelto en palta', 'palta')]),
      tabla(30, 13000, [p(10, 'Pollo tempura', 'tempura'), p(10, 'Camarón envuelto en palta', 'palta'), p(10, 'Kanikama envuelto en ciboulette', 'ciboulette')]),
      tabla(40, 15500, [p(10, 'Pollo tempura', 'tempura'), p(10, 'Camarón envuelto en palta', 'palta'), p(10, 'Kanikama envuelto en ciboulette', 'ciboulette'), p(10, 'Palmito envuelto en sésamo', 'sesamo')]),
      tabla(50, 18000, [p(10, 'Pollo tempura', 'tempura'), p(10, 'Camarón envuelto en palta', 'palta'), p(10, 'Kanikama envuelto en ciboulette', 'ciboulette'), p(10, 'Palmito envuelto en sésamo', 'sesamo'), p(10, 'Hosomaki de palta', 'hosomaki')]),
      tabla(60, 22000, [p(20, 'Pollo tempura', 'tempura'), p(10, 'Camarón en palta', 'palta'), p(10, 'Camarón queso', 'queso'), p(10, 'Palmito en sésamo', 'sesamo'), p(10, 'Salmón en ciboulette', 'ciboulette')]),
      tabla(80, 28000, [p(20, 'Pollo tempura', 'tempura'), p(10, 'Camarón en palta', 'palta'), p(10, 'Kanikama en nori', 'nori'), p(10, 'Palmito en sésamo', 'sesamo'), p(10, 'Salmón en ciboulette', 'ciboulette'), p(10, 'Camarón queso', 'queso'), p(10, 'Champiñón tempura', 'tempura')]),
      tabla(100, 33000, [p(20, 'Pollo tempura', 'tempura'), p(10, 'Champiñón tempura', 'tempura'), p(10, 'Camarón en palta', 'palta'), p(10, 'Palmito en sésamo', 'sesamo'), p(10, 'Hosomaki de palta', 'hosomaki'), p(10, 'Hosomaki de kanikama', 'hosomaki'), p(10, 'Salmón envuelto en queso', 'queso'), p(10, 'Camarón envuelto en salmón', 'salmon'), p(10, 'Pollo envuelto en ciboulette', 'ciboulette')]),
      tabla(120, 38000, [p(20, 'Pollo tempura', 'tempura'), p(10, 'Pollo envuelto en ciboulette', 'ciboulette'), p(10, 'Champiñón tempura', 'tempura'), p(10, 'Camarón envuelto en salmón', 'salmon'), p(10, 'Camarón en palta', 'palta'), p(10, 'Salmón envuelto en palta', 'palta'), p(10, 'Makipollo (pollo envuelto en nori frito)', 'nori'), p(10, 'Palmito en sésamo', 'sesamo'), p(10, 'Hosomaki de palta', 'hosomaki'), p(10, 'Hosomaki de kanikama', 'hosomaki'), p(10, 'Salmón en queso', 'queso')]),
    ],
  },
  {
    id: 'tempura', grupo: 'tablas', sub: true, nombre: 'Tablas tempura', icono: 'tempura', diseno: 'tablas', banner: F('tabla-tempura'), fotoEnCarta: true, encuadre: '50% 34%',
    bajada: 'Todo frito y crujiente.',
    productos: [
      { id: 'tempura-30', nombre: 'Tabla tempura 30 piezas', piezas: 30, precio: 12500, opciones: [extrasSushi], composicion: [p(10, 'Pollo tempura', 'tempura'), p(10, 'Camarón tempura', 'tempura'), p(10, 'Kanikama tempura', 'tempura')] },
      { id: 'tempura-50', nombre: 'Tabla tempura 50 piezas', piezas: 50, precio: 20000, opciones: [extrasSushi], composicion: [p(10, 'Pollo tempura', 'tempura'), p(10, 'Camarón tempura', 'tempura'), p(10, 'Kanikama tempura', 'tempura'), p(10, 'Salmón tempura', 'tempura'), p(10, 'Champiñón tempura', 'tempura')] },
    ],
  },
  {
    id: 'vegetariana', grupo: 'tablas', sub: true, nombre: 'Tabla vegetariana', icono: 'hoja', diseno: 'tablas', banner: F('rolls'),
    bajada: 'Sin carne ni mariscos.',
    productos: [
      { id: 'vegetariana-40', nombre: 'Tabla vegetariana 40 piezas', piezas: 40, precio: 19000, opciones: [extrasSushi], composicion: [p(10, 'Champiñón, queso y pimentón en tempura', 'tempura'), p(10, 'Palmito, queso y cebollín envuelto en palta', 'palta'), p(10, 'Palta, queso, pimentón y cebollín envuelto en sésamo', 'sesamo'), p(10, 'Palmito, queso y cebolla morada envuelto en ciboulette', 'ciboulette')] },
    ],
  },
  {
    id: 'barco', grupo: 'tablas', nombre: 'Barco de sushi', icono: 'barco', diseno: 'tablas', banner: F('barco'), encuadre: '55% 50%',
    bajada: 'Para compartir. Todos incluyen topping de ceviche.', descEnBajada: true,
    productos: [30, 50, 80, 100].map((n, i) => ({
      id: `barco-${n}`, nombre: `Barco ${n} piezas`, piezas: n, precio: [20000, 27000, 37000, 43000][i],
      descripcion: 'Incluye topping de ceviche.', opciones: [extrasSushi],
    })),
  },
  {
    id: 'torta', grupo: 'tablas', sub: true, nombre: 'Torta de sushi', icono: 'torta', diseno: 'tablas',
    productos: [
      { id: 'torta-sushi', nombre: 'Torta de sushi', piezas: 70, precio: 26000, img: I('torta-sushi'), caja: '70 piezas', descripcion: '70 piezas armadas en forma de torta.', opciones: [extrasSushi] },
    ],
  },
  {
    id: 'rolls', grupo: 'rolls', nombre: 'Rolls especiales', icono: 'roll', diseno: 'tarjetas', ilustracion: true,
    productos: [
      { id: 'acevichado-frio', nombre: 'Acevichado frío', precio: 8500, img: I('acevichado-frio'), dibujo: dibujo('arroz', 'Palta, queso y cebollín', 'ceviche', 'salsa'), descripcion: 'Relleno de queso, cebollín y palta. Incluye topping de ceviche y salsa acevichada.', opciones: [extrasSushi] },
      { id: 'acevichado-caliente', nombre: 'Acevichado caliente', precio: 9000, img: I('acevichado-caliente'), dibujo: dibujo('tempura', 'Camarón, queso, cebollín y palta', 'ceviche', 'salsa'), descripcion: 'Relleno de camarón, queso, cebollín y palta, en tempura. Incluye topping de ceviche y salsa acevichada.', opciones: [extrasSushi] },
      { id: 'saikoon-roll', nombre: 'Saikoon Roll', precio: 7500, img: I('saikoon-roll'), dibujo: dibujo('arroz', 'Camarón, queso y palta', 'salsa', 'ciboulette'), descripcion: 'Camarón, queso y palta. Bañado en salsa acevichada y coronado con ciboulette.', opciones: [extrasSushi] },
      { id: 'roll-del-mar', nombre: 'Roll del Mar', precio: 8000, img: I('roll-del-mar'), dibujo: dibujo('salmon', 'Camarón, queso y cebollín', 'salsa'), descripcion: 'Camarón, queso y cebollín envuelto en salmón. Bañado en salsa acevichada.', opciones: [extrasSushi] },
    ],
  },
  {
    id: 'handroll', grupo: 'rolls', nombre: 'Handrolls', icono: 'handroll', diseno: 'lista', banner: F('handroll'), encuadre: '50% 4%',
    bajada: 'Agrégale palta, cebolla morada o pimentón rojo por $500.',
    productos: [
      ['pollo', 'Pollo', 3500], ['champinon', 'Champiñón', 3500], ['kanikama', 'Kanikama', 3500], ['palmito', 'Palmito', 3500],
      ['camaron', 'Camarón', 4000], ['salmon', 'Salmón', 4000], ['vegetariano', 'Vegetariano', 4000],
    ].map(([id, nombre, precio]) => ({ id: `handroll-${id}`, nombre: `Handroll ${nombre.toLowerCase()}`, corto: nombre, precio, img: F('handroll'), opciones: [extrasHandroll] })),
  },
  {
    id: 'especiales', grupo: 'rolls', nombre: 'Sushi Burger y más', icono: 'burger', diseno: 'tarjetas', banner: F('sushi-burger-2'),
    productos: [
      { id: 'sushi-burger', nombre: 'Sushi Burger', precio: 6000, img: F('sushi-burger'), destacado: 'Nuevo', caja: 'Pollo, camarón, salmón, palmito o kanikama', descripcion: 'Hamburguesa de arroz apanada, rellena con tu proteína, palta y queso.', opciones: [{ id: 'proteina', titulo: 'Elige la proteína', tipo: 'uno', requerido: true, valores: proteinasBurger }] },
      {
        id: 'arma-tu-roll', nombre: 'Arma tu roll', precio: 6000, img: I('arma-tu-roll'), caja: '1 proteína + 2 vegetales + 1 envoltura', descripcion: '1 proteína + 2 vegetales + 1 envoltura.',
        // CONFIRMAR: opciones disponibles con el local.
        opciones: [
          { id: 'proteina', titulo: 'Proteína', tipo: 'uno', requerido: true, valores: ['Pollo', 'Camarón', 'Salmón', 'Kanikama', 'Palmito', 'Champiñón'].map((n) => ({ id: n, nombre: n, precio: 0 })) },
          { id: 'vegetales', titulo: 'Vegetales', tipo: 'varios', min: 2, max: 2, valores: ['Palta', 'Queso crema', 'Cebollín', 'Pimentón rojo', 'Cebolla morada'].map((n) => ({ id: n, nombre: n, precio: 0 })) },
          { id: 'envoltura', titulo: 'Envoltura', tipo: 'uno', requerido: true, valores: ['Tempura', 'Sésamo', 'Ciboulette', 'Palta', 'Queso', 'Salmón', 'Nori'].map((n) => ({ id: n, nombre: n, precio: 0 })) },
        ],
      },
      {
        id: 'gohan', nombre: 'Gohan', precio: 6000, img: I('gohan'), caja: 'Pollo, camarón, salmón o vegetariano', descripcion: 'Bowl de arroz de sushi con tu proteína.',
        opciones: [
          { id: 'base', titulo: 'Elige tu gohan', tipo: 'uno', requerido: true, valores: ['Pollo', 'Camarón', 'Salmón', 'Vegetariano'].map((n) => ({ id: n, nombre: n, precio: 0 })) },
          { id: 'extras', titulo: 'Agregados gohan', tipo: 'extras', valores: [['Palta', 1000], ['Salmón', 1000], ['Camarón', 1000], ['Queso', 800], ['Champiñón', 800], ['Pollo', 800]].map(([n, pr]) => ({ id: n, nombre: n, precio: pr })) },
        ],
      },
      { id: 'nigiri-clasico', nombre: 'Nigiri clásico', unidades: '3 un.', precio: 4500, img: I('nigiri-clasico'), descripcion: 'Tres nigiris clásicos.', opciones: [extrasSushi] },
      { id: 'nigiri-acevichado', nombre: 'Nigiri en salsa acevichada', unidades: '3 un.', precio: 5000, img: I('nigiri-acevichado'), descripcion: 'Tres nigiris bañados en salsa acevichada.', opciones: [extrasSushi] },
    ],
  },
  {
    id: 'adicionales', grupo: 'picoteo', nombre: 'Adicionales', icono: 'frito', diseno: 'tarjetas', banner: F('papas'),
    productos: [
      { id: 'giosas', nombre: 'Giosas', unidades: '8 un.', precio: 4500, img: I('giosas') },
      { id: 'arrollados', nombre: 'Arrollados', unidades: '6 un.', precio: 4000, img: I('arrollados') },
      { id: 'pollo-furay', nombre: 'Pollo furay', unidades: '6 un.', precio: 5500, img: I('pollo-furay'), descripcion: 'Trozo de pollo y queso, apanado y frito.' },
      { id: 'camaron-furay', nombre: 'Camarón furay', unidades: '6 un.', precio: 6000, img: I('camaron-furay'), descripcion: 'Camarón en queso, apanado y frito.' },
      { id: 'camaron-tempura', nombre: 'Camarón tempura', unidades: '6 un.', precio: 4000, img: I('camaron-tempura') },
      { id: 'nuggets', nombre: 'Nuggets', precio: 3000, img: I('nuggets'), opciones: [{ id: 'cantidad', titulo: 'Cantidad', tipo: 'uno', requerido: true, valores: [{ id: '10', nombre: '10 unidades', precio: 0 }, { id: '15', nombre: '15 unidades', precio: 500 }] }] },
      { id: 'papas', nombre: 'Papas fritas', precio: 4000, img: F('papas'), opciones: [{ id: 'tamano', titulo: 'Tamaño', tipo: 'uno', requerido: true, valores: [{ id: 'pequenas', nombre: 'Pequeñas', precio: 0 }, { id: 'grandes', nombre: 'Grandes', precio: 1000 }] }] },
      { id: 'bolitas-pollo', nombre: 'Bolitas de arroz pollo', unidades: '6 un.', precio: 5000, img: I('bolitas-arroz'), descripcion: 'Pollo, queso, ciboulette y arroz.' },
      { id: 'bolitas-camaron', nombre: 'Bolitas de arroz camarón', unidades: '8 un.', precio: 5500, img: I('bolitas-arroz'), descripcion: 'Camarón, queso, ciboulette y arroz.' },
    ],
  },
  {
    id: 'agregados', grupo: 'picoteo', nombre: 'Agregados', icono: 'salsa', diseno: 'lista',
    productos: [
      { id: 'envoltura-extra', nombre: 'Envoltura extra', precio: 0, img: I('envolturas'), descripcion: 'Indica en la nota para qué roll es.', opciones: [{ id: 'envoltura', titulo: 'Envoltura', tipo: 'uno', requerido: true, valores: [['Palta', 1000], ['Queso', 1000], ['Salmón', 1000], ['Tempura', 800], ['Sésamo', 800], ['Ciboulette', 800]].map(([n, pr]) => ({ id: n, nombre: n, precio: pr })) }] },
      { id: 'wasabi', nombre: 'Wasabi', precio: 500, img: F('wasabi-jengibre') },
      { id: 'jengibre', nombre: 'Jengibre', precio: 500, img: F('wasabi-jengibre') },
      { id: 'salsa-acevichada', nombre: 'Salsa acevichada', precio: 1000, img: I('salsa-acevichada') },
    ],
  },
  {
    id: 'bebestibles', grupo: 'picoteo', nombre: 'Bebestibles', icono: 'vaso', diseno: 'lista', banner: F('bebida'), encuadre: '50% 42%', fotoVertical: true,
    bajada: 'El precio de los bebestibles lo confirma el local por WhatsApp.', // CONFIRMAR precios
    productos: [
      { id: 'bebida', nombre: 'Bebida', precio: null, img: F('bebida'), notaSugerida: 'Sabor (ej: Coca-Cola Zero)', opciones: [{ id: 'formato', titulo: 'Formato', tipo: 'uno', requerido: true, valores: [{ id: '350', nombre: '350 ml', precio: 0 }, { id: '1.5', nombre: '1,5 litros', precio: 0 }] }] },
      { id: 'jugo', nombre: 'Jugo botella', precio: null, img: I('jugo'), notaSugerida: 'Sabor' },
      { id: 'agua', nombre: 'Agua mineral', precio: null, img: I('agua'), notaSugerida: 'Con o sin gas' },
      { id: 'te', nombre: 'Té', precio: null, img: I('te') },
      { id: 'cafe', nombre: 'Café Nescafé de máquina', precio: null, img: I('cafe') },
      { id: 'express', nombre: 'Express', precio: null, img: I('express') },
    ],
  },
];

// Imagen de respaldo para productos sin imagen propia, según su categoría.
for (const c of categorias) {
  for (const prod of c.productos) {
    prod.categoria = c.id;
    if (!prod.img) prod.img = c.banner;
  }
}

export const todosLosProductos = [...promos, ...categorias.flatMap((c) => c.productos)];
export const productoPorId = Object.fromEntries(todosLosProductos.map((x) => [x.id, x]));
