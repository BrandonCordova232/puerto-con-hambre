// Cálculo de precios y validación de opciones de un producto.

/** Precio unitario según lo elegido. null si el producto no tiene precio (bebestibles). */
export function precioUnitario(producto, seleccion = {}) {
  if (producto.precio == null) return null;
  let total = producto.precio;
  for (const op of producto.opciones ?? []) {
    const elegido = seleccion[op.id];
    if (op.tipo === 'uno' && elegido) total += op.valores.find((v) => v.id === elegido)?.precio ?? 0;
    if ((op.tipo === 'varios' || op.tipo === 'extras') && Array.isArray(elegido)) {
      for (const id of elegido) total += op.valores.find((v) => v.id === id)?.precio ?? 0;
    }
  }
  return total;
}

/** Precio que se muestra en la tarjeta: "desde" cuando depende de una opción obligatoria. */
export function precioDesde(producto) {
  if (producto.precio == null) return { valor: null, desde: false };
  let base = producto.precio;
  let desde = false;
  for (const op of producto.opciones ?? []) {
    if (op.tipo === 'uno' && op.requerido) {
      const precios = op.valores.map((v) => v.precio ?? 0);
      const min = Math.min(...precios);
      base += min;
      if (Math.max(...precios) !== min) desde = true;
    }
  }
  return { valor: base, desde };
}

/** Selección inicial: primera opción en las de tipo "uno", vacío en el resto. */
export function seleccionInicial(producto) {
  const s = {};
  for (const op of producto.opciones ?? []) {
    if (op.tipo === 'uno') s[op.id] = null;
    if (op.tipo === 'varios' || op.tipo === 'extras') s[op.id] = [];
    if (op.tipo === 'reparto') s[op.id] = Object.fromEntries(op.valores.map((v) => [v.id, 0]));
  }
  return s;
}

/** Lista de problemas que impiden agregar al carrito (vacía si está todo bien). */
export function faltantes(producto, seleccion) {
  const out = [];
  for (const op of producto.opciones ?? []) {
    const v = seleccion[op.id];
    if (op.tipo === 'uno' && op.requerido && !v) out.push({ id: op.id, texto: `Elige ${op.titulo.toLowerCase()}` });
    if (op.tipo === 'varios' && (v?.length ?? 0) < (op.min ?? 0)) out.push({ id: op.id, texto: `Elige ${op.min} ${op.titulo.toLowerCase()}` });
    if (op.tipo === 'reparto') {
      const suma = Object.values(v ?? {}).reduce((a, b) => a + b, 0);
      if (suma !== op.total) out.push({ id: op.id, texto: `Te faltan ${op.total - suma} por elegir` });
    }
  }
  return out;
}

/** Texto legible de lo elegido, para el carrito y el mensaje de WhatsApp. */
export function detalleSeleccion(producto, seleccion = {}) {
  const lineas = [];
  for (const op of producto.opciones ?? []) {
    const v = seleccion[op.id];
    const nombre = (id) => op.valores.find((x) => x.id === id)?.nombre ?? id;
    if (op.tipo === 'uno' && v) lineas.push({ etiqueta: op.titulo, texto: nombre(v) });
    if (op.tipo === 'varios' && v?.length) lineas.push({ etiqueta: op.titulo, texto: v.map(nombre).join(', ') });
    if (op.tipo === 'extras' && v?.length) {
      for (const id of v) {
        const val = op.valores.find((x) => x.id === id);
        lineas.push({ etiqueta: 'Extra', texto: val.nombre, precio: val.precio });
      }
    }
    if (op.tipo === 'reparto' && v) {
      const partes = Object.entries(v).filter(([, n]) => n > 0).map(([id, n]) => `${n} ${nombre(id).toLowerCase()}`);
      if (partes.length) lineas.push({ etiqueta: 'Handrolls', texto: partes.join(', ') });
    }
  }
  return lineas;
}
