// Ilustraciones japonesas de la carta de Saikoon: todas dibujadas aquí, con el mismo trazo de tinta
// y la paleta de sus flyers (rojo, negro y blanco) más rosado de sakura, madera, arroz y nori.
// Son decorativas: van con aria-hidden y no reemplazan ningún texto.

import {
  TINTA, ROJO, ROJO_OSC, NORI, ARROZ, SALMON, PALTA, MADERA, MADERA_OSC, DORADO, ROSA, ROSA_OSC, PIEL, TRAJE,
  trazo, japones, Svg, dormir,
} from './paleta.js';

// ---------- sakura ----------
const PETALO = 'M0 0C-4.6-3.4-6-9.4-2.8-12.6L0-10.6 2.8-12.6C6-9.4 4.6-3.4 0 0Z';

/** Flor de cerezo de cinco pétalos con el pétalo partido en la punta. */
export function Flor({ x, y, s = 1, r = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d={PETALO} transform={`rotate(${a})`} fill={ROSA} stroke={TINTA} strokeWidth={1.1 / s} strokeLinejoin="round" />
      ))}
      <circle r="3" fill={ROSA_OSC} />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} r="0.9" cx={Math.sin((a * Math.PI) / 180) * 4.6} cy={-Math.cos((a * Math.PI) / 180) * 4.6} fill={ROJO_OSC} />
      ))}
    </g>
  );
}

const Boton = ({ x, y, r = 0 }) => (
  <ellipse cx={x} cy={y} rx="3.4" ry="4.6" transform={`rotate(${r} ${x} ${y})`} fill={ROSA_OSC} stroke={TINTA} strokeWidth="1" />
);

/** Rama de cerezo que entra desde el borde derecho. */
export function RamaSakura({ className }) {
  return (
    <Svg viewBox="0 0 300 170" className={className}>
      <g fill="#3b2620" stroke={TINTA} strokeWidth="1.4" strokeLinejoin="round">
        <path d="M304 2C252 8 210 28 176 54 146 77 108 96 60 116c-4 2-6-2-2-4 46-22 80-42 110-66C202 20 248-2 304-8Z" />
        <path d="M186 40c-14-14-30-24-50-30-3-1-2-4 1-3 21 5 38 15 53 29Z" />
        <path d="M128 82c-6 14-10 28-16 44-1 3-4 2-3-1 5-15 9-29 15-43Z" />
        <path d="M240 18c-4 12-4 24 0 36 1 3-2 3-3 1-4-12-4-26 0-38Z" />
      </g>
      <Flor x={150} y={56} s={1.35} r={10} />
      <Flor x={198} y={32} s={1.1} r={-14} />
      <Flor x={134} y={14} s={1} r={22} />
      <Flor x={100} y={98} s={1.2} r={-6} />
      <Flor x={64} y={112} s={0.9} r={30} />
      <Flor x={112} y={128} s={0.85} r={4} />
      <Flor x={238} y={56} s={1.05} r={18} />
      <Flor x={268} y={14} s={0.95} r={-20} />
      <Boton x={118} y={30} r={-30} />
      <Boton x={82} y={104} r={20} />
      <Boton x={214} y={44} r={40} />
      <Boton x={176} y={62} r={-10} />
    </Svg>
  );
}

/**
 * Pétalos que caen. z es la profundidad: 0 lejos (chicos y tenues), 1 al medio, 2 cerca (grandes y
 * desenfocados, caen más rápido). Una vez al enviar el pedido; en la portada caen siempre (continuo).
 */
