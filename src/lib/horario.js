import { DIAS, SEMANA } from './dias.js';

// Horario de un local: lista de bloques { dias: [0..6], abre: 'HH:MM', cierra: 'HH:MM' }.
// Si cierra es menor que abre, el bloque termina después de la medianoche.

const aMin = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
const bloquesDe = (horario, dia) => horario.filter((b) => b.dias.includes(dia));

/** ¿Está abierto ahora? Devuelve el estado, un texto para mostrar y otro corto para espacios estrechos. */
export function estadoHorario(horario, { dia, minutos }) {
  if (!horario?.length) return null;

  // Abierto por un bloque de hoy, o por uno de ayer que pasó la medianoche.
  for (const b of bloquesDe(horario, dia)) {
    const a = aMin(b.abre);
    let c = aMin(b.cierra);
    if (c <= a) c += 24 * 60;
    if (minutos >= a && minutos < c) return abierto(b.cierra, c - minutos);
  }
  for (const b of bloquesDe(horario, (dia + 6) % 7)) {
    const a = aMin(b.abre);
    const c = aMin(b.cierra);
    if (c <= a && minutos < c) return abierto(b.cierra, c - minutos);
  }

  // Cerrado: busca la próxima apertura en los siguientes 7 días.
  for (let i = 0; i < 8; i++) {
    const d = (dia + i) % 7;
    const aperturas = bloquesDe(horario, d).map((b) => aMin(b.abre)).filter((a) => i > 0 || a > minutos).sort((x, y) => x - y);
    if (aperturas.length) {
      const h = aHora(aperturas[0]);
      const cuando = i === 0 ? `abre a las ${h}` : i === 1 ? `abre mañana a las ${h}` : `abre el ${DIAS[d].toLowerCase()} a las ${h}`;
      const corto = i === 0 ? `abre ${h}` : i === 1 ? `mañana ${h}` : `${DIAS[d].toLowerCase()} ${h}`;
      return { abierto: false, estado: 'cerrado', texto: `Cerrado · ${cuando}`, corto: `Cerrado · ${corto}` };
    }
  }
  return { abierto: false, estado: 'cerrado', texto: 'Cerrado', corto: 'Cerrado' };
}

function abierto(cierra, quedan) {
  const pronto = quedan <= 45;
  return {
    abierto: true,
    estado: pronto ? 'pronto' : 'abierto',
    texto: pronto ? `Cierra pronto · ${cierra}` : `Abierto · cierra a las ${cierra}`,
    corto: pronto ? `Cierra ${cierra}` : `Abierto hasta ${cierra}`,
  };
}

const aHora = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

/** Horario resumido por línea, partiendo el lunes: [{ dias: 'Lunes a sábado', horas: '12:00 a 23:30' }]. */
export function resumenHorario(horario) {
  if (!horario?.length) return [];
  const porDia = SEMANA.map((d) => ({ d, horas: bloquesDe(horario, d).map((b) => `${b.abre} a ${b.cierra}`).join(' y ') || 'Cerrado' }));
  const grupos = [];
  for (const x of porDia) {
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.horas === x.horas) ultimo.hasta = x.d;
    else grupos.push({ desde: x.d, hasta: x.d, horas: x.horas });
  }
  return grupos.map((g) => ({
    dias: g.desde === g.hasta ? DIAS[g.desde] : `${DIAS[g.desde]} a ${DIAS[g.hasta].toLowerCase()}`,
    horas: g.horas,
  }));
}
