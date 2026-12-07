import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import '@fontsource-variable/montserrat';
import '@fontsource/bebas-neue';
import { local } from '../data/saikoon.js';
import { diaChile } from '../lib/dias.js';
import { Cabecera } from '../components/saikoon/Cabecera.jsx';
import { Portada } from '../components/saikoon/Portada.jsx';
import { PromoDia } from '../components/saikoon/PromoDia.jsx';
import { Carta } from '../components/saikoon/Carta.jsx';
import { HojaProducto } from '../components/saikoon/HojaProducto.jsx';
import { Carrito } from '../components/saikoon/Carrito.jsx';
import { BarraCarrito } from '../components/saikoon/BarraCarrito.jsx';
import { Vuelo } from '../components/saikoon/Vuelo.jsx';
import { Pie } from '../components/saikoon/Pie.jsx';
import './saikoon.css';

export default function Saikoon() {
  const [dia] = useState(diaChile);
  const [producto, setProducto] = useState(null);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  // Pausa de las animaciones decorativas (chef, ninjas, pétalos, luciérnagas). Se recuerda en este equipo.
  const [quieto, setQuieto] = useState(() => {
    try { return localStorage.getItem('sk.quieto') === '1'; } catch { return false; }
  });
  const alternarQuieto = () => setQuieto((q) => {
    try { localStorage.setItem('sk.quieto', q ? '0' : '1'); } catch { /* sin almacenamiento */ }
    return !q;
  });

  // Si se llegó desde la promo de la tarjeta del mapa, baja directo a la promo del día.
  useEffect(() => {
    const destino = sessionStorage.getItem('pch.ir-a');
    if (!destino) return undefined;
    const t = setTimeout(() => {
      sessionStorage.removeItem('pch.ir-a');
      document.getElementById(destino)?.scrollIntoView({ block: 'start' });
    }, 120);
    return () => clearTimeout(t);
  }, []);

  // Bloquea el scroll del fondo mientras hay una hoja abierta.
  useEffect(() => {
    const abierto = !!producto || carritoAbierto;
    document.documentElement.classList.toggle('sin-scroll', abierto);
    return () => document.documentElement.classList.remove('sin-scroll');
  }, [producto, carritoAbierto]);

  return (
    <MotionConfig reducedMotion="user">
      <div className={`sk ${quieto ? 'sk--quieto' : ''}`}>
        <a className="sk-saltar" href="#carta" onClick={(e) => { e.preventDefault(); document.getElementById('carta')?.scrollIntoView(); }}>Ir a la carta</a>
        <Cabecera onCarrito={() => setCarritoAbierto(true)} />
        <Portada quieto={quieto} onQuieto={alternarQuieto} />
        <PromoDia dia={dia} onAbrir={setProducto} />
        <Carta onAbrir={setProducto} />
        <Pie local={local} />
        <BarraCarrito oculta={!!producto || carritoAbierto} onAbrir={() => setCarritoAbierto(true)} />
        <HojaProducto producto={producto} dia={dia} onCerrar={() => setProducto(null)} />
        <Carrito abierto={carritoAbierto} dia={dia} onCerrar={() => setCarritoAbierto(false)} />
        <Vuelo />
      </div>
    </MotionConfig>
  );
}
