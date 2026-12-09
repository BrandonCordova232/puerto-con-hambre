// Estilo del mapa: base libre de OpenFreeMap (datos de OpenStreetMap) pintada como la caleta de
// San Antonio y recoloreada según la hora real (día, atardecer o noche de puerto), con relieve del
// terreno, edificios en 3D, cielo y una luz que viene desde donde está el sol.
// Se puede cambiar por Google Maps 3D más adelante (requiere API key con facturación).

export const URL_ESTILO = 'https://tiles.openfreemap.org/styles/dark';

const TERRENO = {
  type: 'raster-dem',
  tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
  encoding: 'terrarium',
  tileSize: 256,
  maxzoom: 15,
  attribution: '<a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Terreno: Mapzen</a>',
};

const RELIEVE = { source: 'dem', exaggeration: 1.35 };
// Bajo este zoom los edificios se ven planos; sobre él, en 3D.
const ZOOM_EDIFICIOS_3D = 14.5;

// Rojo de casco de bote: marca el edificio y el suelo de cada local asociado.
export const COLOR_LOCAL = '#d8342b';

// Las tres paletas tienen las mismas claves: así se pueden mezclar en las horas de transición.
// Día: la caleta de San Antonio. Mar turquesa petróleo, una franja más clara de agua baja junto a la
// orilla y la costa marcada con espuma blanca; tierra blanco sal y casas pintadas con los colores de
// los botes (amarillo, turquesa y coral). Atardecer: el sol se pone sobre el Pacífico, con brillo
// ámbar. Noche: puerto en tinta azul petróleo, con la autopista encendida en luz de sodio.
export const PALETAS = {
  noche: {
    fondo: '#0b151d', agua: '#0a2a33', somera: '#0f3d47', costa: '#4f9ea2', aguaTexto: '#86c3c2', aguaHalo: '#071e25', tierra: '#0f1b24', parque: '#0f2420', bosque: '#0e201c', hielo: '#16232c',
    calleMenor: '#1b2a35', calleMayor: '#2a3c48', autopista: '#7a5a2c', borde: '#060c12', sendero: '#162530', muelle: '#3a2a1e', muelleBorde: '#7a5a3a',
    pista: '#22323e', aeroArea: '#14222c', rodaje: '#1d2c37', canal: '#0f3a44', edificio: '#16242e',
    edif0: '#1a2a35', edif12: '#22343f', edif30: '#2c4250', edif60: '#3a5464',
    casaAmarilla: '#4f4328', casaTurquesa: '#1b4648', casaCoral: '#4d2e2b',
    textoCalle: '#93a8b5', textoLugar: '#e6eef0', halo: '#0b151d', limite: '#2a3a46',
    sombra: '#02070a', brilloRelieve: '#1f4450', acento: '#0a161d',
    cielo: '#04101a', horizonte: '#1d4a5e', niebla: '#0b1820', luz: '#ffd9b0',
    luzIntensidad: 0.3, haloLocal: 0.6,
  },
  atardecer: {
    fondo: '#22323f', agua: '#14495a', somera: '#1f6874', costa: '#f3c894', aguaTexto: '#c4e6e3', aguaHalo: '#0e3a48', tierra: '#26343f', parque: '#253b37', bosque: '#223631', hielo: '#2e3c48',
    calleMenor: '#384856', calleMayor: '#4c5c69', autopista: '#c08a3e', borde: '#16212b', sendero: '#304050', muelle: '#6e5038', muelleBorde: '#e9c08c',
    pista: '#3c4a58', aeroArea: '#2c3a47', rodaje: '#354452', canal: '#1f5d6c', edificio: '#2f3e4b',
    edif0: '#364654', edif12: '#405060', edif30: '#52626f', edif60: '#6c7a86',
    casaAmarilla: '#a8843c', casaTurquesa: '#2c827f', casaCoral: '#a65046',
    textoCalle: '#cfd8df', textoLugar: '#f6f4ef', halo: '#22323f', limite: '#475866',
    sombra: '#0f171e', brilloRelieve: '#c08458', acento: '#26343f',
    cielo: '#3f78a0', horizonte: '#ff9a52', niebla: '#4b5866', luz: '#ffb27a',
    luzIntensidad: 0.5, haloLocal: 0.5,
  },
  dia: {
    fondo: '#eef3f1', agua: '#0f7c8c', somera: '#2fa5a6', costa: '#fbfaf6', aguaTexto: '#e8f7f5', aguaHalo: '#0b5f6b', tierra: '#eef3f1', parque: '#cde5c8', bosque: '#bcdab6', hielo: '#f5f8f7',
    calleMenor: '#ffffff', calleMayor: '#ffffff', autopista: '#f6d266', borde: '#c9d6d3', sendero: '#f7faf9', muelle: '#c39a6e', muelleBorde: '#7d5733',
    pista: '#d5dfdc', aeroArea: '#e3ebe8', rodaje: '#d9e3e0', canal: '#2a9aa6', edificio: '#dbe6e3',
    edif0: '#dbe6e3', edif12: '#e4ece9', edif30: '#ecf2f0', edif60: '#f5f8f7',
    casaAmarilla: '#f6d77a', casaTurquesa: '#93d8d2', casaCoral: '#f3a596',
    textoCalle: '#4a6170', textoLugar: '#16324f', halo: '#f7faf9', limite: '#b7c7c3',
    sombra: '#7f9a98', brilloRelieve: '#ffffff', acento: '#cfdcd9',
    cielo: '#8fd3e6', horizonte: '#eaf6f6', niebla: '#e6f1ef', luz: '#ffffff',
    luzIntensidad: 0.42, haloLocal: 0.45,
  },
};

