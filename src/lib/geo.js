// Cálculos geográficos simples (coordenadas [longitud, latitud]).

const RAD = Math.PI / 180;

/** Distancia en kilómetros entre dos puntos (fórmula del haversine). */
export function distanciaKm([lng1, lat1], [lng2, lat2]) {
  const dLat = (lat2 - lat1) * RAD;
  const dLng = (lng2 - lng1) * RAD;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

/** Rumbo en grados (0 = norte, 90 = este) para ir de un punto a otro. */
export function rumboHacia([lng1, lat1], [lng2, lat2]) {
  const dLng = (lng2 - lng1) * RAD;
  const y = Math.sin(dLng) * Math.cos(lat2 * RAD);
  const x = Math.cos(lat1 * RAD) * Math.sin(lat2 * RAD) - Math.sin(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.cos(dLng);
  return ((Math.atan2(y, x) / RAD) + 360) % 360;
}

/** "a 350 m", "a 1,2 km", "a 18 km". */
export function textoDistancia(km) {
  if (km < 1) return `a ${Math.max(50, Math.round((km * 1000) / 50) * 50)} m`;
  if (km < 10) return `a ${km.toFixed(1).replace('.', ',')} km`;
  return `a ${Math.round(km)} km`;
}

// Proyección local en metros alrededor de un punto: sirve para distancias cortas (una cuadra).
const aMetros = ([lng0, lat0]) => ([lng, lat]) => [(lng - lng0) * Math.cos(lat0 * RAD) * 111320, (lat - lat0) * 110540];

export function puntoEnAnillo(p, anillo) {
  let dentro = false;
  for (let i = 0, j = anillo.length - 1; i < anillo.length; j = i++) {
    const [xi, yi] = anillo[i];
    const [xj, yj] = anillo[j];
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) dentro = !dentro;
  }
  return dentro;
}

/** Distancia en metros desde un punto al borde de un anillo de coordenadas. */
export function distanciaABorde(p, anillo) {
  const m = aMetros(p);
  let min = Infinity;
  for (let i = 0; i < anillo.length - 1; i++) {
    const [ax, ay] = m(anillo[i]);
    const [bx, by] = m(anillo[i + 1]);
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
    min = Math.min(min, Math.hypot(ax + t * dx, ay + t * dy));
  }
  return min;
}

/** Rectángulo de ancho × fondo metros centrado en un punto y girado según la calle (grados desde el norte). */
export function rectanguloEn([lng, lat], ancho, fondo, orientacion = 0) {
  const a = orientacion * RAD;
  const largo = [Math.sin(a), Math.cos(a)];
  const lado = [Math.cos(a), -Math.sin(a)];
  const gLng = 1 / (111320 * Math.cos(lat * RAD));
  const gLat = 1 / 110540;
  const p = (s, t) => [lng + (largo[0] * s + lado[0] * t) * gLng, lat + (largo[1] * s + lado[1] * t) * gLat];
  const w = ancho / 2;
  const f = fondo / 2;
  return [p(-w, -f), p(w, -f), p(w, f), p(-w, f), p(-w, -f)];
}

/** Agranda un anillo alrededor de su centro (factor 1.04 = 4 % más grande). */
export function agrandarAnillo(anillo, factor) {
  const n = anillo.length - 1 || 1;
  const cx = anillo.slice(0, n).reduce((s, p) => s + p[0], 0) / n;
  const cy = anillo.slice(0, n).reduce((s, p) => s + p[1], 0) / n;
  return anillo.map(([x, y]) => [cx + (x - cx) * factor, cy + (y - cy) * factor]);
}
