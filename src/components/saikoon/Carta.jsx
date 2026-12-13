import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { categorias, grupos } from '../../data/saikoon.js';
import { Seccion } from './Seccion.jsx';

// Cada grupo se arma con sus categorías principales; las marcadas "sub" van dentro de la anterior.
function bloquesDe(grupo) {
  const out = [];
  for (const c of categorias.filter((x) => x.grupo === grupo)) {
    if (c.sub && out.length) out[out.length - 1].subs.push(c);
    else out.push({ cat: c, subs: [] });
  }
  return out;
}
const BLOQUES = Object.fromEntries(grupos.map((g) => [g.id, bloquesDe(g.id)]));
const SECCIONES = Object.fromEntries(grupos.map((g) => [g.id, BLOQUES[g.id].flatMap((b) => [b.cat, ...b.subs])]));

const suave = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

/** Accesos a las secciones de la pestaña: siguen a la vista al bajar y marcan en cuál se está. */
function Saltos({ secciones, grupo }) {
  const [visto, setVisto] = useState(null);
  const barra = useRef(null);
  const fijoHasta = useRef(0); // mientras dura el salto, manda la sección tocada y no las que va cruzando
  const actual = secciones.some((c) => c.id === visto) ? visto : secciones[0].id;

  useEffect(() => {
    let cuadro = 0;
    const medir = () => {
      cuadro = 0;
      const linea = barra.current.getBoundingClientRect().bottom + 96;
      const pasadas = secciones.filter((c) => document.getElementById(`cat-${c.id}`)?.getBoundingClientRect().top <= linea);
      setVisto((pasadas.at(-1) ?? secciones[0]).id);
    };
    const alBajar = () => {
      const ahora = performance.now();
      if (ahora < fijoHasta.current) fijoHasta.current = ahora + 160;
      else cuadro ||= requestAnimationFrame(medir);
    };
    window.addEventListener('scroll', alBajar, { passive: true });
    return () => { window.removeEventListener('scroll', alBajar); cancelAnimationFrame(cuadro); };
  }, [secciones]);

  // El acceso marcado se mantiene dentro de la fila, sin mover la página.
  useEffect(() => {
    const el = barra.current?.querySelector('[aria-current]');
    if (el) barra.current.scrollTo({ left: el.offsetLeft - (barra.current.clientWidth - el.offsetWidth) / 2, behavior: suave() });
  }, [actual]);

  const ir = (id) => {
    fijoHasta.current = performance.now() + 400;
    setVisto(id);
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: suave(), block: 'start' });
  };

  return (
    <nav className="sk-saltos" ref={barra} aria-label={`Secciones de ${grupo}`}>
      {secciones.map((c) => (
        <button key={c.id} type="button" className="sk-salto" aria-current={c.id === actual ? 'true' : undefined} onClick={() => ir(c.id)}>{c.nombre}</button>
      ))}
    </nav>
  );
}

/** La carta en tres pestañas (Tablas, Rolls, Picoteo) con los accesos a las secciones de la pestaña abierta. */
export function Carta({ onAbrir }) {
  const [activo, setActivo] = useState(grupos[0].id);
  const [dir, setDir] = useState(0);
  const raiz = useRef(null);
  const tabs = useRef({});

  const elegir = (id, enfocar = false) => {
    if (enfocar) tabs.current[id]?.focus();
    if (id === activo) return;
    const i = grupos.findIndex((g) => g.id === id);
    const j = grupos.findIndex((g) => g.id === activo);
    setDir(i > j ? 1 : -1);
    setActivo(id);
    // Si ya se había bajado por la carta, el grupo nuevo se muestra desde su comienzo.
    const el = raiz.current;
    const margen = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (el.getBoundingClientRect().top < margen - 1) el.scrollIntoView({ block: 'start' });
  };

  const tecla = (e) => {
    const i = grupos.findIndex((g) => g.id === activo);
    const destino = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: grupos.length - 1 }[e.key];
    if (destino == null) return;
    e.preventDefault();
    elegir(grupos[(destino + grupos.length) % grupos.length].id, true);
  };

  const bloques = BLOQUES[activo];
  const grupo = grupos.find((g) => g.id === activo);

  return (
    <div id="carta" className="sk-carta" ref={raiz}>
      <div className="sk-tabs">
        <div className="sk-contenedor sk-tabs__fila">
          <div className="sk-tabs__in" role="tablist" aria-label="Carta de Saikoon Sushi" onKeyDown={tecla}>
            {grupos.map((g) => {
              const on = g.id === activo;
              return (
                <button
                  key={g.id}
                  ref={(el) => { tabs.current[g.id] = el; }}
                  type="button"
                  role="tab"
                  id={`tab-${g.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${g.id}`}
                  tabIndex={on ? 0 : -1}
                  className={`sk-tab ${on ? 'sk-tab--on' : ''}`}
                  onClick={() => elegir(g.id)}
                >
                  {on && <motion.span layoutId="sk-tab-activa" className="sk-tab__fondo" transition={{ type: 'spring', stiffness: 520, damping: 40 }} />}
                  <span className="sk-tab__nombre">{g.nombre}</span>
                  <span className="sk-tab__detalle">{g.detalle}</span>
                </button>
              );
            })}
          </div>
          <Saltos key={activo} secciones={SECCIONES[activo]} grupo={grupo.nombre} />
        </div>
      </div>

      <motion.main
        key={activo}
        id={`panel-${activo}`}
        role="tabpanel"
        aria-labelledby={`tab-${activo}`}
        className="sk-panel sk-contenedor"
        initial={{ opacity: 0, x: 14 * dir }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Al cambiar de pestaña, un corte de cuchillo cruza la carta. */}
        {dir !== 0 && <span className="sk-corte sk-deco" aria-hidden="true" />}
        {bloques.map((b) => <Seccion key={b.cat.id} categoria={b.cat} subs={b.subs} onAbrir={onAbrir} />)}
      </motion.main>
    </div>
  );
}
