// El jardín del recuadro de producto: dos bonsáis parados sobre el borde de arriba y enredaderas que
// crecen por los costados al abrirlo. Es decoración: va oculta para lectores de pantalla, no recibe
// toques y corre solo por el borde, sin pasar sobre textos ni botones.

import { useId } from 'react';
import { TINTA, ROJO, ROJO_OSC, ROSA, ROSA_OSC, NORI, Svg } from './paleta.js';
import { Flor } from './Japon.jsx';

const VERDE = '#4f9361';
const VERDE_OSC = '#3d7a4e';
const VERDE_CLARO = '#8cc152';
const TRONCO = '#8a5a33';
const TRONCO_LUZ = '#b98550';
const linea = { stroke: TINTA, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' };

// ---------- bonsáis ----------
const COPA = 'M-27 5C-34 2-32-9-23-9-23-18-10-21-4-15 2-23 16-20 16-12 25-14 33-5 27 4 24 9-23 9-27 5Z';

/** Una copa del pino: verde oscuro con sus manojos de agujas. */
const CopaPino = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={COPA} fill={VERDE_OSC} {...linea} strokeWidth={2.4 / s} />
    <path d="M-23-1C-21-6-15-7-12-4M-9-10C-6-15 0-15 2-11M7-12C11-15 15-12 14-8M14-2C17-6 22-6 24-2M-8 0C-5-4 0-4 3 0" fill="none" stroke={VERDE_CLARO} strokeWidth="2.6" strokeLinecap="round" />
  </g>
);

/** Una copa del cerezo: nube rosada con flores. */
const CopaCerezo = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={COPA} fill={ROSA} {...linea} strokeWidth={2.4 / s} />
    <path d="M-20-3h.1M-12-11h.1M-3-4h.1M6-14h.1M11-3h.1M21-6h.1M-11 2h.1M19 2h.1" stroke={ROSA_OSC} strokeWidth="5" strokeLinecap="round" />
    <path d="M-16-7h.1M-5-10h.1M3-6h.1M14-9h.1M-19 2h.1M4 3h.1M24-1h.1" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </g>
);

function BonsaiPino({ className }) {
  return (
    <Svg viewBox="0 0 132 130" className={className}>
      <path d="M72 66C84 70 92 66 100 62M54 80C44 84 36 82 28 78" fill="none" stroke={TINTA} strokeWidth="9" strokeLinecap="round" />
      <path d="M72 66C84 70 92 66 100 62M54 80C44 84 36 82 28 78" fill="none" stroke={TRONCO} strokeWidth="4.6" strokeLinecap="round" />
      <path d="M50 106C56 96 45 90 47 78 49 65 69 64 69 50 69 42 63 38 61 28L70 26C73 36 82 41 81 52 80 69 61 70 60 79 59 88 78 93 82 106Z" fill={TRONCO} {...linea} />
      <path d="M56 99C61 91 53 86 54 79M75 54C76 46 70 42 68 35" fill="none" stroke={TRONCO_LUZ} strokeWidth="2.4" strokeLinecap="round" />
      <CopaPino x={102} y={56} s={.86} />
      <CopaPino x={28} y={72} s={.84} />
      <CopaPino x={66} y={26} />
      <path d="M36 106C40 97 92 97 96 106Z" fill={VERDE_CLARO} {...linea} />
      <path d="M36 110h60l-6 15a4 4 0 0 1-4 3H46a4 4 0 0 1-4-3Z" fill={ROJO} {...linea} />
      <rect x="30" y="104" width="72" height="9" rx="3" fill={ROJO} {...linea} />
      <path d="M44 120h44" stroke={ROJO_OSC} strokeWidth="3" strokeLinecap="round" />
    </Svg>
  );
}

function BonsaiCerezo({ className }) {
  return (
    <Svg viewBox="0 0 120 130" className={className}>
      <path d="M50 70C40 72 34 66 28 62M66 56C76 60 84 56 92 54" fill="none" stroke={TINTA} strokeWidth="8.4" strokeLinecap="round" />
      <path d="M50 70C40 72 34 66 28 62M66 56C76 60 84 56 92 54" fill="none" stroke={TRONCO} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M44 102C50 92 62 90 60 80 58 72 46 70 48 56 49 46 56 42 56 32L64 32C66 44 59 50 59 58 59 66 72 70 73 82 74 92 74 96 78 102Z" fill={TRONCO} {...linea} />
      <path d="M54 98C60 92 67 88 66 80" fill="none" stroke={TRONCO_LUZ} strokeWidth="2.4" strokeLinecap="round" />
      <CopaCerezo x={26} y={56} s={.76} />
      <CopaCerezo x={92} y={48} s={.82} />
      <CopaCerezo x={58} y={26} s={.96} />
      <Flor x={42} y={30} s={.62} r={12} />
      <Flor x={78} y={18} s={.56} r={-16} />
      <Flor x={102} y={50} s={.56} r={30} />
      <Flor x={18} y={56} s={.52} r={-8} />
      <path d="M36 102C40 94 80 94 84 102Z" fill={VERDE_CLARO} {...linea} />
      <path d="M36 104h48c2 14-6 24-14 24H50c-8 0-16-10-14-24Z" fill={NORI} {...linea} />
      <rect x="31" y="100" width="58" height="8" rx="3" fill={NORI} {...linea} />
      <path d="M44 114C45 119 48 122 52 123" fill="none" stroke="#5d766a" strokeWidth="2.6" strokeLinecap="round" />
    </Svg>
  );
}

