import { useState } from 'react';
import { Plus, Minus, ShoppingCart, Star } from 'lucide-react';
import { useCarrito } from '../context/CarritoContext';

const DEFAULT_IMG = 'https://placehold.co/400x260/fff5f5/e30000?text=Sin+foto';

export default function ProductoCard({ producto, index = 0 }) {
  const { agregarProducto, modificarCantidad, quitarProducto, items } = useCarrito();
  const [imgError, setImgError] = useState(false);
  
  const enCarrito = items.find((i) => i.id_producto === producto.id_producto);
  const cantidad = enCarrito ? enCarrito.cantidad : 0;

  const handleSumar = (e) => {
    e.stopPropagation();
    if (cantidad === 0) {
      agregarProducto(producto);
    } else {
      modificarCantidad(producto.id_producto, cantidad + 1);
    }
  };

  const handleRestar = (e) => {
    e.stopPropagation();
    if (cantidad === 1) {
      quitarProducto(producto.id_producto);
    } else {
      modificarCantidad(producto.id_producto, cantidad - 1);
    }
  };

  const formatPrecio = (n) =>
    `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 0 })}`;

  const delay = `${(index % 8) * 0.05}s`;

  return (
    <div
      className="card card-enter"
      style={{
        animationDelay: delay,
        display: 'flex', flexDirection: 'column',
        background: '#fff',
        height: '100%',
        minHeight: '380px'
      }}
    >
      {/* Imagen */}
      <div style={{
        position: 'relative', paddingTop: '75%',
        overflow: 'hidden',
        borderRadius: 'var(--r-lg) var(--r-lg) 0 0',
        background: '#f9f5f5',
      }}>
        <img
          src={(!imgError && producto.foto_url) ? producto.foto_url : DEFAULT_IMG}
          alt={producto.titulo}
          onError={() => setImgError(true)}
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s var(--ease-smooth)',
          }}
        />
        
        {/* Badges */}
        <div style={{ position: 'absolute', top: 8, left: 8, display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
          {producto.destacado && (
            <span className="badge badge-new" style={{ fontSize: '0.6rem', padding: '2px 6px' }}>
              <Star size={8} fill="currentColor" /> DESTACADO
            </span>
          )}
        </div>

        {cantidad > 0 && (
          <div style={{
            position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(1px)', pointerEvents: 'none'
          }} />
        )}
      </div>

      {/* Cuerpo */}
      <div className="card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '12px' }}>
        <p style={{ fontSize: '0.65rem', color: 'var(--red)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
          {producto.categorias?.nombre}
        </p>

        <h3 style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: '0.88rem', lineHeight: 1.2, color: '#1a1a1a',
          marginBottom: '6px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          minHeight: '2.4em'
        }}>
          {producto.titulo}
        </h3>

        <p style={{
          fontSize: '0.75rem', color: '#888', lineHeight: 1.3,
          marginBottom: '12px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          minHeight: '2.6em'
        }}>
          {producto.descripcion || 'Sin descripción disponible.'}
        </p>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
             <span style={{ fontSize: '0.65rem', color: '#bbb' }}>Precio</span>
             <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 800, color: 'var(--red)' }}>
               {formatPrecio(producto.precio)}
             </span>
          </div>

          {producto.stock === 0 ? (
            <div style={{ textAlign: 'center', padding: '8px', background: '#f5f5f5', borderRadius: '8px', color: '#aaa', fontSize: '0.75rem', fontWeight: 700 }}>
              AGOTADO
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
              {cantidad === 0 ? (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={handleSumar}
                  style={{ width: '100%', borderRadius: '10px', height: '36px', gap: '8px' }}
                >
                  <Plus size={16} /> Agregar
                </button>
              ) : (
                <div style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                  width: '100%', background: 'var(--red-pale)', borderRadius: '10px', 
                  padding: '2px', border: '1px solid var(--red-glow)'
                }}>
                  <button 
                    onClick={handleRestar}
                    style={{ 
                      width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: '#fff', color: 'var(--red)', borderRadius: '8px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}
                  >
                    <Minus size={16} strokeWidth={3} />
                  </button>
                  
                  <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--red)' }}>{cantidad}</span>
                  
                  <button 
                    onClick={handleSumar}
                    style={{ 
                      width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'var(--red)', color: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(227,0,0,0.3)'
                    }}
                  >
                    <Plus size={16} strokeWidth={3} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
