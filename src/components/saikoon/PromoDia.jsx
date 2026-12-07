import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { promos, local } from '../../data/saikoon.js';
import { DIAS, SEMANA } from '../../lib/dias.js';
import { precio } from '../../lib/formato.js';
import { useCarrito } from '../../store/carrito.jsx';
import { IcoAtras, IcoMas } from '../Iconos.jsx';
import { resumenPiezas } from './Seccion.jsx';
import { Ninja, Sello } from './Japon.jsx';
import { dormir } from './paleta.js';

/** Promo del día, como el recuadro "PROMO MARTES" de los flyers, y las del resto de la semana a un toque. */
export function PromoDia({ dia, onAbrir }) {
  const { agregar } = useCarrito();
  const [semana, setSemana] = useState(false);
  const promo = promos.find((p) => p.dia === dia);
  const detalle = promo.composicion ? resumenPiezas(promo.composicion) : promo.descripcion;

  const pedir = (e) => {
    if (promo.opciones?.length) onAbrir(promo);
    else agregar(promo.id, {}, 1, '', e.currentTarget.getBoundingClientRect());
  };

  return (
    <section id="promo" className="sk-promo sk-contenedor" aria-labelledby="sk-promo-titulo">
      {/* El ninja se asoma por detrás del recuadro de la promo. */}
      <Ninja className="sk-promo__ninja sk-deco" ref={dormir} />
      <div className="sk-promo__caja">
        <div className="sk-promo__foto-zona">
          <button type="button" className="sk-promo__foto" onClick={() => onAbrir(promo)} aria-label={`Ver qué trae: ${promo.nombre}`}>
            <img src={promo.img} alt="" width="600" height="600" />
          </button>
          <Sello className="sk-promo__sello" />
        </div>
        <div className="sk-promo__txt">
          <h2 id="sk-promo-titulo" className="sk-promo__titulo">Promo {DIAS[dia].toLowerCase()}</h2>
          <p className="sk-promo__nombre">{promo.nombre}</p>
          {detalle && <p className="sk-promo__det">{detalle}</p>}
        </div>
        <div className="sk-promo__pie">
          <span className="sk-precio-flyer"><small>x</small>{precio(promo.precio)}</span>
          <button type="button" className="sk-btn sk-btn--rojo" onClick={pedir}>
            <IcoMas size={18} /> Agregar promo
          </button>
        </div>
        <p className="sk-promo__nota">{local.notaPromos}</p>
      </div>

      <button type="button" className="sk-promo__semana" onClick={() => setSemana((v) => !v)} aria-expanded={semana} aria-controls="sk-dias">
        Promos de toda la semana
        <IcoAtras size={18} className={`sk-promo__flecha ${semana ? 'sk-promo__flecha--on' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {semana && (
          <motion.div
            key="dias"
            className="sk-dias-wrap"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
          >
            <ul id="sk-dias" className="sk-dias">
              {SEMANA.map((d) => {
                const p = promos.find((x) => x.dia === d);
                const hoy = d === dia;
                return (
                  <li key={d}>
                    <button type="button" className={`sk-dia ${hoy ? 'sk-dia--hoy' : ''}`} onClick={() => onAbrir(p)}>
                      <span className="sk-dia__nombre">{DIAS[d]}{hoy && <em>Hoy</em>}</span>
                      <span className="sk-dia__promo">{p.corto}</span>
                      <span className="sk-tag">{precio(p.precio)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
