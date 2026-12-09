// La ruta en el mapa: una franja roja de casco con borde azul marino, como las del bote del local.
// A pie va segmentada y en auto continua. Los tramos cortos entre tu punto (o el local) y la calle
// por donde pasa la ruta van punteados. Se dibuja desde tu punto hasta el local, una sola vez.
import { CREDITO_RUTAS, largosDe } from '../../lib/rutas.js';

const FUENTE = 'ruta';
const FUENTE_TRAMO = 'ruta-tramo';
const VACIO = { type: 'FeatureCollection', features: [] };
const DURACION = 1100;

// Sobre el mapa claro el borde es azul marino; sobre el mapa de noche, blanco sal.
const COLORES = {
  claro: { borde: '#16324f', franja: '#d8342b', enlace: '#16324f' },
  oscuro: { borde: '#fbfaf6', franja: '#d8342b', enlace: '#fbfaf6' },
};

const ancho = (z12, z16, z18) => ['interpolate', ['linear'], ['zoom'], 12, z12, 16, z16, 18, z18];
const es = (prop, valor) => ['==', ['get', prop], valor];

function asegurarCapas(m, tono) {
  if (m.getSource(FUENTE)) return;
  m.addSource(FUENTE, { type: 'geojson', data: { type: 'FeatureCollection', features: [] }, attribution: CREDITO_RUTAS });
  // Sobre las calles y los edificios, debajo de los nombres de calles y lugares. (En este estilo el
  // primer texto es el nombre del mar, que va antes que la tierra: por eso se busca el de las calles.)
  const capas = m.getStyle().layers;
  const antes = (capas.find((l) => l.id.startsWith('highway_name')) ?? capas.find((l) => l.id.startsWith('place_')))?.id;
  const c = COLORES[tono];
  const lineal = { 'line-cap': 'round', 'line-join': 'round' };
  m.addLayer({
    id: 'ruta-enlace', type: 'line', source: FUENTE, filter: es('tipo', 'enlace'), layout: lineal,
    paint: { 'line-color': c.enlace, 'line-width': ancho(2, 3, 4), 'line-dasharray': [0.1, 2] },
  }, antes);
  m.addLayer({
    id: 'ruta-borde', type: 'line', source: FUENTE, filter: es('tipo', 'ruta'), layout: lineal,
    paint: { 'line-color': c.borde, 'line-width': ancho(5, 11, 15) },
  }, antes);
  m.addLayer({
    id: 'ruta-auto', type: 'line', source: FUENTE, filter: ['all', es('tipo', 'ruta'), es('modo', 'auto')], layout: lineal,
    paint: { 'line-color': c.franja, 'line-width': ancho(2.5, 6, 9) },
  }, antes);
  m.addLayer({
    id: 'ruta-pie', type: 'line', source: FUENTE, filter: ['all', es('tipo', 'ruta'), es('modo', 'pie')],
    layout: { 'line-cap': 'butt', 'line-join': 'round' },
    paint: { 'line-color': c.franja, 'line-width': ancho(2.5, 6, 9), 'line-dasharray': [1.5, 1] },
  }, antes);
  // El tramo de una indicación elegida: amarillo boya con borde marino, encima de la ruta.
  m.addSource(FUENTE_TRAMO, { type: 'geojson', data: VACIO });
  m.addLayer({
    id: 'ruta-tramo-borde', type: 'line', source: FUENTE_TRAMO, layout: lineal,
    paint: { 'line-color': '#16324f', 'line-width': ancho(7, 14, 19) },
  }, antes);
  m.addLayer({
    id: 'ruta-tramo', type: 'line', source: FUENTE_TRAMO, layout: lineal,
    paint: { 'line-color': '#f4c02f', 'line-width': ancho(4, 8, 11) },
  }, antes);
}

/** Resalta el tramo de una indicación (o lo quita, sin línea). */
export function resaltarTramo(m, linea) {
  m.getSource(FUENTE_TRAMO)?.setData(linea?.length > 1
    ? { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: linea } }
    : VACIO);
}

/** Cambia los colores de la ruta cuando el mapa pasa de claro a oscuro. */
export function colorearRuta(m, tono) {
  if (!m.getLayer('ruta-borde')) return;
  const c = COLORES[tono];
  m.setPaintProperty('ruta-enlace', 'line-color', c.enlace);
  m.setPaintProperty('ruta-borde', 'line-color', c.borde);
}

function tramoHasta(linea, acumulado, largo) {
  if (largo >= acumulado.at(-1)) return linea;
  let i = 1;
  while (acumulado[i] < largo) i++;
  const k = (largo - acumulado[i - 1]) / (acumulado[i] - acumulado[i - 1] || 1);
  const [a, b] = [linea[i - 1], linea[i]];
  return [...linea.slice(0, i), [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]];
}

function coleccion(linea, desde, hasta, modo, completa) {
  const enlaces = [[desde, linea[0]]];
  if (completa) enlaces.push([linea.at(-1), hasta]);
  return {
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', properties: { tipo: 'enlace' }, geometry: { type: 'MultiLineString', coordinates: enlaces } },
      { type: 'Feature', properties: { tipo: 'ruta', modo }, geometry: { type: 'LineString', coordinates: linea.length > 1 ? linea : [linea[0], linea[0]] } },
    ],
  };
}

/**
 * Dibuja la ruta de `desde` a `hasta`. Con `animar`, la franja avanza desde tu punto hasta el local.
 * Devuelve una función que detiene el dibujo.
 */
export function dibujarRuta(m, { linea, desde, hasta, modo, tono, animar }) {
  asegurarCapas(m, tono);
  colorearRuta(m, tono);
  const fuente = m.getSource(FUENTE);
  if (!animar) {
    fuente.setData(coleccion(linea, desde, hasta, modo, true));
    return () => {};
  }
  const acumulado = largosDe(linea);
  const total = acumulado.at(-1);
  const inicio = performance.now();
  let cuadro;
  const avanzar = (t) => {
    const k = Math.min(1, (t - inicio) / DURACION);
    const suave = 1 - (1 - k) ** 3;
    fuente.setData(coleccion(tramoHasta(linea, acumulado, total * suave), desde, hasta, modo, k === 1));
    if (k < 1) cuadro = requestAnimationFrame(avanzar);
  };
  cuadro = requestAnimationFrame(avanzar);
  return () => cancelAnimationFrame(cuadro);
}

/** Quita la ruta del mapa (las capas quedan, vacías, para la próxima). */
export function borrarRuta(m) {
  m.getSource(FUENTE)?.setData(VACIO);
  resaltarTramo(m, null);
}
