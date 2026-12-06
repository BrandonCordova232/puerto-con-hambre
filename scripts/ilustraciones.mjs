// Genera las ilustraciones SVG de los productos que todavía no tienen foto real.
// Son reemplazables: basta con poner una foto con el mismo nombre en public/img/saikoon
// y cambiar la ruta en src/data/saikoon.js.
// Uso: node scripts/ilustraciones.mjs
import fs from 'node:fs/promises';
import path from 'node:path';

const OUT = 'public/img/ilus';
await fs.mkdir(OUT, { recursive: true });

// ---------- utilidades ----------
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const r2 = (n) => Math.round(n * 10) / 10;
const W = 600, H = 450;

const C = {
  rice: '#f6f2e9', riceShade: '#ddd5c4', nori: '#1b2620', noriHi: '#33463a',
  tempura: '#e7a23f', tempuraDk: '#b8701f', tempuraHi: '#f8cf7a',
  salmon: '#f47c4f', salmonDk: '#d85a32', salmonHi: '#ffb08a',
  avocado: '#a6c95a', avocadoDk: '#5f8a2c', cheese: '#fff9ee', cheeseDk: '#eadfc8',
  shrimp: '#f39a6b', shrimpDk: '#d8643b', crab: '#e2483a', chicken: '#f0dbbd', chickenCrust: '#cf8636',
  chive: '#4f9a3a', chiveDk: '#2f6e22', onion: '#8f3d6c', sauce: '#f1a35a', sauceHi: '#ffd39e',
  mushroom: '#c8ad8f', palmito: '#efe6c9',
};

const defs = `
<defs>
  <radialGradient id="bg" cx="50%" cy="42%" r="75%">
    <stop offset="0" stop-color="#2b2a2e"/><stop offset=".6" stop-color="#18171a"/><stop offset="1" stop-color="#0d0d0f"/>
  </radialGradient>
  <radialGradient id="glow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#e4252b" stop-opacity=".42"/><stop offset="1" stop-color="#e4252b" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="spot" cx="38%" cy="30%" r="70%">
    <stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="slate" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2e2e33"/><stop offset="1" stop-color="#1d1d21"/>
  </linearGradient>
  <radialGradient id="shade" cx="35%" cy="28%" r="80%">
    <stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>
    <stop offset="1" stop-color="#000" stop-opacity=".28"/>
  </radialGradient>
  <linearGradient id="sideShade" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".35" stop-color="#000" stop-opacity=".05"/>
    <stop offset=".7" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".45"/>
  </linearGradient>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
    <feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#000" flood-opacity=".55"/>
  </filter>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.2"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/>
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .07 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  ${pattern('p-rice', C.rice, grains(C.riceShade, 14))}
  ${pattern('p-tempura', C.tempura, crumbs())}
  ${pattern('p-sesame', C.rice, grains(C.riceShade, 8) + seeds())}
  ${pattern('p-chive', C.rice, grains(C.riceShade, 8) + chives())}
  ${pattern('p-salmon', C.salmon, stripes())}
  ${pattern('p-nori', C.nori, noriTex())}
  ${pattern('p-cheese', C.cheese, '')}
  ${pattern('p-avocado', C.avocado, avoTex())}
</defs>`;

