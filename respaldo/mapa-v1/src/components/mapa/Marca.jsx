// Marca de Puerto con Hambre: un ancla cuyo vástago termina en tenedor.
export function Simbolo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="simbolo">
      <circle cx="32" cy="32" r="32" fill="#FF6A3D" />
      <g fill="none" stroke="#081320" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 12v9a8 8 0 0 0 16 0v-9M32 12v40M17 38c1.5 9 8 14 15 14s13.5-5 15-14" />
      </g>
      <path d="M13 41l4-8 6 6zM51 41l-4-8-6 6z" fill="#081320" />
    </svg>
  );
}

export function Marca({ grande = false }) {
  return (
    <span className={`marca ${grande ? 'marca--grande' : ''}`}>
      <Simbolo size={grande ? 72 : 38} />
      <span className="marca__txt">
        Puerto <em>con</em> Hambre
      </span>
    </span>
  );
}
