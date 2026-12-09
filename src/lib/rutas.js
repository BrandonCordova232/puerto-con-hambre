// Rutas a pie y en auto con el servidor de rutas de OpenStreetMap que mantiene FOSSGIS (motor OSRM).
// No pide clave. Sus reglas: créditos visibles con un enlace para corregir el mapa, como máximo una
// consulta por segundo y nada de uso masivo. Por eso cada ruta se pide una sola vez y queda guardada.

const SERVIDOR = 'https://routing.openstreetmap.de';
const PERFIL = { pie: 'routed-foot', auto: 'routed-car' };
const PAUSA = 1100;
const RAD = Math.PI / 180;

export const CREDITO_RUTAS = 'Rutas: <a href="https://routing.openstreetmap.de/about.html" target="_blank" rel="noopener">FOSSGIS / OSRM</a>'
  + ' | <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">Corregir el mapa</a>';

const guardadas = new Map();
let ultimaConsulta = 0;

const esperar = (ms, senal) => new Promise((resolver, rechazar) => {
  const t = setTimeout(resolver, ms);
  senal?.addEventListener('abort', () => { clearTimeout(t); rechazar(new DOMException('Cancelada', 'AbortError')); }, { once: true });
});

// El punto de partida va redondeado a unos 10 metros: alcanza para la ruta y no manda la ubicación exacta.
const redondear = ([lng, lat], d) => [Number(lng.toFixed(d)), Number(lat.toFixed(d))];

/**
 * Ruta de `desde` a `hasta` ([longitud, latitud]) a pie o en auto.
 * Entrega { distancia (m), duracion (s), linea ([lng, lat][]), acumulado (m), pasos }.
 */
export async function pedirRuta(modo, desde, hasta, senal) {
  const a = redondear(desde, 4);
  const b = redondear(hasta, 5);
  const clave = `${modo}:${a}:${b}`;
  if (guardadas.has(clave)) return guardadas.get(clave);
  const espera = ultimaConsulta + PAUSA - Date.now();
  if (espera > 0) await esperar(espera, senal);
  ultimaConsulta = Date.now();
  const r = await fetch(`${SERVIDOR}/${PERFIL[modo]}/route/v1/driving/${a};${b}?overview=full&geometries=geojson&steps=true`, { signal: senal });
  if (!r.ok) throw new Error(`Servidor de rutas: ${r.status}`);
  const datos = await r.json();
  const ruta = datos.routes?.[0];
  if (datos.code !== 'Ok' || !ruta?.geometry?.coordinates?.length) throw new Error(`Servidor de rutas: ${datos.code}`);
  const linea = ruta.geometry.coordinates;
  const pasos = simplificarPasos(ruta.legs?.[0]?.steps ?? [], modo);
  let inicio = 0;
  for (const p of pasos) {
    p.inicio = inicio;
    inicio += largosDe(p.linea).at(-1);
  }
  const resultado = { distancia: ruta.distance, duracion: ruta.duration, linea, acumulado: largosDe(linea), pasos };
  guardadas.set(clave, resultado);
  return resultado;
}

// ---------- indicaciones ----------
// El servidor entrega cada cruce de vereda como un giro (a pie, una cuadra puede traer cuatro giros de
// 10 metros). Se juntan en tramos: los pasos cortos se suman al tramo anterior y los que siguen casi
// derecho por la misma calle (o por una sin nombre) también. El giro se mide con el rumbo del tramo.
const CORTO = { pie: 30, auto: 12 };
const normalizar = (g) => ((g + 540) % 360) - 180;

export function simplificarPasos(steps, modo) {
  const corto = CORTO[modo] ?? 20;
  const tramos = [];
  let previoCorto = false;
  for (const s of steps) {
    const { type: tipo, modifier, bearing_before: antes, bearing_after: despues, exit: salida, location: punto } = s.maneuver;
    const nombre = s.name || s.ref || '';
    const linea = s.geometry?.coordinates ?? [punto];
    if (tipo === 'depart') {
      tramos.push({ tipo: 'salida', nombre, rumbo: despues, rumboFinal: despues, distancia: s.distance, punto, linea: [...linea], corta: s.distance < corto });
      continue;
    }
    if (tipo === 'arrive') {
      const lado = modifier?.includes('left') ? 'izquierda' : modifier?.includes('right') ? 'derecha' : null;
      tramos.push({ tipo: 'llegada', lado, nombre, distancia: 0, punto, linea: [punto, punto] });
      continue;
    }
    const previo = tramos.at(-1);
    if (!previo) continue;
    // Un paso corto suma su largo, pero no su rumbo ni su nombre (suele ser una calle que se cruza).
    const sumar = (rumbo) => {
      previo.distancia += s.distance;
      previo.linea.push(...linea.slice(1));
      if (rumbo == null) return;
      previo.rumboFinal = rumbo;
      if (!previo.nombre && nombre && previo.tipo !== 'rotonda') previo.nombre = nombre;
    };
    const rotonda = tipo === 'roundabout' || tipo === 'rotary';
    if (tipo === 'exit roundabout' || tipo === 'exit rotary') { sumar(despues); previoCorto = false; continue; }
    if (!rotonda && s.distance < corto) { sumar(null); previoCorto = true; continue; }
    if (previo.tipo === 'salida' && previo.corta) {
      // La salida fue un tramo cortito: su rumbo de verdad es el de este paso.
      previo.rumbo = despues;
      previo.corta = false;
      sumar(despues);
      previoCorto = false;
      continue;
    }
    const giro = normalizar(despues - (previoCorto ? previo.rumboFinal : antes));
    previoCorto = false;
    const mismaCalle = nombre && nombre === previo.nombre;
    if (!rotonda && (Math.abs(giro) < 35 && (!nombre || !previo.nombre || mismaCalle) || (mismaCalle && Math.abs(giro) < 60))) { sumar(despues); continue; }
    tramos.push({ tipo: rotonda ? 'rotonda' : 'giro', giro, salida, nombre, rumbo: despues, rumboFinal: despues, distancia: s.distance, punto, linea: [...linea] });
  }
  return tramos;
}