function pattern(id, base, inner) {
  return `<pattern id="${id}" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="${base}"/>${inner}</pattern>`;
}
function grains(color, n) {
  let s = '';
  for (let i = 0; i < n; i++) s += `<ellipse cx="${r2(rnd() * 36)}" cy="${r2(rnd() * 36)}" rx="3.4" ry="1.5" transform="rotate(${r2(rnd() * 180)} ${r2(rnd() * 36)} ${r2(rnd() * 36)})" fill="${color}" opacity=".75"/>`;
  return s;
}
function crumbs() {
  let s = '';
  for (let i = 0; i < 22; i++) {
    const c = rnd() > .5 ? C.tempuraHi : C.tempuraDk;
    s += `<circle cx="${r2(rnd() * 36)}" cy="${r2(rnd() * 36)}" r="${r2(1 + rnd() * 2.6)}" fill="${c}" opacity="${r2(.5 + rnd() * .4)}"/>`;
  }
  return s;
}
function seeds() {
  let s = '';
  for (let i = 0; i < 9; i++) s += `<ellipse cx="${r2(rnd() * 36)}" cy="${r2(rnd() * 36)}" rx="2.4" ry="1.3" transform="rotate(${r2(rnd() * 180)} 18 18)" fill="${rnd() > .45 ? '#1c1c1c' : '#e9dcc0'}"/>`;
  return s;
}
function chives() {
  let s = '';
  for (let i = 0; i < 9; i++) s += `<rect x="${r2(rnd() * 34)}" y="${r2(rnd() * 34)}" width="3.2" height="3.2" rx=".8" fill="${rnd() > .4 ? C.chive : C.chiveDk}"/>`;
  return s;
}
function stripes() {
  return `<path d="M-4 8 Q18 2 40 10 M-4 22 Q18 16 40 24 M-4 36 Q18 30 40 38" stroke="#ffd8c4" stroke-width="2.6" fill="none" opacity=".8"/>`;
}
function noriTex() {
  let s = '';
  for (let i = 0; i < 6; i++) s += `<path d="M${r2(rnd() * 36)} ${r2(rnd() * 36)} l${r2(4 + rnd() * 8)} ${r2(rnd() * 3)}" stroke="${C.noriHi}" stroke-width="1.2" opacity=".6"/>`;
  return s;
}
function avoTex() {
  return `<path d="M0 30 Q18 22 36 30" stroke="${C.avocadoDk}" stroke-width="2" fill="none" opacity=".35"/>`;
}

