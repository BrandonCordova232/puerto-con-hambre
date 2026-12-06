export const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
export const DIAS_CORTOS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

const indice = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/** Día de la semana en Chile (0 = domingo), sin importar la zona horaria del teléfono. */
export function diaChile(fecha = new Date()) {
  const corto = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Santiago' }).format(fecha);
  return indice[corto] ?? fecha.getDay();
}

const formatoHora = new Intl.DateTimeFormat('en-US', {
  weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'America/Santiago',
});

/** Día (0 = domingo) y minutos desde la medianoche, en hora de Chile. */
export function ahoraChile(fecha = new Date()) {
  const p = Object.fromEntries(formatoHora.formatToParts(fecha).map((x) => [x.type, x.value]));
  return { dia: indice[p.weekday] ?? fecha.getDay(), minutos: (Number(p.hour) % 24) * 60 + Number(p.minute) };
}

/** Orden de la semana partiendo el lunes, como en los flyers. */
export const SEMANA = [1, 2, 3, 4, 5, 6, 0];
