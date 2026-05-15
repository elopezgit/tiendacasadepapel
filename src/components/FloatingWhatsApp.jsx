import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { NEGOCIO } from '../utils/config';

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2500);
    const t2 = setTimeout(() => setPulse(false), 7000);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, []);

  const msgDefault = encodeURIComponent(
    `¡Hola ${NEGOCIO.nombre}! 👋\nQuisiera consultar sobre sus productos.`
  );

  return (
    <>
      <style>{`
        @keyframes whatsapp-in {
          from { opacity:0; transform:scale(0) translateY(20px); }
          to   { opacity:1; transform:scale(1) translateY(0); }
        }
        @keyframes wa-pulse {
          0%   { box-shadow:0 0 0 0 rgba(37,211,102,0.6); }
          70%  { box-shadow:0 0 0 16px rgba(37,211,102,0); }
          100% { box-shadow:0 0 0 0 rgba(37,211,102,0); }
        }
        @keyframes bubble-in {
          from { opacity:0; transform:translateY(8px) scale(0.95); }
          to   { opacity:1; transform:translateY(0) scale(1); }
        }

        .wa-float-btn {
          position: fixed;
          bottom: 20px;
          right: 16px;
          z-index: 999;
          transition: transform 0.2s var(--ease-bounce), bottom 0.3s ease;
        }

        .wa-bubble-container {
          position: fixed;
          bottom: 90px;
          right: 16px;
          z-index: 998;
          transition: bottom 0.3s ease;
        }

        /* Si la barra de carrito mobile está presente (clase en body o similar, o simplemente por media query) */
        @media (max-width: 640px) {
          .wa-float-btn {
            bottom: 85px; /* Subimos el botón para que no tape la barra de finalizar */
          }
          .wa-bubble-container {
            bottom: 155px;
          }
        }
      `}</style>

      {/* Burbuja de mensaje */}
      {abierto && (
        <div className="wa-bubble-container" style={{
          background: '#fff', borderRadius: 16, padding: '1rem 1.1rem',
          boxShadow: '0 8px 32px rgba(0,0,0,0.14)', maxWidth: 230,
          border: '1px solid rgba(0,0,0,0.07)',
          animation: 'bubble-in 0.3s var(--ease-bounce)',
        }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', color: '#1a1a1a', marginBottom: '0.25rem' }}>
            💬 ¿Consultas?
          </p>
          <p style={{ fontSize: '0.78rem', color: '#888', marginBottom: '0.875rem', lineHeight: 1.4 }}>
            Chateá con nosotros por WhatsApp, te respondemos rápido.
          </p>
          <a
            href={`https://wa.me/${NEGOCIO.telefono}?text=${msgDefault}`}
            target="_blank" rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              padding: '0.6rem', borderRadius: 10,
              background: 'linear-gradient(135deg, #25d366, #128c7e)',
              color: '#fff', fontWeight: 700, fontSize: '0.83rem',
              textDecoration: 'none',
            }}
          >
            <MessageCircle size={15} /> Abrir WhatsApp
          </a>
          {/* Flecha */}
          <div style={{
            position: 'absolute', bottom: -8, right: 22,
            width: 16, height: 16, background: '#fff',
            border: '1px solid rgba(0,0,0,0.07)', borderTop: 'none', borderLeft: 'none',
            transform: 'rotate(45deg)',
          }}/>
        </div>
      )}

      {/* Botón flotante */}
      {visible && (
        <button
          onClick={() => setAbierto(v => !v)}
          className="wa-float-btn"
          style={{
            width: 58, height: 58, borderRadius: '50%',
            background: 'linear-gradient(135deg, #25d366, #128c7e)',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
            animation: `whatsapp-in 0.5s var(--ease-bounce)${pulse ? ', wa-pulse 2s ease-out 1s 3' : ''}`,
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
          aria-label="Contactar por WhatsApp"
        >
          {abierto ? <X size={22} color="#fff" /> : <MessageCircle size={24} color="#fff" fill="rgba(255,255,255,0.15)" />}
        </button>
      )}
    </>
  );
}