const svg = (body, { glow = true, plate = 'slate', scale = plate === 'slate' ? 1.2 : 1.08 } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs}
<rect width="${W}" height="${H}" fill="url(#bg)"/>
${glow ? `<ellipse cx="300" cy="250" rx="300" ry="190" fill="url(#glow)"/>` : ''}
${waves()}
${plate === 'slate' ? slate() : ''}
<g transform="translate(300 255) scale(${scale}) translate(-300 -255)">${body}</g>
<rect width="${W}" height="${H}" fill="url(#spot)"/>
</svg>`;

function waves() {
  // patrón de olas japonés muy tenue, guiño a la carta de Saikoon
  return `<pattern id="p-waves" width="56" height="56" patternUnits="userSpaceOnUse"><g fill="none" stroke="#fff" stroke-width="1.5">
    ${[[28, 28], [0, 56], [56, 56], [0, 0], [56, 0]].map(([x, y]) => [24, 17, 10].map((r) => `<path d="M${x - r} ${y} a${r} ${r} 0 0 1 ${r * 2} 0"/>`).join('')).join('')}
  </g></pattern><rect width="${W}" height="${H}" fill="url(#p-waves)" opacity=".05"/>`;
}

function slate(y = 300) {
  return `<g filter="url(#shadow)">
    <path d="M95 ${y - 105} L505 ${y - 105} Q520 ${y - 105} 525 ${y - 92} L565 ${y + 70} Q568 ${y + 88} 550 ${y + 88} L50 ${y + 88} Q32 ${y + 88} 35 ${y + 70} L75 ${y - 92} Q80 ${y - 105} 95 ${y - 105}Z" fill="url(#slate)"/>
    <path d="M35 ${y + 70} Q32 ${y + 88} 50 ${y + 88} L550 ${y + 88} Q568 ${y + 88} 565 ${y + 70} L566 ${y + 80} Q568 ${y + 100} 548 ${y + 100} L52 ${y + 100} Q32 ${y + 100} 34 ${y + 80}Z" fill="#111114"/>
    <path d="M95 ${y - 105} L505 ${y - 105} Q520 ${y - 105} 525 ${y - 92} L565 ${y + 70} Q568 ${y + 88} 550 ${y + 88} L50 ${y + 88} Q32 ${y + 88} 35 ${y + 70} L75 ${y - 92} Q80 ${y - 105} 95 ${y - 105}Z" fill="#fff" filter="url(#grain)" opacity=".9"/>
  </g>`;
}

// ---------- piezas ----------
const coats = {
  rice: { top: 'url(#p-rice)', side: C.riceShade },
  sesame: { top: 'url(#p-sesame)', side: C.riceShade },
  chive: { top: 'url(#p-chive)', side: '#cfd8b5' },
  tempura: { top: 'url(#p-tempura)', side: C.tempuraDk },
  salmon: { top: 'url(#p-salmon)', side: C.salmonDk },
  avocado: { top: 'url(#p-avocado)', side: C.avocadoDk },
  cheese: { top: 'url(#p-cheese)', side: C.cheeseDk },
  nori: { top: 'url(#p-nori)', side: '#101712' },
};

const fillings = {
  pollo: [[C.chickenCrust, .5, .34, -.12, -.05, -10], [C.chicken, .4, .24, -.12, -.06, -10], [C.cheese, .32, .26, .2, .1, 15], [C.chive, .12, .3, .2, -.22, 0]],
  camaron: [[C.shrimp, .52, .3, -.06, -.08, 12], [C.shrimpDk, .4, .07, -.06, -.12, 12], [C.cheese, .3, .24, .14, .18, -8], [C.avocado, .3, .18, -.2, .2, 20]],
  salmon: [[C.salmon, .48, .3, -.05, -.04, -6], [C.cheese, .32, .24, .2, .16, 10], [C.avocado, .26, .18, -.22, .2, -20]],
  kanikama: [[C.cheese, .5, .26, 0, .06, 0], [C.crab, .5, .12, 0, -.08, 0], [C.chive, .12, .2, .28, .1, 0]],
  palta: [[C.avocado, .5, .36, 0, 0, 0], [C.avocadoDk, .5, .08, 0, .16, 0]],
  veggie: [[C.mushroom, .34, .26, -.18, -.06, 0], [C.cheese, .3, .24, .18, .08, 0], [C.avocado, .24, .2, .02, .24, 0], [C.crab, .14, .1, .1, -.24, 0]],
  furay: [[C.chicken, .62, .44, 0, 0, 0], [C.cheese, .36, .2, .05, .06, 0]],
};

function piece(x, y, r, coat = 'rice', filling = 'pollo', { nori = true } = {}) {
  const ry = r * .72, h = r * .62;
  const c = coats[coat];
  const sidePath = `M${x - r} ${y} L${x - r} ${y + h} A${r} ${ry} 0 0 0 ${x + r} ${y + h} L${x + r} ${y} A${r} ${ry} 0 0 1 ${x - r} ${y}Z`;
  let s = `<g filter="url(#shadow)"><path d="${sidePath}" fill="${c.side}"/><path d="${sidePath}" fill="${c.top}" opacity=".55"/><path d="${sidePath}" fill="url(#sideShade)"/>`;
  s += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${c.top}"/>`;
  if (coat === 'nori') {
    s += `<ellipse cx="${x}" cy="${y}" rx="${r * .86}" ry="${ry * .86}" fill="url(#p-rice)"/>`;
  } else if (nori) {
    s += `<ellipse cx="${x}" cy="${y}" rx="${r * .68}" ry="${ry * .68}" fill="url(#p-rice)" stroke="${C.nori}" stroke-width="${r * .08}"/>`;
  }
  for (const [col, w, hh, dx, dy, rot] of fillings[filling]) {
    s += `<rect x="${r2(x + dx * r - (w * r) / 2)}" y="${r2(y + dy * ry - (hh * ry) / 2)}" width="${r2(w * r)}" height="${r2(hh * ry)}" rx="${r2(Math.min(w, hh) * r * .35)}" fill="${col}" transform="rotate(${rot} ${x} ${y})"/>`;
  }
  s += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="url(#shade)"/></g>`;
  return s;
}

function row(n, x0, y, gap, r, coat, filling, opts) {
  let s = '';
  for (let i = 0; i < n; i++) s += piece(x0 + i * gap, y, r, coat, filling, opts);
  return s;
}

function drizzle(x0, y0, w, amp = 10, turns = 6, col = C.sauce) {
  let d = `M${x0} ${y0}`;
  for (let i = 1; i <= turns; i++) d += ` Q${r2(x0 + (w / turns) * (i - .5))} ${r2(y0 + (i % 2 ? -amp : amp) * 1.6)} ${r2(x0 + (w / turns) * i)} ${y0 + (i % 2 ? amp : -amp) * .3}`;
  return `<path d="${d}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".95"/><path d="${d}" stroke="${C.sauceHi}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7" transform="translate(-1 -2)"/>`;
}