// ---------- mezcla de paletas ----------
const aRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const aHex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;

function mezclar(pesos) {
  const salida = {};
  for (const k of Object.keys(PALETAS.noche)) {
    if (typeof PALETAS.noche[k] === 'number') {
      salida[k] = pesos.reduce((s, [p, w]) => s + p[k] * w, 0);
    } else {
      const rgb = [0, 0, 0];
      for (const [p, w] of pesos) aRgb(p[k]).forEach((c, i) => { rgb[i] += c * w; });
      salida[k] = aHex(rgb);
    }
  }
  return salida;
}

/** Paleta y fase según la altura del sol: de día sobre 10°, atardecer cerca del horizonte, noche bajo -9°. */
export function ambientePara(sol) {
  const e = sol.elevacion;
  const { dia, atardecer, noche } = PALETAS;
  let pesos;
  if (e >= 10) pesos = [[dia, 1]];
  else if (e >= 0) pesos = [[dia, e / 10], [atardecer, 1 - e / 10]];
  else if (e >= -9) pesos = [[atardecer, 1 + e / 9], [noche, -e / 9]];
  else pesos = [[noche, 1]];
  const manana = sol.azimut < 180;
  const fase = e >= 10 ? 'dia' : e >= -5 ? (manana ? 'amanecer' : 'atardecer') : 'noche';
  return { pal: mezclar(pesos), sol, fase, clave: Math.round(e * 2) };
}

// ---------- colores de cada capa ----------
function pintura(capa, P, sol) {
  const { id } = capa;
  const p = {};
  const directo = {
    background: ['background-color', P.fondo],
    water: ['fill-color', P.agua],
    landcover_ice_shelf: ['fill-color', P.hielo],
    landcover_glacier: ['fill-color', P.hielo],
    landuse_residential: ['fill-color', P.tierra],
    landcover_wood: ['fill-color', P.bosque],
    landuse_park: ['fill-color', P.parque],
    waterway: ['line-color', P.canal],
    building: ['fill-color', P.edificio],
    'aeroway-area': ['fill-color', P.aeroArea],
    'aeroway-taxiway': ['line-color', P.rodaje],
    'aeroway-runway': ['line-color', P.pista],
    'aeroway-runway-casing': ['line-color', P.borde],
    'agua-somera': ['line-color', P.somera],
    costa: ['line-color', P.costa],
    road_area_pier: ['fill-color', P.muelle],
    'muelle-borde': ['line-color', P.muelleBorde],
    road_pier: ['line-color', P.muelle],
    highway_path: ['line-color', P.sendero],
    highway_minor: ['line-color', P.calleMenor],
    highway_major_casing: ['line-color', P.borde],
    highway_major_inner: ['line-color', P.calleMayor],
    highway_major_subtle: ['line-color', P.calleMenor],
    highway_motorway_casing: ['line-color', P.borde],
    highway_motorway_inner: ['line-color', P.autopista],
    highway_motorway_subtle: ['line-color', P.calleMayor],
  }[id];
  if (directo) p[directo[0]] = directo[1];
  if (id.startsWith('railway')) p['line-color'] = id.endsWith('dashline') ? P.tierra : P.pista;
  if (id.startsWith('boundary')) p['line-color'] = P.limite;
  if (capa.type === 'symbol') {
    p['text-color'] = id === 'water_name' ? P.aguaTexto : id.startsWith('place') ? P.textoLugar : P.textoCalle;
    p['text-halo-color'] = id === 'water_name' ? P.aguaHalo : P.halo;
  }
  if (id === 'relieve') {
    p['hillshade-shadow-color'] = P.sombra;
    p['hillshade-highlight-color'] = P.brilloRelieve;
    p['hillshade-accent-color'] = P.acento;
    // La sombra de los cerros cae desde donde está el sol (de noche, una luz fija desde el noroeste).
    p['hillshade-illumination-direction'] = Math.round(sol.elevacion > -5 ? sol.azimut : 315) % 360;
  }
  if (id === 'edificios-3d') {
    const alto = ['coalesce', ['get', 'render_height'], 6];
    const porAltura = ['interpolate', ['linear'], alto, 0, P.edif0, 12, P.edif12, 30, P.edif30, 60, P.edif60];
    // Casas pintadas como los botes de la caleta: cerca de la mitad de las casas bajas va amarilla, turquesa o
    // coral; los edificios altos siguen blancos. El número de cada edificio se mezcla con la razón áurea
    // (los números de OpenStreetMap vienen en series y, sin mezclar, salía casi todo amarillo). Sin número, quedan blancas.
    p['fill-extrusion-color'] = ['case',
      ['all', ['==', ['typeof', ['id']], 'number'], ['<', alto, 14]],
      ['match', ['%', ['floor', ['*', ['to-number', ['id']], 0.6180339887]], 9], [0, 7], P.casaAmarilla, 2, P.casaTurquesa, 4, P.casaCoral, porAltura],
      porAltura];
  }
  if (id === 'local-halo') p['circle-opacity'] = P.haloLocal;
  return p;
}

