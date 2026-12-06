import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, animate, motion, useMotionValue } from 'motion/react';
import { Map as MapaGL, Marker, AttributionControl, setWorkerUrl } from 'maplibre-gl';
import urlWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { URL_ESTILO, NARANJA, crearTransformador, aplicarAmbiente, ambientePara } from '../components/mapa/estilo.js';
import { ciudad, locales, rubros, hitos, promoDelDia } from '../data/locales.js';
import { Marca } from '../components/mapa/Marca.jsx';
import { useMedia } from '../lib/useMedia.js';
import { posicionSol, SOL_FIJO } from '../lib/sol.js';
import { ahoraChile, DIAS } from '../lib/dias.js';
import { estadoHorario, resumenHorario } from '../lib/horario.js';
import { distanciaKm, textoDistancia, puntoEnAnillo, distanciaABorde, agrandarAnillo, rectanguloEn } from '../lib/geo.js';
import { precio } from '../lib/formato.js';
import {
  IcoBuscar, IcoCerrar, IcoCubo, IcoFlecha, IcoMapa, IcoMas, IcoMenos, IcoMira, IcoPin, IcoFuego, IcoReloj,
  IcoSol, IcoLuna, IcoAtardecer, IcoUbicacion, IcoTelefono, IcoCompartir, IcoRuta, IcoWhatsApp,
  IcoArbol, IcoOla, IcoAncla, IcoMonte, iconoRubro,
} from '../components/Iconos.jsx';
import './mapa.css';

setWorkerUrl(urlWorker);

const VOLVIENDO = 'pch.volviendo';
const IR_A = 'pch.ir-a';
const PROMOS = 'Promos de hoy';
const FILTROS = ['Todos', PROMOS, ...rubros.filter((r) => r !== 'Todos')];

// Luz del mapa: "auto" sigue la hora real de San Antonio; los otros fijan un momento del día.
const MODOS = ['auto', 'dia', 'atardecer', 'noche'];
const ETIQUETA_MODO = { auto: 'AUTO', dia: 'DÍA', atardecer: 'TARDE', noche: 'NOCHE' };
const NOMBRE_MODO = { auto: 'hora real', dia: 'día', atardecer: 'atardecer', noche: 'noche' };
const NOMBRE_FASE = { dia: 'de día', amanecer: 'amaneciendo', atardecer: 'atardeciendo', noche: 'de noche' };
const ICONO_FASE = { dia: IcoSol, amanecer: IcoAtardecer, atardecer: IcoAtardecer, noche: IcoLuna };
const ICONO_HITO = { plaza: IcoArbol, playa: IcoOla, puerto: IcoAncla, paseo: IcoOla, cerro: IcoMonte };
// La plaza está pegada a Saikoon: su nombre aparece solo al acercarse, para no tapar el pin.
const ZOOM_HITO = { 'plaza-llolleo': 15.9 };

const activos = locales.filter((l) => l.estado === 'activo');
const calcularAmbiente = (modo, fecha) => ambientePara(modo === 'auto' ? posicionSol(fecha, ciudad.centro) : SOL_FIJO[modo]);
const localDelEnlace = () => {
  const q = new URLSearchParams(window.location.hash.split('?')[1] ?? '');
  return locales.find((l) => l.id === q.get('local'));
};

