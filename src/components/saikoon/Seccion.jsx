import { motion } from 'motion/react';
import { useCarrito } from '../../store/carrito.jsx';
import { precio } from '../../lib/formato.js';
import { precioDesde } from '../../lib/precio.js';
import { IcoMas } from '../Iconos.jsx';
import { BarraComposicion } from './Composicion.jsx';

/** ¿Hay que elegir algo antes de agregar? Si no, el botón + agrega directo. */
export const requiereHoja = (p) => (p.opciones ?? []).some((o) => (o.tipo === 'uno' && o.requerido) || o.tipo === 'varios' || o.tipo === 'reparto');

function useAgregarRapido(onAbrir) {
  const { agregar } = useCarrito();
  return (producto, e) => {
    e.stopPropagation();
    if (requiereHoja(producto)) onAbrir(producto);
    else agregar(producto.id, {}, 1, '', e.currentTarget.getBoundingClientRect());
  };
}

export function Seccion({ categoria, onAbrir }) {
  const { productos } = categoria;
  return (
    <section id={`cat-${categoria.id}`} className="sk-seccion" aria-labelledby={`t-${categoria.id}`}>
      <div className="sk-seccion__cab">
        <h2 id={`t-${categoria.id}`} className="sk-rotulo">{categoria.nombre}</h2>
        {categoria.bajada && <p className="sk-seccion__bajada">{categoria.bajada}</p>}
      </div>

      {categoria.banner && categoria.diseno !== 'lista' && (
        <div className="sk-banner">
          <img src={categoria.banner} alt={`${categoria.nombre} de Saikoon Sushi`} loading="lazy" width="1200" height="520" />
          <span className="sk-banner__cuenta">{productos.length} {productos.length === 1 ? 'opción' : 'opciones'}</span>
        </div>
      )}

      {categoria.diseno === 'tablas' && (
        <div className="sk-grid-tablas">
          {productos.map((p) => <TarjetaTabla key={p.id} producto={p} onAbrir={onAbrir} />)}
        </div>
      )}
      {categoria.diseno === 'tarjetas' && (
        <div className="sk-grid-tarjetas">
          {productos.map((p) => <TarjetaProducto key={p.id} producto={p} onAbrir={onAbrir} />)}
        </div>
      )}
      {categoria.diseno === 'lista' && (
        <div className="sk-lista-wrap">
          {categoria.banner && (
            <div className="sk-lista-foto">
              <img src={categoria.banner} alt={`${categoria.nombre} de Saikoon Sushi`} loading="lazy" width="800" height="875" />
            </div>
          )}
          <ul className={`sk-lista ${categoria.banner ? '' : 'sk-lista--ancha'}`}>
            {productos.map((p) => <FilaProducto key={p.id} producto={p} onAbrir={onAbrir} miniatura={!categoria.banner} />)}
          </ul>
        </div>
      )}
    </section>
  );
}

const hover = { whileHover: { y: -4 }, whileTap: { scale: 0.985 }, transition: { type: 'spring', stiffness: 400, damping: 28 } };

function BotonMas({ producto, onClick }) {
  return (
    <motion.button type="button" className="sk-mas" onClick={onClick} whileTap={{ scale: 0.85 }} aria-label={`Agregar ${producto.nombre}`}>
      <IcoMas size={20} />
    </motion.button>
  );
}

function Precio({ producto }) {
  const { valor, desde } = precioDesde(producto);
  return (
    <span className={`sk-precio ${valor == null ? 'sk-precio--consultar' : ''}`}>
      {desde && <small>desde </small>}{precio(valor)}
    </span>
  );
}

function TarjetaTabla({ producto, onAbrir }) {
  const rapido = useAgregarRapido(onAbrir);
  const tipos = producto.composicion ? new Set(producto.composicion.map((c) => c.texto)).size : 0;
  return (
    <motion.article className="sk-tabla" {...hover} onClick={() => onAbrir(producto)}>
      <button type="button" className="sk-tabla__abrir" onClick={(e) => { e.stopPropagation(); onAbrir(producto); }} aria-label={`Ver qué trae ${producto.nombre}`} />
      <div className="sk-tabla__num">
        <strong>{producto.piezas}</strong>
        <span>piezas</span>
      </div>
      {producto.composicion ? (
        <>
          <BarraComposicion composicion={producto.composicion} />
          <p className="sk-tabla__tipos">{tipos} {tipos === 1 ? 'variedad' : 'variedades'} · ver detalle</p>
        </>
      ) : (
        <p className="sk-tabla__tipos sk-tabla__tipos--ceviche">{producto.descripcion}</p>
      )}
      <div className="sk-tabla__pie">
        <Precio producto={producto} />
        <BotonMas producto={producto} onClick={(e) => rapido(producto, e)} />
      </div>
    </motion.article>
  );
}

function TarjetaProducto({ producto, onAbrir }) {
  const rapido = useAgregarRapido(onAbrir);
  return (
    <motion.article className="sk-tarjeta" {...hover} onClick={() => onAbrir(producto)}>
      <div className="sk-tarjeta__foto">
        <img src={producto.img} alt={producto.nombre} loading="lazy" width="600" height="450" />
        {producto.destacado && <span className="sk-tarjeta__tag">{producto.destacado}</span>}
      </div>
      <div className="sk-tarjeta__cuerpo">
        <h3 className="sk-tarjeta__nombre">
          <button type="button" onClick={(e) => { e.stopPropagation(); onAbrir(producto); }}>{producto.nombre}</button>
        </h3>
        {(producto.unidades || producto.piezas) && <span className="sk-chip-unidades">{producto.unidades ?? `${producto.piezas} piezas`}</span>}
        {producto.descripcion && <p className="sk-tarjeta__desc">{producto.descripcion}</p>}
        <div className="sk-tarjeta__pie">
          <Precio producto={producto} />
          <BotonMas producto={producto} onClick={(e) => rapido(producto, e)} />
        </div>
      </div>
    </motion.article>
  );
}

function FilaProducto({ producto, onAbrir, miniatura }) {
  const rapido = useAgregarRapido(onAbrir);
  return (
    <li>
      <motion.div className="sk-fila" whileTap={{ scale: 0.99 }} onClick={() => onAbrir(producto)}>
        {miniatura && <img className="sk-fila__img" src={producto.img} alt="" loading="lazy" width="64" height="64" />}
        <div className="sk-fila__txt">
          <button type="button" className="sk-fila__nombre" onClick={(e) => { e.stopPropagation(); onAbrir(producto); }}>{producto.corto ?? producto.nombre}</button>
          {producto.descripcion && <span className="sk-fila__desc">{producto.descripcion}</span>}
        </div>
        <Precio producto={producto} />
        <BotonMas producto={producto} onClick={(e) => rapido(producto, e)} />
      </motion.div>
    </li>
  );
}
