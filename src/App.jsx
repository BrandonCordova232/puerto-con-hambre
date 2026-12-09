import { useEffect, useState, lazy, Suspense } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CarritoProvider } from './store/carrito.jsx';

const Mapa = lazy(() => import('./pages/Mapa.jsx'));
const Saikoon = lazy(() => import('./pages/Saikoon.jsx'));

const leerRuta = () => (window.location.hash.replace(/^#/, '') || '/').split('?')[0];

export default function App() {
  const [ruta, setRuta] = useState(leerRuta);

  useEffect(() => {
    const alCambiar = () => {
      setRuta(leerRuta());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', alCambiar);
    return () => window.removeEventListener('hashchange', alCambiar);
  }, []);

  useEffect(() => {
    document.title = ruta === '/saikoon' ? 'Saikoon Sushi · Pide por WhatsApp' : 'Puerto con Hambre · Locales en el mapa';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', ruta === '/saikoon' ? '#E4252B' : '#1aa09b');
  }, [ruta]);

  const pagina = ruta === '/saikoon' ? 'saikoon' : 'mapa';

  return (
    <MotionConfig reducedMotion="user">
      <CarritoProvider>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pagina}
            className="pagina"
            initial={{ opacity: 0, scale: pagina === 'saikoon' ? 1.04 : 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: pagina === 'saikoon' ? 0.98 : 1.06 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<div className="cargando-pagina" aria-busy="true" />}>
              {pagina === 'saikoon' ? <Saikoon /> : <Mapa />}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </CarritoProvider>
    </MotionConfig>
  );
}