const cielo = (P) => ({
  'sky-color': P.cielo,
  'horizon-color': P.horizonte,
  'fog-color': P.niebla,
  // La niebla queda cerca del horizonte: el mar del fondo conserva su turquesa.
  'fog-ground-blend': 0.7,
  'horizon-fog-blend': 0.4,
  'sky-horizon-blend': 0.75,
  'atmosphere-blend': 0.5,
});

// La luz de los edificios sale desde el sol: bajo al atardecer (sombras largas), alto a mediodía.
const luz = (P, sol) => {
  const deNoche = sol.elevacion <= -5;
  const polar = deNoche ? 40 : Math.min(78, Math.max(18, 90 - sol.elevacion));
  return { anchor: 'map', color: P.luz, intensity: P.luzIntensidad, position: [1.5, Math.round(deNoche ? 200 : sol.azimut), polar] };
};

/** Prepara el estilo base al cargar el mapa, ya con los colores de la hora actual. */
export function crearTransformador({ pal, sol }) {
  return function transformarEstilo(_anterior, estilo) {
    const capas = [];
    // El agua (con su franja y su costa) se dibuja después del relieve: así las sombras de los cerros
    // no manchan el mar y la línea de costa queda nítida sobre el suelo.
    let agua = [];
    for (const capa of estilo.layers) {
      const c = { ...capa, paint: { ...(capa.paint ?? {}), ...pintura(capa, pal, sol) }, layout: { ...(capa.layout ?? {}) } };
      // Los límites marítimos corren por la misma costa: en el mapa sobran.
      if (c.id.startsWith('boundary') && c.filter) c.filter = ['all', c.filter, ['!=', ['get', 'maritime'], 1]];
      if (c.type === 'symbol') {
        c.paint['text-halo-width'] = 1.4;
        if (c.id.startsWith('road_oneway')) c.paint['icon-opacity'] = 0.25;
        // Nombres en castellano: la base prefiere el inglés ("Pacific Ocean").
        if (JSON.stringify(c.layout['text-field'] ?? '').includes('name_en')) {
          c.layout['text-field'] = ['coalesce', ['get', 'name:es'], ['get', 'name']];
        }
      }
      // Los nombres del agua van en cursiva, claros sobre el mar.
      if (c.id === 'water_name') {
        c.layout['text-font'] = ['Noto Sans Italic'];
        c.layout['text-letter-spacing'] = 0.08;
      }
      // El plano 2D de edificios se apaga cuando aparecen los volúmenes 3D.
      if (c.id === 'building') c.maxzoom = ZOOM_EDIFICIOS_3D;
      (c.id === 'water' ? agua : capas).push(c);

      // Franja de agua baja y línea de espuma, dibujadas sobre el borde del agua.
      // La franja se mantiene angosta: más ancha (se probó con 22 px en el zoom 16) se asoma en los
      // bordes de las teselas y deja rayas en mar abierto.
      if (c.id === 'water') {
        const ancho = ['interpolate', ['linear'], ['zoom'], 12, 3, 14, 6, 15, 9, 16, 12, 18, 16];
        const mitad = ['interpolate', ['linear'], ['zoom'], 12, 1.5, 14, 3, 15, 4.5, 16, 6, 18, 8];
        const somera = {
          id: 'agua-somera', type: 'line', source: 'openmaptiles', 'source-layer': 'water', filter: c.filter,
          layout: { 'line-join': 'round' },
          paint: { 'line-width': ancho, 'line-offset': mitad, 'line-blur': mitad },
        };
        const costa = {
          id: 'costa', type: 'line', source: 'openmaptiles', 'source-layer': 'water', filter: c.filter,
          layout: { 'line-join': 'round' },
          // La costa es una línea de espuma, entrecortada como la orilla en la caleta.
          paint: { 'line-width': ['interpolate', ['linear'], ['zoom'], 10, 0.8, 14, 1.8, 17, 3], 'line-dasharray': [2.2, 1.2] },
        };
        for (const extra of [somera, costa]) {
          Object.assign(extra.paint, pintura(extra, pal, sol));
          agua.push(extra);
        }
      }
      // Muelles de madera con su borde.
      if (c.id === 'road_area_pier') {
        const borde = {
          id: 'muelle-borde', type: 'line', source: 'openmaptiles', 'source-layer': 'transportation', filter: c.filter, minzoom: 14,
          paint: { 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 0.6, 17, 1.4] },
        };
        Object.assign(borde.paint, pintura(borde, pal, sol));
        capas.push(borde);
      }
      // Relieve sombreado justo encima de la cobertura del suelo.
      if (c.id === 'landuse_park') {
        const relieve = {
          id: 'relieve', type: 'hillshade', source: 'dem-sombra',
          paint: { 'hillshade-exaggeration': 0.5, 'hillshade-illumination-anchor': 'map' },
        };
        Object.assign(relieve.paint, pintura(relieve, pal, sol));
        capas.push(relieve, ...agua);
        agua = [];
      }
      // Edificios en 3D, que crecen al acercarse.
      if (c.id === 'building') {
        const edificios = {
          id: 'edificios-3d', type: 'fill-extrusion', source: 'openmaptiles', 'source-layer': 'building', minzoom: 14,
          filter: ['!', ['has', 'hide_3d']],
          paint: {
            'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 14, 0, 15.2, ['coalesce', ['get', 'render_height'], 6]],
            'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
            'fill-extrusion-opacity': 0.94,
            'fill-extrusion-vertical-gradient': true,
          },
        };
        Object.assign(edificios.paint, pintura(edificios, pal, sol));
        capas.push(edificios);
      }
    }
    // Si la base cambiara y no trajera parques, el agua queda justo sobre el fondo.
    if (agua.length) capas.splice(1, 0, ...agua);

    return {
      ...estilo,
      // Los cambios de color entre día y noche se funden en casi un segundo.
      transition: { duration: 900, delay: 0 },
      sources: { ...estilo.sources, dem: TERRENO, 'dem-sombra': TERRENO },
      layers: capas,
      terrain: RELIEVE,
      light: luz(pal, sol),
      sky: cielo(pal),
    };
  };
}

