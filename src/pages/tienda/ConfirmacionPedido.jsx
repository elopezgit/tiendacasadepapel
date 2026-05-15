import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPedidoCompleto } from '../../services/pedidosService';
import { NEGOCIO, generarLinkWhatsApp } from '../../utils/config';
import {
  CheckCircle, Home, MessageCircle, Printer,
  Copy, Check, Loader, MapPin, CreditCard,
  Truck, Phone, Mail, User, Hash,
} from 'lucide-react';

const BADGE = {
  'Pendiente': 'badge-pendiente', 'En preparación': 'badge-preparacion',
  'Enviado': 'badge-enviado', 'Finalizado': 'badge-finalizado', 'Cancelado': 'badge-cancelado',
};

function CopyButton({ text, label }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(text); } catch { /* fallback */ }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2200);
  };
  return (
    <button onClick={copiar} style={{
      display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
      padding: '0.4rem 0.85rem', borderRadius: 'var(--r-sm)',
      background: copiado ? '#dcfce7' : '#fff5f5',
      border: `1.5px solid ${copiado ? '#86efac' : 'rgba(227,0,0,0.2)'}`,
      color: copiado ? '#15803d' : 'var(--red)',
      fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer',
      transition: 'all 0.2s',
    }}>
      {copiado ? <Check size={13} /> : <Copy size={13} />}
      {copiado ? '¡Copiado!' : label}
    </button>
  );
}

