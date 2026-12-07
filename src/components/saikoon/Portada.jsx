import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { locales } from '../../data/locales.js';
import { local } from '../../data/saikoon.js';
import { ahoraChile } from '../../lib/dias.js';
import { estadoHorario } from '../../lib/horario.js';
import { RamaSakura, Petalos } from './Japon.jsx';
import { Chef, Fuji, Nube } from './Escena.jsx';
import { dormir } from './paleta.js';

const ficha = locales.find((l) => l.id === 'saikoon');
const leerEstado = () => estadoHorario(ficha.horario, ahoraChile());
const conMouse = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Primera pantalla: qué es la página, dónde está el local y si está abierto ahora. */
export function Portada({ quieto, onQuieto }) {
  const [estado, setEstado] = useState(leerEstado);
  const reducido = useReducedMotion();
  const [mouse] = useState(conMouse);

  useEffect(() => {
    const t = setInterval(() => setEstado(leerEstado()), 60_000);
    return () => clearInterval(t);
  }, []);

  // Profundidad con el mouse (solo escritorio): el fondo se mueve poco y la rama más, el texto nunca.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 20 });
  const sy = useSpring(my, { stiffness: 70, damping: 20 });
  const lejosX = useTransform(sx, (v) => v * -10);
  const lejosY = useTransform(sy, (v) => v * -6);
  const medioX = useTransform(sx, (v) => v * 18);
  const medioY = useTransform(sy, (v) => v * 10);
  const paralaje = mouse && !reducido && !quieto;
  const mover = (e) => {
    if (!paralaje) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const soltar = () => { mx.set(0); my.set(0); };

  return (
    <section className="sk-portada" aria-labelledby="sk-h1" onPointerMove={mover} onPointerLeave={soltar}>
      {/* Capas de fondo: Fuji y nubes lejos, rama de cerezo al medio y pétalos cayendo. */}
      <div className="sk-portada__deco sk-deco" aria-hidden="true" ref={dormir}>
        <div className="sk-capa sk-capa--lejos">
          <motion.div className="sk-capa__in" style={{ x: lejosX, y: lejosY }}>
            <Fuji className="sk-portada__fuji" />
            <Nube className="sk-portada__nube sk-portada__nube--1" />
            <Nube className="sk-portada__nube sk-portada__nube--2" />
            <Nube className="sk-portada__nube sk-portada__nube--3" />
          </motion.div>
        </div>
        <Petalos continuo />
      </div>
      <div className="sk-capa sk-capa--medio sk-deco" aria-hidden="true" ref={dormir}>
        <motion.div className="sk-capa__in" style={{ x: medioX, y: medioY }}>
          <RamaSakura className="sk-portada__rama" />
        </motion.div>
      </div>

      <div className="sk-contenedor sk-portada__in">
        <div className="sk-portada__txt">
          <h1 id="sk-h1" className="sk-portada__h1">Carta de Saikoon Sushi</h1>
          <p className="sk-portada__bajada">
            Arma tu pedido y envíalo por WhatsApp. Delivery o retiro en {local.direccion.replace(', San Antonio', '')}.
          </p>
          <div className="sk-portada__fila">
            {estado && <p className={`sk-estado sk-estado--${estado.estado}`}><i aria-hidden="true" />{estado.texto}</p>}
            <button
              type="button"
              className="sk-pausa"
              onClick={onQuieto}
              aria-pressed={quieto}
              aria-label={quieto ? 'Reanudar animaciones' : 'Pausar animaciones'}
              title={quieto ? 'Reanudar animaciones' : 'Pausar animaciones'}
            >
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false">
                {quieto
                  ? <path d="M6 4.2v11.6c0 .6.7 1 1.2.7l9-5.8a.8.8 0 0 0 0-1.4l-9-5.8C6.7 3.2 6 3.6 6 4.2Z" fill="currentColor" />
                  : <path d="M5.5 4h3v12h-3zM11.5 4h3v12h-3z" fill="currentColor" />}
              </svg>
            </button>
          </div>
          {/* El chef cocina junto al estado del local, parado en la ola como si fuera su mesón. */}
          <div className="sk-portada__chef sk-deco" aria-hidden="true" ref={dormir}>
            <span className="sk-portada__luz" />
            <Chef className="sk-chef" />
          </div>
        </div>
        <img className="sk-portada__foto" src="img/saikoon/rolls.webp" alt="Rolls de Saikoon Sushi" width="1200" height="600" />
      </div>
      <svg className="sk-portada__ola" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 34 C 380 92 820 -6 1440 30 L1440 80 L0 80Z" fill="#fff" />
        <path d="M0 50 C 400 104 840 10 1440 46 L1440 80 L0 80Z" fill="#111113" />
        <path d="M0 58 C 410 110 850 20 1440 56 L1440 80 L0 80Z" fill="var(--papel)" />
      </svg>
    </section>
  );
}
