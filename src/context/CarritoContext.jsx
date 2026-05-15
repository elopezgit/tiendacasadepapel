import { createContext, useContext, useState, useEffect } from 'react';

const CarritoContext = createContext();

export const useCarrito = () => useContext(CarritoContext);

export const CarritoProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem('cdp_carrito');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [carritoAbierto, setCarritoAbierto] = useState(false);

  useEffect(() => {
    localStorage.setItem('cdp_carrito', JSON.stringify(items));
  }, [items]);

  const agregarProducto = (producto) => {
    setItems((prev) => {
      const existe = prev.find((i) => i.id_producto === producto.id_producto);
      if (existe) {
        return prev.map((i) =>
          i.id_producto === producto.id_producto
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const quitarProducto = (id) => {
    setItems((prev) => prev.filter((i) => i.id_producto !== id));
  };

  const modificarCantidad = (id, cantidad) => {
    if (cantidad <= 0) {
      quitarProducto(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.id_producto === id ? { ...i, cantidad } : i
      )
    );
  };

  const vaciarCarrito = () => {
    setItems([]);
    localStorage.removeItem('cdp_carrito');
  };

  const totalItems = items.reduce((acc, i) => acc + i.cantidad, 0);
  const subtotal = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
  const total = subtotal;

  return (
    <CarritoContext.Provider
      value={{
        items,
        agregarProducto,
        quitarProducto,
        modificarCantidad,
        vaciarCarrito,
        totalItems,
        subtotal,
        total,
        carritoAbierto,
        setCarritoAbierto,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};
