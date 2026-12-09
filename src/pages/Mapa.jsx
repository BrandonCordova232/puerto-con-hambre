import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react';
import { Map as MapaGL, Marker, AttributionControl, ScaleControl, setWorkerUrl } from 'maplibre-gl';
import urlWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import '@fontsource/alfa-slab-one';
import '@fontsource-variable/figtree';
import {
  MagnifyingGlassIcon, XIcon, PlusIcon, MinusIcon, SunIcon, MoonIcon, SunHorizonIcon, CrosshairIcon,
  NavigationArrowIcon, MapPinIcon, PhoneIcon, ShareNetworkIcon, SignpostIcon, WhatsappLogoIcon, ClockIcon,
  ChalkboardSimpleIcon, FishIcon, ShrimpIcon, PizzaIcon, HamburgerIcon, CoffeeIcon, StorefrontIcon,
  TreeIcon, WavesIcon, AnchorSimpleIcon, MountainsIcon, PersonSimpleWalkIcon, CarProfileIcon,
  ArrowUpIcon, ArrowUpLeftIcon, ArrowUpRightIcon, ArrowBendUpLeftIcon, ArrowBendUpRightIcon, ArrowUUpLeftIcon,
  ArrowCounterClockwiseIcon, FlagCheckeredIcon, CornersOutIcon, CaretDownIcon, ListNumbersIcon,
} from '@phosphor-icons/react';
import { URL_ESTILO, COLOR_LOCAL, crearTransformador, aplicarAmbiente, ambientePara, agregarBotes, aplicarLiviano, escalarTextos } from '../components/mapa/estilo.js';
import { dibujarRuta, borrarRuta, colorearRuta, resaltarTramo } from '../components/mapa/ruta.js';
import { ciudad, locales, rubros, hitos, promoDelDia, red } from '../data/locales.js';
import { Marca, BoteMeciendo } from '../components/mapa/Marca.jsx';
import { useMedia } from '../lib/useMedia.js';
import { posicionSol, SOL_FIJO } from '../lib/sol.js';
import { ahoraChile, DIAS } from '../lib/dias.js';
import { estadoHorario, resumenHorario } from '../lib/horario.js';
import { distanciaKm, textoDistancia, rumboHacia, puntoEnAnillo, distanciaABorde, agrandarAnillo, rectanguloEn } from '../lib/geo.js';
import { precio, plural } from '../lib/formato.js';
import { pedirRuta, textoMinutos, textoLargo, textoPaso, clasePaso, avanceEn, puntoEn } from '../lib/rutas.js';
import './mapa.css';

setWorkerUrl(urlWorker);

const VOLVIENDO = 'pch.volviendo';
const IR_A = 'pch.ir-a';
// Ya se vio el vuelo de entrada en esta sesión: las siguientes visitas abren directo en la vista 3D.
const VISTO = 'pch.visto';
// Si el mapa no termina de cargar en este tiempo, se ofrece reintentar o ir directo a la carta.
const ESPERA_MAXIMA = 12000;
const PROMOS = 'Promos de hoy';
const activos = locales.filter((l) => l.estado === 'activo');
// Solo se ofrecen como filtro los rubros que ya tienen un local donde pedir.
const FILTROS = ['Todos', PROMOS, ...rubros.filter((r) => r !== 'Todos' && activos.some((l) => l.rubro === r))];

const ICONO_RUBRO = { Sushi: FishIcon, Mariscos: ShrimpIcon, Pizza: PizzaIcon, Hamburguesas: HamburgerIcon, Café: CoffeeIcon };
const ICONO_HITO = { plaza: TreeIcon, playa: WavesIcon, puerto: AnchorSimpleIcon, paseo: WavesIcon, cerro: MountainsIcon };
// La plaza está pegada a Saikoon: su nombre aparece solo bien de cerca, para no chocar con la ficha del pin.
const ZOOM_HITO = { 'plaza-llolleo': 17.3 };
// Textos de la librería del mapa (lectores de pantalla y botón de créditos).
const TEXTOS_MAPA = {
  'Map.Title': 'Mapa',
  'Marker.Title': 'Marcador',
  'AttributionControl.ToggleAttribution': 'Mostrar u ocultar los créditos del mapa',
  'AttributionControl.MapFeedback': 'Reportar un error del mapa',
};

// Luz del mapa: "auto" sigue la hora real de San Antonio; los otros fijan un momento del día.
const MODOS = ['auto', 'dia', 'atardecer', 'noche'];
const ETIQUETA_MODO = { auto: 'Auto', dia: 'Día', atardecer: 'Tarde', noche: 'Noche' };
const NOMBRE_MODO = { auto: 'hora real', dia: 'día', atardecer: 'atardecer', noche: 'noche' };
const NOMBRE_FASE = { dia: 'de día', amanecer: 'amaneciendo', atardecer: 'atardeciendo', noche: 'de noche' };
const ICONO_FASE = { dia: SunIcon, amanecer: SunHorizonIcon, atardecer: SunHorizonIcon, noche: MoonIcon };
const ESTADO_PIN = { abierto: 'Abierto', pronto: 'Cierra pronto', cerrado: 'Cerrado' };
// Cómo llegar: bajo este largo en línea recta la ruta parte a pie; más lejos, en auto.
const KM_A_PIE = 1.5;
const MODOS_RUTA = [
  { id: 'pie', nombre: 'A pie', Icono: PersonSimpleWalkIcon, google: 'walking' },
  { id: 'auto', nombre: 'En auto', Icono: CarProfileIcon, google: 'driving' },
];
const ICONO_PASO = {
  salida: NavigationArrowIcon, llegada: FlagCheckeredIcon, rotonda: ArrowCounterClockwiseIcon, recto: ArrowUpIcon,
  'leve-derecha': ArrowUpRightIcon, 'leve-izquierda': ArrowUpLeftIcon, derecha: ArrowBendUpRightIcon,
  izquierda: ArrowBendUpLeftIcon, vuelta: ArrowUUpLeftIcon,
};
// Preferencias que se recuerdan en este teléfono o computador.
const GUARDADO_OPCIONES = 'pch.opciones';
const GUARDADO_MODO_RUTA = 'pch.modo-ruta';
const leerGuardado = (clave, porDefecto) => {
  try { return JSON.parse(localStorage.getItem(clave)) ?? porDefecto; } catch { return porDefecto; }
};
const guardar = (clave, valor) => { try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* sin espacio o bloqueado */ } };
const OPCIONES_INICIALES = { liviano: false, textosGrandes: false };
// Búsqueda sin tildes ni mayúsculas: "llolleo" encuentra "Llolleo" y "bellamar" encuentra "Paseo Bellamar".
const sinTildes = (t) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
// Color de la barra del navegador en el teléfono, igual a la barra superior de cada tema.
const COLOR_BARRA = { claro: '#1aa09b', oscuro: '#0c3c47' };