const CAIDA = [
  { x: 6, d: 0, t: 4.2, s: 1, g: 260, z: 1 }, { x: 18, d: 0.9, t: 4.8, s: 0.8, g: -200, z: 0 }, { x: 31, d: 0.3, t: 4.4, s: 1.1, g: 320, z: 2 },
  { x: 44, d: 1.4, t: 5.1, s: 0.7, g: -280, z: 0 }, { x: 55, d: 0.6, t: 4.0, s: 0.95, g: 220, z: 1 }, { x: 66, d: 1.8, t: 4.6, s: 0.85, g: -240, z: 0 },
  { x: 76, d: 0.2, t: 4.9, s: 1.05, g: 300, z: 2 }, { x: 86, d: 1.1, t: 4.3, s: 0.75, g: -260, z: 1 }, { x: 94, d: 0.5, t: 5.2, s: 0.9, g: 200, z: 0 },
  { x: 12, d: 2.2, t: 4.5, s: 0.7, g: 240, z: 1 }, { x: 60, d: 2.6, t: 4.7, s: 0.8, g: -220, z: 2 }, { x: 82, d: 2.4, t: 4.1, s: 0.95, g: 280, z: 0 },
];
export function Petalos({ className = '', continuo = false }) {
  return (
    <div className={`sk-petalos ${continuo ? 'sk-petalos--continuo' : ''} ${className}`} aria-hidden="true">
      {CAIDA.map((p, i) => (
        <span key={i} className={`sk-petalo sk-petalo--z${p.z}`} style={{ left: `${p.x}%`, '--d': `${p.d}s`, '--t': `${p.t}s`, '--s': p.s, '--g': `${p.g}deg` }}>
          <svg viewBox="-8 -14 16 16" width="16" height="16"><path d={PETALO} fill={ROSA} stroke={TINTA} strokeWidth="0.9" strokeLinejoin="round" /></svg>
        </span>
      ))}
    </div>
  );
}

// ---------- personajes ----------
/** Ninja que se asoma con un maki en los palitos. El borde de abajo queda cortado: va detrás de algo. */
export function Ninja({ className, ...resto }) {
  return (
    <Svg viewBox="0 0 150 132" className={className} {...resto}>
      {/* cuerpo y bufanda */}
      <path d="M20 134c0-26 20-40 52-40s52 14 52 40Z" fill={TRAJE} {...trazo} />
      <path d="M46 97c14 7 38 7 52 0l2 10c-16 7-40 7-56 0Z" fill={ROJO} {...trazo} />
      {/* brazo que sostiene los palitos */}
      <path d="M98 108c8-8 12-18 13-28l13 2c-1 13-7 24-16 31Z" fill={TRAJE} {...trazo} />
      {/* cabeza */}
      <circle cx="72" cy="56" r="38" fill={TRAJE} {...trazo} />
      {/* cintillo con las colas al viento */}
      <g className="sk-colas">
        <path d="M106 42c12-6 22-2 31-11-3 12-14 17-29 19Z" fill={ROJO} {...trazo} />
        <path d="M107 48c13 2 21 10 32 8-8 9-21 6-33-1Z" fill={ROJO} {...trazo} />
      </g>
      <path d="M36 40c16-10 56-10 72 0l-2 10c-14-8-54-8-68 0Z" fill={ROJO} {...trazo} />
      {/* cara */}
      <rect x="43" y="51" width="58" height="23" rx="11.5" fill={PIEL} {...trazo} />
      <path d="M52 56l11 2.4M92 56l-11 2.4" stroke={TINTA} strokeWidth="2.6" strokeLinecap="round" />
      {/* ojos: parpadean y miran de reojo de vez en cuando */}
      <g className="sk-ojos">
        <ellipse cx="59" cy="64" rx="4.4" ry="5.2" fill={TINTA} />
        <ellipse cx="85" cy="64" rx="4.4" ry="5.2" fill={TINTA} />
        <circle cx="60.6" cy="62" r="1.5" fill="#fff" />
        <circle cx="86.6" cy="62" r="1.5" fill="#fff" />
      </g>
      <ellipse cx="50" cy="70" rx="3.6" ry="2" fill={ROSA_OSC} opacity=".55" />
      <ellipse cx="94" cy="70" rx="3.6" ry="2" fill={ROSA_OSC} opacity=".55" />
      {/* maki en la punta de los palitos */}
      <circle cx="130" cy="20" r="12" fill={NORI} {...trazo} />
      <circle cx="130" cy="20" r="8.4" fill={ARROZ} />
      <circle cx="128.6" cy="19.4" r="3.6" fill={SALMON} />
      <circle cx="133.4" cy="22.6" r="2.2" fill={PALTA} />
      {/* palitos y mano */}
      <path d="M113 80 118 24M122 80l19-55" stroke={TINTA} strokeWidth="5.4" strokeLinecap="round" />
      <path d="M113 80 118 24M122 80l19-55" stroke={MADERA} strokeWidth="3" strokeLinecap="round" />
      <circle cx="118" cy="78" r="8.5" fill={PIEL} {...trazo} />
    </Svg>
  );
}

