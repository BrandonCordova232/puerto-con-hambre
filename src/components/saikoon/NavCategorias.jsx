import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export function NavCategorias({ categorias }) {
  const [activa, setActiva] = useState(categorias[0].id);
  const barra = useRef(null);
  const clic = useRef(false);

  // Resalta la categoría que se está viendo.
  useEffect(() => {
    const obs = new IntersectionObserver((entradas) => {
      if (clic.current) return;
      const visibles = entradas.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visibles[0]) setActiva(visibles[0].target.id.replace('cat-', ''));
    }, { rootMargin: '-140px 0px -55% 0px' });
    categorias.forEach((c) => { const el = document.getElementById(`cat-${c.id}`); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [categorias]);

  // Mantiene visible el botón activo dentro de la barra.
  useEffect(() => {
    const b = barra.current?.querySelector(`[data-cat="${activa}"]`);
    if (b && barra.current) {
      const r = b.offsetLeft - barra.current.clientWidth / 2 + b.clientWidth / 2;
      barra.current.scrollTo({ left: r, behavior: 'smooth' });
    }
  }, [activa]);

  const ir = (id) => {
    setActiva(id);
    clic.current = true;
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => { clic.current = false; }, 900);
  };

  return (
    <nav className="sk-nav" aria-label="Categorías de la carta">
      <div className="sk-nav__in sk-contenedor" ref={barra}>
        {categorias.map((c) => (
          <button key={c.id} type="button" data-cat={c.id} className={`sk-nav__btn ${activa === c.id ? 'sk-nav__btn--on' : ''}`} onClick={() => ir(c.id)} aria-current={activa === c.id ? 'true' : undefined}>
            {activa === c.id && <motion.span layoutId="nav-activa" className="sk-nav__fondo" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="sk-nav__txt">{c.nombre}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
