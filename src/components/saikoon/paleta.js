// Tinta y colores compartidos por todas las ilustraciones de Saikoon: la paleta de sus flyers
// (rojo, negro y blanco) más rosado de sakura, madera, arroz, nori y los verdes del bambú.
import { createElement } from 'react';

export const TINTA = '#111113';
export const ROJO = '#e4252b';
export const ROJO_OSC = '#b8141b';
export const NORI = '#22302a';
export const ARROZ = '#ffffff';
export const SALMON = '#ff8a5c';
export const PALTA = '#8cc152';
export const MADERA = '#d99c5e';
export const MADERA_CLARA = '#ecbd86';
export const MADERA_OSC = '#a86c37';
export const DORADO = '#f2b84b';
export const ROSA = '#ffc9d6';
export const ROSA_OSC = '#ff6f91';
export const PIEL = '#f7d4b0';
export const TRAJE = '#2a2a33';
export const ACERO = '#e9edf2';

export const trazo = { stroke: TINTA, strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' };
export const japones = "'Hiragino Mincho ProN', 'Yu Mincho', YuMincho, 'Noto Serif JP', 'Noto Serif CJK JP', 'MS Mincho', serif";

/** <svg> decorativo: oculto para lectores de pantalla y fuera del orden del teclado. Acepta ref (React 19). */
export const Svg = ({ viewBox, className, children, ...resto }) =>
  createElement('svg', { viewBox, className, 'aria-hidden': 'true', focusable: 'false', ...resto }, children);

// Las animaciones decorativas se detienen cuando salen de la pantalla: un solo observador para todas.
let observador;
/** Ref callback estable: marca el elemento con data-dormido mientras no se ve. */
export function dormir(el) {
  if (!el || typeof IntersectionObserver === 'undefined') return undefined;
  observador ??= new IntersectionObserver((entradas) => {
    for (const e of entradas) e.target.toggleAttribute('data-dormido', !e.isIntersecting);
  }, { rootMargin: '120px 0px' });
  observador.observe(el);
  return () => observador.unobserve(el);
}
