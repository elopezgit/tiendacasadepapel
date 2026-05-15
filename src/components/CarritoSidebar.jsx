import { X, Plus, Minus, Trash2, ShoppingBag, Zap } from 'lucide-react';
import { useCarrito } from '../context/CarritoContext';

const DEFAULT_IMG = 'https://placehold.co/56x56/fff5f5/e30000?text=📦';

export default function CarritoSidebar({ onCheckout }) {
  const { items, modificarCantidad, quitarProducto, vaciarCarrito,
    totalItems, subtotal, carritoAbierto, setCarritoAbierto } = useCarrito();

  const formatPrecio = (n) => `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;

  return (
    <>
      {carritoAbierto && (
        <div onClick={() => setCarritoAbierto(false)} style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(3px)',
          animation: 'fade-in 0.2s ease',
        }}/>
      )}

      <aside style={{
        position: 'fixed', top: 0, right: carritoAbierto ? 0 : '-420px',
        width: '100%', maxWidth: 400, height: '100vh',
        background: '#ffffff',
        borderLeft: '1px solid rgba(0,0,0,0.08)',
        boxShadow: carritoAbierto ? '-4px 0 30px rgba(0,0,0,0.12)' : 'none',
        zIndex: 1000, transition: 'right 0.35s var(--ease-smooth)',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Header rojo */}
        <div style={{
          padding: '1rem 1.25rem',
          background: 'var(--grad-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 2px 10px rgba(227,0,0,0.2)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShoppingBag size={19} color="#fff" />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.95rem', color: '#fff' }}>Mi Carrito</span>
            {totalItems > 0 && (
              <span style={{ background: 'rgba(255,255,255,0.25)', borderRadius: 'var(--r-full)', padding: '0.1rem 0.55rem', fontSize: '0.78rem', fontWeight: 700, color: '#fff' }}>
                {totalItems}
              </span>
            )}
          </div>
          <button onClick={() => setCarritoAbierto(false)} style={{ color: 'rgba(255,255,255,0.85)', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 'var(--r-sm)', padding: '0.3rem', cursor: 'pointer', display: 'flex' }}>
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0.875rem', background: '#fafafa' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#bbb' }}>
              <div style={{ fontSize: '3rem', marginBottom: '0.75rem', opacity: 0.5 }}>🛒</div>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#666', fontSize: '1rem' }}>Carrito vacío</p>
              <p style={{ fontSize: '0.83rem', marginTop: '0.35rem', color: '#aaa' }}>Agregá productos para comenzar</p>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div key={item.id_producto} style={{
                  display: 'flex', gap: '0.65rem', padding: '0.75rem',
                  marginBottom: '0.5rem',
                  background: '#fff',
                  border: '1px solid rgba(0,0,0,0.07)',
                  borderRadius: 'var(--r-md)',
                  alignItems: 'center',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                }}>
                  <img
                    src={item.foto_url || DEFAULT_IMG}
                    alt={item.titulo}
                    onError={(e) => { e.target.src = DEFAULT_IMG; }}
                    style={{ width: 50, height: 50, borderRadius: 10, objectFit: 'cover', flexShrink: 0, border: '1px solid rgba(0,0,0,0.07)' }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 600, fontSize: '0.83rem', color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.titulo}
                    </p>
                    <p style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--red)', fontFamily: 'var(--font-display)' }}>
                      {formatPrecio(item.precio)}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.35rem' }}>
                      <button onClick={() => modificarCantidad(item.id_producto, item.cantidad - 1)}
                        style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid rgba(0,0,0,0.12)', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Minus size={11} color="#666" />
                      </button>
                      <span style={{ fontWeight: 800, minWidth: '1.4rem', textAlign: 'center', fontSize: '0.88rem', color: '#1a1a1a' }}>{item.cantidad}</span>
                      <button onClick={() => modificarCantidad(item.id_producto, item.cantidad + 1)}
                        style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid rgba(0,0,0,0.12)', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Plus size={11} color="#666" />
                      </button>
                      <span style={{ marginLeft: 'auto', color: '#888', fontSize: '0.8rem' }}>
                        {formatPrecio(item.precio * item.cantidad)}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => quitarProducto(item.id_producto)}
                    style={{ color: '#e30000', flexShrink: 0, padding: '0.3rem', background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
              <button onClick={vaciarCarrito}
                style={{ marginTop: '0.4rem', color: '#e30000', fontSize: '0.77rem', width: '100%', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' }}>
                <Trash2 size={13} /> Vaciar carrito
              </button>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{
            padding: '1rem 1.25rem',
            borderTop: '1px solid rgba(0,0,0,0.08)',
            background: '#fff',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.85rem', color: '#888' }}>
              <span>Subtotal</span><span>{formatPrecio(subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 800 }}>
              <span style={{ fontSize: '1rem', color: '#1a1a1a' }}>Total</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--red)' }}>{formatPrecio(subtotal)}</span>
            </div>
            <button className="btn btn-primary btn-block btn-lg" onClick={onCheckout}
              style={{ borderRadius: 'var(--r-md)', fontSize: '0.9rem', gap: '0.5rem' }}>
              <Zap size={17} /> Finalizar pedido
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
