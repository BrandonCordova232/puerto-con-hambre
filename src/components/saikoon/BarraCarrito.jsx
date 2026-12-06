import { AnimatePresence, motion } from 'motion/react';
import { useCarrito } from '../../store/carrito.jsx';
import { IcoBolsa, IcoFlecha } from '../Iconos.jsx';
import { NumeroAnimado } from './Carrito.jsx';

export function BarraCarrito({ oculta, onAbrir }) {
  const { unidades, total, pulso } = useCarrito();
  const visible = unidades > 0 && !oculta;
  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="sk-barra-carrito" initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 300 }}>
          <motion.button type="button" className="sk-barra-carrito__btn" onClick={onAbrir} data-destino-carrito="barra" whileTap={{ scale: 0.98 }}>
            <motion.span key={pulso} className="sk-barra-carrito__ico" initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 14 }}>
              <IcoBolsa size={20} />
              <b>{unidades}</b>
            </motion.span>
            <span className="sk-barra-carrito__txt">Ver mi pedido</span>
            <span className="sk-barra-carrito__total"><NumeroAnimado valor={total} /></span>
            <IcoFlecha size={18} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
