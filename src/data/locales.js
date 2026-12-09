// Locales que aparecen en el mapa de Puerto con Hambre.
import { promos as promosSaikoon } from './saikoon.js';

export const ciudad = {
  nombre: 'San Antonio',
  region: 'Región de Valparaíso',
  // [longitud, latitud] — Plaza de Llolleo, donde está Saikoon.
  centro: [-71.6103, -33.6122],
  vistaInicial: { zoom: 11, pitch: 0, bearing: 0 },
  // Cámara mirando al oeste: el puerto y el mar quedan al fondo, con el atardecer en el horizonte.
  vista3D: { zoom: 15.3, pitch: 66, bearing: -72 },
  // En el teléfono, más baja y un poco más lejos, para que el mar entre en la pantalla.
  vista3DTelefono: { zoom: 14.8, pitch: 56 },
};

export const locales = [
  {
    id: 'saikoon',
    estado: 'activo',
    nombre: 'Saikoon Sushi',
    rubro: 'Sushi',
    direccion: 'Del Canelo 382, Plaza de Llolleo',
    sector: 'Plaza de Llolleo',
    // Del Canelo 382, frente a la Plaza de Llolleo (entre los números 111 y 472 de OpenStreetMap).
    coords: [-71.6101, -33.61195],
    orientacion: 68, // dirección de la calle El Canelo (grados desde el norte), para alinear el volumen del local
    ruta: '#/saikoon',
    logo: 'img/saikoon/logo.png',
    foto: 'img/saikoon/barco.webp',
    resumen: 'Tablas de 14 a 120 piezas, handrolls, sushi burger y una promo distinta cada día.',
    datos: ['Delivery y retiro', 'Pedidos por WhatsApp', 'Tablas desde $6.000'],
    whatsapp: '56990647526',
    telefono: '+56990647526',
    telefonoTexto: '+56 9 9064 7526',
    // Horario publicado en la ficha de Google Maps del local (diciembre de 2026).
    horario: [
      { dias: [1, 2, 3, 4, 5, 6], abre: '12:00', cierra: '23:30' },
      { dias: [0], abre: '13:00', cierra: '23:30' },
    ],
    notaHorario: 'En feriados el horario puede variar.',
    promos: promosSaikoon,
  },
  // Espacios para los próximos locales de la red (sin nombre ni ubicación real hasta cerrar cada acuerdo).
  { id: 'pronto-mariscos', estado: 'pronto', nombre: 'Picada de mariscos', rubro: 'Mariscos', coords: [-71.6150, -33.6100] },
  { id: 'pronto-pizza', estado: 'pronto', nombre: 'Pizzería', rubro: 'Pizza', coords: [-71.6062, -33.6148] },
  { id: 'pronto-burger', estado: 'pronto', nombre: 'Hamburguesería', rubro: 'Hamburguesas', coords: [-71.6078, -33.6082] },
  { id: 'pronto-cafe', estado: 'pronto', nombre: 'Cafetería', rubro: 'Café', coords: [-71.6118, -33.6158] },
];

export const rubros = ['Todos', 'Sushi', 'Mariscos', 'Pizza', 'Hamburguesas', 'Café'];

// Lugares conocidos de San Antonio, para ubicarse en el mapa (coordenadas de OpenStreetMap).
export const hitos = [
  { id: 'plaza-llolleo', nombre: 'Plaza de Llolleo', tipo: 'plaza', coords: [-71.6103, -33.6128] },
  { id: 'playa-llolleo', nombre: 'Playa de Llolleo', tipo: 'playa', coords: [-71.6274, -33.6077] },
  { id: 'puerto', nombre: 'Puerto San Antonio', tipo: 'puerto', coords: [-71.6192, -33.5968] },
  { id: 'bellamar', nombre: 'Paseo Bellamar', tipo: 'paseo', coords: [-71.6131, -33.5842] },
  { id: 'centinela', nombre: 'Cerro Centinela', tipo: 'cerro', coords: [-71.6164, -33.5718] },
];

/** Promo de hoy de un local (o undefined). */
export const promoDelDia = (local, dia) => local.promos?.find((p) => p.dia === dia);

/**
 * Datos de la red Puerto con Hambre, para los locales que quieran sumarse.
 * CONFIRMAR: falta el WhatsApp de contacto. Mientras sea null, el bloque "Súmate" no muestra botón.
 */
export const red = { whatsapp: null };
