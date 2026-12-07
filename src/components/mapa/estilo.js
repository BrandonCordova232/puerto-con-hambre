// Estilo del mapa: base libre de OpenFreeMap (datos de OpenStreetMap) recoloreada según la hora
// real de San Antonio (día, atardecer o noche de puerto), con relieve del terreno, edificios en 3D,
// cielo y una luz que viene desde donde está el sol.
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

// Rojo de la bandera de señales: marca el edificio y el suelo de cada local asociado.
export const COLOR_LOCAL = '#d2281e';

// Las tres paletas tienen las mismas claves: así se pueden mezclar en las horas de transición.
// Día: carta náutica fría. Como en las cartas del SHOA, el agua honda es clara y la franja de poca
// profundidad junto a la costa es más azul, con la línea de costa marcada. Atardecer: hora azul con
// brillo ámbar. Noche: tinta, con las autopistas encendidas en luz de sodio.
export const PALETAS = {
  noche: {
    fondo: '#0b1424', agua: '#0d2340', somera: '#17365e', costa: '#3e6898', aguaTexto: '#7a9cc6', tierra: '#0f1a2c', parque: '#10241f', bosque: '#0f211d', hielo: '#16233a',
    calleMenor: '#1c2a40', calleMayor: '#2c3d56', autopista: '#6b5530', borde: '#060b14', sendero: '#17253a', muelle: '#1b2a40',
    pista: '#22324a', aeroArea: '#152238', rodaje: '#1e2d44', canal: '#123158', edificio: '#16233a',
    edif0: '#1a2840', edif12: '#22344f', edif30: '#2c4262', edif60: '#3a5478',
    textoCalle: '#93a5bc', textoLugar: '#e4eaf3', halo: '#0b1424', limite: '#2a3a52',
    sombra: '#02060c', brilloRelieve: '#1f3a5c', acento: '#0a1626',
    cielo: '#050c18', horizonte: '#1f3d66', niebla: '#0b1626', luz: '#ffd9b0',
    luzIntensidad: 0.3, haloLocal: 0.6,
  },
  atardecer: {
    fondo: '#1f2a3a', agua: '#28476b', somera: '#36608c', costa: '#86a6ca', aguaTexto: '#aac4e1', tierra: '#243042', parque: '#22362f', bosque: '#203229', hielo: '#2c3a4e',
    calleMenor: '#34445b', calleMayor: '#4b5a6e', autopista: '#a8784a', borde: '#141c28', sendero: '#2e3c50', muelle: '#2e3d52',
    pista: '#3a4a60', aeroArea: '#2a384c', rodaje: '#334258', canal: '#2b4a6e', edificio: '#2d3b50',
    edif0: '#35445a', edif12: '#3f4f66', edif30: '#526078', edif60: '#6d7890',
    textoCalle: '#cad4e1', textoLugar: '#f4f6fa', halo: '#1f2a3a', limite: '#46566d',
    sombra: '#0e141d', brilloRelieve: '#b07a52', acento: '#263244',
    cielo: '#3f6aa8', horizonte: '#ff9a52', niebla: '#4a5468', luz: '#ffb27a',
    luzIntensidad: 0.5, haloLocal: 0.5,
  },
  dia: {
    fondo: '#f0f3f6', agua: '#c6def2', somera: '#82b4e1', costa: '#22507f', aguaTexto: '#22507f', tierra: '#ecf0f4', parque: '#d3e6cf', bosque: '#c6dcc1', hielo: '#f5f7fa',
    calleMenor: '#ffffff', calleMayor: '#ffffff', autopista: '#ffe2a0', borde: '#d3dae4', sendero: '#f6f8fb', muelle: '#dfe5ec',
    pista: '#cfd6e0', aeroArea: '#e3e8ee', rodaje: '#d6dde6', canal: '#9ec5e8', edificio: '#dde3eb',
    edif0: '#e3e8ef', edif12: '#e9edf3', edif30: '#eef1f6', edif60: '#f5f7fa',
    textoCalle: '#56637a', textoLugar: '#1d2a42', halo: '#f6f8fb', limite: '#b4bfcd',
    sombra: '#8593a8', brilloRelieve: '#ffffff', acento: '#cfd8e3',
    cielo: '#8fbfe8', horizonte: '#e9f1f8', niebla: '#e8eef4', luz: '#ffffff',
    luzIntensidad: 0.42, haloLocal: 0.4,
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
    'muelle-borde': ['line-color', P.costa],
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
    p['text-halo-color'] = P.halo;
  }
  if (id === 'relieve') {
    p['hillshade-shadow-color'] = P.sombra;
    p['hillshade-highlight-color'] = P.brilloRelieve;
    p['hillshade-accent-color'] = P.acento;
    // La sombra de los cerros cae desde donde está el sol (de noche, una luz fija desde el noroeste).
    p['hillshade-illumination-direction'] = Math.round(sol.elevacion > -5 ? sol.azimut : 315) % 360;
  }
  if (id === 'edificios-3d') {
    p['fill-extrusion-color'] = ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 6], 0, P.edif0, 12, P.edif12, 30, P.edif30, 60, P.edif60];
  }
  if (id === 'local-halo') p['circle-opacity'] = P.haloLocal;
  return p;
}

const cielo = (P) => ({
  'sky-color': P.cielo,
  'horizon-color': P.horizonte,
  'fog-color': P.niebla,
  'fog-ground-blend': 0.35,
  'horizon-fog-blend': 0.55,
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
      // Los límites marítimos corren por la misma costa: en la carta sobran.
      if (c.id.startsWith('boundary') && c.filter) c.filter = ['all', c.filter, ['!=', ['get', 'maritime'], 1]];
      if (c.type === 'symbol') {
        c.paint['text-halo-width'] = 1.4;
        if (c.id.startsWith('road_oneway')) c.paint['icon-opacity'] = 0.25;
        // Nombres en castellano: la base prefiere el inglés ("Pacific Ocean").
        if (JSON.stringify(c.layout['text-field'] ?? '').includes('name_en')) {
          c.layout['text-field'] = ['coalesce', ['get', 'name:es'], ['get', 'name']];
        }
      }
      // Como en las cartas náuticas, los nombres del agua van en cursiva.
      if (c.id === 'water_name') {
        c.layout['text-font'] = ['Noto Sans Italic'];
        c.layout['text-letter-spacing'] = 0.08;
      }
      // El plano 2D de edificios se apaga cuando aparecen los volúmenes 3D.
      if (c.id === 'building') c.maxzoom = 14.5;
      (c.id === 'water' ? agua : capas).push(c);

      // Carta náutica: franja de poca profundidad y línea de costa, dibujadas sobre el borde del agua.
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
          paint: { 'line-width': ['interpolate', ['linear'], ['zoom'], 10, 0.6, 14, 1.1, 17, 1.8] },
        };
        for (const extra of [somera, costa]) {
          Object.assign(extra.paint, pintura(extra, pal, sol));
          agua.push(extra);
        }
      }
      // Muelles con borde, como en la carta.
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
      terrain: { source: 'dem', exaggeration: 1.35 },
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