const CARDINAL = ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'];
const ORDINAL = ['primera', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta'];

/** Cómo es la maniobra de un tramo: sirve para elegir su ícono. */
export function clasePaso(t) {
  if (t.tipo !== 'giro') return t.tipo;
  const g = Math.abs(t.giro);
  if (g < 35) return 'recto';
  const lado = t.giro > 0 ? 'derecha' : 'izquierda';
  if (g < 65) return `leve-${lado}`;
  if (g < 145) return lado;
  return 'vuelta';
}

/** La indicación en palabras: "Dobla a la derecha por Coquimbo". */
export function textoPaso(t, destino) {
  const por = t.nombre ? ` por ${t.nombre}` : '';
  switch (clasePaso(t)) {
    case 'salida': return `Sal hacia el ${CARDINAL[Math.round((((t.rumbo % 360) + 360) % 360) / 45) % 8]}${por}`;
    case 'llegada': return `Llegas a ${destino}${t.lado ? `, a tu ${t.lado}` : ''}`;
    case 'rotonda': return `En la rotonda, toma la ${ORDINAL[(t.salida ?? 1) - 1] ?? `${t.salida}.ª`} salida${por}`;
    case 'recto': return `Sigue${por || ' derecho'}`;
    case 'leve-derecha': return `Toma levemente a la derecha${por}`;
    case 'leve-izquierda': return `Toma levemente a la izquierda${por}`;
    case 'derecha': return `Dobla a la derecha${por}`;
    case 'izquierda': return `Dobla a la izquierda${por}`;
    default: return `Da la vuelta${por}`;
  }
}

// ---------- geometría de la ruta ----------
const aMetrosDesde = ([lng0, lat0]) => {
  const cos = Math.cos(lat0 * RAD);
  return ([lng, lat]) => [(lng - lng0) * cos * 111320, (lat - lat0) * 110540];
};

/** Largo acumulado de una línea, en metros. */
export function largosDe(linea) {
  const m = aMetrosDesde(linea[0]);
  const acumulado = [0];
  for (let i = 1; i < linea.length; i++) {
    const [ax, ay] = m(linea[i - 1]);
    const [bx, by] = m(linea[i]);
    acumulado.push(acumulado[i - 1] + Math.hypot(bx - ax, by - ay));
  }
  return acumulado;
}

/** El punto de la línea que queda a `metros` del comienzo. */
export function puntoEn(linea, acumulado, metros) {
  if (metros <= 0) return linea[0];
  if (metros >= acumulado.at(-1)) return linea.at(-1);
  let i = 1;
  while (acumulado[i] < metros) i++;
  const k = (metros - acumulado[i - 1]) / (acumulado[i] - acumulado[i - 1] || 1);
  const [a, b] = [linea[i - 1], linea[i]];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
}

/** Dónde vas en la ruta: metros recorridos a lo largo de ella y cuánto te alejaste de la línea. */
export function avanceEn(linea, acumulado, p) {
  const m = aMetrosDesde(p);
  let mejor = { desvio: Infinity, recorrido: 0 };
  for (let i = 1; i < linea.length; i++) {
    const [ax, ay] = m(linea[i - 1]);
    const [bx, by] = m(linea[i]);
    const dx = bx - ax;
    const dy = by - ay;
    const k = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
    const d = Math.hypot(ax + dx * k, ay + dy * k);
    if (d < mejor.desvio) mejor = { desvio: d, recorrido: acumulado[i - 1] + (acumulado[i] - acumulado[i - 1]) * k };
  }
  return mejor;
}

// ---------- textos ----------
/** "4 min", "36 min", "1 h 10 min". Corto (para la fila del teléfono): hasta "99 min", después "2 h". */
export function textoMinutos(segundos, corto = false) {
  const min = Math.max(1, Math.round(segundos / 60));
  if (min < (corto ? 100 : 60)) return `${min} min`;
  if (corto) return `${Math.round(min / 60)} h`;
  const resto = min % 60;
  return resto ? `${Math.floor(min / 60)} h ${resto} min` : `${min / 60} h`;
}

/** "850 m", "2,7 km", "14 km". Bajo 100 m, de a 10 m (sirve para "en 40 m"). */
export function textoLargo(metros) {
  if (metros < 100) return `${Math.max(10, Math.round(metros / 10) * 10)} m`;
  if (metros < 1000) return `${Math.round(metros / 50) * 50} m`;
  if (metros < 10000) return `${(metros / 1000).toFixed(1).replace('.', ',')} km`;
  return `${Math.round(metros / 1000)} km`;
}