/** Gato de la suerte (maneki-neko) llamando con la pata: invita a pedir. */
export function GatoSuerte({ className, ...resto }) {
  return (
    <Svg viewBox="0 0 124 150" className={className} {...resto}>
      {/* cuerpo */}
      <path d="M30 146c-6-26-2-54 32-58 34 4 38 32 32 58Z" fill={ARROZ} {...trazo} />
      {/* moneda y la pata que la sostiene */}
      <ellipse cx="80" cy="122" rx="14" ry="18" fill={DORADO} {...trazo} />
      <ellipse cx="80" cy="122" rx="9" ry="12.5" fill="none" stroke={TINTA} strokeWidth="1.2" opacity=".55" />
      <circle cx="71" cy="116" r="8.5" fill={ARROZ} {...trazo} />
      {/* pata que llama (se mueve un par de veces al abrir el pedido vacío) */}
      <g className="sk-gato__pata">
        <path d="M36 108c-14-8-20-22-18-34l12-2c0 12 4 22 12 28Z" fill={ARROZ} {...trazo} />
        <circle cx="23" cy="68" r="10.5" fill={ARROZ} {...trazo} />
        <circle cx="23" cy="70" r="3" fill={ROSA} />
        <circle cx="18.5" cy="64.5" r="1.6" fill={ROSA} />
        <circle cx="23" cy="62.5" r="1.6" fill={ROSA} />
        <circle cx="27.5" cy="64.5" r="1.6" fill={ROSA} />
      </g>
      {/* orejas */}
      <path d="M28 46 32 14l20 18Z" fill={ARROZ} {...trazo} />
      <path d="M96 46 92 14 72 32Z" fill={ARROZ} {...trazo} />
      <path d="M33 39l2-16 11 10Z M91 39l-2-16-11 10Z" fill={ROSA} />
      {/* cabeza */}
      <ellipse cx="62" cy="62" rx="40" ry="33" fill={ARROZ} {...trazo} />
      <path d="M78 32c8 0 15 5 17 12-7 2-15-2-19-9Z" fill={ROJO} />
      <path d="M41 60q6-6 12 0M71 60q6-6 12 0" fill="none" stroke={TINTA} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M59 67h6l-3 3.4Z" fill={ROSA_OSC} stroke={TINTA} strokeWidth="1" strokeLinejoin="round" />
      <path d="M56 73q3 4 6 0 3 4 6 0" fill="none" stroke={TINTA} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M36 69l-18-4M36 74l-18 2M88 69l18-4M88 74l18 2" stroke={TINTA} strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="44" cy="70" rx="4" ry="2.2" fill={ROSA_OSC} opacity=".5" />
      <ellipse cx="80" cy="70" rx="4" ry="2.2" fill={ROSA_OSC} opacity=".5" />
      {/* collar con cascabel */}
      <path d="M32 92c16 8 44 8 60 0v8c-16 8-44 8-60 0Z" fill={ROJO} {...trazo} />
      <circle cx="62" cy="104" r="7" fill={DORADO} {...trazo} />
      <path d="M62 105v5M57 103h10" stroke={TINTA} strokeWidth="1.3" strokeLinecap="round" />
    </Svg>
  );
}

