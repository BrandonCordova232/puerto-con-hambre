import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { promos, local, tiposPieza } from '../../data/saikoon.js';
import { DIAS, DIAS_CORTOS, SEMANA } from '../../lib/dias.js';
import { precio } from '../../lib/formato.js';
import { useCarrito } from '../../store/carrito.jsx';
import { IcoMas, IcoReloj } from '../Iconos.jsx';
import { BarraComposicion } from './Composicion.jsx';

export function PromoDia({ dia, onAbrir }) {
  const [vista, setVista] = useState(dia);
  const { agregar } = useCarrito();
  const promo = promos.find((p) => p.dia === vista);
  const esHoy = vista === dia;

  const pedir = (e) => {
    if (promo.opciones?.length) onAbrir(promo);
    else agregar(promo.id, {}, 1, '', e.currentTarget.getBoundingClientRect());
  };

  return (
    <section id="promo" className="sk-promo sk-contenedor" aria-labelledby="sk-promo-titulo">
      <div className="sk-titulo-fila">
        <h2 id="sk-promo-titulo" className="sk-rotulo">Promo de hoy</h2>
        <p className="sk-promo__dia"><IcoReloj size={16} /> Hoy es {DIAS[dia].toLowerCase()}</p>
      </div>

      <div className="sk-promo__tarjeta">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={promo.id}
            className="sk-promo__grid"
            initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sk-promo__foto">
              <img src={promo.img} alt={promo.nombre} width="1200" height="560" />
              <span className={`sk-promo__cinta ${esHoy ? '' : 'sk-promo__cinta--otro'}`}>
                {esHoy ? `Hoy · ${DIAS[vista]}` : `Solo los ${DIAS[vista].toLowerCase()}`}
              </span>
            </div>
            <div className="sk-promo__info">
              <p className="sk-promo__eyebrow">Promo {DIAS[vista].toLowerCase()}</p>
              <h3 className="sk-promo__nombre">{promo.nombre}</h3>
              {promo.descripcion && <p className="sk-promo__desc">{promo.descripcion}</p>}
              {promo.composicion && (
                <>
                  <BarraComposicion composicion={promo.composicion} oscuro />
                  <ul className="sk-promo__piezas">
                    {promo.composicion.map((c) => (
                      <li key={c.texto}><i style={{ background: tiposPieza[c.tipo].color }} />{c.n} {c.texto}</li>
                    ))}
                  </ul>
                </>
              )}
              <div className="sk-promo__pie">
                <span className="sk-precio-flyer"><small>x</small>{precio(promo.precio)}</span>
                {esHoy ? (
                  <button type="button" className="sk-btn sk-btn--rojo" onClick={pedir}>
                    <IcoMas size={18} /> Agregar promo
                  </button>
                ) : (
                  <button type="button" className="sk-btn sk-btn--rojo" disabled>Disponible el {DIAS[vista].toLowerCase()}</button>
                )}
              </div>
              <p className="sk-promo__nota">{local.notaPromos}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="sk-semana" role="tablist" aria-label="Promos de la semana">
        {SEMANA.map((d) => {
          const p = promos.find((x) => x.dia === d);
          const activo = vista === d;
          return (
            <button key={d} type="button" role="tab" aria-selected={activo} className={`sk-semana__dia ${activo ? 'sk-semana__dia--on' : ''} ${d === dia ? 'sk-semana__dia--hoy' : ''}`} onClick={() => setVista(d)}>
              {activo && <motion.span layoutId="semana-activa" className="sk-semana__fondo" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="sk-semana__nombre">{DIAS_CORTOS[d]}{d === dia && <em>Hoy</em>}</span>
              <span className="sk-semana__promo">{p.corto}</span>
              <span className="sk-semana__precio">{precio(p.precio)}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
