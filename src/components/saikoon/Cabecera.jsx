import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useCarrito } from '../../store/carrito.jsx';
import { local } from '../../data/saikoon.js';
import { Simbolo } from '../mapa/Marca.jsx';
import { IcoAtras, IcoBolsa } from '../Iconos.jsx';

export function Cabecera({ onCarrito }) {
  const { unidades, pulso } = useCarrito();
  const [sombra, setSombra] = useState(false);

  useEffect(() => {
    const f = () => setSombra(window.scrollY > 8);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  return (
    <header className={`sk-cab ${sombra ? 'sk-cab--sombra' : ''}`}>
      <div className="sk-cab__in sk-contenedor">
        <a href="#/" className="sk-cab__volver" aria-label="Volver al mapa de Puerto con Hambre">
          <IcoAtras size={20} />
          <span className="simbolo"><Simbolo size={28} /></span>
          <span>Mapa</span>
        </a>
        <button type="button" className="sk-cab__marca" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Ir al inicio">
          <img src={local.logo} alt="" width="42" height="42" />
          <span className="sk-cab__nombre">Saikoon <small>Sushi</small></span>
        </button>
        <button type="button" className="sk-cab__carrito" data-destino-carrito="cabecera" onClick={onCarrito} aria-label={`Ver mi pedido: ${unidades} productos`}>
          <IcoBolsa size={22} />
          <span className="sk-cab__carrito-txt">Mi pedido</span>
          {unidades > 0 && (
            <motion.span key={pulso} className="sk-badge" initial={{ scale: 1.7 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
              {unidades}
            </motion.span>
          )}
        </button>
      </div>
    </header>
  );
}