/** Cambia los colores del mapa ya cargado (al pasar la hora o al elegir día / atardecer / noche). */
export function aplicarAmbiente(m, { pal, sol }) {
  for (const capa of m.getStyle().layers) {
    for (const [prop, valor] of Object.entries(pintura(capa, pal, sol))) m.setPaintProperty(capa.id, prop, valor);
  }
  m.setSky(cielo(pal));
  m.setLight(luz(pal, sol));
}

// ---------- botes de la caleta ----------
// Adorno, no datos: tres botes pintados fondeados junto al muelle de pescadores del Paseo Bellamar,
// en puntos que caen en el agua del mapa base. Se ven de costado, siempre de frente a la cámara.
const BOTES = [
  { c: [-71.6141, -33.5858], color: '#d8342b', giro: -6 },
  { c: [-71.6150, -33.5865], color: '#1aa09b', giro: 5 },
  { c: [-71.6137, -33.5864], color: '#f4c02f', giro: 9 },
  { c: [-71.6147, -33.5852], color: '#1aa09b', giro: -3 },
];

function svgBote(color) {
  const casco = 'M3 6H45C41 15 34 19 24 19H9C5 19 3 13 3 6Z';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="44" viewBox="0 0 48 22">`
    + `<path d="M17 6V2.5h9V6" fill="#fbfaf6" stroke="#16324f" stroke-width="1.6" stroke-linejoin="round"/>`
    + `<path d="${casco}" fill="${color}"/><path d="M3.6 7.8H44.2" stroke="#fbfaf6" stroke-width="2.6"/>`
    + `<path d="${casco}" fill="none" stroke="#16324f" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}

