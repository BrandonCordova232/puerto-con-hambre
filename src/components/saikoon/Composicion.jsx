import { motion } from 'motion/react';
import { tiposPieza } from '../../data/saikoon.js';

/** Barra apilada que muestra de qué está hecha una tabla (proporción de cada tipo de roll). */
export function BarraComposicion({ composicion, oscuro = false, animar = true }) {
  const total = composicion.reduce((a, c) => a + c.n, 0);
  return (
    <div className={`sk-barra ${oscuro ? 'sk-barra--oscura' : ''}`} role="img" aria-label={composicion.map((c) => `${c.n} ${c.texto}`).join(', ')}>
      {composicion.map((c, i) => (
        <motion.span
          key={`${c.texto}-${i}`}
          style={{ flexGrow: c.n, background: tiposPieza[c.tipo].color }}
          initial={animar ? { scaleX: 0 } : false}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          title={`${c.n} ${c.texto} (${Math.round((c.n / total) * 100)}%)`}
        />
      ))}
    </div>
  );
}
