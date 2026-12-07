import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, animate, useMotionValue, useTransform } from 'motion/react';
import { local } from '../../data/saikoon.js';
import { useCarrito } from '../../store/carrito.jsx';
import { precio } from '../../lib/formato.js';
import { mensajePedido, enlaceWhatsApp } from '../../lib/whatsapp.js';
import { useMedia } from '../../lib/useMedia.js';
import { IcoAtras, IcoBasura, IcoBolsa, IcoCerrar, IcoChequeo, IcoMoto, IcoReloj, IcoTienda, IcoWhatsApp, IcoFlecha, IcoPin } from '../Iconos.jsx';
import { Contador } from './HojaProducto.jsx';
import { GatoSuerte, Petalos } from './Japon.jsx';

const CLAVE_DATOS = 'pch.datos-cliente.v1';
const datosIniciales = { nombre: '', entrega: 'delivery', direccion: '', referencia: '', horario: 'ahora', hora: '', pago: local.pagos.delivery[0], palitos: 2, notas: '' };

export function NumeroAnimado({ valor }) {
  const mv = useMotionValue(valor);
  const txt = useTransform(mv, (v) => precio(Math.round(v)));
  useEffect(() => {
    const c = animate(mv, valor, { duration: 0.5, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [valor, mv]);
  return <motion.span>{txt}</motion.span>;
}

export function Carrito({ abierto, dia, onCerrar }) {
  const escritorio = useMedia('(min-width: 768px)');
  return (
    <AnimatePresence>
      {abierto && <Panel dia={dia} onCerrar={onCerrar} escritorio={escritorio} />}
    </AnimatePresence>
  );
}

function Panel({ dia, onCerrar, escritorio }) {
  const carrito = useCarrito();
  const { items, total, unidades, porConfirmar } = carrito;
  const [paso, setPaso] = useState('pedido');
  const [datos, setDatos] = useState(() => {
    try { return { ...datosIniciales, ...JSON.parse(localStorage.getItem(CLAVE_DATOS) ?? '{}') }; } catch { return datosIniciales; }
  });
  const [errores, setErrores] = useState({});
  const [verMensaje, setVerMensaje] = useState(false);
  const cerrarRef = useRef(null);
  const cuerpoRef = useRef(null);

  useEffect(() => {
    cerrarRef.current?.focus({ preventScroll: true });
    const tecla = (e) => { if (e.key === 'Escape') onCerrar(); };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [onCerrar]);

  useEffect(() => {
    const { notas, ...guardar } = datos; // las notas son de cada pedido
    localStorage.setItem(CLAVE_DATOS, JSON.stringify(guardar));
  }, [datos]);

  useEffect(() => { cuerpoRef.current?.scrollTo({ top: 0 }); }, [paso]);

  const set = (campo) => (v) => {
    setDatos((d) => ({ ...d, [campo]: v }));
    setErrores((e) => ({ ...e, [campo]: undefined }));
  };

  // Cada tipo de entrega tiene sus formas de pago. Si la elegida no aplica (por ejemplo, efectivo
  // al pasar a delivery), vale la primera disponible; al volver a retiro se recupera la elección.
  const pagos = local.pagos[datos.entrega];
  const pago = pagos.includes(datos.pago) ? datos.pago : pagos[0];

  const validar = () => {
    const e = {};
    if (!datos.nombre.trim()) e.nombre = 'Escribe tu nombre';
    if (datos.entrega === 'delivery' && !datos.direccion.trim()) e.direccion = 'Escribe la dirección de entrega';
    if (datos.horario === 'programar' && !datos.hora) e.hora = 'Elige la hora';
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const mensaje = useMemo(() => mensajePedido({
    local, items, dia,
    datos: { ...datos, pago, nombre: datos.nombre.trim() || '(sin nombre)', direccion: datos.direccion.trim() || '(sin dirección)' },
  }), [items, datos, pago, dia]);
  const enlace = enlaceWhatsApp(local.whatsapp, mensaje);

  const enviar = (e) => {
    if (!validar()) {
      e.preventDefault();
      setTimeout(() => cuerpoRef.current?.querySelector('[aria-invalid="true"]')?.focus(), 50);
      return;
    }
    setPaso('enviado');
  };

  const anim = escritorio
    ? { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } }
    : { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } };

  const titulos = { pedido: 'Tu pedido', datos: 'Datos de entrega', enviado: '¡Pedido listo!' };

  return (
    <div className="sk-modal sk-modal--carrito" role="dialog" aria-modal="true" aria-labelledby="carrito-titulo">
      <motion.div className="sk-modal__fondo" onClick={onCerrar} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.aside className="sk-cajon" {...anim} transition={{ type: 'spring', damping: 34, stiffness: 320 }}>
        <header className="sk-cajon__cab">
          {paso === 'datos' ? (
            <button type="button" className="sk-icono-btn" onClick={() => setPaso('pedido')} aria-label="Volver al pedido"><IcoAtras size={20} /></button>
          ) : <span className="sk-cajon__ico"><IcoBolsa size={20} /></span>}
          <div className="sk-cajon__titulo">
            <h2 id="carrito-titulo">{titulos[paso]}</h2>
            {paso !== 'enviado' && <p>{unidades} {unidades === 1 ? 'producto' : 'productos'} · {local.nombre}</p>}
          </div>
          <button ref={cerrarRef} type="button" className="sk-icono-btn" onClick={onCerrar} aria-label="Cerrar"><IcoCerrar size={20} /></button>
        </header>

        {paso !== 'enviado' && (
          <ol className="sk-pasos" aria-label="Pasos">
            <li className={paso === 'pedido' ? 'on' : 'ok'}><span>1</span>Pedido</li>
            <li className={paso === 'datos' ? 'on' : ''}><span>2</span>Entrega</li>
            <li><span>3</span>WhatsApp</li>
          </ol>
        )}

        <div className="sk-cajon__cuerpo" ref={cuerpoRef}>
          <AnimatePresence mode="wait" initial={false}>
            {paso === 'pedido' && (
              <motion.div key="pedido" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
                {items.length === 0 ? (
                  <div className="sk-vacio">
                    <GatoSuerte className="sk-vacio__gato" />
                    <p className="sk-vacio__titulo">Tu pedido está vacío</p>
                    <p>Agrega tablas, rolls o la promo del día desde la carta.</p>
                    <button type="button" className="sk-btn sk-btn--rojo" onClick={onCerrar}>Ver la carta</button>
                  </div>
                ) : (
                  <ul className="sk-lineas">
                    <AnimatePresence initial={false}>
                      {items.map((it) => (
                        <motion.li key={it.clave} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0, transition: { duration: 0.2 } }}>
                          <div className="sk-linea">
                            <img src={it.img} alt="" width="64" height="64" />
                            <div className="sk-linea__txt">
                              <p className="sk-linea__nombre">{it.nombre}</p>
                              {it.detalle.map((d, i) => <p key={i} className="sk-linea__det">{d.etiqueta}: {d.texto}{d.precio ? ` (+${precio(d.precio)})` : ''}</p>)}
                              {it.nota && <p className="sk-linea__det sk-linea__nota">“{it.nota}”</p>}
                              <div className="sk-linea__acciones">
                                <Contador valor={it.cantidad} min={0} max={30} etiqueta={it.nombre} chico onCambiar={(n) => carrito.cambiarCantidad(it.clave, n)} />
                                <span className="sk-linea__precio">{it.precioUnitario == null ? 'A confirmar' : precio(it.precioUnitario * it.cantidad)}</span>
                              </div>
                            </div>
                            <button type="button" className="sk-icono-btn sk-linea__quitar" onClick={() => carrito.quitar(it.clave)} aria-label={`Quitar ${it.nombre}`}><IcoBasura size={18} /></button>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </motion.div>
            )}

            {paso === 'datos' && (
              <motion.form key="datos" className="sk-form" noValidate initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.22 }} onSubmit={(e) => e.preventDefault()}>
                <Campo etiqueta="Tu nombre" error={errores.nombre}>
                  <input value={datos.nombre} onChange={(e) => set('nombre')(e.target.value)} autoComplete="name" placeholder="Ej: Camila" aria-invalid={!!errores.nombre} />
                </Campo>

                <Segmentado etiqueta="¿Cómo lo recibes?" valor={datos.entrega} onCambiar={set('entrega')}
                  opciones={[{ v: 'delivery', t: 'Delivery', Ico: IcoMoto }, { v: 'retiro', t: 'Retiro en local', Ico: IcoTienda }]} />

                <AnimatePresence initial={false}>
                  {datos.entrega === 'delivery' && (
                    <motion.div key="dir" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="sk-form__grupo">
                      <Campo etiqueta="Dirección" error={errores.direccion}>
                        <input value={datos.direccion} onChange={(e) => set('direccion')(e.target.value)} autoComplete="street-address" placeholder="Calle, número y sector" aria-invalid={!!errores.direccion} />
                      </Campo>
                      <Campo etiqueta="Depto o referencia (opcional)">
                        <input value={datos.referencia} onChange={(e) => set('referencia')(e.target.value)} placeholder="Ej: depto 32, portón negro" />
                      </Campo>
                      <p className="sk-form__nota">{local.despacho}</p>
                    </motion.div>
                  )}
                  {datos.entrega === 'retiro' && (
                    <motion.p key="retiro" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="sk-form__retiro">
                      <IcoPin size={18} /> <span>Retiras en <strong>{local.direccion}</strong></span>
                    </motion.p>
                  )}
                </AnimatePresence>

                <Segmentado etiqueta="¿Para cuándo?" valor={datos.horario} onCambiar={set('horario')}
                  opciones={[{ v: 'ahora', t: 'Lo antes posible', Ico: IcoReloj }, { v: 'programar', t: 'Programar hora' }]} />
                <AnimatePresence initial={false}>
                  {datos.horario === 'programar' && (
                    <motion.div key="hora" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="sk-form__grupo">
                      <Campo etiqueta="Hora" error={errores.hora}>
                        <input type="time" value={datos.hora} onChange={(e) => set('hora')(e.target.value)} aria-invalid={!!errores.hora} />
                      </Campo>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="sk-form__grupo">
                  {pagos.length > 1 ? (
                    <Segmentado etiqueta="Forma de pago" valor={pago} onCambiar={set('pago')} opciones={pagos.map((p) => ({ v: p, t: p }))} />
                  ) : (
                    <div className="sk-campo">
                      <span className="sk-campo__etiqueta">Forma de pago</span>
                      <p className="sk-form__retiro"><IcoChequeo size={18} /> <span><strong>{pago}</strong></span></p>
                    </div>
                  )}
                  <p className="sk-form__nota">
                    {pago === 'Transferencia' ? 'Saikoon te envía los datos para transferir por WhatsApp.' : 'Pagas en el local al retirar.'}
                    {datos.entrega === 'delivery' && ' Efectivo y tarjeta, solo al retirar en el local.'}
                  </p>
                </div>

                <div className="sk-campo sk-campo--fila">
                  <span className="sk-campo__etiqueta">Palitos</span>
                  <Contador valor={datos.palitos} min={0} max={20} etiqueta="palitos" onCambiar={set('palitos')} />
                </div>

                <Campo etiqueta="Comentarios (opcional)">
                  <textarea rows={2} value={datos.notas} onChange={(e) => set('notas')(e.target.value)} placeholder="Ej: tocar el timbre, sin salsa de soya…" />
                </Campo>

                <button type="button" className="sk-ver-mensaje" onClick={() => setVerMensaje((v) => !v)} aria-expanded={verMensaje}>
                  <IcoWhatsApp size={18} /> {verMensaje ? 'Ocultar' : 'Ver'} el mensaje que le llega al local
                </button>
                <AnimatePresence initial={false}>
                  {verMensaje && (
                    <motion.div key="msg" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="sk-wsp">
                      <div className="sk-wsp__burbuja"><MensajeFormateado texto={mensaje} /></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.form>
            )}

            {paso === 'enviado' && (
              <motion.div key="enviado" className="sk-enviado" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
                <Petalos className="sk-petalos--enviado" />
                <motion.span className="sk-enviado__check" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.1 }}>
                  <IcoChequeo size={44} />
                </motion.span>
                <p className="sk-enviado__titulo">Abrimos WhatsApp con tu pedido</p>
                <p>El mensaje ya está escrito: solo falta tocar <strong>enviar</strong> en WhatsApp. Saikoon te confirma el total y el tiempo de entrega por ahí mismo.</p>
                <a className="sk-btn sk-btn--wsp" href={enlace} target="_blank" rel="noopener noreferrer"><IcoWhatsApp size={20} /> Abrir WhatsApp de nuevo</a>
                <button type="button" className="sk-btn sk-btn--claro" onClick={() => { carrito.vaciar(); setPaso('pedido'); setDatos((d) => ({ ...d, notas: '' })); onCerrar(); }}>
                  Listo, vaciar mi pedido
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {paso !== 'enviado' && items.length > 0 && (
          <footer className="sk-cajon__pie">
            <div className="sk-total">
              <span>Total productos</span>
              <strong><NumeroAnimado valor={total} /></strong>
            </div>
            {(porConfirmar || (paso === 'datos' && datos.entrega === 'delivery')) && (
              <p className="sk-total__nota">
                {porConfirmar && 'Bebestibles a confirmar. '}
                {paso === 'datos' && datos.entrega === 'delivery' && 'Más el despacho, según tu dirección.'}
              </p>
            )}
            {paso === 'pedido' ? (
              <button type="button" className="sk-btn sk-btn--rojo sk-btn--ancho" onClick={() => setPaso('datos')}>
                Continuar con la entrega <IcoFlecha size={18} />
              </button>
            ) : (
              <a className="sk-btn sk-btn--wsp sk-btn--ancho" href={enlace} target="_blank" rel="noopener noreferrer" onClick={enviar}>
                <IcoWhatsApp size={22} /> Enviar pedido por WhatsApp
              </a>
            )}
          </footer>
        )}
      </motion.aside>
    </div>
  );
}

function Campo({ etiqueta, error, children }) {
  return (
    <label className={`sk-campo ${error ? 'sk-campo--error' : ''}`}>
      <span className="sk-campo__etiqueta">{etiqueta}</span>
      {children}
      {error && <span className="sk-campo__error" role="alert">{error}</span>}
    </label>
  );
}

function Segmentado({ etiqueta, valor, onCambiar, opciones }) {
  return (
    <fieldset className="sk-campo">
      <legend className="sk-campo__etiqueta">{etiqueta}</legend>
      <div className="sk-seg" role="radiogroup">
        {opciones.map(({ v, t, Ico }) => (
          <button key={v} type="button" role="radio" aria-checked={valor === v} className={`sk-seg__op ${valor === v ? 'sk-seg__op--on' : ''}`} onClick={() => onCambiar(v)}>
            {valor === v && <motion.span layoutId={`seg-${etiqueta}`} className="sk-seg__fondo" transition={{ type: 'spring', stiffness: 450, damping: 34 }} />}
            <span className="sk-seg__txt">{Ico && <Ico size={17} />}{t}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Muestra el texto como lo pinta WhatsApp: *negrita* y _cursiva_. */
function MensajeFormateado({ texto }) {
  return texto.split('\n').map((linea, i) => {
    const partes = linea.split(/(\*[^*]+\*|_[^_]+_)/g).map((p, j) => {
      if (/^\*[^*]+\*$/.test(p)) return <strong key={j}>{p.slice(1, -1)}</strong>;
      if (/^_[^_]+_$/.test(p)) return <em key={j}>{p.slice(1, -1)}</em>;
      return p;
    });
    return <span key={i} className="sk-wsp__linea">{partes}{'\n'}</span>;
  });
}
