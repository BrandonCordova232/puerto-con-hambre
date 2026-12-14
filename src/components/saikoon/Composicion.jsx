import { DibujoPieza } from './Piezas.jsx';

/** En la lista basta con "en": "Camarón en palta" se lee más rápido que "Camarón envuelto en palta". */
const corto = (texto) => texto.replace(/ envuelto en /g, ' en ');

/**
 * Lo que trae una tabla, en su fila de la carta: una pieza por línea, con su dibujo, la cantidad en una
 * columna propia y el nombre. En el teléfono las tablas grandes muestran cuatro tipos y cuántos más hay;
 * desde tablet se ven todos, en dos o tres columnas.
 */
export function ListaPiezas({ composicion }) {
  const corte = composicion.length > 5 ? 4 : composicion.length;
  return (
    <ul className="sk-piezas">
      {composicion.map((c, i) => (
        <li key={i} className={i >= corte ? 'sk-piezas__extra' : undefined}>
          <DibujoPieza pieza={c} className="sk-piezas__dibujo" />
          <b>{c.n}</b>
          <span>{corto(c.texto)}</span>
        </li>
      ))}
      {corte < composicion.length && <li className="sk-piezas__mas">y {composicion.length - corte} tipos más</li>}
    </ul>
  );
}
