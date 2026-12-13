import { categorias, tiposPieza } from '../../data/saikoon.js';
import { DibujoPieza } from './Piezas.jsx';

/** La tabla más grande de la carta: es el largo completo de la barra de medida. */
const MAX_PIEZAS = Math.max(...categorias.flatMap((c) => c.productos).filter((x) => x.composicion).map((x) => x.piezas ?? 0));

/**
 * Lo que trae una tabla, en su fila de la carta: una barra tan larga como la tabla (todas con la misma
 * escala, así se comparan de un vistazo) y cada tipo de pieza dibujado en chico. En el teléfono las tablas
 * grandes muestran cuatro tipos y cuántos más hay; desde tablet se ven todos.
 */
export function Medida({ piezas, composicion }) {
  const corte = composicion.length > 5 ? 4 : composicion.length;
  return (
    <div className="sk-medida">
      <span className="sk-medida__barra" style={{ width: `${(piezas / MAX_PIEZAS) * 100}%` }} aria-hidden="true">
        {composicion.map((c, i) => <i key={i} style={{ flexGrow: c.n, background: tiposPieza[c.tipo].color }} />)}
      </span>
      <ul className="sk-medida__piezas">
        {composicion.map((c, i) => {
          const [primera, ...resto] = c.texto.toLowerCase().split(' ');
          return (
            <li key={i} className={i >= corte ? 'sk-medida__extra' : undefined}>
              {/* La pieza dibujada, la cantidad y la primera palabra no se separan al cortar la línea. */}
              <span><DibujoPieza pieza={c} className="sk-medida__pieza" />{c.n} {primera}</span> {resto.join(' ')}
            </li>
          );
        })}
        {corte < composicion.length && <li className="sk-medida__mas">y {composicion.length - corte} tipos más</li>}
      </ul>
    </div>
  );
}