function ceviche(cx, cy, spread = 40, n = 26) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = cx + (rnd() - .5) * spread * 2, y = cy + (rnd() - .5) * Math.min(spread, 40) * .5;
    const t = rnd();
    const col = t < .45 ? '#f8f1e6' : t < .65 ? C.onion : t < .85 ? C.chive : '#e0392b';
    const sz = t < .45 ? 7 : 4.5;
    s += `<rect x="${r2(x)}" y="${r2(y)}" width="${sz}" height="${sz}" rx="1.4" fill="${col}" transform="rotate(${r2(rnd() * 90)} ${r2(x)} ${r2(y)})"/>`;
  }
  return s;
}

function sprinkleChives(cx, cy, w, h, n = 30) {
  let s = '';
  for (let i = 0; i < n; i++) s += `<rect x="${r2(cx + (rnd() - .5) * w)}" y="${r2(cy + (rnd() - .5) * h)}" width="4" height="4" rx="1" fill="${rnd() > .4 ? C.chive : C.chiveDk}"/>`;
  return s;
}

// ---------- ilustraciones ----------
const ilus = {};

ilus['acevichado-frio'] = svg(
  row(4, 150, 250, 100, 52, 'rice', 'palta') +
  drizzle(110, 238, 380, 9, 8) + ceviche(300, 228, 150, 60)
);

ilus['acevichado-caliente'] = svg(
  row(4, 150, 250, 100, 52, 'tempura', 'camaron') +
  drizzle(110, 238, 380, 9, 8) + ceviche(300, 228, 150, 60)
);

ilus['saikoon-roll'] = svg(
  row(4, 150, 250, 100, 52, 'rice', 'camaron') +
  drizzle(110, 240, 380, 8, 8) + drizzle(120, 252, 360, 6, 7) + sprinkleChives(300, 236, 320, 34, 70)
);

ilus['roll-del-mar'] = svg(
  row(4, 150, 250, 100, 52, 'salmon', 'camaron') +
  drizzle(110, 238, 380, 9, 8)
);

ilus['nigiri-clasico'] = svg(nigiris(false));
ilus['nigiri-acevichado'] = svg(nigiris(true));

function nigiri(x, y, sauce) {
  let s = `<g filter="url(#shadow)">
    <ellipse cx="${x}" cy="${y + 26}" rx="62" ry="30" fill="${C.riceShade}"/>
    <ellipse cx="${x}" cy="${y + 16}" rx="60" ry="30" fill="url(#p-rice)"/>
    <path d="M${x - 72} ${y + 8} Q${x - 70} ${y - 34} ${x} ${y - 34} Q${x + 72} ${y - 34} ${x + 76} ${y + 6} Q${x + 40} ${y + 24} ${x} ${y + 22} Q${x - 44} ${y + 26} ${x - 72} ${y + 8}Z" fill="url(#p-salmon)"/>
    <path d="M${x - 72} ${y + 8} Q${x - 70} ${y - 34} ${x} ${y - 34} Q${x + 72} ${y - 34} ${x + 76} ${y + 6}" fill="none" stroke="${C.salmonHi}" stroke-width="3" opacity=".7"/>
    <ellipse cx="${x - 18}" cy="${y - 16}" rx="26" ry="8" fill="#fff" opacity=".22"/>`;
  if (sauce) s += drizzle(x - 60, y - 6, 120, 7, 5) + ceviche(x, y - 22, 34, 16);
  return s + '</g>';
}
function nigiris(sauce) {
  return nigiri(170, 250, sauce) + nigiri(300, 228, sauce) + nigiri(430, 250, sauce);
}

ilus['gohan'] = svg(`
  <g filter="url(#shadow)">
    <ellipse cx="300" cy="300" rx="190" ry="70" fill="#141416"/>
    <path d="M110 230 Q120 372 300 372 Q480 372 490 230Z" fill="#26262b"/>
    <path d="M110 230 Q120 372 300 372 Q480 372 490 230Z" fill="url(#sideShade)"/>
    <ellipse cx="300" cy="230" rx="190" ry="62" fill="#3a3a40"/>
    <ellipse cx="300" cy="232" rx="174" ry="54" fill="url(#p-rice)"/>
    ${salmonCubes(232, 208)}
    ${avocadoFan(372, 222)}
    ${[...Array(10)].map((_, i) => `<ellipse cx="${210 + i * 16}" cy="${252 + (i % 2) * 8}" rx="9" ry="6" fill="${C.chicken}" stroke="${C.chickenCrust}" stroke-width="2"/>`).join('')}
    ${sprinkleChives(300, 230, 260, 60, 40)}
    ${[...Array(30)].map(() => `<ellipse cx="${r2(160 + rnd() * 280)}" cy="${r2(200 + rnd() * 60)}" rx="2.2" ry="1.2" fill="${rnd() > .5 ? '#1c1c1c' : '#efe3c4'}"/>`).join('')}
    <ellipse cx="300" cy="232" rx="174" ry="54" fill="url(#shade)" opacity=".6"/>
  </g>`, { plate: 'none' });

