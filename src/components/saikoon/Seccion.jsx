import { motion } from 'motion/react';
import { useCarrito } from '../../store/carrito.jsx';
import { precio } from '../../lib/formato.js';
import { precioDesde } from '../../lib/precio.js';
import { IcoMas } from '../Iconos.jsx';
import { Medida } from './Composicion.jsx';
import { Sticker } from './Japon.jsx';
import { NINJA_EN_FOTO } from './Escena.jsx';
import { dormir } from './paleta.js';

/** ¿Hay que elegir algo antes de agregar? Si no, el botón + agrega directo. */
export const requiereHoja = (p) => (p.opciones ?? []).some((o) => (o.tipo === 'uno' && o.requerido) || o.tipo === 'varios' || o.tipo === 'reparto');

/** Solo las fotos reales del local van como foto de sección (no las ilustraciones provisorias). */
const esFoto = (src) => !!src?.startsWith('img/saikoon/');

/** Lo que trae una tabla, en una línea: "10 pollo tempura, 4 giosas". */
export const resumenPiezas = (composicion) => composicion.map((c) => `${c.n} ${c.texto.toLowerCase()}`).join(', ');

function useAgregarRapido(onAbrir) {
  const { agregar } = useCarrito();
  return (producto, e) => {
    e.stopPropagation();
    if (requiereHoja(producto)) onAbrir(producto);
    else agregar(producto.id, {}, 1, '', e.currentTarget.getBoundingClientRect());
  };
}

/** Unidades de este producto que ya están en el pedido. */
function useCuenta(id) {
  const { items } = useCarrito();
  return items.reduce((a, it) => a + (it.productoId === id ? it.cantidad : 0), 0);
}

