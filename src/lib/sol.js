// Posición del sol en el cielo (fórmulas simplificadas, precisión de ~1°): alcanza para pintar
// el mapa de día, al atardecer o de noche según la hora real.

const RAD = Math.PI / 180;

/** Elevación (grados sobre el horizonte) y azimut (grados desde el norte, en sentido horario). */
export function posicionSol(fecha, [lng, lat]) {
  const d = fecha.getTime() / 86400000 - 10957.5; // días desde el 1 de enero de 2000 a mediodía
  const g = (357.529 + 0.98560028 * d) * RAD;
  const q = 280.459 + 0.98564736 * d;
  const L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const e = (23.439 - 0.00000036 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const gmst = 18.697374558 + 24.06570982441908 * d;
  const H = ((gmst * 15 + lng) % 360) * RAD - ra;
  const phi = lat * RAD;
  const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(-Math.sin(H), Math.tan(dec) * Math.cos(phi) - Math.sin(phi) * Math.cos(H));
  return { elevacion: alt / RAD, azimut: (((az / RAD) % 360) + 360) % 360 };
}

// Soles fijos para ver el mapa en cada momento del día sin esperar la hora.
export const SOL_FIJO = {
  dia: { elevacion: 50, azimut: 20 },
  atardecer: { elevacion: 1.5, azimut: 244 },
  noche: { elevacion: -25, azimut: 220 },
};