function salmonCubes(cx, cy) {
  let s = '';
  for (let i = 0; i < 9; i++) {
    const x = cx + (i % 3) * 24 - 24 + (rnd() - .5) * 6, y = cy + Math.floor(i / 3) * 16 - 10;
    s += `<rect x="${r2(x)}" y="${r2(y)}" width="22" height="16" rx="3" fill="url(#p-salmon)" stroke="${C.salmonDk}" stroke-width="1.2"/>`;
  }
  return s;
}
function avocadoFan(cx, cy) {
  let s = '';
  for (let i = 0; i < 6; i++) s += `<path d="M${cx - 50} ${cy + 10} Q${cx} ${cy - 30 + i * 4} ${cx + 52} ${cy + 4 + i * 6}" stroke="${i % 2 ? C.avocado : '#b9d672'}" stroke-width="12" fill="none" stroke-linecap="round" transform="rotate(${i * 4 - 10} ${cx} ${cy})"/>`;
  return s;
}

ilus['torta-sushi'] = svg(`
  <g filter="url(#shadow)">
    <ellipse cx="300" cy="350" rx="210" ry="58" fill="#2b2b30"/>
    <path d="M140 220 L140 330 A160 50 0 0 0 460 330 L460 220Z" fill="${C.rice}"/>
    <path d="M140 250 L140 262 A160 50 0 0 0 460 262 L460 250 A160 50 0 0 1 140 250Z" fill="${C.nori}"/>
    <path d="M140 272 L140 292 A160 50 0 0 0 460 292 L460 272 A160 50 0 0 1 140 272Z" fill="${C.avocado}"/>
    <path d="M140 296 L140 310 A160 50 0 0 0 460 310 L460 296 A160 50 0 0 1 140 296Z" fill="${C.salmon}"/>
    <path d="M140 220 L140 330 A160 50 0 0 0 460 330 L460 220Z" fill="url(#sideShade)"/>
    <ellipse cx="300" cy="220" rx="160" ry="50" fill="url(#p-salmon)"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2; return piece(r2(300 + Math.cos(a) * 112), r2(214 + Math.sin(a) * 30), 20, i % 2 ? 'sesame' : 'avocado', i % 2 ? 'salmon' : 'kanikama'); }).join('')}
    ${drizzle(200, 206, 200, 6, 6)}
    ${ceviche(300, 206, 46, 22)}
    <ellipse cx="300" cy="220" rx="160" ry="50" fill="url(#shade)" opacity=".5"/>
  </g>`, { plate: 'none' });

ilus['arma-tu-roll'] = svg(`
  <g filter="url(#shadow)">
    <path d="M110 170 L490 170 L540 360 L60 360Z" fill="#c9a66b"/>
    ${[...Array(18)].map((_, i) => `<path d="M${r2(110 + i * 21.1 - i * 2.8)} 170 L${r2(60 + i * 26.6)} 360" stroke="#a9874f" stroke-width="2"/>`).join('')}
    <path d="M150 190 L450 190 L486 340 L114 340Z" fill="${C.nori}"/>
    <path d="M150 190 L450 190 L486 340 L114 340Z" fill="url(#p-nori)" opacity=".8"/>
    <path d="M160 200 L440 200 L462 290 L138 290Z" fill="url(#p-rice)"/>
    <rect x="170" y="236" width="270" height="18" rx="9" fill="${C.salmon}" transform="rotate(-1 300 245)"/>
    <rect x="166" y="256" width="276" height="14" rx="7" fill="${C.avocado}"/>
    <rect x="164" y="222" width="270" height="12" rx="6" fill="${C.cheese}"/>
    ${sprinkleChives(300, 276, 260, 10, 30)}
  </g>
  <g font-family="Arial Black, Arial, sans-serif" font-weight="900" text-anchor="middle">
    ${badge(150, 112, '1', 'PROTEÍNA')}${badge(300, 112, '2', 'VEGETALES')}${badge(450, 112, '1', 'ENVOLTURA')}
  </g>`, { plate: 'none' });

