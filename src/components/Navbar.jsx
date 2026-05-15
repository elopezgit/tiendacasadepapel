import { ShoppingCart, Search } from 'lucide-react';
import { useCarrito } from '../context/CarritoContext';
import { useEffect, useState } from 'react';
import { NEGOCIO } from '../utils/config';

export default function Navbar({ onBusqueda, busqueda }) {
  const { totalItems, setCarritoAbierto } = useCarrito();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 200,
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(16px)',
      borderBottom: `1px solid ${scrolled ? 'rgba(0,0,0,0.1)' : 'rgba(0,0,0,0.06)'}`,
      boxShadow: scrolled ? '0 2px 16px rgba(0,0,0,0.08)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        padding: '0.6rem 1rem',
      }}>
        {/* Logo */}
        <div style={{ flexShrink: 0, height: 46, display: 'flex', alignItems: 'center' }}>
          <img
            src={NEGOCIO.logo}
            alt="Librería Casa de Papel"
            style={{
              height: 46, width: 'auto', objectFit: 'contain',
              transition: 'transform 0.3s var(--ease-bounce)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
            onError={(e) => {
              e.target.style.display = 'none';
              const sib = e.target.nextSibling;
              if (sib) sib.style.display = 'flex';
            }}
          />
          {/* Fallback texto */}
          <div style={{ display: 'none', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#e30000,#900000)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem', boxShadow: '0 2px 10px rgba(227,0,0,0.25)' }}>📚</div>
            <div>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '0.88rem', color: '#1a1a1a', lineHeight: 1.1 }}>CASA <span style={{ color: '#e30000' }}>DE</span> PAPEL</p>
              <p style={{ fontSize: '0.55rem', color: '#999', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Librería</p>
            </div>
          </div>
        </div>

        {/* Buscador */}
        <div style={{ flex: 1, position: 'relative', maxWidth: 480, margin: '0 auto' }}>
          <Search size={14} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#bbb', pointerEvents: 'none', zIndex: 1 }}/>
          <input
            type="search"
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={(e) => onBusqueda(e.target.value)}
            style={{
              paddingLeft: '2.4rem', height: 40,
              borderRadius: 'var(--r-full)',
              fontSize: '0.85rem',
              background: '#f8f8f8',
              border: '1.5px solid rgba(0,0,0,0.1)',
              color: '#1a1a1a',
            }}
          />
        </div>

        {/* Carrito */}
        <button
          className="btn btn-primary btn-sm"
          onClick={() => setCarritoAbierto(true)}
          style={{ position: 'relative', flexShrink: 0, height: 40, padding: '0 1rem', borderRadius: 'var(--r-sm)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}
        >
          <ShoppingCart size={16} />
          <span>Carrito</span>
          {totalItems > 0 && (
            <>
              <span style={{
                position: 'absolute', top: -7, right: -7,
                background: '#fff', color: 'var(--red)',
                borderRadius: '50%', fontSize: '0.65rem', fontWeight: 900,
                minWidth: 18, height: 18,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '2px solid var(--red)',
                boxShadow: '0 1px 8px rgba(227,0,0,0.3)',
              }}>{totalItems}</span>
              <span style={{ position: 'absolute', top: -7, right: -7, width: 18, height: 18, borderRadius: '50%', border: '2px solid var(--red)', animation: 'pulse-ring 1.4s ease-out infinite' }}/>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