const calcularAmbiente = (modo, fecha) => ambientePara(modo === 'auto' ? posicionSol(fecha, ciudad.centro) : SOL_FIJO[modo]);
// La interfaz pasa a tema oscuro cuando el sol ya se puso en San Antonio.
const temaPara = (ambiente) => (ambiente.sol.elevacion > -4 ? 'claro' : 'oscuro');
// El mapa se oscurece antes que la interfaz (hora azul): los textos sobre el mapa siguen al mapa.
const tonoMapa = (ambiente) => (ambiente.sol.elevacion >= 5 ? 'claro' : 'oscuro');
const localDelEnlace = () => {
  const q = new URLSearchParams(window.location.hash.split('?')[1] ?? '');
  return activos.find((l) => l.id === q.get('local'));
};
const saikoon = locales.find((l) => l.id === 'saikoon');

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
  // Ruta hasta un local: { id, desde, modo, pie, auto }, donde pie y auto son
  // { estado: 'cargando' | 'lista' | 'error', distancia, duracion, linea }.
  // Sin ubicación todavía: { id, sinUbicacion: true }. Lejos de la ciudad: { id, lejos: km }.
  const [ruta, setRuta] = useState(null);
  const rutaRef = useRef(ruta);
  rutaRef.current = ruta;
  const controlRuta = useRef(null);
  // Indicación elegida en la lista (su tramo se resalta en amarillo).
  const [pasoActivo, setPasoActivo] = useState(null);
  // Recorrido en curso: la cámara te sigue y la franja de arriba dice el próximo giro.
  const [siguiendo, setSiguiendo] = useState(false);
  const siguiendoRef = useRef(siguiendo);
  siguiendoRef.current = siguiendo;
  const [camaraSigue, setCamaraSigue] = useState(true);
  const camaraSigueRef = useRef(camaraSigue);
  camaraSigueRef.current = camaraSigue;
  const [progreso, setProgreso] = useState(null);
  const [opciones, setOpciones] = useState(() => ({ ...OPCIONES_INICIALES, ...leerGuardado(GUARDADO_OPCIONES, {}) }));
  const opcionesRef = useRef(opciones);
  opcionesRef.current = opciones;
  // Texto para lectores de pantalla (rutas, giros, llegada), sin aviso visible.
  const [anuncio, setAnuncio] = useState('');
  const anunciar = useCallback((texto) => setAnuncio((a) => (a === texto ? `${texto}\u00a0` : texto)), []);
  const [hitoDestacado, setHitoDestacado] = useState(null);
  const buscarRef = useRef(null);
  const [aviso, setAviso] = useState(null);
  const [buscando, setBuscando] = useState(false);
  const [demora, setDemora] = useState(false);
  // Alto de la hoja cerrada en el teléfono (asa, fila del local y promo): lo mide la hoja.
  const [asomo, setAsomo] = useState(97);
  const asomoRef = useRef(asomo);
  asomoRef.current = asomo;
  const escritorio = useMedia('(min-width: 900px)');
  const escritorioRef = useRef(escritorio);
  escritorioRef.current = escritorio;

  // Si el mapa no carga a tiempo (sin red, o el servidor del mapa no responde), la pantalla de carga ofrece salidas.
  useEffect(() => {
    if (listo || fallo) return undefined;
    const t = setTimeout(() => setDemora(true), ESPERA_MAXIMA);
    return () => clearTimeout(t);
  }, [listo, fallo]);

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
  const tema = temaPara(ambiente);

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLOR_BARRA[tema]);
  }, [tema]);

  const estados = useMemo(
    () => Object.fromEntries(locales.map((l) => [l.id, estadoHorario(l.horario, { dia, minutos })])),
    [dia, minutos],
  );
  const distancias = useMemo(
    () => (yo ? Object.fromEntries(locales.map((l) => [l.id, distanciaKm(yo, l.coords)])) : {}),
    [yo],
  );

  const visibles = useMemo(() => {
    const q = sinTildes(busqueda.trim());
    return locales.filter((l) =>
      (filtro === 'Todos' || (filtro === PROMOS ? !!promoDelDia(l, dia) : l.rubro === filtro)) &&
      (!q || sinTildes(`${l.nombre} ${l.rubro} ${l.sector ?? ''}`).includes(q) || (l.id === 'saikoon' && 'sushi handroll tabla promo'.includes(q))));
  }, [busqueda, filtro, dia]);
  // Lugares conocidos de la ciudad: todos, o los que calzan con la búsqueda.
  const lugares = useMemo(() => {
    const q = sinTildes(busqueda.trim());
    return q ? hitos.filter((h) => sinTildes(h.nombre).includes(q)) : hitos;
  }, [busqueda]);

  const mostrarAviso = useCallback((texto) => setAviso({ texto, id: Date.now() }), []);
  useEffect(() => {
    if (!aviso) return undefined;
    const t = setTimeout(() => setAviso(null), 3600);
    return () => clearTimeout(t);
  }, [aviso]);

  // Márgenes de cámara: en el escritorio el panel ya no tapa el mapa; en el teléfono, la hoja sí.
  const relleno = () => (escritorioRef.current
    ? { left: 56, top: 56, right: 96, bottom: 56 }
    : { top: 32, bottom: asomoRef.current + 64, left: 32, right: 72 });
  // Para encuadrar una ruta: más margen arriba y a los lados, donde sobresale el bote del local.
  const rellenoRuta = () => (escritorioRef.current
    ? { top: 190, right: 150, bottom: 132, left: 130 }
    : { top: 170, right: 104, bottom: asomoRef.current + 40, left: 104 });
  // Durante el recorrido: arriba queda la franja con el próximo giro.
  const rellenoSeguir = () => (escritorioRef.current
    ? { top: 200, right: 110, bottom: 90, left: 70 }
    : { top: 200, right: 72, bottom: asomoRef.current + 70, left: 40 });
  // Encuadra unos puntos con un margen. El mapa guarda el margen del último vuelo (el de la hoja o
  // el panel) y cameraForBounds lo suma al que se le pide: por eso se le pide solo la diferencia.
  const encuadrar = (puntos, margen, { maxZoom, pitch, duration, bearing }) => {
    const m = mapa.current;
    if (!m) return;
    const guardado = m.getPadding();
    const extra = Object.fromEntries(['top', 'right', 'bottom', 'left'].map((k) => [k, Math.max(0, margen[k] - (guardado[k] ?? 0))]));
    const lngs = puntos.map((p) => p[0]);
    const lats = puntos.map((p) => p[1]);
    const cam = m.cameraForBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: extra, bearing: bearing ?? m.getBearing(), maxZoom });
    if (cam) m.flyTo({ ...cam, pitch: Math.min(m.getPitch(), pitch), duration });
  };
  // En el teléfono la cámara se inclina y se aleja un poco menos: así el mar de la caleta alcanza a verse.
  const vista3D = () => (escritorioRef.current ? ciudad.vista3D : { ...ciudad.vista3D, ...ciudad.vista3DTelefono });

  // ---------- creación del mapa ----------
  useEffect(() => {
    const volviendo = sessionStorage.getItem(VOLVIENDO);
    const inicial = volviendo ? null : localDelEnlace();
    const yaVisto = sessionStorage.getItem(VISTO);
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
        locale: TEXTOS_MAPA,
      });
    } catch (e) {
      console.error(e);
      setFallo(true);
      return undefined;
    }
    mapa.current = m;
    ambienteAplicado.current = `auto:${ambienteRef.current.clave}`;
    if (import.meta.env.DEV) { window.__mapa = m; window.__pch = { ruta: () => rutaRef.current }; }
    m.addControl(new AttributionControl({ compact: true }), 'bottom-right');
    // La escala va abajo a la izquierda (en el teléfono, arriba a la izquierda: abajo está la hoja).
    m.addControl(new ScaleControl({ maxWidth: 96, unit: 'metric' }), 'bottom-left');
    // El lienzo del mapa se maneja con el teclado: su ayuda se lee al enfocarlo y se ve en pantalla.
    m.getCanvas().setAttribute('aria-describedby', 'ayuda-mapa');
    // Si mueves el mapa a mano durante un recorrido, la cámara deja de seguirte hasta que tocas "Centrar".
    const soltarCamara = (e) => { if (e.originalEvent && siguiendoRef.current) setCamaraSigue(false); };
    for (const evento of ['dragstart', 'zoomstart', 'rotatestart', 'pitchstart']) m.on(evento, soltarCamara);
    // En el teléfono los créditos parten plegados (botón "i"): abiertos tapan los controles.
    // Igual quedan escritos al final de la lista de locales.
    const plegarCreditos = () => {
      if (escritorioRef.current) return;
      const creditos = contenedor.current?.querySelector('.maplibregl-ctrl-attrib');
      creditos?.classList.remove('maplibregl-compact-show');
      creditos?.removeAttribute('open');
    };
    m.on('resize', plegarCreditos);

    // Marcadores de locales y de lugares conocidos (el contenido lo pinta React con portales).
    const nuevoMarcador = (clase, coords, anchor) => {
      const el = document.createElement('div');
      el.className = clase;
      new Marker({ element: el, anchor }).setLngLat(coords).addTo(m);
      return el;
    };
    // Solo los locales donde ya se puede pedir van en el mapa; los próximos quedan en la lista.
    setElementos(Object.fromEntries(activos.map((l) => [l.id, nuevoMarcador('pin-raiz', l.coords, 'bottom')])));
    setElementosHitos(Object.fromEntries(hitos.map((h) => [h.id, nuevoMarcador('hito-raiz', h.coords, 'center')])));

    // Tocar el mapa fuera de un pin suelta el local elegido (arrastrar no cuenta como toque).
    m.on('click', (e) => {
      if (e.originalEvent?.target?.closest?.('.pin-raiz')) return;
      setSeleccion(null);
    });
    m.on('rotate', () => setRumbo(m.getBearing()));
    m.on('zoomend', () => setZoom(m.getZoom()));
    m.on('pitchend', () => setEs3D(m.getPitch() > 10));
    m.on('error', (e) => console.warn('Mapa:', e?.error?.message ?? e));

    // El edificio de cada local se pinta rojo señal apenas cargan los edificios 3D de esa zona.
    const resaltarEdificios = () => {
      if (m.getZoom() < 14.5 || m.getSource('edificio-local') || !m.isSourceLoaded('openmaptiles')) return;
      // Si OpenStreetMap no tiene dibujado el edificio, se usa un volumen propio alineado con la calle.
      const encontrados = activos.map((l) => buscarEdificio(m, l.coords) ?? volumenLocal(l));
      m.addSource('edificio-local', { type: 'geojson', data: { type: 'FeatureCollection', features: encontrados } });
      m.addLayer({
        id: 'edificio-local', type: 'fill-extrusion', source: 'edificio-local', minzoom: 14,
        paint: {
          'fill-extrusion-color': COLOR_LOCAL,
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

    // Los vuelos de cámara no son "esenciales": con movimiento reducido, MapLibre salta sin volar.
    m.once('load', () => {
      setListo(true);
      plegarCreditos();
      agregarBotes(m)
        .then(() => { if (opcionesRef.current.liviano) aplicarLiviano(m, true); })
        .catch((e) => console.warn('Botes de la caleta:', e));
      setZoom(m.getZoom());
      // Resplandor rojo en el suelo alrededor de cada local activo.
      m.addSource('locales-puntos', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: activos.map((l) => ({ type: 'Feature', properties: { id: l.id }, geometry: { type: 'Point', coordinates: l.coords } })) },
      });
      m.addLayer({
        id: 'local-halo', type: 'circle', source: 'locales-puntos',
        paint: {
          'circle-color': COLOR_LOCAL,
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
      sessionStorage.setItem(VISTO, '1');
      if (inicial) {
        // Enlace compartido de un local: el vuelo de entrada termina sobre ese local.
        setSeleccion(inicial.id);
        m.flyTo({ center: inicial.coords, zoom: 16.6, pitch: 66, bearing: -72, duration: 2400, curve: 1.25, padding: relleno() });
        return;
      }
      // Vuelo de entrada: de la vista de la ciudad a la vista 3D de Llolleo, con el local
      // en la parte del mapa que no tapan los controles ni la hoja. Solo la primera vez en la sesión.
      if (yaVisto) m.jumpTo({ center: ciudad.centro, ...vista3D(), padding: relleno() });
      else m.flyTo({ center: ciudad.centro, ...vista3D(), duration: 2000, curve: 1.25, padding: relleno() });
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

  // La ruta elegida se dibuja desde tu punto hasta el local, y la cámara la encuadra entera.
  const pasoRuta = ruta?.modo ? ruta[ruta.modo] : null;
  const rutaLista = pasoRuta?.estado === 'lista' ? pasoRuta : null;
  const tono = tonoMapa(ambiente);
  const tonoRef = useRef(tono);
  tonoRef.current = tono;
  useEffect(() => {
    const m = mapa.current;
    if (!listo || !m) return undefined;
    if (!rutaLista) { borrarRuta(m); return undefined; }
    const { id, desde, modo: modoRuta } = rutaRef.current;
    const destino = locales.find((l) => l.id === id).coords;
    setPasoActivo(null);
    // En pleno recorrido (ruta recalculada) la línea aparece de una y la cámara sigue contigo.
    const detener = dibujarRuta(m, {
      linea: rutaLista.linea, desde, hasta: destino, modo: modoRuta, tono: tonoRef.current,
      animar: !siguiendoRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
    if (siguiendoRef.current) return detener;
    // La cámara mira hacia el local desde tu punto: la ruta sube desde abajo de la pantalla y el bote
    // del local, que crece hacia arriba, no la tapa.
    encuadrar([desde, destino, ...rutaLista.linea], rellenoRuta(), { maxZoom: 16.8, pitch: 40, duration: 1600, bearing: rumboHacia(desde, destino) });
    const nombre = locales.find((l) => l.id === id).nombre;
    anunciar(`Ruta ${MODOS_RUTA.find((x) => x.id === modoRuta).nombre.toLowerCase()} hasta ${nombre}: ${textoMinutos(rutaLista.duracion)}, ${textoLargo(rutaLista.distancia)}. La ruta está dibujada en el mapa.`);
    return detener;
  }, [rutaLista, listo, anunciar]);

  // La indicación elegida se resalta en amarillo sobre la ruta.
  useEffect(() => {
    const m = mapa.current;
    if (!listo || !m) return;
    resaltarTramo(m, pasoActivo != null ? rutaLista?.pasos?.[pasoActivo]?.linea : null);
  }, [pasoActivo, rutaLista, listo]);

  // Opciones del mapa: liviano y nombres más grandes. Se recuerdan para la próxima visita.
  useEffect(() => {
    guardar(GUARDADO_OPCIONES, opciones);
    const m = mapa.current;
    if (!listo || !m) return;
    aplicarLiviano(m, opciones.liviano);
    escalarTextos(m, opciones.textosGrandes ? 1.3 : 1);
  }, [opciones, listo]);

  // Atajo de teclado: "/" lleva al buscador desde cualquier parte de la página.
  useEffect(() => {
    const alTeclear = (e) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      e.preventDefault();
      if (escritorioRef.current) buscarRef.current?.focus();
      else setBuscando(true);
    };
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, []);

  useEffect(() => {
    if (mapa.current && listo) colorearRuta(mapa.current, tono);
  }, [tono, listo]);

  // ---------- acciones ----------
  const enfocar = (l) => {
    setSeleccion(l.id);
    setHojaAbierta(false);
    const m = mapa.current;
    if (!m) return;
    m.flyTo({
      center: l.coords, zoom: 16.6, pitch: 66, bearing: m.getBearing() - 30, duration: 2200,
      padding: escritorioRef.current ? { top: 48, right: 72, bottom: 0, left: 0 } : { top: 0, right: 0, bottom: asomoRef.current + 84, left: 0 },
    });
  };

  const irALocal = (l, destino) => {
    const m = mapa.current;
    sessionStorage.setItem(VOLVIENDO, '1');
    if (destino) sessionStorage.setItem(IR_A, destino);
    if (!m) { window.location.hash = l.ruta; return; }
    m.flyTo({ center: l.coords, zoom: 18.8, pitch: 74, bearing: m.getBearing() - 25, duration: 1100 });
    setTimeout(() => { window.location.hash = l.ruta; }, 850);
  };

  const recentrar = () => {
    setSeleccion(null);
    mapa.current?.flyTo({ center: ciudad.centro, ...vista3D(), duration: 2000, padding: relleno() });
  };

  const alternar3D = () => {
    const m = mapa.current;
    if (!m) return;
    const a3D = m.getPitch() < 10;
    m.easeTo({ pitch: a3D ? vista3D().pitch : 0, bearing: a3D ? vista3D().bearing : 0, duration: 1200 });
    setEs3D(a3D);
  };

  // En el escritorio la luz se cambia desde los controles del mapa (un toque, el siguiente momento);
  // en el teléfono se elige en la lista, para no sumar otro botón sobre el mapa.
  const cambiarModo = () => {
    const siguiente = MODOS[(MODOS.indexOf(modo) + 1) % MODOS.length];
    setModo(siguiente);
    const amb = calcularAmbiente(siguiente, new Date());
    mostrarAviso(siguiente === 'auto'
      ? `Hora real: en ${ciudad.nombre} está ${NOMBRE_FASE[amb.fase]}.`
      : `Vista de ${NOMBRE_MODO[siguiente]}. Toca de nuevo para cambiar.`);
  };

  // Pide la ubicación del navegador y, si llega, sigue con `alObtener`.
  const obtenerUbicacion = (alObtener) => {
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
        alObtener(p);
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

  // Calcula la ruta a pie y en auto (primero la que corresponde a la distancia) y la dibuja.
  // Con `mantener` (te saliste de la ruta en pleno recorrido) se conserva el modo y el recorrido sigue.
  const calcularRuta = (l, p, { mantener = false } = {}) => {
    controlRuta.current?.abort();
    const km = distanciaKm(p, l.coords);
    if (!mantener) setSiguiendo(false);
    if (distanciaKm(p, ciudad.centro) > 30) { setRuta({ id: l.id, lejos: km }); return; }
    const control = new AbortController();
    controlRuta.current = control;
    // El modo que elegiste la última vez manda (a pie, solo si no queda muy lejos); si no, la distancia.
    const preferido = leerGuardado(GUARDADO_MODO_RUTA, null);
    const primero = mantener && rutaRef.current?.modo ? rutaRef.current.modo
      : preferido === 'auto' || (preferido === 'pie' && km < 5) ? preferido
        : km < KM_A_PIE ? 'pie' : 'auto';
    setRuta({ id: l.id, desde: p, modo: primero, pie: { estado: 'cargando' }, auto: { estado: 'cargando' } });
    // En el teléfono la hoja baja para que se vea la ruta; los minutos quedan en la fila de abajo.
    if (!mantener && !escritorioRef.current) setHojaAbierta(false);
    (async () => {
      for (const modoRuta of [primero, primero === 'pie' ? 'auto' : 'pie']) {
        let paso;
        try {
          paso = { estado: 'lista', ...(await pedirRuta(modoRuta, p, l.coords, control.signal)) };
        } catch (e) {
          if (e?.name === 'AbortError') return;
          console.warn('Ruta:', e);
          paso = { estado: 'error' };
        }
        if (control.signal.aborted) return;
        setRuta((a) => {
          if (a?.id !== l.id || a.desde !== p) return a;
          const nueva = { ...a, [modoRuta]: paso };
          // Si la ruta elegida no salió y la otra sí, se muestra la otra.
          const otra = nueva.modo === 'pie' ? 'auto' : 'pie';
          if (nueva[nueva.modo].estado === 'error' && nueva[otra].estado === 'lista') nueva.modo = otra;
          return nueva;
        });
      }
    })();
  };

  const abrirRuta = (l) => {
    setSeleccion(l.id);
    if (yo) calcularRuta(l, yo);
    else setRuta({ id: l.id, sinUbicacion: true });
  };
  const cerrarRuta = () => {
    controlRuta.current?.abort();
    setSiguiendo(false);
    setRuta(null);
  };
  const elegirModoRuta = (modoRuta) => {
    guardar(GUARDADO_MODO_RUTA, modoRuta);
    setRuta((a) => (a?.modo ? { ...a, modo: modoRuta } : a));
  };

  const localDeRuta = () => rutaRef.current && locales.find((l) => l.id === rutaRef.current.id);
  const verRutaCompleta = () => {
    const r = rutaRef.current;
    const paso = r?.modo && r[r.modo];
    if (paso?.estado !== 'lista') return;
    setPasoActivo(null);
    if (!escritorioRef.current) setHojaAbierta(false);
    const destino = localDeRuta().coords;
    encuadrar([r.desde, destino, ...paso.linea], rellenoRuta(), { maxZoom: 16.8, pitch: 40, duration: 1400, bearing: rumboHacia(r.desde, destino) });
  };
  // Tocar una indicación lleva la cámara a ese tramo, mirando hacia donde se avanza.
  const irAPaso = (i) => {
    const r = rutaRef.current;
    const tramo = r?.modo && r[r.modo]?.pasos?.[i];
    if (!tramo) return;
    setPasoActivo(i);
    if (!escritorioRef.current) setHojaAbierta(false);
    if (tramo.tipo === 'llegada') {
      mapa.current?.flyTo({ center: tramo.punto, zoom: 17.6, pitch: 60, duration: 1400, padding: rellenoRuta() });
      return;
    }
    encuadrar(tramo.linea, rellenoRuta(), { maxZoom: 17.6, pitch: 50, duration: 1400, bearing: tramo.rumbo });
  };

  // ---------- recorrido ----------
  // Cada posición nueva: dónde vas en la ruta, cuánto queda y cuál es el próximo giro.
  const fueraDeRuta = useRef({ veces: 0, ultima: 0 });
  const ultimoAnunciado = useRef(null);
  const alMoverse = (p, precision = 0) => {
    const r = rutaRef.current;
    const paso = r?.modo && r[r.modo];
    const local = localDeRuta();
    if (paso?.estado !== 'lista' || !local) return;
    const { recorrido, desvio } = avanceEn(paso.linea, paso.acumulado, p);
    const total = paso.acumulado.at(-1);
    const restante = Math.max(0, total - recorrido);
    if (distanciaKm(p, local.coords) * 1000 < 35 || restante < 20) {
      // Al llegar se guarda la ruta y la cámara muestra el local, con su carta a mano.
      setProgreso(null);
      cerrarRuta();
      mostrarAviso(`Llegaste a ${local.nombre}.`);
      anunciar(`Llegaste a ${local.nombre}.`);
      mapa.current?.flyTo({ center: local.coords, zoom: 17.4, pitch: 55, duration: 1400, padding: relleno() });
      return;
    }
    // Lejos de la línea dos veces seguidas (y con buena señal): se calcula otra ruta desde ahí.
    const f = fueraDeRuta.current;
    if (desvio > (r.modo === 'pie' ? 45 : 70) && precision < 60) {
      f.veces += 1;
      if (f.veces >= 2 && Date.now() - f.ultima > 20000) {
        f.veces = 0;
        f.ultima = Date.now();
        anunciar('Te saliste de la ruta. Calculando otra desde donde estás.');
        calcularRuta(local, p, { mantener: true });
        return;
      }
    } else f.veces = 0;
    const siguiente = paso.pasos.findIndex((t) => t.inicio > recorrido + 8);
    const hasta = siguiente >= 0 ? paso.pasos[siguiente].inicio - recorrido : restante;
    setProgreso({ restante, segundos: (paso.duracion * restante) / total, siguiente, hasta });
    if (siguiente >= 0 && ultimoAnunciado.current !== `${r.modo}:${siguiente}`) {
      ultimoAnunciado.current = `${r.modo}:${siguiente}`;
      anunciar(`En ${textoLargo(hasta)}, ${textoPaso(paso.pasos[siguiente], local.nombre).toLowerCase()}.`);
    }
    const m = mapa.current;
    if (camaraSigueRef.current && m) {
      const adelante = puntoEn(paso.linea, paso.acumulado, recorrido + 40);
      const rumboCamara = distanciaKm(p, adelante) > 0.005 ? rumboHacia(p, adelante) : m.getBearing();
      m.easeTo({ center: p, bearing: rumboCamara, zoom: r.modo === 'pie' ? 17.2 : 16.3, pitch: 55, duration: 900, padding: rellenoSeguir() });
    }
  };
  const alMoverseRef = useRef(alMoverse);
  alMoverseRef.current = alMoverse;

  useEffect(() => {
    if (!siguiendo) return undefined;
    // La pantalla no se apaga mientras vas camino al local (si el navegador lo permite).
    let pantalla = null;
    const mantenerPantalla = async () => {
      try { pantalla = await navigator.wakeLock?.request('screen'); } catch { /* sin permiso o sin soporte */ }
    };
    const alVolver = () => { if (document.visibilityState === 'visible') mantenerPantalla(); };
    mantenerPantalla();
    document.addEventListener('visibilitychange', alVolver);
    const vigia = navigator.geolocation.watchPosition(
      (pos) => {
        const p = [pos.coords.longitude, pos.coords.latitude];
        setYo(p);
        alMoverseRef.current(p, pos.coords.accuracy ?? 0);
      },
      (err) => {
        if (err.code !== 1) return;
        setSiguiendo(false);
        mostrarAviso('Activa el permiso de ubicación del navegador para seguir el recorrido.');
      },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 20000 },
    );
    return () => {
      navigator.geolocation.clearWatch(vigia);
      document.removeEventListener('visibilitychange', alVolver);
      pantalla?.release?.().catch(() => {});
    };
  }, [siguiendo, mostrarAviso]);

  const empezarRecorrido = () => {
    const r = rutaRef.current;
    if (!r?.modo || r[r.modo]?.estado !== 'lista') return;
    if (!('geolocation' in navigator) || !window.isSecureContext) {
      mostrarAviso('Tu ubicación funciona cuando la página está publicada con https.');
      return;
    }
    fueraDeRuta.current = { veces: 0, ultima: 0 };
    ultimoAnunciado.current = null;
    setPasoActivo(null);
    setCamaraSigue(true);
    setSiguiendo(true);
    if (!escritorioRef.current) setHojaAbierta(false);
    alMoverse(yo ?? r.desde);
  };
  const terminarRecorrido = () => {
    setSiguiendo(false);
    setProgreso(null);
    anunciar('Recorrido terminado. La ruta sigue en el mapa.');
    verRutaCompleta();
  };
  const centrarRecorrido = () => {
    setCamaraSigue(true);
    if (yo) alMoverse(yo);
  };

  // ---------- lugares ----------
  const irALugar = (h) => {
    setHojaAbierta(false);
    setHitoDestacado(h.id);
    anunciar(`${h.nombre} en el mapa.`);
    // Se acerca lo justo para que el nombre del lugar siga a la vista cuando se apague la marca.
    mapa.current?.flyTo({ center: h.coords, zoom: Math.max(16.2, ZOOM_HITO[h.id] ?? 0), pitch: 55, bearing: mapa.current.getBearing(), duration: 1800, padding: relleno() });
  };
  useEffect(() => {
    if (!hitoDestacado) return undefined;
    const t = setTimeout(() => setHitoDestacado(null), 4200);
    return () => clearTimeout(t);
  }, [hitoDestacado]);
  // Enter en el buscador: va al primer local que calza o, si no hay, al primer lugar.
  const irAlPrimerResultado = () => {
    const local = visibles.find((l) => l.estado === 'activo');
    if (local) { enfocar(local); return; }
    if (lugares.length > 0 && busqueda.trim()) irALugar(lugares[0]);
  };
  const rutaDesdeAqui = (l) => obtenerUbicacion((p) => calcularRuta(l, p));

  const ubicarme = () => obtenerUbicacion((p) => {
    // Con una ruta abierta, se vuelve a calcular desde el punto nuevo.
    const abierta = rutaRef.current && locales.find((l) => l.id === rutaRef.current.id);
    if (abierta) { calcularRuta(abierta, p); return; }
    const cercano = activos.map((l) => ({ l, km: distanciaKm(p, l.coords) })).sort((a, b) => a.km - b.km)[0];
    if (distanciaKm(p, ciudad.centro) > 30) {
      mostrarAviso(`Estás ${textoDistancia(cercano.km)} de ${cercano.l.nombre}. Por ahora el mapa cubre ${ciudad.nombre}.`);
      return;
    }
    mostrarAviso(`${cercano.l.nombre} está ${textoDistancia(cercano.km)} de ti.`);
    encuadrar([p, cercano.l.coords], rellenoRuta(), { maxZoom: 16.4, pitch: 50, duration: 1800 });
  });

  const compartir = async (l) => {
    const url = `${window.location.origin}${window.location.pathname}#/?local=${l.id}`;
    const datos = { title: `${l.nombre} en Puerto con Hambre`, text: `${l.nombre}, ${l.direccion}. Mira la carta y pide por WhatsApp:`, url };
    if (navigator.share) {
      try { await navigator.share(datos); return; } catch (e) { if (e?.name === 'AbortError') return; }
    }
    mostrarAviso(await copiar(url) ? 'Enlace copiado. Pégalo donde quieras compartirlo.' : url);
  };

  const elegido = locales.find((l) => l.id === seleccion);
  const IcoLuz = modo === 'auto' ? ICONO_FASE[ambiente.fase] : ICONO_FASE[modo];
  const filtrado = filtro !== 'Todos' || busqueda.trim() !== '';
  // En el teléfono el buscador se pliega en un botón para dejarle espacio a la marca.
  const buscadorVisible = escritorio || buscando || busqueda !== '';
  const cerrarBuscador = () => { setBusqueda(''); setBuscando(false); };

  const panel = (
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
      filtrado={filtrado}
      modo={modo}
      onModo={setModo}
      onAsomo={setAsomo}
      onLimpiar={() => { setFiltro('Todos'); setBusqueda(''); }}
      onEnfocar={enfocar}
      onIr={irALocal}
      onCompartir={compartir}
      ruta={ruta}
      ubicando={ubicando}
      onRuta={(l) => (ruta?.id === l.id ? cerrarRuta() : abrirRuta(l))}
      onCerrarRuta={cerrarRuta}
      onModoRuta={elegirModoRuta}
      onRutaDesdeAqui={rutaDesdeAqui}
      pasoActivo={pasoActivo}
      onPaso={irAPaso}
      onVerRuta={verRutaCompleta}
      lugares={lugares}
      buscandoTexto={busqueda.trim() !== ''}
      onLugar={irALugar}
      opciones={opciones}
      onOpciones={(cambio) => setOpciones((o) => ({ ...o, ...cambio }))}
    />
  );

  return (
    <div
      className={`pch ${listo ? 'pch--listo' : ''} ${siguiendo ? 'pch--siguiendo' : ''}`} data-tema={tema} data-mapa={tono} data-fase={ambiente.fase}
      data-textos={opciones.textosGrandes ? 'grandes' : undefined}
      style={escritorio ? undefined : { '--asomo': `${asomo}px` }}
    >
      {/* El enlace no cambia el hash: la app usa el hash para sus rutas. */}
      <a
        className="saltar" href="#lista-locales"
        onClick={(e) => { e.preventDefault(); setHojaAbierta(true); document.getElementById('lista-locales')?.focus(); }}
      >
        Ir a la lista de locales
      </a>

      <header className={`barra ${buscadorVisible && !escritorio ? 'barra--buscando' : ''}`}>
        {(escritorio || !buscadorVisible) && (
          <a className="barra__marca" href="#/" onClick={(e) => { e.preventDefault(); recentrar(); }} aria-label="Puerto con Hambre, volver a la vista de la ciudad">
            <Marca />
          </a>
        )}
        {buscadorVisible ? (
          <label className="buscar">
            <MagnifyingGlassIcon size={20} aria-hidden="true" />
            <span className="sr-only">Buscar locales y lugares</span>
            <input
              ref={buscarRef} type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') cerrarBuscador();
                if (e.key === 'Enter') { e.preventDefault(); irAlPrimerResultado(); }
              }}
              aria-keyshortcuts="/"
              placeholder="Busca sushi, pizza, un lugar…" autoComplete="off" enterKeyHint="go"
              autoFocus={!escritorio && buscando}
            />
            {(busqueda || !escritorio) && (
              <button
                type="button" className="buscar__limpiar"
                onClick={() => (escritorio ? setBusqueda('') : cerrarBuscador())}
                aria-label={escritorio ? 'Borrar búsqueda' : 'Cerrar búsqueda'}
              >
                <XIcon size={18} />
              </button>
            )}
          </label>
        ) : (
          <button type="button" className="boton-icono barra__buscar" onClick={() => setBuscando(true)} aria-label="Buscar locales">
            <MagnifyingGlassIcon size={22} />
          </button>
        )}
        <div className="filtros" role="toolbar" aria-label="Filtrar locales">
          {FILTROS.map((r) => {
            const Ico = r === PROMOS ? ChalkboardSimpleIcon : ICONO_RUBRO[r];
            return (
              <button
                key={r} type="button" aria-pressed={filtro === r} onClick={() => setFiltro(r)}
                className={`filtro ${r === PROMOS ? 'filtro--promo' : ''}`}
              >
                {Ico && <Ico size={18} weight={r === PROMOS ? 'bold' : 'regular'} aria-hidden="true" />}{r}
              </button>
            );
          })}
        </div>
      </header>

      <main className="cuerpo">
        {escritorio && panel}

        <div className="zona-mapa">
          <div ref={contenedor} className="lienzo" role="region" aria-label={`Mapa 3D de ${ciudad.nombre} con los locales de Puerto con Hambre`} />
          {/* Se ve al llegar al mapa con el teclado (y el lector de pantalla la lee al enfocarlo). */}
          <p id="ayuda-mapa" className="ayuda-teclado">
            Flechas para mover el mapa, + y − para acercar, Mayús con flechas para girar e inclinar. Con / vas al buscador.
          </p>

          {Object.entries(elementos).map(([id, el]) => {
            const l = locales.find((x) => x.id === id);
            return createPortal(
              <Pin
                local={l} indice={locales.indexOf(l)} activo={seleccion === id} atenuado={!visibles.includes(l)}
                promo={promoDelDia(l, dia)} estado={estados[id]} onClick={() => enfocar(l)}
              />,
              el,
              id,
            );
          })}
          {Object.entries(elementosHitos).map(([id, el]) => {
            const h = hitos.find((x) => x.id === id);
            return createPortal(<Hito hito={h} oculto={zoom < (ZOOM_HITO[id] ?? 0) && hitoDestacado !== id} destacado={hitoDestacado === id} />, el, id);
          })}

          {/* Controles de cámara */}
          <div className="controles" role="group" aria-label="Controles del mapa">
            <div className="grupo grupo--zoom">
              <button type="button" className="ctrl" onClick={() => mapa.current?.zoomIn()} aria-label="Acercar"><PlusIcon size={20} /></button>
              <button type="button" className="ctrl" onClick={() => mapa.current?.zoomOut()} aria-label="Alejar"><MinusIcon size={20} /></button>
            </div>
            <div className="grupo">
              <button type="button" className="ctrl" onClick={() => mapa.current?.easeTo({ bearing: 0, duration: 800 })} aria-label="Orientar al norte" title="Orientar al norte">
                <span className="brujula" style={{ transform: `rotate(${-rumbo}deg)` }} aria-hidden="true" />
              </button>
              <button type="button" className="ctrl ctrl--txt" onClick={alternar3D} aria-label={es3D ? 'Ver mapa plano' : 'Ver mapa en 3D'}>
                {es3D ? '2D' : '3D'}
              </button>
              {escritorio && (
                <button type="button" className="ctrl ctrl--luz" onClick={cambiarModo} aria-label={`Luz del mapa: ${NOMBRE_MODO[modo]}. Cambiar`}>
                  <IcoLuz size={20} aria-hidden="true" /><span>{ETIQUETA_MODO[modo]}</span>
                </button>
              )}
            </div>
            <div className="grupo">
              <button type="button" className={`ctrl ${yo ? 'ctrl--yo' : ''}`} onClick={ubicarme} aria-label="Ver qué tan cerca estoy" aria-busy={ubicando} title="Qué tan cerca estoy">
                <NavigationArrowIcon size={20} weight={yo ? 'fill' : 'regular'} className={ubicando ? 'girando' : undefined} />
              </button>
              <button type="button" className="ctrl" onClick={recentrar} aria-label="Volver a la vista de la ciudad" title="Volver a la vista de la ciudad">
                <CrosshairIcon size={20} />
              </button>
            </div>
          </div>

          {/* Recorrido: arriba el próximo giro; abajo, el botón para empezarlo. */}
          {rutaLista && !siguiendo && (
            <button type="button" className="empezar" onClick={empezarRecorrido}>
              <NavigationArrowIcon size={20} weight="fill" aria-hidden="true" />
              <span>Empezar<span className="empezar__mas"> recorrido</span></span>
            </button>
          )}
          <div className="arriba">
            {siguiendo && rutaLista && (
              <Navegacion
                local={locales.find((l) => l.id === ruta.id)} paso={rutaLista} progreso={progreso}
                camaraSigue={camaraSigue} onCentrar={centrarRecorrido} onTerminar={terminarRecorrido}
              />
            )}
          {/* Avisos cortos (ubicación, enlace copiado, luz del mapa) */}
          <div className="avisos" role="status" aria-live="polite">
            <AnimatePresence>
              {aviso && (
                <motion.p
                  key={aviso.id} className="aviso"
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] } }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                >
                  {aviso.texto}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          </div>
          <div className="sr-only" role="status" aria-live="polite">{anuncio}</div>
        </div>

        {!escritorio && panel}
      </main>

      {/* Pantalla de carga: llega el bote de la marca. Si tarda demasiado, ofrece salidas. */}
      <AnimatePresence>
        {!listo && !fallo && (
          <motion.div className="cargando" exit={{ opacity: 0 }} transition={{ duration: 0.45, delay: 0.15 }}>
            <div className="cargando__in">
              <BoteMeciendo />
              <div role="status" aria-live="polite">
                <p className="cargando__marca">Puerto con Hambre</p>
                {demora ? (
                  <SinMapa
                    texto={navigator.onLine
                      ? 'El mapa está tardando más de lo normal. Puedes reintentar o pedir directo.'
                      : 'No hay conexión a internet. Revisa tu señal y reintenta.'}
                    reintentar
                  />
                ) : (
                  <>
                    <p className="cargando__txt">Cargando el mapa de {ciudad.nombre}…</p>
                    <span className="cargando__barra" aria-hidden="true"><i /></span>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {fallo && (
        <div className="cargando">
          <div className="cargando__in">
            <BoteMeciendo />
            <div>
              <p className="cargando__marca">Puerto con Hambre</p>
              <SinMapa texto="Este dispositivo no pudo abrir el mapa 3D, pero igual puedes pedir." />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Salidas cuando no hay mapa: reintentar, ir directo a la carta o escribir al local. */
function SinMapa({ texto, reintentar = false }) {
  return (
    <>
      <p className="cargando__txt">{texto}</p>
      <div className="cargando__acciones">
        {reintentar && <button type="button" className="btn btn--primario" onClick={() => window.location.reload()}>Reintentar</button>}
        <a className={`btn ${reintentar ? 'btn--secundario' : 'btn--primario'}`} href={saikoon.ruta}>Ver la carta de {saikoon.nombre}</a>
      </div>
      <a className="enlace cargando__wsp" href={`https://wa.me/${saikoon.whatsapp}`} target="_blank" rel="noopener noreferrer">
        O escríbele por WhatsApp a {saikoon.nombre}
      </a>
    </>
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

/** Volumen de 14 × 16 m que marca el local cuando el mapa no trae su edificio. */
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

/** "Delivery y retiro, pedidos por WhatsApp y tablas desde $6.000." */
function enFrase(lista) {
  const partes = lista.map((t, i) => (i === 0 ? t : t.charAt(0).toLowerCase() + t.slice(1)));
  if (partes.length < 2) return `${partes[0] ?? ''}.`;
  return `${partes.slice(0, -1).join(', ')} y ${partes.at(-1)}.`;
}

// ---------- Marcadores ----------
function Pin({ local, indice, activo, atenuado, promo, estado, onClick }) {
  const cerrado = estado && !estado.abierto;
  const etiqueta = [local.nombre, estado?.texto, promo && `promo de hoy ${precio(promo.precio)}`, 'ver en el mapa'].filter(Boolean).join(', ');
  const clases = ['pin', activo && 'pin--sel', atenuado && 'pin--off', cerrado && 'pin--cerrado'];
  return (
    <button
      type="button"
      className={clases.filter(Boolean).join(' ')}
      style={{ '--i': indice }}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      aria-label={etiqueta}
    >
      {/* El local es un bote de la caleta: el nombre va en la tabla de proa, sobre el casco. */}
      <span className="pin__bote" aria-hidden="true">
        <span className="pin__tabla">
          <img className="pin__logo" src={local.logo} alt="" width="30" height="30" />
          <span className="pin__txt">
            <strong>{local.nombre}</strong>
            {/* Cerrado, el pin dice cuándo abre: "Cerrado · abre 12:00". */}
            {estado && <small><i className={`punto punto--${estado.estado}`} />{cerrado ? estado.corto : ESTADO_PIN[estado.estado]}</small>}
          </span>
        </span>
        <span className="pin__casco" />
      </span>
      {/* La promo de hoy cuelga del bote como la pizarra de una picada. */}
      {promo && (
        <span className="pin__colgante" aria-hidden="true">
          <span className="pin__pizarra">
            <span className="pin__hoy">Hoy</span>
            <span className="pin__precio">{precio(promo.precio)}</span>
          </span>
        </span>
      )}
      <span className="pin__mastil" aria-hidden="true" />
      <span className="pin__boya" aria-hidden="true" />
    </button>
  );
}

function Hito({ hito, oculto, destacado }) {
  const Ico = ICONO_HITO[hito.tipo] ?? MapPinIcon;
  return (
    <span className={`hito ${oculto ? 'hito--oculto' : ''} ${destacado ? 'hito--destacado' : ''}`} aria-hidden="true">
      <Ico size={14} weight="bold" />{hito.nombre}
    </span>
  );
}

function Estado({ estado, corto = false }) {
  if (!estado) return null;
  return <span className={`estado estado--${estado.estado}`}><i className={`punto punto--${estado.estado}`} aria-hidden="true" />{corto ? estado.corto : estado.texto}</span>;
}

// ---------- Panel / hoja de locales ----------
const MUELLE_HOJA = { type: 'spring', damping: 32, stiffness: 300 };

function PanelLocales({ escritorio, abierta, setAbierta, visibles, seleccion, elegido, dia, estados, distancias, filtrado, modo, onModo, onAsomo, onLimpiar, onEnfocar, onIr, onCompartir, ruta, ubicando, onRuta, onCerrarRuta, onModoRuta, onRutaDesdeAqui, pasoActivo, onPaso, onVerRuta, lugares, buscandoTexto, onLugar, opciones, onOpciones }) {
  const hojaRef = useRef(null);
  const filaRef = useRef(null);
  const y = useMotionValue(0);
  const [cerradaY, setCerradaY] = useState(0);
  const cerradaMV = useMotionValue(0);
  const abiertaRef = useRef(abierta);
  // La lista aparece a medida que se sube la hoja; cerrada, no se ve ni recibe toques.
  const opacidadLista = useTransform([y, cerradaMV], ([v, c]) => (c > 0 ? Math.min(1, Math.max(0, (c - v) / 140)) : 1));
  const toquesLista = useTransform(opacidadLista, (o) => (o < 0.05 ? 'none' : 'auto'));
  const conDistancia = (lista) => [...lista].sort((a, b) => (distancias[a.id] ?? 0) - (distancias[b.id] ?? 0));
  const activosVisibles = conDistancia(visibles.filter((l) => l.estado === 'activo'));
  const pronto = visibles.filter((l) => l.estado === 'pronto');
  const abiertos = activos.filter((l) => estados[l.id]?.abierto).length;
  // Teléfono: la fila de arriba sigue al filtro (el local elegido, o el primer resultado).
  const destacado = escritorio ? null : (elegido ?? activosVisibles[0] ?? pronto[0] ?? activos[0]);

  // Hoja del teléfono: cerrada asoma el asa, la fila del local y su promo. Ese alto cambia según el
  // local (con o sin promo), así que se mide en píxeles cada vez que cambia la fila. La zona segura
  // de abajo (iPhone) llega en scroll-padding-bottom, que el navegador ya entrega en píxeles.
  useLayoutEffect(() => {
    if (escritorio) return undefined;
    const el = hojaRef.current;
    let primera = true;
    const medir = () => {
      const asa = el.querySelector('.hoja__asa')?.offsetHeight ?? 24;
      const seguro = parseFloat(getComputedStyle(el).scrollPaddingBottom) || 0;
      const visible = Math.round(asa + (filaRef.current?.offsetHeight ?? 73) + seguro);
      const c = el.offsetHeight - visible;
      setCerradaY(c);
      cerradaMV.set(c);
      onAsomo(visible);
      // La primera vez se ubica sin animar; después, el muelle lleva la hoja al nuevo alto.
      if (primera) y.jump(abiertaRef.current ? 0 : c);
      primera = false;
    };
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    if (filaRef.current) observador.observe(filaRef.current);
    return () => observador.disconnect();
  }, [escritorio, y, cerradaMV, onAsomo]);

  useEffect(() => {
    abiertaRef.current = abierta;
    if (escritorio) return undefined;
    const animacion = animate(y, abierta ? 0 : cerradaY, MUELLE_HOJA);
    return () => animacion.stop();
  }, [abierta, escritorio, y, cerradaY]);

  const contenido = (
    <>
      {/* En el teléfono la fila de arriba ya nombra el local: el título queda para lectores de pantalla. */}
      <div className={escritorio ? 'panel__cabeza' : 'sr-only'}>
        <h1 id="titulo-locales" className="panel__titulo">Dónde pedir hoy</h1>
        <p className="panel__resumen">
          {abiertos === 0 ? 'Ningún local abierto ahora' : `${plural(abiertos, 'local abierto', 'locales abiertos')} ahora`} en {ciudad.nombre}.
        </p>
      </div>

      {activosVisibles.map((l) => (
        <TarjetaLocal
          key={l.id} local={l} compacta={destacado?.id === l.id} seleccionado={seleccion === l.id} dia={dia}
          estado={estados[l.id]} promo={promoDelDia(l, dia)} distancia={distancias[l.id]}
          onEnfocar={() => onEnfocar(l)} onIr={() => onIr(l)} onIrPromo={() => onIr(l, 'promo')} onCompartir={() => onCompartir(l)}
          ruta={ruta?.id === l.id ? ruta : null} ubicando={ubicando}
          onRuta={() => onRuta(l)} onModoRuta={onModoRuta} onRutaDesdeAqui={() => onRutaDesdeAqui(l)}
          pasoActivo={pasoActivo} onPaso={onPaso} onVerRuta={onVerRuta}
        />
      ))}

      {activosVisibles.length === 0 && (
        <div className="vacio">
          <p>{pronto.length > 0 ? 'Todavía no hay dónde pedir eso en el mapa. Abajo verás lo que viene.' : 'Ningún local coincide con ese filtro o búsqueda.'}</p>
          <button type="button" className="btn btn--secundario" onClick={onLimpiar}>Ver todos los locales</button>
        </div>
      )}
      {filtrado && activosVisibles.length > 0 && (
        <button type="button" className="enlace" onClick={onLimpiar}>Quitar filtros</button>
      )}

      {lugares.length > 0 && (
        <section className="lugares" aria-labelledby="titulo-lugares">
          <h2 id="titulo-lugares" className="pronto__titulo">{buscandoTexto ? 'Lugares que calzan' : `Lugares de ${ciudad.nombre}`}</h2>
          <ul className="lugares__lista">
            {lugares.map((h) => {
              const Ico = ICONO_HITO[h.tipo] ?? MapPinIcon;
              return (
                <li key={h.id}>
                  <button type="button" className="lugar" onClick={() => onLugar(h)} aria-label={`Ver ${h.nombre} en el mapa`}>
                    <Ico size={18} weight="bold" aria-hidden="true" />{h.nombre}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {pronto.length > 0 && (
        <section className="pronto" aria-labelledby="titulo-pronto">
          <h2 id="titulo-pronto" className="pronto__titulo">Próximamente en el mapa</h2>
          <ul>
            {pronto.map((l) => {
              const Ico = ICONO_RUBRO[l.rubro] ?? StorefrontIcon;
              return (
                <li key={l.id} className="fila-pronto">
                  <span className="fila-pronto__ico" aria-hidden="true"><Ico size={20} /></span>
                  <span className="fila-pronto__txt"><strong>{l.nombre}</strong><small>{l.rubro}</small></span>
                  <span className="fila-pronto__tag">Pronto</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <Sumate />
      {!escritorio && <LuzMapa modo={modo} onModo={onModo} />}
      <OpcionesMapa opciones={opciones} onCambiar={onOpciones} />
      <p className="panel__pie">Mapa: © OpenStreetMap, OpenFreeMap y Mapzen. Rutas: FOSSGIS.</p>
    </>
  );

  if (escritorio) {
    return (
      <aside id="lista-locales" className="panel" aria-labelledby="titulo-locales" tabIndex={-1}>
        {contenido}
      </aside>
    );
  }

  return (
    <motion.aside
      id="lista-locales"
      tabIndex={-1}
      className={`hoja ${abierta ? 'hoja--abierta' : ''}`}
      aria-labelledby="titulo-locales"
      ref={hojaRef}
      style={{ y }}
      drag="y"
      dragConstraints={{ top: 0, bottom: cerradaY }}
      dragElastic={0.12}
      dragMomentum={false}
      onFocus={(e) => { if (!abierta && e.target.closest('.hoja__scroll')) setAbierta(true); }}
      onDragEnd={(_, info) => {
        const abrir = info.offset.y < -40 || info.velocity.y < -300 ? true : info.offset.y > 40 || info.velocity.y > 300 ? false : abierta;
        if (abrir !== abierta) setAbierta(abrir);
        else animate(y, abrir ? 0 : cerradaY, MUELLE_HOJA);
      }}
    >
      <button type="button" className="hoja__asa" onClick={() => setAbierta(!abierta)} aria-expanded={abierta} aria-label={abierta ? 'Bajar la lista de locales' : 'Subir la lista de locales'}>
        <i />
      </button>
      <div ref={filaRef} className="hoja__fila">
        <FilaDestacada
          local={destacado} estado={destacado && estados[destacado.id]} distancia={destacado && distancias[destacado.id]}
          promo={destacado && promoDelDia(destacado, dia)} dia={dia} abierta={abierta}
          onAbrir={() => setAbierta(!abierta)} onIr={onIr}
          ruta={destacado && ruta?.id === destacado.id && ruta.modo ? ruta : null} onModoRuta={onModoRuta} onCerrarRuta={onCerrarRuta}
        />
      </div>
      {/* Abierta, la lista se desplaza sin arrastrar la hoja: se baja desde el asa o la fila de arriba. */}
      <motion.div
        className="hoja__scroll"
        style={{ opacity: opacidadLista, pointerEvents: toquesLista }}
        onPointerDownCapture={(e) => { if (abierta) e.stopPropagation(); }}
      >
        {contenido}
      </motion.div>
    </motion.aside>
  );
}

/** Fila de la hoja cerrada: el local, su estado y la promo de hoy, a un toque de la carta. */
function FilaDestacada({ local, estado, distancia, promo, dia, abierta, onAbrir, onIr, ruta, onModoRuta, onCerrarRuta }) {
  if (!local) return null;
  const pronto = local.estado === 'pronto';
  const Ico = ICONO_RUBRO[local.rubro] ?? StorefrontIcon;
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={local.id}
        className={`destacado ${pronto ? 'destacado--pronto' : ''}`}
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="destacado__fila">
          {/* Tocar el local sube (o baja) la hoja con su ficha completa. */}
          <button type="button" className="destacado__abrir" onClick={onAbrir} aria-expanded={abierta}>
            <span className="destacado__logo">{pronto ? <Ico size={22} aria-hidden="true" /> : <img src={local.logo} alt="" width="48" height="48" />}</span>
            <span className="destacado__txt">
              <strong>{local.nombre}</strong>
              <small>
                {pronto ? 'Próximamente en el mapa' : estado ? <Estado estado={estado} corto /> : local.rubro}
                {!pronto && distancia != null && <span className="destacado__dist">{textoDistancia(distancia)}</span>}
              </small>
            </span>
            <span className="sr-only">{abierta ? ', ocultar la ficha' : ', ver la ficha completa'}</span>
          </button>
          {!pronto && <button type="button" className="btn btn--primario btn--chico" onClick={() => onIr(local)}>Ver carta</button>}
        </div>
        {/* Con una ruta abierta, la fila muestra los minutos en vez de la promo (la promo sigue en el pin). */}
        {ruta ? (
          <div className="ruta-fila">
            <ModosRuta ruta={ruta} compacto onModo={onModoRuta} nombre={local.nombre} />
            <button type="button" className="ruta-fila__cerrar" onClick={onCerrarRuta} aria-label="Quitar la ruta del mapa" title="Quitar la ruta">
              <XIcon size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>
        ) : promo && (
          <button type="button" className="promo promo--chica" onClick={() => onIr(local, 'promo')}>
            <span className="promo__txt">
              <strong>{promo.corto ?? promo.nombre}</strong>
              <small>Promo del {DIAS[dia].toLowerCase()}</small>
            </span>
            <span className="promo__precio">{precio(promo.precio)}</span>
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** Ficha del local. "Compacta" en el teléfono: la fila de arriba ya muestra nombre, estado y promo. */
function TarjetaLocal({ local, compacta, seleccionado, dia, estado, promo, distancia, onEnfocar, onIr, onIrPromo, onCompartir, ruta, ubicando, onRuta, onModoRuta, onRutaDesdeAqui, pasoActivo, onPaso, onVerRuta }) {
  const horario = resumenHorario(local.horario);
  const saludo = encodeURIComponent(`Hola ${local.nombre}, los encontré en Puerto con Hambre.`);
  const idNombre = `local-${local.id}`;
  return (
    <article className={`local ${seleccionado ? 'local--sel' : ''}`} aria-labelledby={idNombre}>
      {/* La foto es la de la promo de hoy, si tiene. */}
      <button type="button" className="local__foto" onClick={onEnfocar} aria-label={`Ver ${local.nombre} en el mapa`}>
        <img src={promo?.img ?? local.foto} alt="" loading="lazy" width="700" height="257" />
      </button>

      {compacta ? (
        <h2 id={idNombre} className="sr-only">{local.nombre}</h2>
      ) : (
        <>
          <div className="local__cabeza">
            <img className="local__logo" src={local.logo} alt="" width="48" height="48" />
            <div className="local__nombre">
              <h2 id={idNombre}>{local.nombre}</h2>
              <p>{local.rubro} en {local.sector}</p>
            </div>
            <button type="button" className="boton-icono" onClick={onEnfocar} aria-label={`Ver ${local.nombre} en el mapa`} title="Ver en el mapa">
              <MapPinIcon size={22} />
            </button>
          </div>

          {(estado || distancia != null) && (
            <p className="local__estado">
              <Estado estado={estado} />
              {distancia != null && <span className="local__dist">{textoDistancia(distancia)}</span>}
            </p>
          )}

          {promo && (
            <button type="button" className="promo" onClick={onIrPromo}>
              <span className="promo__txt">
                <strong>{promo.corto ?? promo.nombre}</strong>
                <small>Promo del {DIAS[dia].toLowerCase()}</small>
              </span>
              <span className="promo__precio">{precio(promo.precio)}</span>
            </button>
          )}
        </>
      )}

      <div className="local__pedir">
        <button type="button" className="btn btn--primario btn--ancho" onClick={onIr}>Ver carta y pedir</button>
        <p className="local__ayuda">Tu pedido llega directo al WhatsApp del local, sin intermediarios.</p>
      </div>

      <div className="acciones-zona">
        <div className="acciones">
          <button type="button" className={`accion ${ruta ? 'accion--on' : ''}`} onClick={onRuta} aria-expanded={!!ruta} aria-controls={`ruta-${local.id}`} aria-label={`Cómo llegar a ${local.nombre}`}>
            <SignpostIcon size={22} aria-hidden="true" />Llegar
          </button>
          <a className="accion" href={`tel:${local.telefono}`} aria-label={`Llamar a ${local.nombre} al ${local.telefonoTexto}`}>
            <PhoneIcon size={22} aria-hidden="true" />Llamar
          </a>
          <a className="accion" href={`https://wa.me/${local.whatsapp}?text=${saludo}`} target="_blank" rel="noopener noreferrer" aria-label={`Escribir a ${local.nombre} por WhatsApp`}>
            <WhatsappLogoIcon size={22} aria-hidden="true" />WhatsApp
          </a>
          <button type="button" className="accion" onClick={onCompartir} aria-label={`Compartir ${local.nombre}`}>
            <ShareNetworkIcon size={22} aria-hidden="true" />Compartir
          </button>
        </div>
        <AnimatePresence initial={false}>
          {ruta && (
            <motion.div key="rutas" id={`ruta-${local.id}`} className="rutas" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}>
              <PanelRuta
                local={local} ruta={ruta} ubicando={ubicando} conModos={!compacta} onModo={onModoRuta} onDesdeAqui={onRutaDesdeAqui}
                pasoActivo={pasoActivo} onPaso={onPaso} onVerRuta={onVerRuta}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="local__resumen">{local.resumen}</p>
      <p className="local__datos">{enFrase(local.datos)}</p>
      {local.direccion && (
        <address className="local__dir"><MapPinIcon size={16} aria-hidden="true" />{local.direccion}</address>
      )}

      {horario.length > 0 && (
        <section className="horario" aria-labelledby={`horario-${local.id}`}>
          <h3 id={`horario-${local.id}`}><ClockIcon size={16} aria-hidden="true" />Horario</h3>
          <ul>
            {horario.map((h) => <li key={h.dias}><span>{h.dias}</span><span>{h.horas}</span></li>)}
          </ul>
          {local.notaHorario && <p className="horario__nota">{local.notaHorario}</p>}
        </section>
      )}
    </article>
  );
}

/** Para los dueños de locales de San Antonio: cómo funciona y cómo sumarse. */
/** Cómo llegar: los minutos a pie y en auto (la elegida se dibuja en el mapa) y las apps para navegar. */
function PanelRuta({ local, ruta, ubicando, conModos, onModo, onDesdeAqui, pasoActivo, onPaso, onVerRuta }) {
  const [verPasos, setVerPasos] = useState(false);
  const idPasos = useId();
  const elegida = ruta.modo && ruta[ruta.modo]?.estado === 'lista' ? ruta[ruta.modo] : null;
  const [lng, lat] = local.coords;
  const modoGoogle = MODOS_RUTA.find((m) => m.id === ruta.modo)?.google;
  const google = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}${modoGoogle ? `&travelmode=${modoGoogle}` : ''}`;
  const fallidas = ruta.modo ? MODOS_RUTA.filter((m) => ruta[m.id].estado === 'error') : [];
  return (
    <div className="ruta">
      {ruta.sinUbicacion && (
        <div className="ruta__permiso">
          <button type="button" className="btn btn--secundario btn--ancho" onClick={onDesdeAqui} aria-busy={ubicando} disabled={ubicando}>
            <NavigationArrowIcon size={20} weight="bold" className={ubicando ? 'girando' : undefined} aria-hidden="true" />
            {ubicando ? 'Buscando dónde estás' : 'Ver la ruta desde donde estoy'}
          </button>
          <p className="ruta__nota">Tu ubicación se envía al servicio de rutas de OpenStreetMap solo para calcular el camino.</p>
        </div>
      )}
      {ruta.lejos != null && (
        <p className="ruta__nota ruta__nota--lejos">Estás {textoDistancia(ruta.lejos)} de {local.nombre}. Para un viaje tan largo, usa Google Maps o Waze.</p>
      )}
      {ruta.modo && (
        <>
          {/* En el teléfono los minutos ya están en la fila de arriba de la hoja. */}
          {conModos && <ModosRuta ruta={ruta} onModo={onModo} nombre={local.nombre} />}
          {fallidas.length === 2 ? (
            <p className="ruta__nota ruta__nota--error" role="alert">No pudimos calcular la ruta. Puedes llegar con Google Maps o Waze.</p>
          ) : (
            <p className="ruta__nota">
              Calculada con OpenStreetMap. {fallidas.length === 1 ? `No pudimos calcular la ruta ${fallidas[0].nombre.toLowerCase()}.` : 'En auto no cuenta el tráfico.'}
            </p>
          )}
        </>
      )}
      {elegida?.pasos?.length > 0 && (
        <div className="indicaciones">
          <div className="indicaciones__cabeza">
            <button type="button" className="indicaciones__abrir" onClick={() => setVerPasos(!verPasos)} aria-expanded={verPasos} aria-controls={idPasos}>
              <ListNumbersIcon size={20} weight="bold" aria-hidden="true" />
              {verPasos ? 'Ocultar indicaciones' : `Ver las ${elegida.pasos.length} indicaciones`}
              <CaretDownIcon size={16} weight="bold" className="indicaciones__flecha" aria-hidden="true" />
            </button>
            <button type="button" className="indicaciones__toda" onClick={onVerRuta}>
              <CornersOutIcon size={18} weight="bold" aria-hidden="true" />Ver toda la ruta
            </button>
          </div>
          {verPasos && (
            <ol id={idPasos} className="pasos" aria-label={`Indicaciones ${MODOS_RUTA.find((m) => m.id === ruta.modo).nombre.toLowerCase()} hasta ${local.nombre}`}>
              {elegida.pasos.map((t, i) => {
                const Icono = ICONO_PASO[clasePaso(t)] ?? ArrowUpIcon;
                const activo = pasoActivo === i;
                return (
                  <li key={i}>
                    <button type="button" className={`paso ${activo ? 'paso--on' : ''}`} aria-current={activo ? 'step' : undefined} onClick={() => onPaso(i)}>
                      <span className={`paso__ico paso__ico--${t.tipo}`}><Icono size={18} weight="bold" aria-hidden="true" /></span>
                      <span className="paso__txt">{textoPaso(t, local.nombre)}</span>
                      {t.distancia > 0 && <span className="paso__largo">{textoLargo(t.distancia)}</span>}
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      )}
      <div className="ruta__apps">
        <a href={google} target="_blank" rel="noopener noreferrer" aria-label={`Navegar a ${local.nombre} con Google Maps`}>Google Maps</a>
        <a href={`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`} target="_blank" rel="noopener noreferrer" aria-label={`Navegar a ${local.nombre} con Waze`}>Waze</a>
      </div>
    </div>
  );
}

/** Los dos modos de la ruta, con sus minutos. El elegido es el que está dibujado en el mapa. */
function ModosRuta({ ruta, compacto = false, onModo, nombre }) {
  return (
    <div className={`modos-ruta ${compacto ? 'modos-ruta--compacto' : ''}`} role="group" aria-label={`Ruta hasta ${nombre}`}>
      {MODOS_RUTA.map(({ id, nombre: etiqueta, Icono }) => {
        const paso = ruta[id];
        const elegido = ruta.modo === id;
        const minutos = paso.estado === 'lista' ? textoMinutos(paso.duracion, compacto) : null;
        const detalle = paso.estado === 'lista' ? textoLargo(paso.distancia) : paso.estado === 'error' ? 'Sin ruta' : 'Calculando';
        return (
          <button
            key={id} type="button" className={`modo-ruta ${elegido ? 'modo-ruta--on' : ''}`}
            aria-pressed={elegido} aria-busy={paso.estado === 'cargando'} disabled={paso.estado === 'error'} onClick={() => onModo(id)}
            aria-label={`${etiqueta}: ${minutos ? `${minutos}, ${detalle}` : detalle.toLowerCase()}`}
          >
            <Icono size={compacto ? 20 : 22} weight={elegido ? 'fill' : 'bold'} aria-hidden="true" />
            {!compacto && <span className="modo-ruta__nombre">{etiqueta}</span>}
            <span className={`modo-ruta__min ${paso.estado === 'error' ? 'modo-ruta__min--sin' : ''}`}>{minutos ?? (paso.estado === 'error' ? 'Sin ruta' : <i className="modo-ruta__espera" />)}</span>
            {!compacto && <span className="modo-ruta__largo">{minutos ? detalle : '\u00a0'}</span>}
          </button>
        );
      })}
    </div>
  );
}

/** Franja del recorrido: el próximo giro y cuánto falta. Es la tabla de proa del bote, en azul marino. */
function Navegacion({ local, paso, progreso, camaraSigue, onCentrar, onTerminar }) {
  const tramo = progreso && progreso.siguiente >= 0 ? paso.pasos[progreso.siguiente] : null;
  const Icono = tramo ? ICONO_PASO[clasePaso(tramo)] ?? ArrowUpIcon : NavigationArrowIcon;
  return (
    <section className="navega" aria-label={`Recorrido hasta ${local.nombre}`}>
      <div className="navega__paso">
        <span className="navega__ico"><Icono size={30} weight="bold" aria-hidden="true" /></span>
        <p className="navega__txt">
          {progreso && <strong className="navega__dist">{textoLargo(progreso.hasta)}</strong>}
          <span>{tramo ? textoPaso(tramo, local.nombre) : 'Buscando dónde estás'}</span>
        </p>
      </div>
      <div className="navega__pie">
        <p className="navega__queda">
          {progreso ? <>Quedan <strong>{textoMinutos(progreso.segundos)}</strong>, {textoLargo(progreso.restante)}</> : 'Calculando lo que falta'}
        </p>
        {!camaraSigue && <button type="button" className="navega__btn" onClick={onCentrar}>Centrar</button>}
        <button type="button" className="navega__btn navega__btn--fin" onClick={onTerminar}>Terminar</button>
      </div>
    </section>
  );
}

/** Opciones del mapa que se recuerdan: liviano (para teléfonos lentos) y nombres más grandes. */
function OpcionesMapa({ opciones, onCambiar }) {
  return (
    <fieldset className="opciones">
      <legend className="luz__titulo">Opciones del mapa</legend>
      <Interruptor
        titulo="Mapa liviano" activo={opciones.liviano} onCambiar={(v) => onCambiar({ liviano: v })}
        detalle="Sin relieve, edificios en 3D ni botes de adorno. Para teléfonos lentos o con poca batería."
      />
      <Interruptor
        titulo="Nombres más grandes" activo={opciones.textosGrandes} onCambiar={(v) => onCambiar({ textosGrandes: v })}
        detalle="Agranda los nombres de calles, barrios y lugares del mapa."
      />
    </fieldset>
  );
}

function Interruptor({ titulo, detalle, activo, onCambiar }) {
  const id = useId();
  return (
    <button
      type="button" role="switch" aria-checked={activo} className="interruptor"
      aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} onClick={() => onCambiar(!activo)}
    >
      <span className="interruptor__txt">
        <span id={`${id}-t`} className="interruptor__titulo">{titulo}</span>
        <span id={`${id}-d`} className="interruptor__detalle">{detalle}</span>
      </span>
      <span className="interruptor__pista" aria-hidden="true"><i /></span>
    </button>
  );
}

function Sumate() {
  const mensaje = encodeURIComponent('Hola, tengo un local de comida en San Antonio y quiero sumarlo a Puerto con Hambre.');
  return (
    <section className="sumate" aria-labelledby="titulo-sumate">
      <h2 id="titulo-sumate" className="sumate__titulo">¿Tienes un local de comida en San Antonio?</h2>
      <p>Súmalo al mapa. Los pedidos llegan directo a tu WhatsApp y no se cobra comisión por pedido.</p>
      {/* El botón aparece cuando haya un contacto de Puerto con Hambre en red.whatsapp (locales.js). */}
      {red.whatsapp && (
        <a className="btn btn--secundario" href={`https://wa.me/${red.whatsapp}?text=${mensaje}`} target="_blank" rel="noopener noreferrer">
          Escribir a Puerto con Hambre
        </a>
      )}
    </section>
  );
}

/** Luz del mapa en el teléfono: se elige en la lista en vez de ocupar un botón sobre el mapa. */
function LuzMapa({ modo, onModo }) {
  return (
    <fieldset className="luz">
      <legend className="luz__titulo">Luz del mapa</legend>
      <div className="luz__opciones">
        {MODOS.map((m) => (
          <button key={m} type="button" aria-pressed={modo === m} onClick={() => onModo(m)}>{ETIQUETA_MODO[m]}</button>
        ))}
      </div>
      <p className="luz__nota">Auto sigue la hora real en {ciudad.nombre}.</p>
    </fieldset>
  );
}