function badge(x, y, n, label) {
  return `<circle cx="${x}" cy="${y}" r="34" fill="#e4252b"/><text x="${x}" y="${y + 13}" font-size="38" fill="#fff">${n}</text>
  <text x="${x}" y="${y + 58}" font-size="15" fill="#fff" letter-spacing="1.5">${label}</text>`;
}

ilus['giosas'] = svg(`${gyoza(190, 262, -8)}${gyoza(300, 240, 4)}${gyoza(410, 262, 12)}
  <g filter="url(#shadow)"><ellipse cx="300" cy="350" rx="44" ry="15" fill="#151515"/><ellipse cx="300" cy="346" rx="36" ry="11" fill="#3b1f10"/></g>`);
function gyoza(x, y, rot) {
  return `<g filter="url(#shadow)" transform="rotate(${rot} ${x} ${y})">
    <path d="M${x - 72} ${y + 22} Q${x - 70} ${y - 50} ${x} ${y - 52} Q${x + 70} ${y - 50} ${x + 72} ${y + 22} Q${x} ${y + 40} ${x - 72} ${y + 22}Z" fill="#f3e6cc"/>
    <path d="M${x - 72} ${y + 22} Q${x} ${y + 44} ${x + 72} ${y + 22} Q${x + 40} ${y + 6} ${x} ${y + 8} Q${x - 40} ${y + 6} ${x - 72} ${y + 22}Z" fill="${C.tempuraDk}"/>
    ${[-40, -20, 0, 20, 40].map((d) => `<path d="M${x + d} ${y - 46} q${d / 6} 14 ${d / 3} 26" stroke="#d9c49c" stroke-width="3" fill="none"/>`).join('')}
    <path d="M${x - 72} ${y + 22} Q${x - 70} ${y - 50} ${x} ${y - 52} Q${x + 70} ${y - 50} ${x + 72} ${y + 22}" fill="url(#shade)"/>
  </g>`;
}

ilus['arrollados'] = svg(`${springRoll(180, 236, -14)}${springRoll(330, 262, -14)}${springRoll(260, 205, -14, true)}`);
function springRoll(x, y, rot, cut = false) {
  return `<g filter="url(#shadow)" transform="rotate(${rot} ${x} ${y})">
    <rect x="${x - 110}" y="${y - 30}" width="220" height="60" rx="30" fill="url(#p-tempura)"/>
    <rect x="${x - 110}" y="${y - 30}" width="220" height="60" rx="30" fill="url(#shade)"/>
    ${[...Array(8)].map((_, i) => `<path d="M${x - 90 + i * 24} ${y - 28} q6 28 0 56" stroke="${C.tempuraDk}" stroke-width="2" fill="none" opacity=".45"/>`).join('')}
    ${cut ? `<ellipse cx="${x + 104}" cy="${y}" rx="20" ry="30" fill="${C.tempuraHi}"/><ellipse cx="${x + 104}" cy="${y}" rx="15" ry="24" fill="#d8c9a3"/><circle cx="${x + 100}" cy="${y - 6}" r="5" fill="${C.chive}"/><circle cx="${x + 108}" cy="${y + 8}" r="5" fill="#e98d4f"/>` : ''}
  </g>`;
}

ilus['pollo-furay'] = svg(furay(C.chicken));
ilus['camaron-furay'] = svg(furay(C.shrimp));
function furay(inside) {
  let s = '';
  [[170, 262], [290, 236], [410, 262]].forEach(([x, y], i) => {
    s += `<g filter="url(#shadow)">
      <rect x="${x - 62}" y="${y - 34}" width="124" height="68" rx="30" fill="url(#p-tempura)"/>
      <rect x="${x - 62}" y="${y - 34}" width="124" height="68" rx="30" fill="url(#shade)"/>
      ${i === 1 ? `<ellipse cx="${x + 46}" cy="${y}" rx="18" ry="30" fill="${C.tempuraHi}"/><ellipse cx="${x + 46}" cy="${y}" rx="13" ry="24" fill="${inside}"/><ellipse cx="${x + 48}" cy="${y + 4}" rx="7" ry="12" fill="${C.cheese}"/>` : ''}
    </g>`;
  });
  return s;
}