export default function ConfirmacionPedido() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pedido, setPedido] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    getPedidoCompleto(id)
      .then(setPedido)
      .catch(console.error)
      .finally(() => setCargando(false));
  }, [id]);

  const formatP  = (n) => `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
  const formatFecha = (d) => new Date(d).toLocaleString('es-AR', { dateStyle: 'full', timeStyle: 'short' });

  const whatsappLink = pedido
    ? generarLinkWhatsApp(pedido, pedido.detalle, pedido.clientes, pedido.total)
    : '#';

  const esTransferencia = pedido?.forma_pago === 'Transferencia' || pedido?.forma_pago === 'Mercado Pago';

  if (cargando) return (
    <div style={{ minHeight: '100vh', background: '#f8f7f7', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
      <div style={{ width: 50, height: 50, borderRadius: '50%', border: '3px solid #f0f0f0', borderTopColor: 'var(--red)', animation: 'spin 0.8s linear infinite' }}/>
      <p style={{ color: '#bbb', fontSize: '0.875rem' }}>Cargando tu pedido...</p>
    </div>
  );

  if (!pedido) return (
    <div style={{ minHeight: '100vh', background: '#f8f7f7', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
      <p style={{ color: '#888' }}>Pedido no encontrado</p>
      <button className="btn btn-primary" onClick={() => navigate('/')}>Volver al inicio</button>
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes confirm-in {
          from { opacity:0; transform:translateY(24px) scale(0.96); }
          to   { opacity:1; transform:translateY(0) scale(1); }
        }
        @media print {
          body { background: #fff !important; }
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          .ticket-print { box-shadow: none !important; border: 2px solid #000 !important; max-width: 100% !important; }
          .ticket-print * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
        .print-only { display: none; }
      `}</style>

      <div style={{ minHeight: '100vh', background: '#f8f7f7', padding: '1.5rem 1rem 3rem' }}>

        {/* Orbe de fondo */}
        <div style={{ position: 'fixed', top: '5%', right: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,0,0,0.06), transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0 }}/>

        <div style={{ maxWidth: 600, margin: '0 auto', position: 'relative', zIndex: 1 }}>

          {/* ===== ÉXITO HEADER ===== */}
          <div className="no-print" style={{ textAlign: 'center', marginBottom: '2rem', animation: 'confirm-in 0.5s var(--ease-bounce)' }}>
            <div style={{
              width: 76, height: 76, borderRadius: '50%',
              background: '#dcfce7', border: '2px solid #86efac',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.25rem',
              boxShadow: '0 4px 20px rgba(22,163,74,0.15)',
            }}>
              <CheckCircle size={38} color="#16a34a" />
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 5vw, 2.2rem)', fontWeight: 900, color: '#1a1a1a', marginBottom: '0.4rem' }}>
              ¡Pedido confirmado!
            </h1>
            <p style={{ color: '#888', fontSize: '0.9rem' }}>Guardamos tu pedido. Te contactamos por WhatsApp pronto.</p>
          </div>

          {/* ===== TICKET ===== */}
          <div className="ticket-print" style={{
            background: '#fff', borderRadius: 'var(--r-lg)',
            border: '1px solid rgba(0,0,0,0.08)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
            overflow: 'hidden', marginBottom: '1rem',
            animation: 'confirm-in 0.5s 0.1s var(--ease-bounce) both',
          }}>
            {/* Header rojo */}
            <div style={{ background: 'var(--grad-primary)', padding: '1.25rem 1.5rem', boxShadow: '0 2px 10px rgba(227,0,0,0.2)' }}>
              <div className="print-only" style={{ marginBottom: '0.75rem' }}>
                <p style={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>{NEGOCIO.nombre}</p>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.78rem' }}>{NEGOCIO.direccion} · {NEGOCIO.horario}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <p style={{ fontSize: '0.67rem', color: 'rgba(255,255,255,0.75)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Hash size={10} /> Número de pedido
                  </p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(1.2rem,5vw,1.65rem)', fontWeight: 800, color: '#fff', letterSpacing: '0.04em' }}>
                    {pedido.numero_ticket}
                  </p>
                </div>
                <span className={`badge ${BADGE[pedido.estado_pedido] || ''}`}>{pedido.estado_pedido}</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.5rem' }}>{formatFecha(pedido.fecha_pedido)}</p>
            </div>

            <div style={{ padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Datos del cliente */}
              <section>
                <h3 style={{ fontSize: '0.68rem', color: 'var(--red)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <User size={11} /> Datos del cliente
                </h3>
                <div style={{ background: '#fef9f9', border: '1px solid rgba(227,0,0,0.1)', borderRadius: 'var(--r-md)', padding: '0.875rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.855rem' }}>
                  <Row icon={<User size={12} color="#bbb"/>} label="Nombre" value={pedido.clientes?.nombre_apellido} bold />
                  <Row icon={<Phone size={12} color="#bbb"/>} label="Teléfono" value={<a href={`tel:${pedido.clientes?.telefono}`} style={{ color: '#1a1a1a', fontWeight: 600 }}>{pedido.clientes?.telefono}</a>} />
                  {pedido.clientes?.email && <Row icon={<Mail size={12} color="#bbb"/>} label="Email" value={pedido.clientes.email} />}
                  <Row icon={<Truck size={12} color="#bbb"/>} label="Entrega" value={pedido.forma_entrega} bold />
                  {pedido.direccion_entrega && <Row icon={<MapPin size={12} color="#bbb"/>} label="Dirección" value={pedido.direccion_entrega} />}
                  <Row icon={<CreditCard size={12} color="#bbb"/>} label="Pago" value={pedido.forma_pago} bold />
                  {pedido.observaciones_cliente && (
                    <p style={{ color: '#888', fontStyle: 'italic', fontSize: '0.82rem', marginTop: '0.2rem' }}>📝 {pedido.observaciones_cliente}</p>
                  )}
                </div>
              </section>

              {/* Alias transferencia */}
              {esTransferencia && (
                <section style={{ background: '#fff5f5', border: '1px solid rgba(227,0,0,0.18)', borderRadius: 'var(--r-md)', padding: '0.875rem 1rem' }}>
                  <h3 style={{ fontSize: '0.68rem', color: 'var(--red)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <CreditCard size={11} /> Datos para transferir
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: '#aaa' }}>Alias Mercado Pago</p>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700, color: '#1a1a1a' }}>{NEGOCIO.alias_mp}</p>
                    </div>
                    <CopyButton text={NEGOCIO.alias_mp} label="Copiar alias" />
                  </div>
                  <p style={{ fontSize: '0.73rem', color: '#aaa', marginTop: '0.5rem' }}>
                    💡 Enviá el comprobante por WhatsApp al confirmar.
                  </p>
                </section>
              )}

              {/* Detalle productos */}
              <section>
                <h3 style={{ fontSize: '0.68rem', color: 'var(--red)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.7rem' }}>
                  📦 Detalle del pedido
                </h3>
                <div style={{ border: '1px solid rgba(0,0,0,0.07)', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
                  <table style={{ width: '100%', fontSize: '0.84rem', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#fafafa' }}>
                        <th style={{ textAlign: 'left', padding: '0.6rem 0.875rem', color: '#aaa', fontWeight: 600, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Producto</th>
                        <th style={{ textAlign: 'center', padding: '0.6rem 0.5rem', color: '#aaa', fontWeight: 600, fontSize: '0.68rem' }}>Cant.</th>
                        <th style={{ textAlign: 'right', padding: '0.6rem 0.875rem', color: '#aaa', fontWeight: 600, fontSize: '0.68rem' }}>Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pedido.detalle.map((d, idx) => (
                        <tr key={d.id_pedido_detalle} style={{ borderTop: idx > 0 ? '1px solid rgba(0,0,0,0.04)' : 'none' }}>
                          <td style={{ padding: '0.6rem 0.875rem' }}>
                            <p style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '0.85rem' }}>{d.titulo_producto}</p>
                            <p style={{ color: '#bbb', fontSize: '0.73rem' }}>{formatP(d.precio_unitario)} c/u</p>
                          </td>
                          <td style={{ textAlign: 'center', color: '#555', fontWeight: 600 }}>{d.cantidad}</td>
                          <td style={{ textAlign: 'right', padding: '0.6rem 0.875rem', fontWeight: 700, color: 'var(--red)' }}>{formatP(d.subtotal)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* Total */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.875rem 0.5rem 0', fontWeight: 800 }}>
                  <span style={{ color: '#888', fontSize: '1rem' }}>TOTAL</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem,4vw,1.55rem)', color: 'var(--red)' }}>{formatP(pedido.total)}</span>
                </div>
              </section>

              {/* Pie del ticket */}
              <p style={{ fontSize: '0.7rem', color: '#ddd', textAlign: 'center', paddingTop: '0.5rem', borderTop: '1px dashed rgba(0,0,0,0.07)' }}>
                Comprobante válido · {NEGOCIO.nombre} · Pedido {pedido.numero_ticket}
              </p>
            </div>
          </div>

          {/* ===== ACCIONES ===== */}
          <div className="no-print" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', animation: 'confirm-in 0.5s 0.2s var(--ease-bounce) both' }}>

            {/* WhatsApp */}
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
              padding: '0.9rem', borderRadius: 'var(--r-md)',
              background: 'linear-gradient(135deg, #25d366, #128c7e)',
              color: '#fff', fontWeight: 700, fontSize: '0.95rem',
              boxShadow: '0 4px 16px rgba(37,211,102,0.3)',
              textDecoration: 'none',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,211,102,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 16px rgba(37,211,102,0.3)'; }}
            >
              <MessageCircle size={20} />
              Confirmar pedido por WhatsApp
            </a>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
              <button onClick={() => window.print()} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                padding: '0.8rem', borderRadius: 'var(--r-md)',
                background: '#fff', border: '1.5px solid rgba(0,0,0,0.1)',
                color: '#555', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = '#f5f5f5'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#fff'; }}
              >
                <Printer size={17} /> Imprimir ticket
              </button>

              <button onClick={() => navigate('/')} className="btn btn-primary"
                style={{ borderRadius: 'var(--r-md)', gap: '0.5rem' }}>
                <Home size={17} /> Seguir comprando
              </button>
            </div>

            <div style={{ textAlign: 'center', paddingTop: '0.25rem' }}>
              <CopyButton text={pedido.numero_ticket} label={`Copiar Nº pedido: ${pedido.numero_ticket}`} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Helper row component
function Row({ icon, label, value, bold }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      {icon}
      <span style={{ color: '#aaa', minWidth: 65 }}>{label}:</span>
      <span style={{ color: '#1a1a1a', fontWeight: bold ? 600 : 400 }}>{value}</span>
    </div>
  );
}
