import { motion, useReducedMotion } from 'motion/react';

// Marca de Puerto con Hambre: las banderas P, C y H del Código Internacional de Señales,
// las mismas que se izan en los barcos del puerto. P (Papa): azul con un cuadro blanco.
// C (Charlie): franjas azul, blanca, roja, blanca y azul. H (Hotel): mitad blanca, mitad roja.
const AZUL = '#1e46b4';
const ROJO = '#d2281e';
const BLANCO = '#ffffff';

function Bandera({ letra, x = 0, y = 0, ancho = 30, alto = 20 }) {
  const f = alto / 5;
  return (
    <g transform={`translate(${x} ${y})`}>
      {letra === 'P' && (
        <>
          <rect width={ancho} height={alto} fill={AZUL} />
          <rect x={ancho / 3} y={alto * 0.3} width={ancho / 3} height={alto * 0.4} fill={BLANCO} />
        </>
      )}
      {letra === 'C' && [AZUL, BLANCO, ROJO, BLANCO, AZUL].map((c, i) => <rect key={i} y={i * f} width={ancho} height={f} fill={c} />)}
      {letra === 'H' && (
        <>
          <rect width={ancho / 2} height={alto} fill={BLANCO} />
          <rect x={ancho / 2} width={ancho / 2} height={alto} fill={ROJO} />
        </>
      )}
      <rect className="bandera__borde" x="0.5" y="0.5" width={ancho - 1} height={alto - 1} fill="none" strokeWidth="1" />
    </g>
  );
}

/** Las tres banderas en fila (P, C, H), para la barra superior. */
export function Banderas({ alto = 18 }) {
  const ancho = Math.round(alto * 1.5);
  const sep = Math.round(alto * 0.22);
  return (
    <svg className="banderas" width={ancho * 3 + sep * 2} height={alto} viewBox={`0 0 ${ancho * 3 + sep * 2} ${alto}`} aria-hidden="true">
      {['P', 'C', 'H'].map((l, i) => <Bandera key={l} letra={l} x={i * (ancho + sep)} ancho={ancho} alto={alto} />)}
    </svg>
  );
}

/** Las banderas izándose en un mástil: solo en la pantalla de carga. */
export function BanderasIzadas() {
  const reducir = useReducedMotion();
  const ancho = 36;
  const alto = 24;
  return (
    <svg className="banderas banderas--izadas" width="46" height="96" viewBox="0 0 46 96" aria-hidden="true">
      <rect className="banderas__mastil" x="2" y="0" width="2" height="96" />
      {['P', 'C', 'H'].map((l, i) => (
        <motion.g
          key={l}
          initial={reducir ? false : { y: 36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 + i * 0.14, duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
        >
          <Bandera letra={l} x={6} y={2 + i * (alto + 6)} ancho={ancho} alto={alto} />
        </motion.g>
      ))}
    </svg>
  );
}

/** Símbolo cuadrado (las tres banderas sobre tinta), para enlazar al mapa desde las páginas de los locales. */
export function Simbolo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#13203b" />
      <Bandera letra="P" x={9} y={22} ancho={13} alto={20} />
      <Bandera letra="C" x={25.5} y={22} ancho={13} alto={20} />
      <Bandera letra="H" x={42} y={22} ancho={13} alto={20} />
    </svg>
  );
}

export function Marca() {
  return (
    <span className="marca">
      <Banderas />
      <span className="marca__txt">Puerto con Hambre</span>
    </span>
  );
}
