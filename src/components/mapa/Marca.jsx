import { motion, useReducedMotion } from 'motion/react';

// Marca de Puerto con Hambre: un bote de la caleta de San Antonio, pintado como los de verdad:
// casco rojo con su franja blanca, borde azul marino, caseta turquesa y un banderín amarillo.
const ROJO = '#d8342b';
const TURQUESA = '#1aa09b';
const MAR = '#0f7c8c';
const MARINO = '#16324f';
const SAL = '#fbfaf6';
const AMARILLO = '#f4c02f';

// El bote ocupa una caja de 48 × 30; la quilla queda en y = 28.
const CASCO = 'M2 15H41L47 12L41.6 26.2A3 3 0 0 1 38.8 28.2H9.8A3 3 0 0 1 7 26.2Z';

function FormasBote() {
  return (
    <>
      <path d="M33 15V2.5" stroke={MARINO} strokeWidth="2" strokeLinecap="round" />
      <path d="M34 2.6L41 5.1L34 7.6Z" fill={AMARILLO} stroke={MARINO} strokeWidth="1.3" strokeLinejoin="round" />
      <rect x="12.5" y="5" width="15" height="10" rx="1.5" fill={TURQUESA} stroke={MARINO} strokeWidth="2" />
      <rect x="16.5" y="8" width="5" height="3.6" rx=".6" fill={SAL} />
      <path d={CASCO} fill={ROJO} />
      <path d="M3.4 18.6H44.6" stroke={SAL} strokeWidth="2.6" />
      <path d={CASCO} fill="none" stroke={MARINO} strokeWidth="2" strokeLinejoin="round" />
    </>
  );
}

/** El bote solo, para la barra superior. */
export function Bote({ ancho = 40 }) {
  return (
    <svg className="bote" width={ancho} height={Math.round((ancho * 30) / 48)} viewBox="0 0 48 30" aria-hidden="true">
      <FormasBote />
    </svg>
  );
}

/** El bote llega meciéndose sobre el agua: solo en la pantalla de carga. */
export function BoteMeciendo() {
  const reducir = useReducedMotion();
  return (
    <svg className="bote bote--carga" width="96" height="74" viewBox="0 0 96 74" aria-hidden="true">
      <motion.g
        style={{ originX: '50%', originY: '100%' }}
        initial={reducir ? false : { y: 16, rotate: -7, opacity: 0 }}
        animate={reducir ? { y: 0, rotate: 0, opacity: 1 } : { y: 0, rotate: [-7, 4, -2, 0], opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1], opacity: { duration: 0.3 } }}
      >
        <g transform="translate(12 12) scale(1.5)">
          <FormasBote />
        </g>
      </motion.g>
      <path className="bote__ola" d="M4 60c8 0 8-4 16-4s8 4 16 4 8-4 16-4 8 4 16 4 8-4 16-4 8 4 8 4" fill="none" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Símbolo cuadrado (el bote sobre el mar), para volver al mapa desde las páginas de los locales. */
export function Simbolo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill={TURQUESA} />
      <path d="M0 41H64V50A14 14 0 0 1 50 64H14A14 14 0 0 1 0 50Z" fill={MAR} />
      <path d="M2 41.5H62" stroke={SAL} strokeWidth="2.5" strokeDasharray="5 3" />
      <g transform="translate(8 15)">
        <FormasBote />
      </g>
    </svg>
  );
}

export function Marca() {
  return (
    <span className="marca">
      <Bote />
      <span className="marca__txt">Puerto con Hambre</span>
    </span>
  );
}