export default function Mapa() {
  const contenedor = useRef(null);
  const mapa = useRef(null);
  const [listo, setListo] = useState(false);
  const [fallo, setFallo] = useState(false);
  const [seleccion, setSeleccion] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState('Todos');
  const [rumbo, setRumbo] = useState(0);
  const [zoom, setZoom] = useState(ciudad.vistaInicial.zoom);
  const [es3D, setEs3D] = useState(true);
  const [elementos, setElementos] = useState({});
  const [elementosHitos, setElementosHitos] = useState({});
  const [hojaAbierta, setHojaAbierta] = useState(false);
  const [yo, setYo] = useState(null);
  const [ubicando, setUbicando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const escritorio = useMedia('(min-width: 900px)');
  const escritorioRef = useRef(escritorio);
  escritorioRef.current = escritorio;

  // Reloj: cada minuto se revisan el horario, la promo del día y la luz del mapa.
  const [ahora, setAhora] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setAhora(new Date()), 60000);
    return () => clearInterval(t);
  }, []);
  const { dia, minutos } = ahoraChile(ahora);

  const [modo, setModo] = useState('auto');
  const ambiente = useMemo(() => calcularAmbiente(modo, ahora), [modo, ahora]);
  const ambienteRef = useRef(ambiente);
  ambienteRef.current = ambiente;
  const ambienteAplicado = useRef(null);

  const estados = useMemo(
    () => Object.fromEntries(locales.map((l) => [l.id, estadoHorario(l.horario, { dia, minutos })])),
    [dia, minutos],
  );
  const distancias = useMemo(
    () => (yo ? Object.fromEntries(locales.map((l) => [l.id, distanciaKm(yo, l.coords)])) : {}),
    [yo],
  );

  const visibles = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return locales.filter((l) =>
      (filtro === 'Todos' || (filtro === PROMOS ? !!promoDelDia(l, dia) : l.rubro === filtro)) &&
      (!q || `${l.nombre} ${l.rubro} ${l.sector ?? ''}`.toLowerCase().includes(q) || (l.id === 'saikoon' && 'sushi handroll tabla promo'.includes(q))));
  }, [busqueda, filtro, dia]);

  const mostrarAviso = useCallback((texto) => setAviso({ texto, id: Date.now() }), []);
  useEffect(() => {
    if (!aviso) return undefined;
    const t = setTimeout(() => setAviso(null), 3600);
    return () => clearTimeout(t);
  }, [aviso]);

  // Márgenes de cámara para que el panel o la hoja no tapen lo enfocado.
  const relleno = () => (escritorioRef.current
    ? { left: 430, top: 110, right: 130, bottom: 50 }
    : { top: 150, bottom: 170, left: 40, right: 80 });

  // ---------- creación del mapa ----------
  useEffect(() => {
    const volviendo = sessionStorage.getItem(VOLVIENDO);
    const inicial = volviendo ? null : localDelEnlace();
    const saikoon = locales.find((l) => l.id === 'saikoon');
    let m;
    try {
      m = new MapaGL({
        container: contenedor.current,
        style: URL_ESTILO,
        transformStyle: crearTransformador(ambienteRef.current),
        center: volviendo ? saikoon.coords : ciudad.centro,
        ...(volviendo ? { zoom: 16.4, pitch: 66, bearing: -95 } : ciudad.vistaInicial),
        maxPitch: 78,
        attributionControl: false,
        canvasContextAttributes: { antialias: true },
        fadeDuration: 200,
      });
    } catch (e) {
      console.error(e);
      setFallo(true);
      return undefined;
    }
    mapa.current = m;
    ambienteAplicado.current = `auto:${ambienteRef.current.clave}`;
    if (import.meta.env.DEV) window.__mapa = m;
    m.addControl(new AttributionControl({ compact: true }), 'bottom-right');

    // Marcadores de locales y de lugares conocidos (el contenido lo pinta React con portales).
    const nuevoMarcador = (clase, coords, anchor) => {
      const el = document.createElement('div');
      el.className = clase;
      new Marker({ element: el, anchor }).setLngLat(coords).addTo(m);
      return el;
    };
    setElementos(Object.fromEntries(locales.map((l) => [l.id, nuevoMarcador('pin-raiz', l.coords, 'bottom')])));
    setElementosHitos(Object.fromEntries(hitos.map((h) => [h.id, nuevoMarcador('hito-raiz', h.coords, 'center')])));

    m.on('rotate', () => setRumbo(m.getBearing()));
    m.on('zoomend', () => setZoom(m.getZoom()));
    m.on('pitchend', () => setEs3D(m.getPitch() > 10));
    m.on('error', (e) => console.warn('Mapa:', e?.error?.message ?? e));

    // El edificio de cada local se pinta naranjo apenas cargan los edificios 3D de esa zona.
    const resaltarEdificios = () => {
      if (m.getZoom() < 14.5 || m.getSource('edificio-local') || !m.isSourceLoaded('openmaptiles')) return;
      // Si OpenStreetMap no tiene dibujado el edificio, se usa un volumen propio alineado con la calle.
      const encontrados = activos.map((l) => buscarEdificio(m, l.coords) ?? volumenLocal(l));
      m.addSource('edificio-local', { type: 'geojson', data: { type: 'FeatureCollection', features: encontrados } });
      m.addLayer({
        id: 'edificio-local', type: 'fill-extrusion', source: 'edificio-local', minzoom: 14,
        paint: {
          'fill-extrusion-color': NARANJA,
          'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 14, 0, 15.2, ['get', 'alto']],
          'fill-extrusion-base': 0,
          'fill-extrusion-opacity': 0.97,
          'fill-extrusion-vertical-gradient': true,
        },
      });
      m.off('moveend', resaltarEdificios);
      m.off('sourcedata', alCargarDatos);
    };
    const alCargarDatos = (e) => { if (e.sourceId === 'openmaptiles' && e.isSourceLoaded) resaltarEdificios(); };

    m.once('load', () => {
      setListo(true);
      setZoom(m.getZoom());
      // Resplandor naranjo en el suelo alrededor de cada local activo.
      m.addSource('locales-puntos', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: activos.map((l) => ({ type: 'Feature', properties: { id: l.id }, geometry: { type: 'Point', coordinates: l.coords } })) },
      });
      m.addLayer({
        id: 'local-halo', type: 'circle', source: 'locales-puntos',
        paint: {
          'circle-color': NARANJA,
          'circle-blur': 1,
          'circle-pitch-alignment': 'map',
          'circle-radius': ['interpolate', ['exponential', 2], ['zoom'], 12, 2, 20, 512],
          'circle-opacity': ambienteRef.current.pal.haloLocal,
        },
      }, 'edificios-3d');
      m.on('moveend', resaltarEdificios);
      m.on('sourcedata', alCargarDatos);

      if (volviendo) {
        sessionStorage.removeItem(VOLVIENDO);
        m.easeTo({ bearing: -72, duration: 2400, easing: (t) => 1 - (1 - t) ** 3 });
        return;
      }
      if (inicial) {
        // Enlace compartido de un local: el vuelo de entrada termina sobre ese local.
        setSeleccion(inicial.id);
        m.flyTo({ center: inicial.coords, zoom: 16.6, pitch: 66, bearing: -72, duration: 4200, curve: 1.25, essential: true, padding: relleno() });
        return;
      }
      // Vuelo de entrada: de la vista de la ciudad a la vista 3D de Llolleo.
      m.flyTo({ center: ciudad.centro, ...ciudad.vista3D, duration: 4200, curve: 1.25, essential: true });
    });
    return () => m.remove();
  }, []);

  // Cambia la luz del mapa cuando avanza la hora o se elige otro momento del día.
  useEffect(() => {
    const m = mapa.current;
    if (!listo || !m || ambienteAplicado.current === `${modo}:${ambiente.clave}`) return;
    ambienteAplicado.current = `${modo}:${ambiente.clave}`;
    aplicarAmbiente(m, ambiente);
  }, [ambiente, listo, modo]);

  // Punto azul con la ubicación del usuario.
  const marcadorYo = useRef(null);
  useEffect(() => {
    const m = mapa.current;
    if (!m || !yo) return;
    if (marcadorYo.current) { marcadorYo.current.setLngLat(yo); return; }
    const el = document.createElement('div');
    el.className = 'yo';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Tu ubicación');
    el.innerHTML = '<span class="yo__onda"></span><span class="yo__punto"></span>';
    marcadorYo.current = new Marker({ element: el }).setLngLat(yo).addTo(m);
  }, [yo]);

  // ---------- acciones ----------
  const enfocar = (l) => {
    setSeleccion(l.id);
    setHojaAbierta(false);
    const m = mapa.current;
    if (!m) return;
    m.flyTo({
      center: l.coords, zoom: 16.6, pitch: 66, bearing: m.getBearing() - 30, duration: 2200, essential: true,
      padding: escritorioRef.current ? { left: 420, top: 0, right: 0, bottom: 0 } : { bottom: 260, top: 0, left: 0, right: 0 },
    });
  };

  const irALocal = (l, destino) => {
    const m = mapa.current;
    sessionStorage.setItem(VOLVIENDO, '1');
    if (destino) sessionStorage.setItem(IR_A, destino);
    if (!m) { window.location.hash = l.ruta; return; }
    m.flyTo({ center: l.coords, zoom: 18.8, pitch: 74, bearing: m.getBearing() - 25, duration: 1100, essential: true });
    setTimeout(() => { window.location.hash = l.ruta; }, 850);
  };

  const recentrar = () => {
    setSeleccion(null);
    mapa.current?.flyTo({ center: ciudad.centro, ...ciudad.vista3D, duration: 2000, essential: true });
  };

  const alternar3D = () => {
    const m = mapa.current;
    if (!m) return;
    const a3D = m.getPitch() < 10;
    m.easeTo({ pitch: a3D ? ciudad.vista3D.pitch : 0, bearing: a3D ? ciudad.vista3D.bearing : 0, duration: 1200 });
    setEs3D(a3D);
  };

  const cambiarModo = () => {
    const siguiente = MODOS[(MODOS.indexOf(modo) + 1) % MODOS.length];
    setModo(siguiente);
    const amb = calcularAmbiente(siguiente, new Date());
    mostrarAviso(siguiente === 'auto'
      ? `Hora real: en ${ciudad.nombre} está ${NOMBRE_FASE[amb.fase]}.`
      : `Vista de ${NOMBRE_MODO[siguiente]}. Toca de nuevo para cambiar.`);
  };

  const ubicarme = () => {
    if (!('geolocation' in navigator) || !window.isSecureContext) {
      mostrarAviso('Tu ubicación funciona cuando la página está publicada con https.');
      return;
    }
    setUbicando(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUbicando(false);
        const p = [pos.coords.longitude, pos.coords.latitude];
        setYo(p);
        const cercano = activos.map((l) => ({ l, km: distanciaKm(p, l.coords) })).sort((a, b) => a.km - b.km)[0];
        if (distanciaKm(p, ciudad.centro) > 30) {
          mostrarAviso(`Estás ${textoDistancia(cercano.km)} de ${cercano.l.nombre}. Por ahora el mapa cubre ${ciudad.nombre}.`);
          return;
        }
        mostrarAviso(`${cercano.l.nombre} está ${textoDistancia(cercano.km)} de ti.`);
        const m = mapa.current;
        if (!m) return;
        const lngs = [p[0], cercano.l.coords[0]];
        const lats = [p[1], cercano.l.coords[1]];
        const cam = m.cameraForBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: relleno(), bearing: m.getBearing(), maxZoom: 16.4 });
        if (cam) m.flyTo({ ...cam, pitch: Math.min(m.getPitch(), 50), duration: 1800, essential: true });
      },
      (err) => {
        setUbicando(false);
        mostrarAviso(err.code === 1
          ? 'Activa el permiso de ubicación del navegador para ver qué tan cerca estás.'
          : 'No pudimos obtener tu ubicación. Inténtalo de nuevo.');
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  };

  const compartir = async (l) => {
    const url = `${window.location.origin}${window.location.pathname}#/?local=${l.id}`;
    const datos = { title: `${l.nombre} · Puerto con Hambre`, text: `${l.nombre}, ${l.direccion}. Mira la carta y pide por WhatsApp:`, url };
    if (navigator.share) {
      try { await navigator.share(datos); return; } catch (e) { if (e?.name === 'AbortError') return; }
    }
    mostrarAviso(await copiar(url) ? 'Enlace copiado. Pégalo donde quieras compartirlo.' : url);
  };

  const elegido = locales.find((l) => l.id === seleccion);
  const IcoAmbiente = modo === 'auto' ? ICONO_FASE[ambiente.fase] : ICONO_FASE[modo];

  return (
    <div className="mapa-app" data-fase={ambiente.fase} style={{ '--vineta': ambiente.pal.vineta.toFixed(2) }}>
      <div ref={contenedor} className="mapa-lienzo" aria-label={`Mapa 3D de ${ciudad.nombre} con los locales de Puerto con Hambre`} role="region" />
      <div className="mapa-vineta" aria-hidden="true" />

      {Object.entries(elementos).map(([id, el]) => {
        const l = locales.find((x) => x.id === id);
        return createPortal(
          <Pin local={l} activo={seleccion === id} atenuado={!visibles.includes(l)} promo={promoDelDia(l, dia)} estado={estados[id]} onClick={() => enfocar(l)} />,
          el,
          id,
        );
      })}
      {Object.entries(elementosHitos).map(([id, el]) => {
        const h = hitos.find((x) => x.id === id);
        return createPortal(<Hito hito={h} oculto={zoom < (ZOOM_HITO[id] ?? 0)} />, el, id);
      })}

      {/* Barra superior */}
      <header className="mapa-top">
        <a className="mapa-marca vidrio" href="#/" onClick={(e) => { e.preventDefault(); recentrar(); }} aria-label="Puerto con Hambre, volver a la vista de la ciudad">
          <Marca />
        </a>
        <label className="mapa-buscar vidrio">
          <IcoBuscar size={20} />
          <span className="sr-only">Buscar locales</span>
          <input
            type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Busca sushi, pizza, café…" autoComplete="off" enterKeyHint="search"
          />
          {busqueda && (
            <button type="button" className="mapa-buscar__limpiar" onClick={() => setBusqueda('')} aria-label="Borrar búsqueda">
              <IcoCerrar size={18} />
            </button>
          )}
        </label>
        <div className="mapa-chips" role="toolbar" aria-label="Filtrar locales">
          {FILTROS.map((r) => {
            const Ico = r === PROMOS ? IcoFuego : iconoRubro[r];
            return (
              <button key={r} type="button" className={`chip vidrio ${filtro === r ? 'chip--on' : ''} ${r === PROMOS ? 'chip--promo' : ''}`} aria-pressed={filtro === r} onClick={() => setFiltro(r)}>
                {Ico && <Ico size={16} />}{r}
              </button>
            );
          })}
        </div>
      </header>

      {/* Panel de locales: lateral en escritorio, hoja inferior en el teléfono */}
      <PanelLocales
        escritorio={escritorio}
        abierta={hojaAbierta}
        setAbierta={setHojaAbierta}
        visibles={visibles}
        seleccion={seleccion}
        elegido={elegido}
        dia={dia}
        estados={estados}
        distancias={distancias}
        onEnfocar={enfocar}
        onIr={irALocal}
        onCompartir={compartir}
        onCerrarSeleccion={() => setSeleccion(null)}
      />

      {/* Controles de cámara */}
      <div className="mapa-controles" role="group" aria-label="Controles del mapa">
        <button type="button" className="ctrl ctrl--zoom vidrio" onClick={() => mapa.current?.zoomIn()} aria-label="Acercar"><IcoMas /></button>
        <button type="button" className="ctrl ctrl--zoom vidrio" onClick={() => mapa.current?.zoomOut()} aria-label="Alejar"><IcoMenos /></button>
        <button type="button" className="ctrl vidrio" onClick={() => mapa.current?.easeTo({ bearing: 0, duration: 800 })} aria-label="Orientar al norte">
          <span className="brujula" style={{ transform: `rotate(${-rumbo}deg)` }} aria-hidden="true"><i /><b>N</b></span>
        </button>
        <button type="button" className="ctrl vidrio" onClick={alternar3D} aria-label={es3D ? 'Ver mapa plano' : 'Ver mapa en 3D'}>
          {es3D ? <IcoMapa /> : <IcoCubo />}<span className="ctrl__txt">{es3D ? '2D' : '3D'}</span>
        </button>
        <button type="button" className="ctrl vidrio" onClick={cambiarModo} aria-label={`Luz del mapa: ${NOMBRE_MODO[modo]}. Cambiar`}>
          <IcoAmbiente /><span className="ctrl__txt">{ETIQUETA_MODO[modo]}</span>
        </button>
        <button type="button" className={`ctrl vidrio ${yo ? 'ctrl--yo' : ''}`} onClick={ubicarme} aria-label="Ver qué tan cerca estoy" aria-busy={ubicando}>
          <IcoUbicacion className={ubicando ? 'girando' : undefined} />
        </button>
        <button type="button" className="ctrl vidrio" onClick={recentrar} aria-label="Volver a la vista de la ciudad"><IcoMira /></button>
      </div>

      {/* Avisos cortos (ubicación, enlace copiado, luz del mapa) */}
      <div className="mapa-aviso-zona" role="status" aria-live="polite">
        <AnimatePresence>
          {aviso && (
            <motion.p key={aviso.id} className="mapa-aviso vidrio" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              {aviso.texto}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Pantalla de carga */}
      <AnimatePresence>
        {!listo && !fallo && (
          <motion.div className="mapa-cargando" exit={{ opacity: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Marca grande />
              <p className="mapa-cargando__txt">Cargando el mapa de {ciudad.nombre}…</p>
              <span className="mapa-cargando__barra" aria-hidden="true"><i /></span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {fallo && (
        <div className="mapa-cargando">
          <div>
            <Marca grande />
            <p className="mapa-cargando__txt">Este dispositivo no pudo abrir el mapa 3D.</p>
            <a className="btn-naranja" href="#/saikoon">Ver carta de Saikoon Sushi <IcoFlecha size={18} /></a>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- utilidades ----------

/** Busca en los datos del mapa el edificio donde está el local (o el más cercano, a menos de 22 m). */
function buscarEdificio(m, coords) {
  let mejor = null;
  for (const f of m.querySourceFeatures('openmaptiles', { sourceLayer: 'building' })) {
    const g = f.geometry;
    const poligonos = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
    for (const poligono of poligonos) {
      const anillo = poligono[0];
      const d = puntoEnAnillo(coords, anillo) ? 0 : distanciaABorde(coords, anillo);
      if (d < 22 && (!mejor || d < mejor.d)) mejor = { d, anillo, alto: f.properties.render_height ?? 6 };
    }
  }
  if (!mejor) return null;
  // Un poco más grande y más alto que el original, para cubrirlo por completo.
  return {
    type: 'Feature',
    properties: { alto: Math.max(mejor.alto, 5) + 0.6 },
    geometry: { type: 'Polygon', coordinates: [agrandarAnillo(mejor.anillo, 1.04)] },
  };
}

/** Volumen naranjo de 14 × 16 m que marca el local cuando el mapa no trae su edificio. */
function volumenLocal(l) {
  return {
    type: 'Feature',
    properties: { alto: 10 },
    geometry: { type: 'Polygon', coordinates: [rectanguloEn(l.coords, 14, 16, l.orientacion)] },
  };
}

async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    try {
      const t = document.createElement('textarea');
      t.value = texto;
      t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t);
      t.select();
      const ok = document.execCommand('copy');
      t.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

// ---------- Marcadores ----------
function Pin({ local, activo, atenuado, promo, estado, onClick }) {
  const pronto = local.estado === 'pronto';
  const Ico = iconoRubro[local.rubro];
  const cerrado = estado && !estado.abierto;
  const etiqueta = pronto
    ? `${local.nombre}, próximamente`
    : [local.nombre, estado?.texto, promo && `promo de hoy ${precio(promo.precio)}`, 'ver en el mapa'].filter(Boolean).join(', ');
  return (
    <button
      type="button"
      className={`pin ${pronto ? 'pin--pronto' : 'pin--activo'} ${activo ? 'pin--sel' : ''} ${atenuado ? 'pin--off' : ''} ${cerrado ? 'pin--cerrado' : ''}`}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      aria-label={etiqueta}
    >
      {!pronto && <span className="pin__faro" aria-hidden="true" />}
      <span className="pin__cabeza">
        <span className="pin__logo">
          {pronto ? (Ico ? <Ico size={18} /> : <IcoPin size={18} />) : <img src={local.logo} alt="" width="44" height="44" />}
        </span>
        {estado && <i className={`pin__estado pin__estado--${estado.estado}`} aria-hidden="true" />}
        {promo && <span className="pin__promo" aria-hidden="true"><IcoFuego size={13} /> {precio(promo.precio)}</span>}
      </span>
      <span className="pin__etiqueta">{pronto ? 'Pronto' : local.nombre}</span>
      <span className="pin__palo" aria-hidden="true" />
      <span className="pin__onda" aria-hidden="true" />
    </button>
  );
}

function Hito({ hito, oculto }) {
  const Ico = ICONO_HITO[hito.tipo] ?? IcoPin;
  return (
    <span className={`hito ${oculto ? 'hito--oculto' : ''}`} aria-hidden="true">
      <span className="hito__ico"><Ico size={13} /></span>{hito.nombre}
    </span>
  );
}

function Estado({ estado, corto = false }) {
  if (!estado) return null;
  return <span className={`estado estado--${estado.estado}`}><i aria-hidden="true" />{corto ? estado.corto : estado.texto}</span>;
}

// ---------- Panel / hoja de locales ----------
const MUELLE_HOJA = { type: 'spring', damping: 32, stiffness: 300 };

function PanelLocales({ escritorio, abierta, setAbierta, visibles, seleccion, elegido, dia, estados, distancias, onEnfocar, onIr, onCompartir, onCerrarSeleccion }) {
  const hojaRef = useRef(null);
  const y = useMotionValue(0);
  const [cerradaY, setCerradaY] = useState(0);
  const abiertaRef = useRef(abierta);
  const conDistancia = (lista) => [...lista].sort((a, b) => (distancias[a.id] ?? 0) - (distancias[b.id] ?? 0));
  const activosVisibles = conDistancia(visibles.filter((l) => l.estado === 'activo'));
  const pronto = visibles.filter((l) => l.estado === 'pronto');

  // Hoja del teléfono: cerrada solo asoma la fila destacada. La posición se mide en píxeles
  // (alto de la hoja menos el asomo de la hoja en CSS), porque animar entre calc() con var() y 0 deja la hoja corrida.
  useLayoutEffect(() => {
    if (escritorio) return undefined;
    const el = hojaRef.current;
    const medir = () => {
      const c = el.offsetHeight - (parseFloat(getComputedStyle(el).scrollPaddingBottom) || 118);
      setCerradaY(c);
      y.jump(abiertaRef.current ? 0 : c);
    };
    medir();
    window.addEventListener('resize', medir);
    return () => window.removeEventListener('resize', medir);
  }, [escritorio, y]);

  useEffect(() => {
    abiertaRef.current = abierta;
    if (escritorio) return undefined;
    const animacion = animate(y, abierta ? 0 : cerradaY, MUELLE_HOJA);
    return () => animacion.stop();
  }, [abierta, escritorio, y, cerradaY]);

  const contenido = (
    <>
      <div className="panel__cabecera">
        <p className="panel__eyebrow"><IcoPin size={15} /> {ciudad.nombre}</p>
        <h1 className="panel__titulo">Dónde pedir hoy</h1>
        <p className="panel__bajada">Toca un local para verlo en el mapa y pedir directo por WhatsApp.</p>
      </div>

      <AnimatePresence initial={false}>
        {escritorio && elegido?.estado === 'pronto' && (
          <motion.div key="aviso" className="aviso-pronto" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <div className="aviso-pronto__in">
              <p><strong>{elegido.nombre}</strong> · Próximamente</p>
              <p>Este espacio es para un local que se sumará a la red de Puerto con Hambre.</p>
              <button type="button" className="aviso-pronto__cerrar" onClick={onCerrarSeleccion} aria-label="Cerrar aviso"><IcoCerrar size={18} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {activosVisibles.map((l) => (
        <TarjetaLocal
          key={l.id} local={l} seleccionado={seleccion === l.id} dia={dia}
          estado={estados[l.id]} promo={promoDelDia(l, dia)} distancia={distancias[l.id]}
          onEnfocar={() => onEnfocar(l)} onIr={() => onIr(l)} onIrPromo={() => onIr(l, 'promo')} onCompartir={() => onCompartir(l)}
        />
      ))}

      {pronto.length > 0 && (
        <section className="panel__pronto" aria-labelledby="titulo-pronto">
          <h2 id="titulo-pronto" className="panel__subtitulo">Próximamente en el mapa</h2>
          <ul>
            {pronto.map((l) => {
              const Ico = iconoRubro[l.rubro];
              return (
                <li key={l.id}>
                  <button type="button" className={`fila-pronto ${seleccion === l.id ? 'fila-pronto--sel' : ''}`} onClick={() => onEnfocar(l)}>
                    <span className="fila-pronto__ico">{Ico && <Ico size={20} />}</span>
                    <span className="fila-pronto__txt"><strong>{l.nombre}</strong><small>{l.rubro}</small></span>
                    <span className="fila-pronto__tag">Pronto</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {visibles.length === 0 && <p className="panel__vacio">No hay locales con ese filtro todavía.</p>}
      <p className="panel__pie">Mapa: © OpenStreetMap · OpenFreeMap · Terreno Mapzen. Los próximos locales tienen ubicación referencial.</p>
    </>
  );

  if (escritorio) {
    return (
      <motion.aside className="panel vidrio-oscuro" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} aria-label="Locales">
        <div className="panel__scroll">{contenido}</div>
      </motion.aside>
    );
  }

  const destacado = elegido ?? activosVisibles[0] ?? activos[0];
  return (
    <motion.aside
      className="hoja vidrio-oscuro"
      aria-label="Locales"
      ref={hojaRef}
      style={{ y }}
      drag="y"
      dragConstraints={{ top: 0, bottom: cerradaY }}
      dragElastic={0.12}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        const abrir = info.offset.y < -40 || info.velocity.y < -300 ? true : info.offset.y > 40 || info.velocity.y > 300 ? false : abierta;
        if (abrir !== abierta) setAbierta(abrir);
        else animate(y, abrir ? 0 : cerradaY, MUELLE_HOJA);
      }}
    >
      <button type="button" className="hoja__asa" onClick={() => setAbierta(!abierta)} aria-expanded={abierta} aria-label={abierta ? 'Bajar la lista de locales' : 'Subir la lista de locales'}>
        <i />
      </button>
      <FilaDestacada local={destacado} estado={destacado && estados[destacado.id]} distancia={destacado && distancias[destacado.id]} onIr={onIr} onCerrar={onCerrarSeleccion} />
      <div className="panel__scroll" onPointerDownCapture={(e) => { if (abierta && e.currentTarget.scrollTop > 0) e.stopPropagation(); }}>
        {contenido}
      </div>
    </motion.aside>
  );
}

function FilaDestacada({ local, estado, distancia, onIr, onCerrar }) {
  if (!local) return null;
  const pronto = local.estado === 'pronto';
  const Ico = iconoRubro[local.rubro];
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={local.id}
        className={`destacado ${pronto ? 'destacado--pronto' : ''}`}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25 }}
      >
        <span className="destacado__logo">{pronto ? (Ico && <Ico size={22} />) : <img src={local.logo} alt="" width="52" height="52" />}</span>
        <span className="destacado__txt">
          <strong>{local.nombre}</strong>
          <small>
            {pronto ? 'Próximamente en Puerto con Hambre' : estado ? <Estado estado={estado} corto /> : `${local.rubro} · ${local.sector ?? 'Delivery y retiro'}`}
            {!pronto && distancia != null && <> · {textoDistancia(distancia)}</>}
          </small>
        </span>
        {pronto ? (
          <button type="button" className="destacado__cerrar" onClick={onCerrar} aria-label="Cerrar"><IcoCerrar size={18} /></button>
        ) : (
          <button type="button" className="btn-naranja btn-chico" onClick={() => onIr(local)}>Ver carta <IcoFlecha size={16} /></button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function TarjetaLocal({ local, seleccionado, dia, estado, promo, distancia, onEnfocar, onIr, onIrPromo, onCompartir }) {
  const [rutas, setRutas] = useState(false);
  const [lng, lat] = local.coords;
  const horario = resumenHorario(local.horario);
  const saludo = encodeURIComponent(`Hola ${local.nombre}, los encontré en Puerto con Hambre.`);
  return (
    <motion.article
      layout
      className={`tarjeta-local ${seleccionado ? 'tarjeta-local--sel' : ''}`}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
    >
      <button type="button" className="tarjeta-local__foto" onClick={onEnfocar} aria-label={`Ver ${local.nombre} en el mapa`}>
        <img src={local.foto} alt={`Barco de sushi de ${local.nombre}`} loading="lazy" width="700" height="257" />
        <span className="tarjeta-local__logo"><img src={local.logo} alt="" width="56" height="56" /></span>
        <span className="tarjeta-local__ver"><IcoPin size={15} /> Ver en el mapa</span>
      </button>
      <div className="tarjeta-local__cuerpo">
        <div className="tarjeta-local__fila">
          <h2 className="tarjeta-local__nombre">{local.nombre}</h2>
          <span className="tarjeta-local__rubro">{local.rubro}</span>
        </div>
        {(estado || distancia != null) && (
          <p className="tarjeta-local__estado">
            <Estado estado={estado} />
            {distancia != null && <span className="tarjeta-local__dist">{textoDistancia(distancia)}</span>}
          </p>
        )}
        {local.direccion && <p className="tarjeta-local__dir"><IcoPin size={15} /> {local.direccion}</p>}

        {promo && (
          <button type="button" className="promo-hoy" onClick={onIrPromo}>
            <span className="promo-hoy__ico"><IcoFuego size={20} /></span>
            <span className="promo-hoy__txt">
              <small>Promo de hoy · {DIAS[dia].toLowerCase()}</small>
              <strong>{promo.corto ?? promo.nombre}</strong>
            </span>
            <span className="promo-hoy__precio">{precio(promo.precio)}</span>
          </button>
        )}

        <p className="tarjeta-local__resumen">{local.resumen}</p>
        <ul className="tarjeta-local__datos">
          {local.datos.map((d) => <li key={d}>{d}</li>)}
        </ul>

        <div className="acciones">
          <button type="button" className={`accion ${rutas ? 'accion--on' : ''}`} onClick={() => setRutas(!rutas)} aria-expanded={rutas} aria-label={`Cómo llegar a ${local.nombre}`}>
            <IcoRuta size={20} />Llegar
          </button>
          <a className="accion" href={`tel:${local.telefono}`} aria-label={`Llamar a ${local.nombre} al ${local.telefonoTexto}`}>
            <IcoTelefono size={20} />Llamar
          </a>
          <a className="accion" href={`https://wa.me/${local.whatsapp}?text=${saludo}`} target="_blank" rel="noopener noreferrer" aria-label={`Escribir a ${local.nombre} por WhatsApp`}>
            <IcoWhatsApp size={20} />WhatsApp
          </a>
          <button type="button" className="accion" onClick={onCompartir} aria-label={`Compartir ${local.nombre}`}>
            <IcoCompartir size={20} />Compartir
          </button>
        </div>
        <AnimatePresence initial={false}>
          {rutas && (
            <motion.div key="rutas" className="rutas" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}>
              <div className="rutas__in">
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`} target="_blank" rel="noopener noreferrer" aria-label="Ir con Google Maps">Google Maps</a>
                <a href={`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`} target="_blank" rel="noopener noreferrer" aria-label="Ir con Waze">Waze</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button type="button" className="btn-naranja btn-ancho" onClick={onIr}>
          Ver carta y pedir <IcoFlecha size={18} />
        </button>

        {horario.length > 0 && (
          <div className="horario">
            <p className="horario__titulo"><IcoReloj size={15} /> Horario</p>
            <ul>
              {horario.map((h) => <li key={h.dias}><span>{h.dias}</span><span>{h.horas}</span></li>)}
            </ul>
            {local.notaHorario && <p className="horario__nota">{local.notaHorario}</p>}
          </div>
        )}
      </div>
    </motion.article>
  );
}
