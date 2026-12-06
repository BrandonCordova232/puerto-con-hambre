import { useEffect, useState } from 'react';
import { locales } from '../../data/locales.js';
import { local } from '../../data/saikoon.js';
import { ahoraChile } from '../../lib/dias.js';
import { estadoHorario } from '../../lib/horario.js';

const ficha = locales.find((l) => l.id === 'saikoon');
const leerEstado = () => estadoHorario(ficha.horario, ahoraChile());

/** Primera pantalla: qué es la página, dónde está el local y si está abierto ahora. */
export function Portada() {
  const [estado, setEstado] = useState(leerEstado);

  useEffect(() => {
    const t = setInterval(() => setEstado(leerEstado()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="sk-portada" aria-labelledby="sk-h1">
      <div className="sk-contenedor sk-portada__in">
        <div className="sk-portada__txt">
          <h1 id="sk-h1" className="sk-portada__h1">Carta de Saikoon Sushi</h1>
          <p className="sk-portada__bajada">
            Arma tu pedido y envíalo por WhatsApp. Delivery o retiro en {local.direccion.replace(', San Antonio', '')}.
          </p>
          {estado && <p className={`sk-estado sk-estado--${estado.estado}`}><i aria-hidden="true" />{estado.texto}</p>}
        </div>
        <img className="sk-portada__foto" src="img/saikoon/rolls.webp" alt="Rolls de Saikoon Sushi" width="1200" height="600" />
      </div>
      <svg className="sk-portada__ola" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 34 C 380 92 820 -6 1440 30 L1440 80 L0 80Z" fill="#fff" />
        <path d="M0 50 C 400 104 840 10 1440 46 L1440 80 L0 80Z" fill="#111113" />
        <path d="M0 58 C 410 110 850 20 1440 56 L1440 80 L0 80Z" fill="var(--papel)" />
      </svg>
    </section>
  );
}
