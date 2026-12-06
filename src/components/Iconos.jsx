// Íconos de línea propios (24×24), heredan el color del texto.
const base = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

const I = (d) => function Icono({ size = 22, ...props }) {
  return <svg {...base} width={size} height={size} {...props}>{d}</svg>;
};

export const IcoBuscar = I(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>);
export const IcoMas = I(<path d="M12 5v14M5 12h14" />);
export const IcoMenos = I(<path d="M5 12h14" />);
export const IcoCerrar = I(<path d="M6 6l12 12M18 6 6 18" />);
export const IcoAtras = I(<path d="M15 5l-7 7 7 7" />);
export const IcoFlecha = I(<path d="M5 12h14M13 6l6 6-6 6" />);
export const IcoMira = I(<><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>);
export const IcoCubo = I(<><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" /><path d="M4 7.5 12 12l8-4.5M12 12v9" /></>);
export const IcoMapa = I(<><path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.5L9 4Z" /><path d="M9 4v13M15 6.5v13" /></>);
export const IcoBolsa = I(<><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>);
export const IcoMoto = I(<><circle cx="6" cy="17" r="3" /><circle cx="18" cy="17" r="3" /><path d="M9 17h6l-3-7H8M14 6h3l3 8" /></>);
export const IcoTienda = I(<><path d="M4 9 5.5 4h13L20 9" /><path d="M4 9h16v2a3 3 0 0 1-5.3 2 3 3 0 0 1-5.4 0A3 3 0 0 1 4 11V9ZM5 13v7h14v-7" /><path d="M10 20v-4h4v4" /></>);
export const IcoReloj = I(<><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>);
export const IcoPin = I(<><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>);
export const IcoChequeo = I(<path d="m5 12.5 4.5 4.5L19 7.5" />);
export const IcoBasura = I(<><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></>);
export const IcoInfo = I(<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>);
export const IcoSol = I(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>);
export const IcoLuna = I(<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />);
export const IcoAtardecer = I(<><path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 5v3M4.6 10.6l1.6 1.2M19.4 10.6l-1.6 1.2M7 21h10" /></>);
export const IcoUbicacion = I(<path d="M3.5 10.8 20.5 3.5 13.2 20.5l-2-7.7-7.7-2Z" />);
export const IcoTelefono = I(<path d="M5 3.5h3.5l2 5L8 10a11.5 11.5 0 0 0 6 6l1.5-2.5 5 2V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />);
export const IcoCompartir = I(<><path d="M12 15V3M8 7l4-4 4 4" /><path d="M6 11H5v9h14v-9h-1" /></>);
export const IcoRuta = I(<><path d="M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z" /><path d="M9 14.5V12a1.5 1.5 0 0 1 1.5-1.5H15M13 8.5l2 2-2 2" /></>);
export const IcoArbol = I(<><path d="M12 21v-5" /><path d="M12 3a5 5 0 0 0-4.9 4A4.5 4.5 0 0 0 7.5 16h9a4.5 4.5 0 0 0 .4-9A5 5 0 0 0 12 3Z" /></>);
export const IcoOla = I(<path d="M2 10c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />);
export const IcoAncla = I(<><circle cx="12" cy="5" r="2" /><path d="M12 7v14M8 10h8M4 13a8 8 0 0 0 16 0" /></>);
export const IcoMonte = I(<path d="m3 20 6.5-12 4 6.5L16 11l5 9H3Z" />);
export const IcoFuego = I(<path d="M12 21c3.9 0 7-2.8 7-6.6 0-4.9-4.6-6.9-5.2-11.4-2.7 2.1-4.2 5-4 7.6-1.2-.6-2-1.8-2.2-3C6 9.5 5 11.8 5 14.4 5 18.2 8.1 21 12 21Z" />);

export function IcoWhatsApp({ size = 22, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

// Íconos de rubro para los locales del mapa.
export const IcoSushi = I(<><ellipse cx="12" cy="9" rx="8" ry="4" /><path d="M4 9v6c0 2.2 3.6 4 8 4s8-1.8 8-4V9" /><ellipse cx="12" cy="9" rx="3" ry="1.4" /></>);
export const IcoPescado = I(<><path d="M3 12c3-5 9-6 13-3l5-3v12l-5-3c-4 3-10 2-13-3Z" /><circle cx="8" cy="11" r=".6" fill="currentColor" /></>);
export const IcoPizza = I(<><path d="M12 3c4 0 7.4 1.4 9 3L12 21 3 6c1.6-1.6 5-3 9-3Z" /><circle cx="10" cy="9" r="1" /><circle cx="14" cy="12" r="1" /></>);
export const IcoBurger = I(<><path d="M4 11a8 6 0 0 1 16 0H4ZM3 14h18M5 17h14a2 2 0 0 1-2 3H7a2 2 0 0 1-2-3Z" /></>);
export const IcoCafe = I(<><path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z" /><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3" /></>);

export const iconoRubro = { Sushi: IcoSushi, Mariscos: IcoPescado, Pizza: IcoPizza, Hamburguesas: IcoBurger, Café: IcoCafe };