// ---------- enredadera ----------
const HOJA = 'M0 0C1-4.4 4-7.4 7.4-5.8 8.6-9 12-7.6 11.6-4.2 15.4-3.4 15.8 1.2 12 2.4 12 6.2 8 7.4 6 4.8 3 6 .6 3.2 0 0Z';

const Hoja = ({ x, y, r, s = 1, claro }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={HOJA} fill={claro ? VERDE_CLARO : VERDE} stroke={TINTA} strokeWidth={1.4 / s} strokeLinejoin="round" />
    <path d="M2 0 10-1" stroke={claro ? VERDE : '#a9d39a'} strokeWidth="1.1" strokeLinecap="round" />
  </g>
);

const Tallo = ({ d }) => (
  <>
    <path d={d} fill="none" stroke={TINTA} strokeWidth="4.8" />
    <path d={d} fill="none" stroke={VERDE_OSC} strokeWidth="2.2" />
  </>
);

const TRAMO = 168; // largo del tramo que se repite
const PUNTA = 40; // largo del brote final

/**
 * Enredadera que llena el largo de su caja: un tramo ondulado que se repite y un brote al final. Se
 * ancla en la punta, así el dibujo siempre termina completo, mida lo que mida el recuadro.
 */
function Enredadera({ horizontal = false, className }) {
  const id = useId();
  return (
    <Svg className={`sk-enredadera ${horizontal ? 'sk-enredadera--h' : ''} ${className}`}>
      <defs>
        <pattern id={id} patternUnits="userSpaceOnUse" x="-22" y={-PUNTA} width="44" height={TRAMO}>
          <g transform="translate(22 0)">
            <Tallo d="M0-1V0C6 14 6 28 0 42S-6 70 0 84 6 112 0 126-6 154 0 168V169" />
            <Hoja x={3} y={13} r={-24} />
            <Hoja x={3} y={32} r={204} claro />
            <Hoja x={-3} y={52} r={16} s={.86} claro />
            <Hoja x={-4} y={66} r={164} />
            <Hoja x={2} y={92} r={-14} />
            <Hoja x={4} y={108} r={196} s={.9} />
            <Hoja x={-3} y={138} r={170} claro />
            <Hoja x={-2} y={155} r={-8} s={.84} claro />
            <Flor x={9} y={124} s={.56} r={14} />
            <Flor x={-9} y={86} s={.5} r={-20} />
          </g>
        </pattern>
      </defs>
      <svg x={horizontal ? '100%' : '50%'} y={horizontal ? '50%' : '100%'} overflow="visible">
        <g transform={horizontal ? 'rotate(-90)' : undefined}>
          <rect x="-22" y={-PUNTA - TRAMO * 12} width="44" height={TRAMO * 12} fill={`url(#${id})`} />
          <Tallo d={`M0 ${-PUNTA - 1}V${-PUNTA}C6-26 5-15 0-10-4-6-1-2 2-5`} />
          <Hoja x={3} y={-30} r={200} s={.74} />
          <Hoja x={4} y={-22} r={-10} s={.66} claro />
          <Hoja x={0} y={-10} r={150} s={.5} claro />
        </g>
      </svg>
    </Svg>
  );
}

/** Todo el jardín alrededor del recuadro: va dentro de .sk-marco, encima de la hoja. */
export function Jardin() {
  return (
    <div className="sk-jardin" aria-hidden="true">
      <Enredadera horizontal className="sk-enredadera--arriba" />
      <Enredadera horizontal className="sk-enredadera--arriba sk-enredadera--espejo" />
      <Enredadera className="sk-enredadera--izq" />
      <Enredadera className="sk-enredadera--der" />
      <Enredadera horizontal className="sk-enredadera--abajo" />
      <BonsaiPino className="sk-bonsai sk-bonsai--pino" />
      <BonsaiCerezo className="sk-bonsai sk-bonsai--cerezo" />
    </div>
  );
}
