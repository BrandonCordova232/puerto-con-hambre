// Las piezas de sushi de "Qué trae", dibujadas con la tinta y la paleta de los stickers de la carta.
// Cada pieza está parada en la tabla con el corte hacia arriba, como en las fotos de Saikoon: el tipo
// (tempura, palta, sésamo…) pinta la cobertura, y el texto de la carta dice qué relleno lleva.
// Son dibujos referenciales: van ocultos para lectores de pantalla, porque la lista dice lo mismo.

import { useId } from 'react';
import { TINTA, ROJO, NORI, ARROZ, SALMON, PALTA, MADERA, MADERA_OSC, Svg } from './paleta.js';
import { tiposPieza } from '../../data/saikoon.js';

const linea = { stroke: TINTA, strokeWidth: 1.7, strokeLinejoin: 'round', strokeLinecap: 'round' };
const MIGA = '#b96f1c';
const MIGA_CLARA = '#ffd48a';
const CIBOULETTE = tiposPieza.ciboulette.color;

// ---------- rellenos ----------
// Dibujados alrededor de 0,0, dentro de una elipse de 8 × 5.
const RELLENOS = {
  pollo: (
    <>
      <path d="M-6.4.6C-6.6-2.6-2.6-4.2 1-3.8 4.6-3.6 6.8-1.6 6.2 1 5.6 3.6 1.6 4.2-1.8 3.8-4.6 3.6-6.2 2.6-6.4.6Z" fill="#f1d3a6" />
      <path d="M-4 .8C-2-.8.4-1.4 3.2-1.4M-1.8 2.3C0 1.1 2 .8 4.4.9" stroke="#b98550" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </>
  ),
  camaron: (
    <>
      <path d="M5-1.8C2.4-4.6-4.4-3.8-5 .2-5.3 3 -.8 4 2 2.6" stroke="#ff8d6b" strokeWidth="3.8" fill="none" strokeLinecap="round" />
      <path d="M1.4-4.9 1-1.8M-3.2-3.9-2-1.2M-6.4.6-3.4.6" stroke={ARROZ} strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  kanikama: (
    <>
      <path d="M-5.2-3.2 4-3.8C6-3.8 6.8 2.6 4.8 3.2 2 4-3 4.2-5.4 3.4-7 2.8-6.8-3-5.2-3.2Z" fill="#ffe9e3" />
      <path d="M4.6-3.6C6.6-2.6 6.6 2.6 4.8 3.2 2 4-3 4.2-5.4 3.4-6.6 2.8-6.8 0-6.2-1.8" fill="none" stroke={ROJO} strokeWidth="2" strokeLinecap="round" />
      <path d="M-3.4-1.2C-1.4-1.8 1-1.8 3-1.4" stroke="#f0aa9d" strokeWidth="1" fill="none" strokeLinecap="round" />
    </>
  ),
  champinon: (
    <>
      <path d="M-6 .4C-6-5.4 6-5.4 6 .4Z" fill="#a9774a" />
      <path d="M-2 .2h4L2.6 4h-5.2Z" fill="#f4e6d0" stroke="#a9774a" strokeWidth=".9" strokeLinejoin="round" />
      <path d="M-4.4-.2h8.8" stroke="#f4e6d0" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  salmon: (
    <>
      <rect x="-6" y="-3.5" width="12" height="7" rx="1.8" fill={SALMON} />
      <path d="M-3.4-3.2-1 3.2M.6-3.2 3 3.2" stroke="#ffe0d0" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  palmito: (
    <>
      <ellipse rx="6" ry="4.1" fill="#fbf1d6" stroke="#c9ac6f" strokeWidth="1.1" />
      <ellipse rx="3" ry="1.9" fill="none" stroke="#c9ac6f" strokeWidth="1" />
    </>
  ),
  palta: (
    <>
      <rect x="-5.8" y="-3.6" width="11.6" height="7.2" rx="1.8" fill={PALTA} />
      <rect x="-4.2" y="-.4" width="8.4" height="2.9" rx="1.2" fill="#e6ee9c" />
    </>
  ),
};

// Ingredientes que acompañan al principal (tabla vegetariana): van en trocitos alrededor.
const ACOMPANA = {
  queso: <ellipse rx="2.7" ry="1.9" fill="#fffdf4" stroke="#d9cba6" strokeWidth=".7" />,
  pimenton: <rect x="-2.6" y="-1" width="5.2" height="2.2" rx="1" fill={ROJO} />,
  cebollin: <path d="M-2 1 2-1" stroke={CIBOULETTE} strokeWidth="2.1" strokeLinecap="round" />,
  morada: <path d="M-2.5 1C-1.6-1.8 1.6-1.8 2.5 1" stroke="#9b3b84" strokeWidth="1.8" fill="none" strokeLinecap="round" />,
};
const PUESTOS = [[5.8, -2.6], [6, 2.4], [-.4, 4.2]];
ACOMPANA.palta = <rect x="-2.4" y="-1.5" width="4.8" height="3" rx="1" fill={PALTA} />;

const PALABRAS = [
  ['pollo', /pollo/], ['camaron', /camaron/], ['kanikama', /kanikama/], ['champinon', /champinon/], ['salmon', /salmon/],
  ['palmito', /palmito/], ['palta', /palta/], ['queso', /queso/], ['pimenton', /pimenton/], ['cebollin', /cebollin/], ['morada', /morada/],
];

/** Los rellenos que nombra la carta, en orden: "Camarón envuelto en palta" → camarón (la palta es la cobertura). */
function rellenosDe({ texto, tipo }) {
  const limpio = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/ envuelt| en |\(/)[0];
  return PALABRAS
    .map(([id, re]) => ({ id, en: limpio.search(re) }))
    .filter((x) => x.en >= 0 && !(x.id === 'queso' && tipo === 'queso'))
    .sort((a, b) => a.en - b.en)
    .map((x) => x.id);
}

// ---------- coberturas ----------
// color = canto y borde del corte; canto = lo que se ve en el costado de la pieza (de y 2 a y 24).
const COBERTURAS = {
  tempura: {
    color: tiposPieza.tempura.color,
    canto: (
      <>
        <path d="M-13 12.5h.1M-8.4 17.6h.1M-3.6 14.6h.1M2.4 19.4h.1M6.4 15.2h.1M11.4 16.4h.1M14 10.4h.1M-11 20h.1M8 21.4h.1" stroke={MIGA} strokeWidth="2.3" strokeLinecap="round" />
        <path d="M-14.4 16.6h.1M-5.8 20.6h.1M-.6 17.4h.1M4.4 22.6h.1M10.6 20.4h.1M-10.6 14.6h.1" stroke={MIGA_CLARA} strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    borde: <path d="M-15.2-2.6h.1M-9.6-9h.1M3-11.1h.1M12-7.4h.1M15.4 1h.1M-12.6 6.4h.1M9.4 8.8h.1" stroke={MIGA} strokeWidth="1.7" strokeLinecap="round" />,
  },
  palta: {
    color: tiposPieza.palta.color,
    canto: <path d="M-12.4 6v15M-7 9v15M-1.4 10.5v15M4.2 10.2v15M9.8 8v15M14.4 5v12" stroke="#dbe88f" strokeWidth="2.2" strokeLinecap="round" />,
  },
  sesamo: {
    color: '#f4e8cc',
    canto: (
      <>
        <path d="M-13 11l.8 1.2M-8.6 16.6l1.2-.6M-4 20.4l.6 1.2M.4 14.6l1.2.6M5 19.6l1.2-.8M9.4 13.6l.8 1.2M13 15l.6-1M-10.6 20l1 .6" stroke="#b98a45" strokeWidth="2" strokeLinecap="round" />
        <path d="M-10.8 13.4l1 .4M-5.6 13.8l.6 1M-1 18.6l1-.6M3.6 23l1 .2M7.4 16.6l.8.8M11.4 18.8l.8-.8M-14.2 15.4l.4.8" stroke={TINTA} strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    borde: <path d="M-14.6-3.4l.6-.8M-5.6-10.6l1.2-.2M8.4-9.6l1 .6M15-.6l.2 1M-11 7.6l1 .6" stroke="#b98a45" strokeWidth="1.8" strokeLinecap="round" />,
  },
  ciboulette: {
    color: ARROZ,
    canto: (
      <>
        <path d="M-13.4 10.4l1.6 1.2M-9 18l1.8-1M-4.4 14l.8 1.8M.6 20.6l1.8-.8M5.2 15l1.8 1M10.4 19l1-1.6M13.4 11.6l.6 1.6M-12 17.4l.4 1.4M3.4 23l1.6.4" stroke={CIBOULETTE} strokeWidth="2.5" strokeLinecap="butt" />
        <path d="M-10.4 13.6l1.6.6M-6.4 20.8l1.4.8M-1.4 17l1.6.6M4.4 18.6l.8-1.4M8.6 13l1.4-.8M11.8 15.4l1.2 1M7 21.4l1.4-.4" stroke="#7cc04f" strokeWidth="2.3" strokeLinecap="butt" />
      </>
    ),
    borde: <path d="M-15-2.4l1.2-1M-7.2-9.8l1.6-.4M7-10l1.4.8M14.4-3l.6 1.4M12 6.4l1.2-1M-11.4 7l1.2.8" stroke={CIBOULETTE} strokeWidth="2.1" strokeLinecap="butt" />,
  },
  queso: {
    color: '#fff3d3',
    canto: <path d="M-13.2 12c2 3 4.6 1.6 6 4s4.2 1.4 6.2 3.2 4.6-1.4 7-.2 4.4-3.4 7.4-4.2" stroke="#e2c88f" strokeWidth="1.7" fill="none" strokeLinecap="round" />,
  },
  salmon: {
    color: tiposPieza.salmon.color,
    canto: <path d="M-14.6 7.6-10 19M-8.4 10.4-3.4 23.4M-1.6 12 3.4 24M5.2 11 10 21M11.6 8 14.8 15" stroke="#ffd9c6" strokeWidth="1.9" strokeLinecap="round" />,
  },
  nori: {
    color: NORI,
    canto: <path d="M-12 11.4v4.4M-6 14.6v6M3 16v5M9.4 12.6v5.4" stroke="#4a6156" strokeWidth="1.6" strokeLinecap="round" />,
  },
  arroz: {
    color: '#fbf8f1',
    canto: <path d="M-12 12.4l1.6.6M-6.6 17.4l1.4-.6M-1 14l1.6.4M4.4 19.6l1.4-.8M9.8 14.6l1.4.6M-9.4 20.6l1.2.4M1.4 22.6l1.4-.2M12.4 18l1-.8" stroke="#ddd3bf" strokeWidth="1.8" strokeLinecap="round" />,
  },
  hosomaki: {
    color: NORI,
    canto: <path d="M-9 11.4v5M-2 14.4v6M6 13v5" stroke="#4a6156" strokeWidth="1.7" strokeLinecap="round" />,
  },
};

// Lo que va encima de los rolls especiales, dibujado sobre el corte.
const ENCIMA = {
  // Montoncito de ceviche hacia atrás del corte: pescado en cubitos, cebolla morada y cilantro.
  ceviche: (
    <g transform="translate(0 -3.6)">
      <path d="M-8.8-1.6h3.4v3h-3.4ZM-4-4.4h3.6v3.2H-4ZM1.2-4h3.4v3.2H1.2ZM5.8-1.6h3.2v3h-3.2ZM-2.4-.4H1v3h-3.4Z" fill="#fff8ee" stroke="#c9ad8e" strokeWidth=".9" strokeLinejoin="round" />
      <path d="M-6.6-4.6C-5.4-6-3.6-6-2.6-5.2M3.8-5.6C5-6.6 6.8-6.4 7.6-5.2M2.6.8c1.2 1 2.8 1 3.8 0" fill="none" stroke="#9b3b84" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M-10.4.6h.1M9.8 2h.1M-.8-6.4h.1M-5.6 2.6h.1" stroke={CIBOULETTE} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  ),
  // Un hilo de salsa acevichada que cruza el corte por atrás.
  salsa: (
    <>
      <path d="M-12.4-5.2C-9.6-8.2-7.2-2.4-4-5.2S2-8.4 4.8-5.2 9.4-2.6 12.4-5.6" fill="none" stroke="#c4602a" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M-12.4-5.2C-9.6-8.2-7.2-2.4-4-5.2S2-8.4 4.8-5.2 9.4-2.6 12.4-5.6" fill="none" stroke="#f8a970" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  ciboulette: <path d="M-11-3l1.6-1M-6 3.4l1.4.8M-3-6.6l1.6.4M2 4.6l1.4-1M6.4-5.4l1.4.8M10.4 1.4l1.2 1.2M-9.6 5.2l1.2-.6M0-1.4l1.6.2" stroke={CIBOULETTE} strokeWidth="2.2" strokeLinecap="butt" />,
};

const Sombra = ({ rx = 17 }) => <ellipse cx="2.4" cy="14.6" rx={rx + 1.4} ry={rx * .66} fill="#5a3413" opacity=".28" />;

const Giosa = () => (
  <>
    <ellipse cx="2" cy="17" rx="17.5" ry="7.5" fill="#5a3413" opacity=".28" />
    <path d="M-17 15C-18 1-8-6 0-6S18 1 17 15C17 21.5-17 21.5-17 15Z" fill="#f6dcae" {...linea} />
    <path d="M-16.2 13.6C-9 17.6 9 17.6 16.2 13.6 18 21-18 21-16.2 13.6Z" fill={tiposPieza.giosa.color} />
    <path d="M-17 15C-18 1-8-6 0-6S18 1 17 15C17 21.5-17 21.5-17 15Z" fill="none" {...linea} />
    <path d="M-12.4 1C-9.6 2.4-8.4 4.4-8.4 7.4M-7-3.6C-4.6-1.8-3.8 1-4 4M0-5.6C1.6-3 1.6 0 .8 3.2M6.8-3.8C7.4-1 6.6 1.8 5.4 4M12.4 1C11.8 3.6 10.6 5.6 9 7.4" fill="none" {...linea} strokeWidth="1.4" />
  </>
);

/** Una pieza, centrada en su corte (0,0). Ocupa de x −18 a 18 y de y −13 a 26. */
function Pieza({ pieza }) {
  if (pieza.tipo === 'giosa') return <Giosa />;
  const c = COBERTURAS[pieza.tipo];
  const [principal, ...resto] = rellenosDe(pieza);
  const acompana = resto.filter((id) => ACOMPANA[id]).slice(0, PUESTOS.length);
  const fino = pieza.tipo === 'hosomaki'; // solo nori, arroz y un relleno: más delgado que los demás
  const alga = fino || pieza.tipo === 'nori'; // la hoja de alga va por fuera y no alrededor del relleno
  const rx = fino ? 14 : 17;
  const ry = fino ? 10 : 12;
  return (
    <>
      <Sombra rx={rx} />
      <path d={`M${-rx} 0v13.4a${rx} ${ry} 0 0 0 ${rx * 2} 0V0Z`} fill={c.color} />
      {c.canto}
      <path d={`M${-rx} 0v13.4a${rx} ${ry} 0 0 0 ${rx * 2} 0V0`} fill="none" {...linea} />
      <ellipse rx={rx} ry={ry} fill={c.color} {...linea} />
      <ellipse rx={rx - 2.7} ry={ry - 2.3} fill={ARROZ} />
      {c.borde}
      {!alga && <ellipse rx="10.6" ry="6.9" fill="#fffaf0" stroke={NORI} strokeWidth="1.5" />}
      <g transform={acompana.length ? 'translate(-2.4 -.8) scale(.86)' : fino ? 'scale(1.05)' : 'scale(1.16)'}>{RELLENOS[principal]}</g>
      {acompana.map((id, i) => <g key={id} transform={`translate(${PUESTOS[i]})`}>{ACOMPANA[id]}</g>)}
      {['ceviche', 'salsa', 'ciboulette'].filter((id) => pieza.encima?.includes(id)).map((id) => <g key={id}>{ENCIMA[id]}</g>)}
    </>
  );
}

/** La pieza sola, para ponerla al lado de su nombre. */
export const DibujoPieza = ({ pieza, className }) => (
  <Svg viewBox="-19 -13.5 39 41" className={className}><Pieza pieza={pieza} /></Svg>
);

// ---------- la tabla ----------
const ANCHO = 37; // de una pieza a la siguiente
const MARGEN = 12;
const SEPARA = 3.5; // aire entre un tipo de pieza y el siguiente

/**
 * La tabla servida con todas sus piezas: cada roll en su fila de diez (de cinco en las tablas chicas,
 * que así se ven más grandes) y en el mismo orden de la lista. Con `muestra`, una pieza de cada uno,
 * todas en una fila (la tablita de los rolls especiales).
 */
export function TablaServida({ composicion, muestra = false, className = '' }) {
  const id = useId();
  const total = composicion.reduce((a, c) => a + c.n, 0);
  const columnas = muestra ? composicion.length : total <= 20 ? 5 : 10;
  const filas = muestra ? [{ tipo: 0, piezas: composicion.map((_, i) => i) }] : composicion.flatMap((pieza, tipo) => {
    const n = Math.ceil(pieza.n / columnas);
    return Array.from({ length: n }, (_, f) => ({ tipo, piezas: Array(Math.min(columnas, pieza.n - f * columnas)).fill(tipo) }));
  });
  // La fila de adelante tapa un poco el canto de la de atrás; en las tablas grandes, algo más, para que no queden eternas.
  const alto = filas.length > 6 ? 27 : 32;
  let y = 21;
  filas.forEach((fila, f) => {
    if (f > 0) y += alto + (fila.tipo === filas[f - 1].tipo ? 0 : SEPARA);
    fila.y = y;
  });
  const ancho = columnas * ANCHO + MARGEN * 2;
  const fondo = y + 33;
  const canto = 9;
  return (
    <Svg viewBox={`0 0 ${ancho} ${fondo + canto + 9}`} className={`sk-servida ${columnas === 5 ? 'sk-servida--chica' : ''} ${className}`}>
      <defs>
        {composicion.map((pieza, i) => <g key={i} id={`${id}-${i}`}><Pieza pieza={pieza} /></g>)}
      </defs>
      {[ancho * .13, ancho * .87 - 26].map((x) => <rect key={x} x={x} y={fondo + 2} width="26" height={canto + 6} rx="2" fill={MADERA_OSC} {...linea} />)}
      <rect x="1" y="9" width={ancho - 2} height={fondo + canto - 9} rx="8" fill={MADERA} {...linea} />
      <rect x="1" y="1" width={ancho - 2} height={fondo - 1} rx="8" fill="#f3d8ae" {...linea} />
      <g stroke="#e2bb85" strokeWidth="1.5" strokeLinecap="round" fill="none">
        {Array.from({ length: Math.max(2, Math.round(fondo / 30)) }, (_, i) => {
          const v = 13 + i * 30;
          return <path key={i} d={`M${8 + (i % 3) * 14} ${v}C${ancho * .3} ${v - 5} ${ancho * .6} ${v + 6} ${ancho - 10 - (i % 2) * 22} ${v}`} />;
        })}
      </g>
      {filas.map((fila, f) => (
        <g key={f} className="sk-servida__fila" style={{ '--i': f }}>
          {fila.piezas.map((tipo, c) => {
            const x = ancho / 2 + (c - (fila.piezas.length - 1) / 2) * ANCHO;
            return <use key={c} href={`#${id}-${tipo}`} transform={`translate(${x} ${fila.y})${c % 2 && !muestra ? ' scale(-1 1)' : ''}`} />;
          })}
        </g>
      ))}
    </Svg>
  );
}