/** Agrega los botes de la caleta al mapa ya cargado. */
export async function agregarBotes(m) {
  if (m.getLayer('botes-caleta')) return;
  const colores = [...new Set(BOTES.map((b) => b.color))];
  await Promise.all(colores.map(async (color) => {
    const img = new Image(96, 44);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgBote(color))}`;
    await img.decode();
    if (!m.hasImage(`bote-${color}`)) m.addImage(`bote-${color}`, img, { pixelRatio: 2 });
  }));
  m.addSource('botes-caleta', {
    type: 'geojson',
    data: {
      type: 'FeatureCollection',
      features: BOTES.map((b) => ({ type: 'Feature', properties: { img: `bote-${b.color}`, giro: b.giro }, geometry: { type: 'Point', coordinates: b.c } })),
    },
  });
  // Bajo los nombres de calles y lugares, para que nunca tapen un texto.
  const primerTexto = m.getStyle().layers.find((l) => l.type === 'symbol')?.id;
  m.addLayer({
    id: 'botes-caleta', type: 'symbol', source: 'botes-caleta', minzoom: 14,
    layout: {
      'icon-image': ['get', 'img'],
      'icon-rotate': ['get', 'giro'],
      'icon-size': ['interpolate', ['linear'], ['zoom'], 14, 0.45, 16, 0.85, 18, 1.4],
      'icon-anchor': 'bottom',
      'icon-allow-overlap': true,
      'icon-ignore-placement': true,
    },
  }, primerTexto);
}

// ---------- opciones del mapa ----------
/**
 * Mapa liviano: sin relieve del terreno, sin edificios en 3D (quedan planos) y sin los botes de adorno.
 * Para teléfonos lentos o con poca batería: es lo que más le cuesta dibujar al teléfono.
 */
export function aplicarLiviano(m, liviano) {
  m.setTerrain(liviano ? null : RELIEVE);
  for (const id of ['relieve', 'edificios-3d', 'botes-caleta']) {
    if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', liviano ? 'none' : 'visible');
  }
  if (m.getLayer('building')) m.setLayerZoomRange('building', m.getLayer('building').minzoom ?? 0, liviano ? 24 : ZOOM_EDIFICIOS_3D);
}

// Multiplica un tamaño de letra del estilo, sea un número, una función por zoom o una expresión.
// Las expresiones por zoom solo se pueden tocar en sus valores (el zoom tiene que quedar arriba).
function escalar(v, f) {
  if (typeof v === 'number') return Math.round(v * f * 10) / 10;
  if (Array.isArray(v) && v[0] === 'interpolate') return [...v.slice(0, 3), ...v.slice(3).map((x, i) => (i % 2 ? escalar(x, f) : x))];
  if (Array.isArray(v) && v[0] === 'step') return [v[0], v[1], escalar(v[2], f), ...v.slice(3).map((x, i) => (i % 2 ? escalar(x, f) : x))];
  if (v && typeof v === 'object' && Array.isArray(v.stops)) return { ...v, stops: v.stops.map(([z, x]) => [z, escalar(x, f)]) };
  if (Array.isArray(v)) return ['*', v, f];
  return v;
}

const tamanosOriginales = new WeakMap();
/** Agranda (o devuelve a su tamaño) los nombres de calles, lugares y del mar. */
export function escalarTextos(m, factor) {
  if (!tamanosOriginales.has(m)) tamanosOriginales.set(m, new Map());
  const originales = tamanosOriginales.get(m);
  for (const capa of m.getStyle().layers) {
    if (capa.type !== 'symbol' || !capa.layout?.['text-field']) continue;
    if (!originales.has(capa.id)) originales.set(capa.id, m.getLayoutProperty(capa.id, 'text-size') ?? 16);
    const original = originales.get(capa.id);
    m.setLayoutProperty(capa.id, 'text-size', factor === 1 ? original : escalar(original, factor));
  }
}