ilus['camaron-tempura'] = svg([[-20, 0], [0, -22], [20, 0]].map(([d, dy], i) => shrimp(220 + i * 80, 250 + dy, d)).join(''));
function shrimp(x, y, rot) {
  return `<g filter="url(#shadow)" transform="rotate(${rot - 30} ${x} ${y})">
    <path d="M${x - 16} ${y - 90} Q${x + 30} ${y - 40} ${x + 18} ${y + 60} Q${x} ${y + 80} ${x - 18} ${y + 60} Q${x - 40} ${y - 20} ${x - 16} ${y - 90}Z" fill="url(#p-tempura)"/>
    <path d="M${x - 16} ${y - 90} Q${x + 30} ${y - 40} ${x + 18} ${y + 60} Q${x} ${y + 80} ${x - 18} ${y + 60} Q${x - 40} ${y - 20} ${x - 16} ${y - 90}Z" fill="url(#shade)"/>
    <path d="M${x - 6} ${y + 66} l-22 34 l18 -6 l10 14 l6 -16 l18 2Z" fill="#e2482f"/>
  </g>`;
}

ilus['nuggets'] = svg([[170, 250], [250, 222], [330, 252], [410, 226], [210, 300], [300, 306], [390, 296]].map(([x, y], i) => nugget(x, y, i)).join(''));
function nugget(x, y, i) {
  const pts = [...Array(9)].map((_, k) => { const a = (k / 9) * Math.PI * 2; const rr = 40 + rnd() * 12; return [x + Math.cos(a) * rr * 1.15, y + Math.sin(a) * rr * .7]; });
  const d = `M${pts.map(([a, b]) => `${r2(a)} ${r2(b)}`).join(' L')}Z`;
  return `<g filter="url(#shadow)"><path d="${d}" fill="url(#p-tempura)" stroke="${C.tempura}" stroke-width="14" stroke-linejoin="round"/><path d="${d}" fill="url(#shade)" opacity=".8"/></g>`;
}

ilus['bolitas-arroz'] = svg([[180, 262], [300, 240], [420, 262], [240, 312], [360, 312]].map(([x, y], i) => ball(x, y, i === 1)).join(''));
function ball(x, y, cut) {
  return `<g filter="url(#shadow)">
    <circle cx="${x}" cy="${y}" r="46" fill="url(#p-tempura)"/>
    ${cut ? `<ellipse cx="${x}" cy="${y - 6}" rx="34" ry="26" fill="url(#p-chive)"/><ellipse cx="${x}" cy="${y - 4}" rx="16" ry="11" fill="${C.cheese}"/><ellipse cx="${x - 2}" cy="${y - 6}" rx="9" ry="6" fill="${C.chicken}"/>` : ''}
    <circle cx="${x}" cy="${y}" r="46" fill="url(#shade)"/>
  </g>`;
}

ilus['salsa-acevichada'] = svg(`
  <g filter="url(#shadow)">
    <path d="M220 220 L230 330 Q300 360 370 330 L380 220Z" fill="#2c2c31"/>
    <ellipse cx="300" cy="220" rx="80" ry="26" fill="#3a3a40"/>
    <ellipse cx="300" cy="222" rx="70" ry="21" fill="${C.sauce}"/>
    <ellipse cx="282" cy="216" rx="28" ry="7" fill="${C.sauceHi}" opacity=".7"/>
    <path d="M220 220 L230 330 Q300 360 370 330 L380 220Z" fill="url(#sideShade)"/>
  </g>`);

ilus['envolturas'] = svg(piece(180, 240, 58, 'avocado', 'pollo') + piece(300, 240, 58, 'cheese', 'camaron') + piece(420, 240, 58, 'salmon', 'kanikama'));

ilus['agregados-handroll'] = svg(`
  ${avocadoFan(210, 250)}
  <g filter="url(#shadow)">${[...Array(7)].map((_, i) => `<path d="M${330 + i * 10} 220 q30 20 0 60" stroke="${C.onion}" stroke-width="6" fill="none" opacity=".9"/>`).join('')}</g>
  <g filter="url(#shadow)">${[...Array(5)].map((_, i) => `<rect x="${380 + i * 6}" y="${210 + i * 14}" width="90" height="10" rx="5" fill="#d8312a" transform="rotate(${-10 + i * 4} 420 250)"/>`).join('')}</g>`);

