import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useCarrito } from '../../store/carrito.jsx';

/** Al agregar un producto, una miniatura "vuela" desde el botón hasta el carrito. */
export function Vuelo() {
  const { vuelo } = useCarrito();
  const [vuelos, setVuelos] = useState([]);

  useEffect(() => {
    vuelo.current = (origen, img) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      // Destino: la barra flotante si está en pantalla; si no, el botón de la cabecera.
      const destinos = [...document.querySelectorAll('[data-destino-carrito]')]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.top < window.innerHeight && r.bottom > 0);
      const d = destinos.sort((a, b) => b.top - a.top)[0];
      if (!d) return;
      const desde = { x: origen.left + origen.width / 2, y: origen.top + origen.height / 2 };
      const hasta = { x: d.left + Math.min(d.width, 60) / 2, y: d.top + d.height / 2 };
      const id = Math.random().toString(36).slice(2);
      setVuelos((v) => [...v, { id, img, desde, hasta }]);
    };
    return () => { vuelo.current = null; };
  }, [vuelo]);

  return (
    <div className="sk-vuelos" aria-hidden="true">
      <AnimatePresence>
        {vuelos.map(({ id, img, desde, hasta }) => (
          <motion.img
            key={id}
            src={img}
            alt=""
            className="sk-vuelo"
            initial={{ x: desde.x - 28, y: desde.y - 28, scale: 0.6, opacity: 0 }}
            animate={{
              x: [desde.x - 28, (desde.x + hasta.x) / 2 - 28, hasta.x - 28],
              y: [desde.y - 28, Math.min(desde.y, hasta.y) - 120, hasta.y - 28],
              scale: [0.6, 1.1, 0.25],
              opacity: [0, 1, 0.9],
            }}
            transition={{ duration: 0.75, ease: [0.45, 0, 0.2, 1], times: [0, 0.45, 1] }}
            onAnimationComplete={() => setVuelos((v) => v.filter((x) => x.id !== id))}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