/** Una categoría de la carta, con sus subsecciones (Tablas trae Tempura y Vegetariana). */
export function Seccion({ categoria, subs = [], onAbrir }) {
  const foto = esFoto(categoria.banner) ? categoria.banner : null;
  const NinjaFoto = NINJA_EN_FOTO[categoria.id];
  return (
    <section id={`cat-${categoria.id}`} className="sk-sec" aria-labelledby={`t-${categoria.id}`}>
      <div className="sk-sec__lado">
        <div className="sk-sec__cabeza">
          <h2 id={`t-${categoria.id}`} className="sk-rotulo">{categoria.nombre}</h2>
          <Sticker icono={categoria.icono} />
        </div>
        {categoria.bajada && <p className="sk-sec__bajada">{categoria.bajada}</p>}
        {foto && (
          <div className={`sk-sec__foto-zona ${categoria.fotoVertical ? 'sk-sec__foto-zona--vertical' : ''}`}>
            <Foto categoria={categoria} />
            {NinjaFoto && <NinjaFoto className="sk-ninja-foto sk-deco" ref={dormir} />}
          </div>
        )}
      </div>
      <div className="sk-sec__carta">
        <Productos categoria={categoria} onAbrir={onAbrir} />
        {subs.map((s) => {
          // Si la subsección es un solo recuadro con su mismo nombre (Torta de sushi), el título no se repite a la vista.
          const repetido = s.productos.length === 1 && s.productos[0].caja && s.productos[0].nombre === s.nombre;
          return (
            <div key={s.id} id={`cat-${s.id}`} className="sk-sub" role="group" aria-labelledby={`t-${s.id}`}>
              <h3 id={`t-${s.id}`} className={repetido ? 'sr-only' : 'sk-sub__titulo'}>{s.nombre}</h3>
              {s.bajada && <p className="sk-sec__bajada">{s.bajada}</p>}
              {s.fotoEnCarta && <Foto categoria={s} />}
              <Productos categoria={s} onAbrir={onAbrir} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Las imágenes de categoría hechas con IA (16:9) se ven enteras y llevan el aviso de que son referenciales. */
const esReferencial = (src) => src.includes('/categoria-');

function Foto({ categoria }) {
  const referencial = esReferencial(categoria.banner);
  const img = (
    <img
      className="sk-sec__foto" src={categoria.banner} alt={`${categoria.nombre} de Saikoon Sushi`}
      loading="lazy" width={referencial ? 1600 : 1200} height={referencial ? 900 : 560}
      style={categoria.encuadre ? { objectPosition: categoria.encuadre } : undefined}
    />
  );
  if (!referencial) return img;
  return (
    <figure className="sk-foto-ref">
      {img}
      <figcaption className="sk-foto-ref__aviso">Imagen referencial</figcaption>
    </figure>
  );
}

function Productos({ categoria, onAbrir }) {
  const cajas = categoria.productos.filter((p) => p.caja);
  const filas = categoria.productos.filter((p) => !p.caja);
  return (
    <>
      {cajas.length > 0 && (
        <ul className="sk-cajas">
          {cajas.map((p) => <Caja key={p.id} producto={p} onAbrir={onAbrir} />)}
        </ul>
      )}
      {filas.length > 0 && (
        <ul className="sk-items">
          {filas.map((p) => <Item key={p.id} producto={p} categoria={categoria} onAbrir={onAbrir} />)}
        </ul>
      )}
    </>
  );
}

/** Precio con la etiqueta roja de la carta impresa: "8x $4.500", "desde $800" o "a confirmar". */
export function Etiqueta({ producto }) {
  const { valor, desde } = precioDesde(producto);
  if (valor == null) return <span className="sk-tag sk-tag--confirmar">A confirmar</span>;
  const unidades = producto.unidades ? parseInt(producto.unidades, 10) : null;
  return (
    <span className="sk-tag">
      {desde && <small>desde</small>}
      {!desde && unidades > 0 && <small>{unidades}x</small>}
      {precio(valor)}
    </span>
  );
}

function BotonMas({ producto, cuenta, onClick }) {
  return (
    <motion.button
      type="button"
      className={`sk-mas ${cuenta ? 'sk-mas--en' : ''}`}
      onClick={onClick}
      whileTap={{ scale: 0.88 }}
      aria-label={cuenta ? `Agregar otro: ${producto.nombre} (llevas ${cuenta})` : `Agregar ${producto.nombre}`}
    >
      <IcoMas size={20} />
      {cuenta > 0 && <span className="sk-mas__n" aria-hidden="true">{cuenta}</span>}
    </motion.button>
  );
}

/** Fila de la carta: nombre, línea guía, precio y botón para agregar. Tocar el nombre abre el detalle. */
function Item({ producto: p, categoria, onAbrir }) {
  const rapido = useAgregarRapido(onAbrir);
  const cuenta = useCuenta(p.id);
  const esTabla = categoria.diseno === 'tablas' && !!p.piezas;
  const nombre = p.corto ?? p.nombre;
  const descripcion = categoria.descEnBajada ? null : p.descripcion;
  return (
    <li className={`sk-item ${esTabla ? 'sk-item--tabla' : ''} ${p.composicion || descripcion ? '' : 'sk-item--simple'}`}>
      <div className="sk-item__titulo">
        <button type="button" className="sk-item__nombre" onClick={() => onAbrir(p)} aria-label={esTabla || nombre !== p.nombre ? p.nombre : undefined}>
          {esTabla ? <><b>{p.piezas}</b> piezas</> : nombre}
        </button>
        {p.destacado && <span className="sk-item__marca">{p.destacado}</span>}
      </div>
      {p.composicion
        ? <div className="sk-item__det"><Medida piezas={p.piezas} composicion={p.composicion} /></div>
        : descripcion && <p className="sk-item__det">{descripcion}</p>}
      <span className="sk-item__guia" aria-hidden="true" />
      <Etiqueta producto={p} />
      <BotonMas producto={p} cuenta={cuenta} onClick={(e) => rapido(p, e)} />
    </li>
  );
}

/** Recuadro de la carta impresa (Sushi Burger, Arma tu roll, Gohan, Torta): precio en una pestaña vertical. */
function Caja({ producto: p, onAbrir }) {
  const cuenta = useCuenta(p.id);
  const { valor, desde } = precioDesde(p);
  return (
    <li>
      <motion.button type="button" className={`sk-caja ${p.destacado ? 'sk-caja--roja' : ''}`} onClick={() => onAbrir(p)} whileTap={{ scale: 0.985 }}>
        <span className="sk-caja__txt">
          {p.destacado && <span className="sk-caja__marca">{p.destacado}</span>}
          <span className="sk-caja__nombre">{p.nombre}</span>
          <span className="sk-caja__linea">{p.caja}</span>
        </span>
        <span className="sk-caja__precio">{desde ? 'desde ' : ''}{precio(valor)}</span>
        {cuenta > 0 && <span className="sk-caja__n">{cuenta} en tu pedido</span>}
      </motion.button>
    </li>
  );
}
