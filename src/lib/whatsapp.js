import { precio } from './formato.js';
import { DIAS } from './dias.js';

/** Arma el mensaje del pedido tal como le llega al local por WhatsApp. */
export function mensajePedido({ local, items, datos, dia }) {
  const L = [];
  L.push(`🍣 *Nuevo pedido · ${local.nombre}*`);
  L.push('_Enviado desde Puerto con Hambre_');
  L.push('');
  L.push('*PEDIDO*');
  for (const it of items) {
    const sub = it.precioUnitario == null ? 'precio a confirmar' : precio(it.precioUnitario * it.cantidad);
    L.push(`▪️ ${it.cantidad} × ${it.nombre} — ${sub}`);
    for (const d of it.detalle) {
      const extra = d.precio ? ` (+${precio(d.precio)})` : '';
      L.push(`    · ${d.etiqueta}: ${d.texto}${extra}`);
    }
    if (it.nota) L.push(`    · Nota: ${it.nota}`);
  }
  L.push('');
  const total = items.reduce((a, it) => a + (it.precioUnitario ?? 0) * it.cantidad, 0);
  const porConfirmar = items.some((it) => it.precioUnitario == null);
  L.push(`*Total productos: ${precio(total)}*`);
  if (porConfirmar) L.push('_Bebestibles: precio a confirmar por el local._');
  if (datos.entrega === 'delivery') L.push('_Costo de despacho: según la dirección, por confirmar._');
  L.push('');
  L.push('*DATOS*');
  L.push(`👤 ${datos.nombre}`);
  if (datos.entrega === 'delivery') {
    L.push(`🛵 Delivery: ${datos.direccion}`);
    if (datos.referencia) L.push(`    Referencia: ${datos.referencia}`);
  } else {
    L.push('🏠 Retiro en el local');
  }
  L.push(`🕒 ${datos.horario === 'ahora' ? 'Lo antes posible' : `Para las ${datos.hora}`}`);
  L.push(`💳 Pago: ${datos.pago}`);
  if (datos.palitos > 0) L.push(`🥢 Palitos: ${datos.palitos}`);
  if (datos.notas) L.push(`📝 ${datos.notas}`);
  if (items.some((it) => it.esPromo)) {
    L.push('');
    L.push(`_Incluye promo del ${DIAS[dia].toLowerCase()}._`);
  }
  return L.join('\n');
}

export const enlaceWhatsApp = (numero, texto) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
