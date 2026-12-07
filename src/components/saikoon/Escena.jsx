// Escenas animadas de la carta de Saikoon: el chef de la portada, los ninjas que se pegan en las fotos
// y la noche del pie (puesto de comida, bambú, luna, Fuji y luciérnagas). Mismo trazo de tinta que
// Japon.jsx. Todo es decorativo (aria-hidden); el movimiento vive en saikoon.css, se detiene fuera de
// pantalla (dormir), con el botón de pausa y con "reducir movimiento".
import {
  TINTA, ROJO, ROJO_OSC, NORI, ARROZ, SALMON, PALTA, MADERA, MADERA_CLARA, MADERA_OSC, ROSA_OSC, PIEL, TRAJE, ACERO,
  trazo, japones, Svg, dormir,
} from './paleta.js';
import { Farol, GatoSuerte } from './Japon.jsx';

const fino = { ...trazo, strokeWidth: 1.8 };

// ---------- chef ----------
/** Lo que salta de la tabla con cada corte (uno por golpe de cuchillo). */
const INGREDIENTES = [
  {
    id: 'salmon', dx: -50, alto: -58, giro: -320,
    dibujo: (
      <>
        <path d="M-11 3C-10-6 7-9 12-2 7 5-5 7-11 3Z" fill={SALMON} {...fino} />
        <path d="M-5-3l3 5M1-4.5l3 5.5M6-3.5l2 4" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'palta', dx: 46, alto: -64, giro: 290,
    dibujo: (
      <>
        <path d="M-11 4C-11-7 8-10 11 0 4-4-4-3-11 4Z" fill={PALTA} {...fino} />
        <path d="M-7 1C-5-4 3-6 7-2" fill="none" stroke="#dff3b6" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'camaron', dx: -40, alto: -74, giro: -260,
    dibujo: (
      <>
        <path d="M-8-4l-5-4 1 7Z" fill={ROJO} {...fino} />
        <path d="M-8-4C-3-11 9-8 9 1 9 8 0 10-5 6-1 5 3 3 3 0 2-3-3-3-8-4Z" fill="#ffa07c" {...fino} />
        <path d="M1-6.5q2 3 0 6M5-4.5q2 3 0 6" fill="none" stroke={TINTA} strokeWidth="1.1" opacity=".45" />
      </>
    ),
  },
  {
    id: 'pepino', dx: 54, alto: -52, giro: 340,
    dibujo: (
      <>
        <circle r="7" fill="#4f8f30" {...fino} />
        <circle r="5" fill="#cdeca0" />
        <circle cx="-1.8" cy="-1" r=".9" fill="#79ad48" /><circle cx="1.8" cy="-.8" r=".9" fill="#79ad48" /><circle cy="2" r=".9" fill="#79ad48" />
      </>
    ),
  },
  {
    id: 'maki', dx: -56, alto: -46, giro: 300,
    dibujo: (
      <>
        <circle r="8" fill={NORI} {...fino} />
        <circle r="5.6" fill={ARROZ} />
        <circle cx="-1" r="2.4" fill={SALMON} /><circle cx="2.6" cy="2.2" r="1.4" fill={PALTA} />
      </>
    ),
  },
  {
    id: 'arroz', dx: 36, alto: -78, giro: -300,
    dibujo: (
      <g fill="#fff" stroke={TINTA} strokeWidth="1.2">
        <ellipse cx="-4" rx="2.4" ry="4" transform="rotate(-30 -4 0)" />
        <ellipse cx="2" cy="-3" rx="2.4" ry="4" transform="rotate(20 2 -3)" />
        <ellipse cx="3" cy="4" rx="2.4" ry="4" transform="rotate(70 3 4)" />
      </g>
    ),
  },
];

/**
 * Chef de sushi tras su mesón: corta un roll y con cada golpe salta un ingrediente.
 * Animación tipo sticker: el cuerpo se estira y se aplasta al ritmo del cuchillo.
 */
export function Chef({ className, ...resto }) {
  return (
    <Svg viewBox="0 0 200 180" className={className} {...resto}>
      <g className="sk-chef__bote">
        {/* torso con chaqueta blanca y pañuelo rojo */}
        <path d="M46 152C46 118 66 100 100 100s54 18 54 52Z" fill={ARROZ} {...trazo} />
        <path d="M86 102 100 126 114 102" fill="none" stroke={TINTA} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M91 103h18l-9 11Z" fill={ROJO} {...fino} />
        {/* brazo izquierdo: sujeta el roll */}
        <path d="M132 106c11 2 19 7 21 13l-8 7c-3-5-8-8-15-9Z" fill={ARROZ} {...trazo} />
        {/* cabeza */}
        <circle cx="69" cy="70" r="6" fill={PIEL} {...trazo} />
        <circle cx="131" cy="70" r="6" fill={PIEL} {...trazo} />
        <circle cx="100" cy="66" r="32" fill={PIEL} {...trazo} />
        <path d="M69 58C69 35 84 28 100 28s31 7 31 30c-8-6-20-9-31-9s-23 3-31 9Z" fill={TINTA} />
        {/* hachimaki: cintillo blanco con la trenza roja y el nudo al costado */}
        <g className="sk-chef__colas">
          <path d="M132 52c10-2 17 2 26-3-2 9-12 12-24 9Z" fill={ARROZ} {...fino} />
          <path d="M132 56c9 5 14 12 23 13-8 6-17 2-24-8Z" fill={ARROZ} {...fino} />
        </g>
        <path d="M67 52C88 44 112 44 133 52L132 61C112 53 88 53 68 61Z" fill={ARROZ} {...trazo} />
        <path d="M75 52.4l4 6M85 49.8l4 6.4M95 48.6l4 6.6M105 48.6l4 6.6M115 49.8l4 6.4M124.6 52l3.4 5.6" stroke={ROJO} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="133" cy="56" r="5" fill={ARROZ} {...fino} />
        {/* cara concentrada y contenta */}
        <path d="M82 66l10 2.4M118 66l-10 2.4" stroke={TINTA} strokeWidth="2.6" strokeLinecap="round" />
        <g className="sk-ojos">
          <ellipse cx="89" cy="74" rx="3.6" ry="4.4" fill={TINTA} />
          <ellipse cx="111" cy="74" rx="3.6" ry="4.4" fill={TINTA} />
          <circle cx="90.4" cy="72.4" r="1.3" fill="#fff" /><circle cx="112.4" cy="72.4" r="1.3" fill="#fff" />
        </g>
        <ellipse cx="80" cy="83" rx="4" ry="2.2" fill={ROSA_OSC} opacity=".5" />
        <ellipse cx="120" cy="83" rx="4" ry="2.2" fill={ROSA_OSC} opacity=".5" />
        <path d="M93 84Q100 92 107 84Z" fill={ROJO_OSC} {...fino} />
      </g>

      {/* mesón y tabla */}
      <rect x="2" y="138" width="196" height="11" rx="2" fill={MADERA_CLARA} {...trazo} />
      <rect x="22" y="128" width="142" height="11" rx="3" fill={MADERA} {...trazo} />
      <path d="M30 133.5h22M112 133.5h44" stroke={MADERA_OSC} strokeWidth="1.2" strokeLinecap="round" />
      {/* piezas ya cortadas */}
      {[36, 54].map((x) => (
        <g key={x}>
          <circle cx={x} cy="120" r="8" fill={NORI} {...fino} />
          <circle cx={x} cy="120" r="5.6" fill={ARROZ} />
          <circle cx={x - 1} cy="120" r="2.4" fill={SALMON} /><circle cx={x + 2.6} cy="122" r="1.4" fill={PALTA} />
        </g>
      ))}
      {/* el roll entero */}
      <rect x="100" y="112" width="58" height="18" rx="9" fill={NORI} {...trazo} />
      <ellipse cx="102" cy="121" rx="6" ry="9" fill={ARROZ} {...trazo} />
      <circle cx="101.5" cy="119.6" r="3" fill={SALMON} /><circle cx="103.4" cy="124" r="1.6" fill={PALTA} />
      <g className="sk-chef__bote">
        <circle cx="147" cy="120" r="7.5" fill={PIEL} {...trazo} />
      </g>

      {/* brazo del cuchillo: sube y corta */}
      <g className="sk-chef__bote">
        <g className="sk-chef__brazo">
          <path d="M56 114C58 102 70 96 82 96l8 10c-9 2-17 7-24 15Z" fill={ARROZ} {...trazo} />
          <path d="M87 103l-8-9 4-3 8 9Z" fill={MADERA_OSC} {...fino} />
          <path d="M84 108 101 127q1 4-3 4L80 112Z" fill={ACERO} {...fino} />
          <path d="M86 111l11 13" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="87" cy="105" r="7.5" fill={PIEL} {...trazo} />
          <path className="sk-chef__brillo" d="M94 113l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4Z" fill="#fff" stroke={TINTA} strokeWidth=".9" strokeLinejoin="round" />
        </g>
      </g>
      {/* rayitas del golpe */}
      <path className="sk-chef__golpe" d="M108 110l7-7M113 119l9-3M90 104l-4-7" stroke={TINTA} strokeWidth="2.2" strokeLinecap="round" />

      {/* ingredientes que saltan */}
      <g transform="translate(100 122)">
        {INGREDIENTES.map((g, i) => (
          <g key={g.id} className="sk-chef__ing" style={{ '--i': i, '--dx': `${g.dx}px`, '--alto': `${g.alto}px`, '--giro': `${g.giro}deg` }}>
            {g.dibujo}
          </g>
        ))}
      </g>

      {/* frente del mesón */}
      <path d="M2 149h196v31H2Z" fill={MADERA} {...trazo} />
      <path d="M3 160h194M3 171h194" stroke={MADERA_OSC} strokeWidth="1.4" />
      <path d="M52 149v11M120 160v11M84 171v9M166 149v11" stroke={MADERA_OSC} strokeWidth="1.4" />
      {/* sopa miso humeando */}
      <g className="sk-vapor">
        <path d="M174 118c-4-4 4-7 0-12" /><path d="M181 116c-4-4 4-7 0-12" /><path d="M188 118c-4-4 4-7 0-12" />
      </g>
      <path d="M166 126h30c0 11-6 14-15 14s-15-3-15-14Z" fill={ROJO} {...trazo} />
      <ellipse cx="181" cy="126" rx="15" ry="3.6" fill="#b5652a" {...fino} />
    </Svg>
  );
}

// ---------- ninjas ----------
/** Cabeza de ninja que comparten todos: capucha, cintillo rojo con colas, ojos que parpadean. */
function CabezaNinja({ x, y, s = 1, r = 0, felices = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g className="sk-colas">
        <path d="M26-12c10-5 18-2 26-9-3 10-12 14-24 15Z" fill={ROJO} {...trazo} />
        <path d="M27-7c11 2 18 8 27 7-7 8-18 5-28-1Z" fill={ROJO} {...trazo} />
      </g>
      <circle r="30" fill={TRAJE} {...trazo} />
      <path d="M-28-12C-14-20 14-20 28-12L27-4C13-11-13-11-27-4Z" fill={ROJO} {...trazo} />
      <rect x="-23" y="-4" width="46" height="19" rx="9.5" fill={PIEL} {...trazo} />
      {felices ? (
        <path d="M-15 7q4.5-5.5 9 0M6 7q4.5-5.5 9 0" fill="none" stroke={TINTA} strokeWidth="2.4" strokeLinecap="round" />
      ) : (
        <>
          <path d="M-18-1l9 2M18-1 9 1" stroke={TINTA} strokeWidth="2.4" strokeLinecap="round" />
          <g className="sk-ojos">
            <ellipse cx="-10" cy="6.5" rx="3.5" ry="4.2" fill={TINTA} />
            <ellipse cx="10" cy="6.5" rx="3.5" ry="4.2" fill={TINTA} />
            <circle cx="-8.8" cy="4.9" r="1.2" fill="#fff" /><circle cx="11.2" cy="4.9" r="1.2" fill="#fff" />
          </g>
        </>
      )}
      <ellipse cx="-17" cy="11.5" rx="3" ry="1.7" fill={ROSA_OSC} opacity=".55" />
      <ellipse cx="17" cy="11.5" rx="3" ry="1.7" fill={ROSA_OSC} opacity=".55" />
    </g>
  );
}

const MitadRoll = ({ x, tapa }) => (
  <>
    <rect x={x} y="98" width="20" height="16" rx="8" fill={NORI} {...trazo} />
    <ellipse cx={tapa} cy="106" rx="5" ry="8" fill={ARROZ} {...trazo} />
    <circle cx={tapa} cy="105" r="2.6" fill={SALMON} />
    <circle cx={tapa + (tapa > x + 10 ? -1 : 1)} cy="109" r="1.3" fill={PALTA} />
  </>
);

/** Ninja en pleno salto: corta un roll en dos con el cuchillo de sushi. */
export function NinjaCorte({ className, ...resto }) {
  return (
    <Svg viewBox="0 0 150 130" className={className} {...resto}>
      <path className="sk-corte__arco" d="M58 14C104 4 146 36 144 88 134 52 104 28 58 14Z" fill="#fff" stroke={TINTA} strokeWidth="1.6" strokeLinejoin="round" />
      <path className="sk-velocidad" d="M4 44h18M2 58h20M10 72h12" stroke={TINTA} strokeWidth="2.2" strokeLinecap="round" />
      <g className="sk-corte__ninja">
        <path d="M44 96l-12 10 5 6 13-9Z" fill={TRAJE} {...trazo} />
        <path d="M64 98l13 7-2 7-15-6Z" fill={TRAJE} {...trazo} />
        <path d="M36 72c-2 18 6 30 20 31 14-1 22-13 20-31Z" fill={TRAJE} {...trazo} />
        <path d="M37 88c12 4 26 4 38 0l-1 7c-12 4-24 4-36 0Z" fill={ROJO} {...trazo} />
        <path d="M40 78l-15-2-1 7 15 2Z" fill={TRAJE} {...trazo} />
        <circle cx="23" cy="79" r="5.5" fill={PIEL} {...trazo} />
        <CabezaNinja x={56} y={46} s={0.86} r={-6} />
        <g className="sk-corte__brazo">
          <path d="M70 76l17-12 4 6-17 12Z" fill={TRAJE} {...trazo} />
          <path d="M92 60 124 24q5-2 4 4L97 66Z" fill={ACERO} {...trazo} />
          <path d="M96 58 120 31" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M84 70l8-10 5 4-8 10Z" fill={MADERA_OSC} {...trazo} />
          <circle cx="90" cy="66" r="5.5" fill={PIEL} {...trazo} />
        </g>
      </g>
      <g className="sk-corte__mitad sk-corte__mitad--a"><MitadRoll x={88} tapa={108} /></g>
      <g className="sk-corte__mitad sk-corte__mitad--b"><MitadRoll x={114} tapa={114} /></g>
    </Svg>
  );
}

/** Ninja del delivery: corre con la bolsa del pedido. Las piernas alternan dos cuadros, como un sticker. */
export function NinjaDelivery({ className, ...resto }) {
  return (
    <Svg viewBox="0 0 150 124" className={className} {...resto}>
      <path className="sk-velocidad sk-velocidad--corre" d="M4 50h22M10 64h22M2 78h20" stroke={TINTA} strokeWidth="2.2" strokeLinecap="round" />
      <g className="sk-reparto__cuerpo">
        <path className="sk-reparto__bufanda" d="M72 68c-14 0-26 6-42 2 10-8 26-12 42-10Z" fill={ROJO} {...trazo} />
        <g className="sk-reparto__paso sk-reparto__paso--a">
          <path d="M80 98l17 9-3 6-17-9Z" fill={TRAJE} {...trazo} />
          <path d="M72 96 56 110l5 5 16-14Z" fill={TRAJE} {...trazo} />
        </g>
        <g className="sk-reparto__paso sk-reparto__paso--b">
          <path d="M80 98l3 19h6l-2-19Z" fill={TRAJE} {...trazo} />
          <path d="M72 97l-7 18 6 2 7-18Z" fill={TRAJE} {...trazo} />
        </g>
        <path d="M66 66c-6 16-2 30 12 34 13-2 17-16 14-34Z" fill={TRAJE} {...trazo} />
        <path d="M66 84c9 4 19 4 27 1l-1 7c-8 3-17 3-26-1Z" fill={ROJO} {...trazo} />
        <path d="M70 74l-16 8 3 6 16-8Z" fill={TRAJE} {...trazo} />
        <circle cx="54" cy="86" r="5.5" fill={PIEL} {...trazo} />
        <CabezaNinja x={84} y={40} s={0.86} r={10} />
        <path d="M104 68q9-13 18 0" fill="none" stroke={TINTA} strokeWidth="2.6" strokeLinecap="round" />
        <rect x="98" y="68" width="34" height="30" rx="4" fill={ROJO} {...trazo} />
        <circle cx="115" cy="83" r="9" fill={ARROZ} {...fino} />
        <circle cx="115" cy="83" r="6" fill={NORI} /><circle cx="115" cy="83" r="4.2" fill={ARROZ} /><circle cx="114.4" cy="82.6" r="1.8" fill={SALMON} />
        <path d="M88 70l22-8 2 6-22 8Z" fill={TRAJE} {...trazo} />
        <circle cx="113" cy="63" r="5.5" fill={PIEL} {...trazo} />
      </g>
    </Svg>
  );
}

/** Ninja tomando té, con los ojos cerrados de gusto. */
export function NinjaTe({ className, ...resto }) {
  return (
    <Svg viewBox="0 0 120 124" className={className} {...resto}>
      <path d="M24 122c-2-34 12-52 36-52s38 18 36 52Z" fill={TRAJE} {...trazo} />
      <path d="M30 106c18 6 42 6 60 0l1 8c-18 6-44 6-62 0Z" fill={ROJO} {...trazo} />
      <g className="sk-te__cabeza"><CabezaNinja x={60} y={42} felices /></g>
      <g className="sk-vapor">
        <path d="M55 81c-4-4 4-7 0-12" /><path d="M64 80c-4-4 4-7 0-12" />
      </g>
      <path d="M48 86h24l-3 20H51Z" fill={ARROZ} {...trazo} />
      <path d="M49.4 93.5c4-2.6 7 2.6 11 0s7 2.6 10.6 0l-.8 5c-3.4 2-6.6-2-10 0s-7-2-10 0Z" fill={ROJO} />
      <ellipse cx="60" cy="86" rx="12" ry="3" fill="#a5cf6e" {...fino} />
      <circle cx="46" cy="100" r="6" fill={PIEL} {...trazo} />
      <circle cx="74" cy="100" r="6" fill={PIEL} {...trazo} />
    </Svg>
  );
}

/** Qué ninja va pegado en la foto de cada sección (solo algunas, para que no se repita). */
export const NINJA_EN_FOTO = { tablas: NinjaCorte, handroll: NinjaDelivery, bebestibles: NinjaTe };

// ---------- paisaje ----------
/** Silueta del monte Fuji. Los colores vienen de --fuji y --fuji-nieve según dónde esté. */
export function Fuji({ className }) {
  return (
    <Svg viewBox="0 0 400 150" className={className} preserveAspectRatio="xMidYMax meet">
      <path d="M0 150 140 46c14-11 26-16 40-16h40c14 0 26 5 40 16l140 104Z" style={{ fill: 'var(--fuji, #c81d23)' }} />
      <path d="M140 46c14-11 26-16 40-16h40c14 0 26 5 40 16l-14 12-12-8-12 12-14-12-14 12-12-12-12 8Z" style={{ fill: 'var(--fuji-nieve, #fff)' }} />
    </Svg>
  );
}

/** Nube japonesa de bordes redondos con remolinos. */
export function Nube({ className }) {
  return (
    <Svg viewBox="0 0 160 52" className={className}>
      <path d="M8 46h144c8 0 9-12 0-13 0-10-12-15-21-9-4-14-25-18-35-6-6-10-25-10-30 3-8-6-22-2-22 10-10-4-22 2-20 12-8-3-16 0-16 3Z" style={{ fill: 'var(--nube, rgba(255,255,255,.16))' }} />
      <path d="M131 31c0-6 8-6 8 0M96 23c0-7 10-7 10 0M66 27c0-6 8-6 8 0" fill="none" strokeWidth="2" strokeLinecap="round" style={{ stroke: 'var(--nube-linea, rgba(255,255,255,.26))' }} />
    </Svg>
  );
}

const HOJA = 'M0 0c10-6 28-7 40-2-12 5-28 6-40 2Z';
const HOJAS = [
  [59, 40, -24], [59, 44, 12], [46, 42, 196], [29, 72, 200], [29, 74, 168], [46, 106, 188],
  [88, 102, -32], [88, 104, 6], [59, 170, 18], [18, 132, 170], [78, 162, 200], [59, 234, -14],
];
/** Matorral de bambú: tres cañas con nudos y hojas que se mecen. */
export function Bambu({ className }) {
  const canas = [[18, 20, 11, '#2f6141', [70, 130, 190]], [46, 0, 13, '#3b744f', [40, 104, 168, 232]], [78, 48, 10, '#2a573b', [100, 160, 220]]];
  return (
    <Svg viewBox="0 0 110 260" className={className}>
      <g className="sk-bambu__canas">
        {canas.map(([x, y, w, color, nudos]) => (
          <g key={x}>
            <rect x={x} y={y} width={w} height={260 - y} rx="3" fill={color} />
            <path d={`M${x + 3} ${y + 4}V256`} stroke="rgba(255,255,255,.14)" strokeWidth="2" />
            {nudos.map((n) => <path key={n} d={`M${x - 1} ${n}h${w + 2}`} stroke="#183324" strokeWidth="2.4" strokeLinecap="round" />)}
          </g>
        ))}
      </g>
      <g className="sk-bambu__hojas">
        {HOJAS.map(([x, y, r], i) => (
          <path key={i} d={HOJA} transform={`translate(${x} ${y}) rotate(${r})`} fill={i % 2 ? '#3d7a4e' : '#4f9361'} stroke="#183324" strokeWidth="1" />
        ))}
      </g>
    </Svg>
  );
}

/** Puesto de comida (yatai) con techo rojo, noren "寿司", faroles encendidos y el gato en el mesón. */
export function Yatai({ className }) {
  const noren = [38, 84, 130, 176];
  return (
    <Svg viewBox="0 0 260 210" className={className}>
      <defs>
        <radialGradient id="sk-luz-calida" cx="50%" cy="38%" r="62%">
          <stop offset="0" stopColor="#ffd38a" stopOpacity=".95" />
          <stop offset=".55" stopColor="#ff9a3c" stopOpacity=".5" />
          <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sk-luz-farol">
          <stop offset="0" stopColor="#ffb36b" stopOpacity=".8" />
          <stop offset="1" stopColor="#ff5a2a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* interior iluminado */}
      <rect x="30" y="66" width="200" height="88" fill="#2a1712" />
      <ellipse className="sk-yatai__luz" cx="130" cy="112" rx="104" ry="56" fill="url(#sk-luz-calida)" />
      {/* postes y techo */}
      <rect x="24" y="60" width="9" height="144" fill="#5a3a22" stroke={TINTA} strokeWidth="1.6" />
      <rect x="227" y="60" width="9" height="144" fill="#5a3a22" stroke={TINTA} strokeWidth="1.6" />
      <path d="M2 62 34 26h192l32 36Z" fill={ROJO_OSC} {...trazo} />
      <path d="M52 27 34 61M84 27l-9 34M116 27l-4 34M144 27l4 34M176 27l9 34M208 27l18 34" stroke="#8e0f15" strokeWidth="2" />
      <rect x="0" y="60" width="260" height="10" rx="2" fill="#3b2620" {...trazo} />
      {/* noren */}
      {noren.map((x, i) => (
        <g key={x} className="sk-noren" style={{ '--n': i }}>
          <path d={`M${x} 70h42v44c-7 3-35 3-42 0Z`} fill={i === 1 || i === 2 ? ROJO : '#f4f0ea'} {...fino} />
          {(i === 0 || i === 3) && (
            <path d={`M${x + 6} 106a8 8 0 0 1 16 0M${x + 20} 106a8 8 0 0 1 16 0M${x + 13} 96a8 8 0 0 1 16 0`} fill="none" stroke={ROJO} strokeWidth="1.6" />
          )}
          {(i === 1 || i === 2) && (
            <text x={x + 21} y="101" textAnchor="middle" fontFamily={japones} fontWeight="700" fontSize="24" fill="#fff">{i === 1 ? '寿' : '司'}</text>
          )}
        </g>
      ))}
      {/* mesón */}
      <rect x="14" y="150" width="232" height="11" rx="2" fill={MADERA_CLARA} {...trazo} />
      <path d="M20 161h220v43H20Z" fill={MADERA} {...trazo} />
      <path d="M21 175h218M21 189h218M75 161v43M130 161v43M185 161v43" stroke={MADERA_OSC} strokeWidth="1.4" />
      {/* olla humeante */}
      <g className="sk-vapor sk-vapor--claro">
        <path d="M48 124c-4-5 4-8 0-15" /><path d="M56 121c-4-5 4-8 0-15" /><path d="M64 124c-4-5 4-8 0-15" />
      </g>
      <path d="M40 134h32v11c0 3-3 5-6 5H46c-3 0-6-2-6-5Z" fill="#3a3a44" {...trazo} />
      <rect x="37" y="129" width="38" height="6" rx="3" fill="#55555f" {...fino} />
      <circle cx="56" cy="126.5" r="3" fill="#55555f" {...fino} />
      <GatoSuerte className="sk-yatai__gato" x="180" y="104" width="38" height="46" />
      {/* faroles en las esquinas del techo, con su resplandor */}
      {[4, 228].map((x, i) => (
        <g key={x} className="sk-yatai__farol" style={{ '--n': i }}>
          <circle className="sk-yatai__halo" cx={x + 14} cy="96" r="34" fill="url(#sk-luz-farol)" />
          <Farol x={x} y="70" width="28" height="54" />
        </g>
      ))}
    </Svg>
  );
}

/** Luciérnagas del pie: posición, demora, duración y deriva de cada una. */
const LUCES = [
  [6, 38, 0, 5.2, 18, -12], [14, 70, 1.6, 6.4, -14, -18], [22, 22, 3.1, 5.8, 20, 10], [31, 56, 0.8, 7.0, -18, -10],
  [40, 28, 2.4, 6.0, 12, -16], [58, 18, 1.2, 6.6, -16, 12], [66, 62, 3.6, 5.4, 18, -14], [74, 32, 0.4, 7.2, -12, -18],
  [83, 74, 2.0, 6.2, 16, -10], [90, 40, 2.9, 5.6, -20, 14], [96, 64, 1.0, 6.8, 10, -16], [50, 80, 3.3, 6.0, -14, -12],
];

/** Franja nocturna al comienzo del pie de página. */
export function Noche() {
  return (
    <div className="sk-noche sk-deco" aria-hidden="true" ref={dormir}>
      <span className="sk-noche__luna" />
      <Fuji className="sk-noche__fuji" />
      <Nube className="sk-noche__nube" />
      <Bambu className="sk-noche__bambu sk-noche__bambu--izq" />
      <Bambu className="sk-noche__bambu sk-noche__bambu--der" />
      <Yatai className="sk-noche__yatai" />
      <div className="sk-noche__luces">
        {LUCES.map(([x, y, d, t, mx, my], i) => (
          <span key={i} className="sk-luciernaga" style={{ left: `${x}%`, top: `${y}%`, '--d': `${d}s`, '--t': `${t}s`, '--mx': `${mx}px`, '--my': `${my}px` }} />
        ))}
      </div>
    </div>
  );
}
