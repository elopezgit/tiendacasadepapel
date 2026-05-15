import { ShoppingCart, Zap } from 'lucide-react';
import { useCarrito } from '../context/CarritoContext';

export default function MobileCartBar({ onCheckout }) {
  const { items, subtotal, setCarritoAbierto } = useCarrito();
  const total = items.reduce((a, i) => a + i.cantidad, 0);
  const fmt = (n) => `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 0 })}`;

  if (total === 0) return null;

  return (
    <>
      <style>{`
        @keyframes bar-slide-up {
          from { transform:translateY(100%); opacity:0; }
          to   { transform:translateY(0); opacity:1; }
        }
        
        .mobile-cart-container {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 1001; /* Por encima de casi todo */
          background: #fff;
          border-top: 1px solid rgba(0,0,0,0.09);
          padding: 12px 16px env(safe-area-inset-bottom, 12px);
          box-shadow: 0 -8px 24px rgba(0,0,0,0.12);
          display: none;
          gap: 12px;
          align-items: center;
          animation: bar-slide-up 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @media (max-width: 640px) {
          .mobile-cart-container {
            display: flex !important;
          }
        }
      `}</style>
      
      <div className="mobile-cart-container">
        {/* Ver carrito */}
        <button
          onClick={() => setCarritoAbierto(true)}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: '#f8f9fa', border: '1.5px solid rgba(0,0,0,0.06)',
            borderRadius: '12px', width: '48px', height: '48px', cursor: 'pointer',
            flexShrink: 0, position: 'relative',
          }}
        >
          <ShoppingCart size={22} color="#1a1a1a" />
          <span style={{
            position: 'absolute', top: -4, right: -4,
            background: 'var(--red)', color: '#fff',
            borderRadius: '50%', fontSize: '0.7rem', fontWeight: 900,
            width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(227,0,0,0.3)',
            border: '2px solid #fff'
          }}>{total}</span>
        </button>

        {/* Botón Finalizar */}
        <button
          onClick={onCheckout}
          style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'var(--grad-primary)',
            color: '#fff', borderRadius: '12px', height: '48px', padding: '0 16px',
            border: 'none', cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(227,0,0,0.3)',
            transition: 'transform 0.2s active'
          }}
          onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
          onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={16} fill="currentColor" />
            <span style={{ fontWeight: 800, fontSize: '0.9rem', letterSpacing: '0.02em' }}>
              FINALIZAR PEDIDO
            </span>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem' }}>
            {fmt(subtotal)}
          </span>
        </button>
      </div>
    </>
  );
}