// Bebestibles sin foto: iconografía simple sobre el mismo fondo.
ilus['te'] = svg(cup('#a35a2a', true), { plate: 'none' });
ilus['cafe'] = svg(cup('#5a3a22', false), { plate: 'none' });
ilus['express'] = svg(espresso(), { plate: 'none' });
ilus['agua'] = svg(bottle('#bfe3f2', '#2a7fb0', 'AGUA'), { plate: 'none' });
ilus['jugo'] = svg(bottle('#f4a23a', '#e4252b', 'JUGO'), { plate: 'none' });

function cup(liquid, teabag) {
  return `<g filter="url(#shadow)">
    <ellipse cx="300" cy="360" rx="150" ry="34" fill="#e9e5df"/><ellipse cx="300" cy="354" rx="120" ry="24" fill="#d8d2c8"/>
    <path d="M200 190 L215 330 Q300 370 385 330 L400 190Z" fill="#f4f1ec"/>
    <path d="M400 220 q60 0 54 50 q-6 46 -64 40" stroke="#f4f1ec" stroke-width="18" fill="none"/>
    <ellipse cx="300" cy="190" rx="100" ry="26" fill="#ddd7cd"/><ellipse cx="300" cy="194" rx="88" ry="20" fill="${liquid}"/>
    ${teabag ? '<path d="M330 190 Q350 120 372 110" stroke="#ddd" stroke-width="2" fill="none"/><rect x="360" y="96" width="34" height="26" rx="3" fill="#e4252b"/>' : '<ellipse cx="290" cy="192" rx="40" ry="8" fill="#c8a17a" opacity=".7"/>'}
    <path d="M200 190 L215 330 Q300 370 385 330 L400 190Z" fill="url(#sideShade)"/>
  </g>
  <g stroke="#fff" stroke-width="5" fill="none" opacity=".25" stroke-linecap="round"><path d="M270 150 q-14 -24 0 -46 q14 -22 0 -44"/><path d="M320 150 q-14 -24 0 -46 q14 -22 0 -44"/></g>`;
}
function espresso() {
  return `<g filter="url(#shadow)">
    <ellipse cx="300" cy="350" rx="120" ry="28" fill="#e9e5df"/>
    <path d="M235 240 L245 330 Q300 356 355 330 L365 240Z" fill="#f4f1ec"/>
    <path d="M365 262 q40 0 36 34 q-4 30 -42 26" stroke="#f4f1ec" stroke-width="14" fill="none"/>
    <ellipse cx="300" cy="240" rx="65" ry="17" fill="#ddd7cd"/><ellipse cx="300" cy="243" rx="56" ry="13" fill="#7a4a26"/>
    <ellipse cx="294" cy="241" rx="26" ry="5" fill="#c8915e" opacity=".8"/>
    <path d="M235 240 L245 330 Q300 356 355 330 L365 240Z" fill="url(#sideShade)"/>
  </g>`;
}
function bottle(liquid, label, text) {
  return `<g filter="url(#shadow)">
    <rect x="270" y="60" width="60" height="30" rx="6" fill="${label}"/>
    <path d="M276 90 L276 130 Q230 160 230 210 L230 370 Q230 392 252 392 L348 392 Q370 392 370 370 L370 210 Q370 160 324 130 L324 90Z" fill="${liquid}" opacity=".92"/>
    <rect x="230" y="236" width="140" height="80" fill="${label}"/>
    <text x="300" y="288" font-family="Arial Black, Arial, sans-serif" font-size="30" font-weight="900" fill="#fff" text-anchor="middle" letter-spacing="2">${text}</text>
    <path d="M250 170 Q246 260 252 360" stroke="#fff" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/>
    <path d="M276 90 L276 130 Q230 160 230 210 L230 370 Q230 392 252 392 L348 392 Q370 392 370 370 L370 210 Q370 160 324 130 L324 90Z" fill="url(#sideShade)" opacity=".7"/>
  </g>`;
}

for (const [name, content] of Object.entries(ilus)) {
  await fs.writeFile(path.join(OUT, `${name}.svg`), content.replace(/\n\s+/g, '\n'));
}
console.log('ilustraciones:', Object.keys(ilus).length);
