import { IcoWhatsApp, IcoMapa, IcoPin, IcoReloj } from '../Iconos.jsx';
import { Simbolo } from '../mapa/Marca.jsx';
import { locales } from '../../data/locales.js';
import { resumenHorario } from '../../lib/horario.js';
import { Noche } from './Escena.jsx';

const ficha = locales.find((l) => l.id === 'saikoon');

export function Pie({ local }) {
  return (
    <footer className="sk-pie">
      <Noche />
      <div className="sk-contenedor sk-pie__in">
        <div className="sk-pie__marca">
          <img src={local.logo} alt="Logo de Saikoon Sushi" width="72" height="72" />
          <div>
            <p className="sk-pie__nombre">{local.nombre}</p>
            <p>Pedidos y delivery</p>
          </div>
        </div>
        <div className="sk-pie__contacto">
          <a className="sk-pie__tel" href={`https://wa.me/${local.whatsapp}`} target="_blank" rel="noopener noreferrer">
            <IcoWhatsApp size={22} /> {local.telefono}
          </a>
          <p className="sk-pie__dir"><IcoPin size={18} /> {local.direccion}</p>
          <div className="sk-pie__horario">
            <IcoReloj size={18} />
            <dl>
              {resumenHorario(ficha.horario).map((h) => (
                <div key={h.dias}><dt>{h.dias}</dt><dd>{h.horas}</dd></div>
              ))}
            </dl>
          </div>
          <p className="sk-pie__nota">{ficha.notaHorario} {local.notaPromos}</p>
        </div>
        <a className="sk-pie__pch" href="#/">
          <Simbolo size={30} />
          <span>Ver más locales en <strong>Puerto con Hambre</strong></span>
          <IcoMapa size={18} />
        </a>
      </div>
      <p className="sk-contenedor sk-pie__creditos">Fotos: Saikoon Sushi. Las imágenes de cada categoría y las ilustraciones son referenciales, hasta contar con fotos de cada producto.</p>
    </footer>
  );
}