// ---------- objetos ----------
/** Farol de papel (chōchin) con "寿司", sushi. */
export function Farol({ className, texto = '寿司', ...resto }) {
  const [a, b] = [...texto];
  return (
    <Svg viewBox="0 0 64 124" className={className} {...resto}>
      {/* Tapas y cordón toman --farol-tapa: sobre el pie negro se aclaran para que se vean. */}
      <path d="M32 0v13" style={{ stroke: 'var(--farol-cordon, #111113)' }} strokeWidth="2" />
      <rect x="19" y="12" width="26" height="9" rx="2.5" style={{ fill: 'var(--farol-tapa, #111113)' }} />
      <path d="M20 21C3 35 3 83 20 97h24c17-14 17-62 0-76Z" fill={ROJO} {...trazo} />
      <g fill="none" stroke={ROJO_OSC} strokeWidth="1.5">
        <path d="M11 33q21 5 42 0M7 46q25 5 50 0M6 59q26 5 52 0M7 72q25 5 50 0M11 85q21 5 42 0" />
      </g>
      <text x="32" y="56" textAnchor="middle" fontFamily={japones} fontWeight="700" fontSize="21" fill={TINTA}>{a}</text>
      <text x="32" y="80" textAnchor="middle" fontFamily={japones} fontWeight="700" fontSize="21" fill={TINTA}>{b}</text>
      <rect x="19" y="96" width="26" height="9" rx="2.5" style={{ fill: 'var(--farol-tapa, #111113)' }} />
      <path d="M27 105h10l2 16H25Z" style={{ fill: 'var(--farol-tapa, #111113)' }} />
    </Svg>
  );
}

/**
 * Sello rojo (hanko) con "おすすめ": recomendado. Estilo hakubun (letras blancas sobre rojo).
 * Se lee en columnas, de arriba abajo y de derecha a izquierda.
 */
export function Sello({ className, ...resto }) {
  const letra = { textAnchor: 'middle', fontFamily: japones, fontWeight: 700, fontSize: 17, fill: '#fff' };
  return (
    <Svg viewBox="0 0 72 72" className={className} {...resto}>
      <circle cx="36" cy="36" r="33" fill={ROJO} />
      <circle cx="36" cy="36" r="28" fill="none" stroke="#fff" strokeWidth="1.4" />
      <text x="45" y="34" {...letra}>お</text>
      <text x="45" y="53" {...letra}>す</text>
      <text x="27" y="34" {...letra}>す</text>
      <text x="27" y="53" {...letra}>め</text>
    </Svg>
  );
}

