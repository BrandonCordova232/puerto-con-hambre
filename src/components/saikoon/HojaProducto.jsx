import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { useCarrito } from '../../store/carrito.jsx';
import { precio } from '../../lib/formato.js';
import { DIAS } from '../../lib/dias.js';
import { faltantes, precioDesde, precioUnitario, seleccionInicial } from '../../lib/precio.js';
import { useMedia } from '../../lib/useMedia.js';
import { IcoCerrar, IcoChequeo, IcoMas, IcoMenos } from '../Iconos.jsx';
import { Jardin } from './Jardin.jsx';
import { DibujoPieza, TablaServida } from './Piezas.jsx';

export function HojaProducto({ producto, dia, onCerrar }) {
  const escritorio = useMedia('(min-width: 768px)');
  return (
    <AnimatePresence>
      {producto && <Contenido key={producto.id} producto={producto} dia={dia} onCerrar={onCerrar} escritorio={escritorio} />}
    </AnimatePresence>
  );
}

function Contenido({ producto, dia, onCerrar, escritorio }) {
  const { agregar } = useCarrito();
  const [sel, setSel] = useState(() => seleccionInicial(producto));
  const [cantidad, setCantidad] = useState(1);
  const [nota, setNota] = useState('');
  const [aviso, setAviso] = useState(false);
  const cerrarRef = useRef(null);
  const arrastre = useDragControls();

  const falta = faltantes(producto, sel);
  const unitario = precioUnitario(producto, sel);
  const disponible = !producto.esPromo || producto.dia === dia;
  const { valor: base, desde } = precioDesde(producto);

  useEffect(() => {
    cerrarRef.current?.focus({ preventScroll: true });
    const tecla = (e) => { if (e.key === 'Escape') onCerrar(); };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [onCerrar]);

  const confirmar = (e) => {
    if (!disponible) return;
    if (falta.length) {
      setAviso(true);
      document.getElementById(`op-${falta[0].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    agregar(producto.id, sel, cantidad, nota.trim(), e.currentTarget.getBoundingClientRect());
    onCerrar();
  };

  const animHoja = escritorio
    ? { initial: { opacity: 0, scale: 0.94, y: 24 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.96, y: 16 } }
    : { initial: { y: '130%' }, animate: { y: 0 }, exit: { y: '130%' } }; // más de 100 %: los bonsáis sobresalen por arriba

  return (
    <div className="sk-modal" role="dialog" aria-modal="true" aria-labelledby="hoja-titulo">
      <motion.div className="sk-modal__fondo" onClick={onCerrar} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} />
      <motion.div
        className="sk-marco"
        {...animHoja}
        transition={{ type: 'spring', damping: 32, stiffness: 340 }}
        drag={escritorio ? false : 'y'}
        dragControls={arrastre}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => { if (info.offset.y > 120 || info.velocity.y > 600) onCerrar(); }}
      >
        <div className="sk-hoja">
          {!escritorio && <div className="sk-hoja__asa" onPointerDown={(e) => arrastre.start(e)} aria-hidden="true"><i /></div>}
          <button ref={cerrarRef} type="button" className="sk-hoja__cerrar" onClick={onCerrar} aria-label="Cerrar"><IcoCerrar size={20} /></button>

          <div className="sk-hoja__scroll">
            <div className="sk-hoja__foto" onPointerDown={(e) => !escritorio && arrastre.start(e)}>
              <img src={producto.img} alt={producto.nombre} width="1200" height="560" />
              {producto.piezas && (
                <span className="sk-hoja__piezas"><strong>{producto.piezas}</strong>piezas</span>
              )}
              {producto.esPromo && <span className="sk-hoja__promo">Promo {DIAS[producto.dia].toLowerCase()}</span>}
            </div>

            <div className="sk-hoja__cuerpo">
              <h2 id="hoja-titulo" className="sk-hoja__titulo">{producto.nombre}</h2>
              <p className="sk-hoja__precio">
                {desde && <small>desde </small>}{precio(base)}
                {producto.unidades && <span className="sk-chip-unidades">{producto.unidades}</span>}
              </p>
              {producto.descripcion && <p className="sk-hoja__desc">{producto.descripcion}</p>}
              {producto.precio == null && <p className="sk-hoja__aviso">El local te confirma el precio al responder tu pedido.</p>}
              {producto.esPromo && <p className="sk-hoja__aviso">Promoción no modificable, no válida días feriados.</p>}

              {producto.composicion && (
                <section className="sk-grupo" aria-labelledby="h-trae">
                  <h3 id="h-trae" className="sk-grupo__titulo">Qué trae</h3>
                  <TablaServida composicion={producto.composicion} />
                  <ul className="sk-trae">
                    {producto.composicion.map((c, i) => (
                      <li key={`${c.texto}-${i}`}>
                        <DibujoPieza pieza={c} className="sk-trae__pieza" />
                        <strong>{c.n}</strong>
                        <span>{c.texto}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {(producto.opciones ?? []).map((op) => (
                <GrupoOpcion key={op.id} op={op} valor={sel[op.id]} marcar={aviso && falta.some((f) => f.id === op.id)}
                  onCambiar={(v) => setSel((s) => ({ ...s, [op.id]: v }))} />
              ))}

              <label className="sk-grupo sk-nota">
                <span className="sk-grupo__titulo">Nota para el local <small>(opcional)</small></span>
                <textarea rows={2} maxLength={160} value={nota} onChange={(e) => setNota(e.target.value)}
                  placeholder={producto.notaSugerida ?? 'Ej: sin cebollín, cortar en mitades…'} />
              </label>
            </div>
          </div>

          <div className="sk-hoja__pie">
            <Contador valor={cantidad} onCambiar={setCantidad} min={1} max={30} etiqueta={producto.nombre} />
            <motion.button
              type="button"
              className={`sk-btn sk-btn--rojo sk-hoja__agregar ${!disponible || falta.length ? 'sk-btn--apagado' : ''}`}
              onClick={confirmar}
              aria-disabled={!disponible || falta.length > 0}
              whileTap={{ scale: 0.97 }}
            >
              {!disponible ? `Disponible solo el ${DIAS[producto.dia].toLowerCase()}` : falta.length && aviso ? falta[0].texto : (
                <>
                  <span>Agregar</span>
                  <span className={`sk-hoja__total ${unitario == null ? 'sk-hoja__total--texto' : ''}`}>{unitario == null ? 'precio a confirmar' : precio(unitario * cantidad)}</span>
                </>
              )}
            </motion.button>
          </div>
        </div>
        <Jardin />
      </motion.div>
    </div>
  );
}

function GrupoOpcion({ op, valor, onCambiar, marcar }) {
  const etiquetaPrecio = (p) => (p ? `+${precio(p)}` : '');

  if (op.tipo === 'uno') {
    return (
      <fieldset id={`op-${op.id}`} className={`sk-grupo ${marcar ? 'sk-grupo--falta' : ''}`}>
        <legend className="sk-grupo__titulo">{op.titulo} {op.requerido && <em className="sk-obligatorio">Obligatorio</em>}</legend>
        <div className="sk-opciones" role="radiogroup">
          {op.valores.map((v) => {
            const on = valor === v.id;
            const conPrecio = op.valores.some((x) => x.precio);
            return (
              <button key={v.id} type="button" role="radio" aria-checked={on} className={`sk-opcion ${on ? 'sk-opcion--on' : ''}`} onClick={() => onCambiar(v.id)}>
                <span className="sk-opcion__marca">{on && <IcoChequeo size={14} />}</span>
                <span className="sk-opcion__txt">{v.nombre}</span>
                {conPrecio && <span className="sk-opcion__precio">{op.valores.every((x) => x.precio) ? precio(v.precio) : etiquetaPrecio(v.precio)}</span>}
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  }

  if (op.tipo === 'varios') {
    const lista = valor ?? [];
    const lleno = lista.length >= op.max;
    return (
      <fieldset id={`op-${op.id}`} className={`sk-grupo ${marcar ? 'sk-grupo--falta' : ''}`}>
        <legend className="sk-grupo__titulo">{op.titulo} <em className="sk-obligatorio">Elige {op.max} · {lista.length}/{op.max}</em></legend>
        <div className="sk-opciones">
          {op.valores.map((v) => {
            const on = lista.includes(v.id);
            return (
              <button key={v.id} type="button" aria-pressed={on} disabled={!on && lleno} className={`sk-opcion ${on ? 'sk-opcion--on' : ''}`}
                onClick={() => onCambiar(on ? lista.filter((x) => x !== v.id) : [...lista, v.id])}>
                <span className="sk-opcion__marca sk-opcion__marca--cuadro">{on && <IcoChequeo size={14} />}</span>
                <span className="sk-opcion__txt">{v.nombre}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  }

  if (op.tipo === 'extras') {
    const lista = valor ?? [];
    return (
      <fieldset id={`op-${op.id}`} className="sk-grupo">
        <legend className="sk-grupo__titulo">{op.titulo} <small>(opcional)</small></legend>
        <div className="sk-extras">
          {op.valores.map((v) => {
            const on = lista.includes(v.id);
            return (
              <button key={v.id} type="button" aria-pressed={on} className={`sk-extra ${on ? 'sk-extra--on' : ''}`}
                onClick={() => onCambiar(on ? lista.filter((x) => x !== v.id) : [...lista, v.id])}>
                <span className="sk-opcion__marca sk-opcion__marca--cuadro">{on && <IcoChequeo size={14} />}</span>
                <span className="sk-opcion__txt">{v.nombre}</span>
                <span className="sk-opcion__precio">+{precio(v.precio)}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  }

  if (op.tipo === 'reparto') {
    const conteo = valor ?? {};
    const suma = Object.values(conteo).reduce((a, b) => a + b, 0);
    return (
      <fieldset id={`op-${op.id}`} className={`sk-grupo ${marcar ? 'sk-grupo--falta' : ''}`}>
        <legend className="sk-grupo__titulo">{op.titulo} <em className={`sk-obligatorio ${suma === op.total ? 'sk-obligatorio--ok' : ''}`}>{suma}/{op.total}</em></legend>
        <ul className="sk-reparto">
          {op.valores.map((v) => (
            <li key={v.id}>
              <span>{v.nombre}</span>
              <Contador valor={conteo[v.id] ?? 0} min={0} max={(conteo[v.id] ?? 0) + (op.total - suma)} etiqueta={v.nombre} chico
                onCambiar={(n) => onCambiar({ ...conteo, [v.id]: n })} />
            </li>
          ))}
        </ul>
      </fieldset>
    );
  }
  return null;
}

export function Contador({ valor, onCambiar, min = 0, max = 99, etiqueta = '', chico = false }) {
  return (
    <div className={`sk-contador ${chico ? 'sk-contador--chico' : ''}`}>
      <button type="button" onClick={() => onCambiar(Math.max(min, valor - 1))} disabled={valor <= min} aria-label={`Quitar uno: ${etiqueta}`}><IcoMenos size={18} /></button>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.output key={valor} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.15 }} aria-live="polite">
          {valor}
        </motion.output>
      </AnimatePresence>
      <button type="button" onClick={() => onCambiar(Math.min(max, valor + 1))} disabled={valor >= max} aria-label={`Agregar uno: ${etiqueta}`}><IcoMas size={18} /></button>
    </div>
  );
}
