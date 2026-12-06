import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { promos } from '../../data/saikoon.js';
import { DIAS } from '../../lib/dias.js';
import { IcoFlecha, IcoWhatsApp, IcoFuego } from '../Iconos.jsx';

const entrada = (i) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.08 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
});

const ir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export function Hero({ dia }) {
  const promo = promos.find((p) => p.dia === dia);
  // Profundidad: las fotos se desplazan levemente con el puntero (solo con mouse).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const fondoX = useTransform(sx, (v) => v * -10);
  const fondoY = useTransform(sy, (v) => v * -8);
  const frenteX = useTransform(sx, (v) => v * 16);
  const frenteY = useTransform(sy, (v) => v * 12);

  const mover = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section className="sk-hero" onPointerMove={mover} onPointerLeave={() => { mx.set(0); my.set(0); }} aria-labelledby="sk-h1">
      <div className="sk-hero__in sk-contenedor">
        <div className="sk-hero__txt">
          <motion.p className="sk-hero__eyebrow" {...entrada(0)}>
            <IcoWhatsApp size={16} /> Pedidos por WhatsApp · Delivery y retiro
          </motion.p>
          <motion.h1 id="sk-h1" className="sk-hero__h1" {...entrada(1)}>
            Sushi a domicilio: tablas, handrolls y <span>sushi burger</span>
          </motion.h1>
          <motion.p className="sk-hero__bajada" {...entrada(2)}>
            Desde la Plaza de Llolleo: arma tu pedido con la carta completa y envíalo por WhatsApp en un toque.
          </motion.p>
          <motion.ul className="sk-hero__datos" {...entrada(3)}>
            <li><strong>$6.000</strong><span>tablas desde</span></li>
            <li><strong>$3.500</strong><span>handrolls desde</span></li>
            <li><strong>7</strong><span>promos, una por día</span></li>
          </motion.ul>
          <motion.div className="sk-hero__acciones" {...entrada(4)}>
            <button type="button" className="sk-btn sk-btn--blanco" onClick={() => ir('carta')}>
              Armar mi pedido <IcoFlecha size={18} />
            </button>
            {promo && (
              <button type="button" className="sk-btn sk-btn--borde" onClick={() => ir('promo')}>
                <IcoFuego size={18} /> Promo del {DIAS[dia].toLowerCase()}
              </button>
            )}
          </motion.div>
        </div>

        <div className="sk-hero__fotos" aria-hidden="true">
          <motion.div className="sk-hero__foto sk-hero__foto--fondo" style={{ x: fondoX, y: fondoY }}
            initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <img src="img/saikoon/rolls.webp" alt="" width="1200" height="600" />
          </motion.div>
          <motion.div className="sk-hero__foto sk-hero__foto--principal" style={{ x: frenteX, y: frenteY }}
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <img src="img/saikoon/sushi-burger.webp" alt="" width="900" height="664" />
            <span className="sk-etiqueta-precio">
              <span className="sk-etiqueta-precio__nuevo">Nuevo</span>
              <span className="sk-etiqueta-precio__nombre">Sushi Burger</span>
              <span className="sk-etiqueta-precio__valor">$6.000</span>
            </span>
          </motion.div>
          <motion.div className="sk-hero__foto sk-hero__foto--mini" style={{ x: frenteX, y: fondoY }}
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <img src="img/saikoon/handroll.webp" alt="" width="800" height="875" />
          </motion.div>
        </div>
      </div>
      <svg className="sk-hero__ola" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70 C 360 130 760 0 1440 60 L1440 120 L0 120Z" fill="#111113" />
        <path d="M0 88 C 380 140 800 20 1440 78 L1440 120 L0 120Z" fill="#fff" />
        <path d="M0 100 C 400 150 820 40 1440 96 L1440 120 L0 120Z" fill="var(--papel)" />
      </svg>
    </section>
  );
}
