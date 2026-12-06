import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { productoPorId } from '../data/saikoon.js';
import { detalleSeleccion, precioUnitario } from '../lib/precio.js';
import { diaChile } from '../lib/dias.js';

const CLAVE = 'pch.carrito.saikoon.v1';
const Ctx = createContext(null);

const claveLinea = (productoId, seleccion, nota) => `${productoId}|${JSON.stringify(seleccion)}|${nota ?? ''}`;

function reducer(estado, accion) {
  switch (accion.tipo) {
    case 'agregar': {
      const { linea } = accion;
      const existente = estado.find((l) => l.clave === linea.clave);
      if (existente) return estado.map((l) => (l.clave === linea.clave ? { ...l, cantidad: l.cantidad + linea.cantidad } : l));
      return [...estado, linea];
    }
    case 'cantidad':
      return estado
        .map((l) => (l.clave === accion.clave ? { ...l, cantidad: Math.max(0, accion.cantidad) } : l))
        .filter((l) => l.cantidad > 0);
    case 'quitar':
      return estado.filter((l) => l.clave !== accion.clave);
    case 'vaciar':
      return [];
    default:
      return estado;
  }
}

function cargar() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    const hoy = diaChile();
    // Descarta productos que ya no existen y promos de otro día.
    return guardado.filter((l) => {
      const prod = productoPorId[l.productoId];
      return prod && (!prod.esPromo || prod.dia === hoy);
    });
  } catch {
    return [];
  }
}

export function CarritoProvider({ children }) {
  const [lineas, dispatch] = useReducer(reducer, undefined, cargar);
  const [pulso, setPulso] = useState(0); // cambia en cada "agregar", para animar el ícono del carrito
  const vuelo = useRef(null); // callback de la animación "vuela al carrito"

  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(lineas));
  }, [lineas]);

  const agregar = useCallback((productoId, seleccion, cantidad = 1, nota = '', origen = null) => {
    const prod = productoPorId[productoId];
    const linea = {
      clave: claveLinea(productoId, seleccion, nota),
      productoId, seleccion, cantidad, nota,
    };
    dispatch({ tipo: 'agregar', linea });
    setPulso((n) => n + 1);
    if (origen && vuelo.current) vuelo.current(origen, prod.img);
  }, []);

  const valor = useMemo(() => {
    const items = lineas.map((l) => {
      const prod = productoPorId[l.productoId];
      return {
        ...l,
        nombre: prod.nombre,
        img: prod.img,
        esPromo: !!prod.esPromo,
        precioUnitario: precioUnitario(prod, l.seleccion),
        detalle: detalleSeleccion(prod, l.seleccion),
      };
    });
    const unidades = items.reduce((a, it) => a + it.cantidad, 0);
    const total = items.reduce((a, it) => a + (it.precioUnitario ?? 0) * it.cantidad, 0);
    const porConfirmar = items.some((it) => it.precioUnitario == null);
    return {
      items, unidades, total, porConfirmar, pulso, vuelo,
      agregar,
      cambiarCantidad: (clave, cantidad) => dispatch({ tipo: 'cantidad', clave, cantidad }),
      quitar: (clave) => dispatch({ tipo: 'quitar', clave }),
      vaciar: () => dispatch({ tipo: 'vaciar' }),
    };
  }, [lineas, pulso, agregar]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export const useCarrito = () => useContext(Ctx);
