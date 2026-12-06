import { IcoWhatsApp, IcoMapa, IcoPin } from '../Iconos.jsx';
import { Simbolo } from '../mapa/Marca.jsx';

export function Pie({ local }) {
  return (
    <footer className="sk-pie">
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
          <p className="sk-pie__nota">{local.notaPromos}</p>
        </div>
        <a className="sk-pie__pch" href="#/">
          <Simbolo size={30} />
          <span>Ver más locales en <strong>Puerto con Hambre</strong></span>
          <IcoMapa size={18} />
        </a>
      </div>
      <p className="sk-contenedor sk-pie__creditos">Fotos: Saikoon Sushi. Ilustraciones referenciales hasta contar con fotos de cada producto.</p>
    </footer>
  );
}
