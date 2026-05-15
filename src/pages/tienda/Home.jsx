import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/Navbar';
import ProductoCard from '../../components/ProductoCard';
import CarritoSidebar from '../../components/CarritoSidebar';
import CheckoutModal from '../../components/CheckoutModal';
import FloatingWhatsApp from '../../components/FloatingWhatsApp';
import MobileCartBar from '../../components/MobileCartBar';
import { getCategorias } from '../../services/categoriasService';
import { getSubcategorias } from '../../services/subcategoriasService';
import { getProductos } from '../../services/productosService';
import { ChevronRight, Sparkles } from 'lucide-react';
import { NEGOCIO } from '../../utils/config';

export default function Home() {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState([]);
  const [subcategorias, setSubcategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [catActiva, setCatActiva] = useState(null);
  const [subActiva, setSubActiva] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    getCategorias().then(setCategorias).catch(() => toast.error('Error al cargar categorías'));
  }, []);

  useEffect(() => {
    if (catActiva) {
      getSubcategorias(catActiva).then(setSubcategorias).catch(console.error);
    } else { setSubcategorias([]); setSubActiva(null); }
  }, [catActiva]);

  useEffect(() => {
    setCargando(true);
    const timer = setTimeout(() => {
      getProductos({ idCategoria: catActiva, idSubcategoria: subActiva, busqueda })
        .then(setProductos)
        .catch(() => toast.error('Error al cargar productos'))
        .finally(() => setCargando(false));
    }, 280);
    return () => clearTimeout(timer);
  }, [catActiva, subActiva, busqueda]);

  const handleCat = (id) => { setCatActiva(prev => prev === id ? null : id); setSubActiva(null); };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f7f7' }}>
      <Navbar onBusqueda={setBusqueda} busqueda={busqueda} />
      <CarritoSidebar onCheckout={() => setCheckoutOpen(true)} />

      {/* ===== HERO ===== */}
      <section style={{
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(135deg, #fff 0%, #fff5f5 50%, #fff8f8 100%)',
        padding: 'clamp(2rem, 6vw, 4rem) 1.25rem',
        borderBottom: '1px solid rgba(0,0,0,0.07)',
      }}>
        {/* Grid sutil */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0, opacity: 0.6,
          backgroundImage: 'linear-gradient(rgba(227,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(227,0,0,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}/>

        {/* Orbe rojo suave derecha */}
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,0,0,0.08) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none' }}/>
        <div style={{ position: 'absolute', bottom: '-20%', left: '-5%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,0,0,0.05) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }}/>

        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.25rem' }}>

            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              background: 'rgba(227,0,0,0.07)', border: '1px solid rgba(227,0,0,0.18)',
              borderRadius: 'var(--r-full)', padding: '0.3rem 0.9rem',
              fontSize: '0.75rem', color: 'var(--red)', fontWeight: 600, letterSpacing: '0.04em',
            }}>
              <Sparkles size={11} /> Sucursal digital — Tucumán
            </div>

            {/* Logo flotante */}
            <img
              src={NEGOCIO.logo}
              alt="Librería Casa de Papel"
              style={{
                height: 'clamp(90px, 20vw, 160px)', width: 'auto', objectFit: 'contain',
                filter: 'drop-shadow(0 8px 24px rgba(227,0,0,0.2))',
                animation: 'logo-float 4s ease-in-out infinite alternate',
              }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />

            <style>{`
              @keyframes logo-float {
                from { transform:translateY(0); filter:drop-shadow(0 6px 18px rgba(227,0,0,0.18)); }
                to   { transform:translateY(-10px); filter:drop-shadow(0 16px 30px rgba(227,0,0,0.3)); }
              }
            `}</style>

            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 5vw, 3.2rem)',
              fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em',
              color: '#1a1a1a',
            }}>
              Todo para estudiar,{' '}
              <span style={{ color: 'var(--red)' }}>trabajar</span> y crear
            </h1>

            <p style={{ fontSize: 'clamp(0.88rem, 2.5vw, 1.05rem)', color: '#666', maxWidth: 440, lineHeight: 1.65 }}>
              {NEGOCIO.slogan}. Pedí online y recibí en tu domicilio.
            </p>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 'clamp(1.5rem, 5vw, 3rem)', flexWrap: 'wrap', justifyContent: 'center', paddingTop: '0.5rem' }}>
              {[
                { emoji: '🗂️', value: `${categorias.length}+`, label: 'Categorías' },
                { emoji: '📦', value: `${productos.length}+`, label: 'Productos' },
                { emoji: '🚀', label: 'Envío rápido' },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '1.4rem', lineHeight: 1 }}>{s.emoji}</p>
                  {s.value && (
                    <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', color: 'var(--red)' }}>{s.value}</p>
                  )}
                  <p style={{ fontSize: '0.72rem', color: '#999', marginTop: '0.1rem' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATÁLOGO ===== */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '1.5rem 1rem 4rem' }}>

        {/* Categorías */}
        <div style={{ marginBottom: '0.875rem' }}>
          <p style={{ fontSize: '0.66rem', color: '#bbb', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Categorías</p>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button className={`cat-pill ${!catActiva ? 'active' : ''}`} onClick={() => { setCatActiva(null); setSubActiva(null); }}>Todos</button>
            {categorias.map(cat => (
              <button key={cat.id_categoria}
                className={`cat-pill ${catActiva === cat.id_categoria ? 'active' : ''}`}
                onClick={() => handleCat(cat.id_categoria)}>
                {cat.nombre}
              </button>
            ))}
          </div>
        </div>

        {/* Subcategorías */}
        {subcategorias.length > 0 && (
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.875rem', alignItems: 'center', paddingLeft: '0.25rem' }}>
            <ChevronRight size={13} style={{ color: 'var(--red)', flexShrink: 0 }} />
            {subcategorias.map(sub => (
              <button key={sub.id_subcategoria}
                className={`cat-pill ${subActiva === sub.id_subcategoria ? 'active' : ''}`}
                onClick={() => setSubActiva(prev => prev === sub.id_subcategoria ? null : sub.id_subcategoria)}
                style={{ fontSize: '0.75rem', padding: '0.3rem 0.7rem' }}>
                {sub.nombre}
              </button>
            ))}
          </div>
        )}

        {/* Contador */}
        {!cargando && (
          <p style={{ fontSize: '0.77rem', color: '#bbb', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--red)', fontWeight: 700 }}>{productos.length}</span> productos
            {busqueda && <> para "<em style={{ color: '#888' }}>{busqueda}</em>"</>}
          </p>
        )}

        {/* Grid */}
        {cargando ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#bbb' }}>
            <div style={{ width: 50, height: 50, margin: '0 auto 1.25rem', position: 'relative' }}>
              <div style={{ width: 50, height: 50, borderRadius: '50%', border: '3px solid #f0f0f0', borderTopColor: 'var(--red)', animation: 'spin 0.75s linear infinite' }}/>
              <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>📚</span>
            </div>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: '#888' }}>Cargando productos...</p>
          </div>
        ) : productos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#bbb' }}>
            <p style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🔍</p>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: '#666' }}>Sin resultados</p>
            <p style={{ fontSize: '0.85rem', marginTop: '0.4rem', color: '#bbb' }}>Probá con otras palabras o categorías</p>
          </div>
        ) : (
          <div className="products-grid">
            {productos.map((p, i) => <ProductoCard key={p.id_producto} producto={p} index={i} />)}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer style={{
        background: '#fff', borderTop: '1px solid rgba(0,0,0,0.07)',
        textAlign: 'center', padding: '2rem 1rem', color: '#aaa', fontSize: '0.82rem',
      }}>
        <img src={NEGOCIO.logo} alt="" style={{ height: 40, margin: '0 auto 0.75rem', opacity: 0.85 }} onError={e => { e.target.style.display = 'none'; }}/>
        <p style={{ marginBottom: '0.3rem' }}>
          <span style={{ color: 'var(--red)', fontWeight: 700 }}>Librería Casa de Papel</span>
          {' · '}{NEGOCIO.direccion}
        </p>
        <p style={{ marginBottom: '0.2rem' }}>{NEGOCIO.horario} · {NEGOCIO.instagram}</p>
        <p>© 2025 · Hecho con ❤️ y código</p>
      </footer>

      {checkoutOpen && <CheckoutModal onClose={() => setCheckoutOpen(false)} />}
      <FloatingWhatsApp />
      <MobileCartBar onCheckout={() => { setCarritoAbierto && setCarritoAbierto(false); setCheckoutOpen(true); }} />
    </div>
  );
}
