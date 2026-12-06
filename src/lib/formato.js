const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });

/** $18.000 — o "A confirmar" cuando el local no ha dado precio. */
export const precio = (n) => (n == null ? 'A confirmar' : clp.format(n).replace(/\s/g, ''));

export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