// ---------- stickers de cada sección ----------
const Maki = ({ x, y, r = 8 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={NORI} {...trazo} />
    <circle cx={x} cy={y} r={r * 0.7} fill={ARROZ} />
    <circle cx={x - r * 0.12} cy={y - r * 0.05} r={r * 0.3} fill={SALMON} />
    <circle cx={x + r * 0.32} cy={y + r * 0.28} r={r * 0.17} fill={PALTA} />
  </g>
);

const STICKERS = {
  tabla: (
    <>
      <rect x="11" y="49" width="8" height="7" rx="1.5" fill={MADERA_OSC} {...trazo} />
      <rect x="45" y="49" width="8" height="7" rx="1.5" fill={MADERA_OSC} {...trazo} />
      <rect x="5" y="37" width="54" height="13" rx="3" fill={MADERA} {...trazo} />
      <path d="M9 38c0-8 16-8 16 0Z" fill={ARROZ} {...trazo} />
      <path d="M6 32c4-8 18-8 22 0-6 3.5-16 3.5-22 0Z" fill={SALMON} {...trazo} />
      <path d="M12 29.5l2 3M17 28.5l2 3.5M22 29.5l1.6 3" stroke={ARROZ} strokeWidth="1.4" strokeLinecap="round" />
      <Maki x={38} y={30} />
      <Maki x={51} y={30} />
    </>
  ),
  barco: (
    <>
      <Maki x={22} y={32} r={7} />
      <Maki x={36} y={30} r={7} />
      <Maki x={50} y={32} r={7} />
      <path d="M4 22l9 16h46l-6 16H17L4 38Z" fill={MADERA} {...trazo} />
      <path d="M13 38h46" stroke={TINTA} strokeWidth="1.6" />
      <path d="M22 46h26" stroke={MADERA_OSC} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  roll: (
    <>
      <path d="M8 22h24v18c0 4-24 4-24 0Z" fill={NORI} {...trazo} />
      <ellipse cx="20" cy="22" rx="12" ry="5.5" fill={ARROZ} {...trazo} />
      <ellipse cx="19" cy="22" rx="4" ry="2" fill={SALMON} />
      <path d="M26 32h28v20c0 5-28 5-28 0Z" fill={NORI} {...trazo} />
      <ellipse cx="40" cy="32" rx="14" ry="6.5" fill={ARROZ} {...trazo} />
      <ellipse cx="38" cy="32" rx="4.6" ry="2.4" fill={SALMON} />
      <ellipse cx="45" cy="33" rx="2.6" ry="1.5" fill={PALTA} />
      <ellipse cx="33" cy="33.4" rx="2.2" ry="1.3" fill={ROJO} />
    </>
  ),
  handroll: (
    <>
      <path d="M22 17c-1-9 9-13 13-6Z" fill={SALMON} {...trazo} />
      <path d="M36 15c3-10 13-9 12 1Z" fill={PALTA} {...trazo} />
      <path d="M13 24c2-10 15-12 20-7 6-6 18-3 19 7Z" fill={ARROZ} {...trazo} />
      <path d="M12 24c13-5 28-5 41 0L34 60Z" fill={NORI} {...trazo} />
      <path d="M40 23 27 50" stroke="#3b4d44" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  burger: (
    <>
      <path d="M10 30c0-14 44-14 44 0Z" fill={DORADO} {...trazo} />
      <path d="M22 21l2 1M31 18.5h2M40 21l2 1M27 25l1.6.6M36 25l1.6.6" stroke={TINTA} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 34c6-4 10 2 16-1s10 2 16-1 10 2 16-1v4H8Z" fill={PALTA} {...trazo} />
      <rect x="8" y="30" width="48" height="5" rx="2" fill={SALMON} {...trazo} />
      <rect x="9" y="38" width="46" height="4" rx="2" fill="#fff3c4" {...trazo} />
      <path d="M10 42h44c0 9-44 9-44 0Z" fill={DORADO} {...trazo} />
    </>
  ),
  frito: (
    <>
      <path d="M45 12l12-2-3 10 6 4-10 3Z" fill={ROJO} {...trazo} />
      <rect x="9" y="24" width="44" height="17" rx="8.5" transform="rotate(-32 31 32)" fill={DORADO} {...trazo} />
      <g fill={MADERA_OSC}>
        <circle cx="20" cy="40" r="1.4" /><circle cx="27" cy="34" r="1.2" /><circle cx="33" cy="31" r="1.4" />
        <circle cx="39" cy="26" r="1.2" /><circle cx="24" cy="44" r="1.1" /><circle cx="31" cy="38" r="1.2" />
      </g>
      <ellipse cx="45" cy="52" rx="12" ry="4.5" fill={ARROZ} {...trazo} />
      <ellipse cx="45" cy="51.5" rx="7.5" ry="2.4" fill="#5a2a12" />
    </>
  ),
  salsa: (
    <>
      <rect x="25" y="5" width="14" height="10" rx="2.5" fill={ROJO} {...trazo} />
      <path d="M28 15h8v8c0 5 11 8 11 18v15H17V41c0-10 11-13 11-18Z" fill="#3a1d10" {...trazo} />
      <rect x="21" y="38" width="22" height="11" rx="2" fill={ARROZ} {...trazo} />
      <path d="M25 43.5h14" stroke={ROJO} strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  vaso: (
    <>
      <path d="M25 22c-4-4 3-7-1-12M35 21c-4-4 3-7-1-12" fill="none" stroke={TINTA} strokeWidth="1.8" strokeLinecap="round" opacity=".55" />
      <path d="M14 27h36l-4 26c0 4-28 4-28 0Z" fill={ARROZ} {...trazo} />
      <path d="M16 38c4-3 8 3 12 0s8 3 12 0 6 2 8 0l-1 7c-3 2-6-2-9 0s-8-3-12 0-7-3-10 0Z" fill={ROJO} />
      <ellipse cx="32" cy="27" rx="18" ry="4.5" fill="#a5cf6e" {...trazo} />
    </>
  ),
};

/** Sticker troquelado con el dibujo de una sección de la carta (según `icono` de la categoría). */
export function Sticker({ icono, className = '' }) {
  const dibujo = STICKERS[icono];
  if (!dibujo) return null;
  return <Svg viewBox="0 0 64 64" className={`sk-sticker sk-deco ${className}`} ref={dormir}>{dibujo}</Svg>;
}
