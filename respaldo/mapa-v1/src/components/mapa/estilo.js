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

export const NARANJA = '#ff6a3d';

// Las tres paletas tienen las mismas claves: así se pueden mezclar en las horas de transición.
export const PALETAS = {
  noche: {
    fondo: '#0a1522', agua: '#0c2c47', aguaTexto: '#6f9cc4', tierra: '#0e1b2a', parque: '#0f2a2c', bosque: '#10262b', hielo: '#132639',
    calleMenor: '#1d3044', calleMayor: '#2b4560', autopista: '#3d5f80', borde: '#071019', sendero: '#1a2c3f', muelle: '#1a2d42',
    pista: '#22374d', aeroArea: '#16283b', rodaje: '#1f3247', canal: '#12395a', edificio: '#15283c',
    edif0: '#1a2e44', edif12: '#22405e', edif30: '#2d5476', edif60: '#3b6a92',
    textoCalle: '#8ea6be', textoLugar: '#dbe6f0', halo: '#0a1522', limite: '#2b425a',
    sombra: '#02070d', brilloRelieve: '#24476a', acento: '#0b1a2a',
    cielo: '#050d19', horizonte: '#24476f', niebla: '#0c1a2b', luz: '#ffd2a8',
    luzIntensidad: 0.3, haloLocal: 0.55, vineta: 0.75,
  },
  atardecer: {
    fondo: '#1d1b2e', agua: '#253c60', aguaTexto: '#a9bddc', tierra: '#221f33', parque: '#22302f', bosque: '#212c2d', hielo: '#2a2a40',
    calleMenor: '#3a3550', calleMayor: '#5a4a64', autopista: '#8a5f5f', borde: '#120f1c', sendero: '#2e2a40', muelle: '#2e2a42',
    pista: '#3b3550', aeroArea: '#2a2640', rodaje: '#332e48', canal: '#2b4468', edificio: '#2c2840',
    edif0: '#3a3150', edif12: '#4d3d5e', edif30: '#6a4d68', edif60: '#8f6070',
    textoCalle: '#cdc1d4', textoLugar: '#fdf0e8', halo: '#1d1b2e', limite: '#4a4060',
    sombra: '#0d0a16', brilloRelieve: '#9a6458', acento: '#241c30',
    cielo: '#3b4a8c', horizonte: '#ff8a4a', niebla: '#4a3a5c', luz: '#ffb27a',
    luzIntensidad: 0.5, haloLocal: 0.45, vineta: 0.6,
  },
  dia: {
    fondo: '#ece6db', agua: '#a5cfe8', aguaTexto: '#3d6e91', tierra: '#e8e1d4', parque: '#cfe1c0', bosque: '#c3d9b3', hielo: '#f2f2f2',
    calleMenor: '#ffffff', calleMayor: '#fff3dc', autopista: '#ffd59e', borde: '#d4cabb', sendero: '#f4efe6', muelle: '#ddd5c8',
    pista: '#cfc6b8', aeroArea: '#e2dbcf', rodaje: '#d8d0c4', canal: '#a5cfe8', edificio: '#ddd4c6',
    edif0: '#e6dfd2', edif12: '#ede6da', edif30: '#f2ece3', edif60: '#f8f4ee',
    textoCalle: '#5d6670', textoLugar: '#28323c', halo: '#f6f2ea', limite: '#b9ae9e',
    sombra: '#8f8170', brilloRelieve: '#fffaf0', acento: '#d8cdbd',
    cielo: '#79b5e6', horizonte: '#f4e6cf', niebla: '#e6edf2', luz: '#fff4e2',
    luzIntensidad: 0.42, haloLocal: 0.45, vineta: 0.38,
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
    road_area_pier: ['fill-color', P.muelle],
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
    for (const capa of estilo.layers) {
      const c = { ...capa, paint: { ...(capa.paint ?? {}), ...pintura(capa, pal, sol) }, layout: { ...(capa.layout ?? {}) } };
      if (c.type === 'symbol') {
        c.paint['text-halo-width'] = 1.4;
        if (c.id.startsWith('road_oneway')) c.paint['icon-opacity'] = 0.25;
      }
      // El plano 2D de edificios se apaga cuando aparecen los volúmenes 3D.
      if (c.id === 'building') c.maxzoom = 14.5;
      capas.push(c);

      // Relieve sombreado justo encima de la cobertura del suelo.
      if (c.id === 'landuse_park') {
        const relieve = {
          id: 'relieve', type: 'hillshade', source: 'dem-sombra',
          paint: { 'hillshade-exaggeration': 0.5, 'hillshade-illumination-anchor': 'map' },
        };
        Object.assign(relieve.paint, pintura(relieve, pal, sol));
        capas.push(relieve);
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
