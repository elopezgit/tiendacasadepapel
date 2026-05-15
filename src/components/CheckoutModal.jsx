import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { X, User, Phone, Mail, MapPin, MessageSquare, Truck, CreditCard, Zap, Loader } from 'lucide-react';
import { useCarrito } from '../context/CarritoContext';
import { upsertCliente } from '../services/clientesService';
import { crearPedido } from '../services/pedidosService';

const FORMAS_ENTREGA = ['Retiro en local', 'Envío a domicilio'];
const FORMAS_PAGO    = ['Efectivo', 'Transferencia', 'Mercado Pago', 'Tarjeta / otro'];

export default function CheckoutModal({ onClose }) {
  const { items, subtotal, vaciarCarrito } = useCarrito();
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(false);
  const [form, setForm] = useState({
    nombre_apellido: '', telefono: '', email: '',
    direccion: '', observaciones: '',
    forma_entrega: 'Retiro en local', forma_pago: 'Efectivo',
  });
  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const validar = () => {
    if (!form.nombre_apellido.trim()) { toast.error('Ingresá tu nombre'); return false; }
    if (!form.telefono.trim())         { toast.error('Ingresá tu teléfono'); return false; }
    if (form.forma_entrega === 'Envío a domicilio' && !form.direccion.trim()) { toast.error('Ingresá la dirección de envío'); return false; }
    if (items.length === 0) { toast.error('El carrito está vacío'); return false; }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validar()) return;
    setCargando(true);
    try {
      const cliente = await upsertCliente({
        nombre_apellido: form.nombre_apellido,
        telefono: form.telefono,
        email: form.email || null,
        direccion: form.direccion || null,
      });
      const detalle = items.map(item => ({
        id_producto: item.id_producto,
        titulo_producto: item.titulo,
        precio_unitario: item.precio,
        cantidad: item.cantidad,
        subtotal: item.precio * item.cantidad,
      }));
      const pedido = await crearPedido({
        pedido: {
          id_cliente: cliente.id_cliente,
          fecha_pedido: new Date().toISOString(),
          forma_entrega: form.forma_entrega,
          forma_pago: form.forma_pago,
          direccion_entrega: form.direccion || null,
          observaciones_cliente: form.observaciones || null,
          subtotal, total: subtotal,
        },
        detalle,
      });
      vaciarCarrito();
      onClose();
      navigate(`/confirmacion/${pedido.id_pedido}`);
    } catch (err) {
      console.error(err);
      toast.error('Error al confirmar el pedido. Intentá de nuevo.');
    } finally { setCargando(false); }
  };

  const formatP = (n) => `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;

  const labelStyle = {
    display: 'block', marginBottom: '0.35rem',
    fontSize: '0.75rem', fontWeight: 600, color: '#888',
    letterSpacing: '0.04em', textTransform: 'uppercase',
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 540 }}>

        {/* Header */}
        <div className="modal-header">
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: '#1a1a1a' }}>
              Finalizar pedido
            </h2>
            <p style={{ fontSize: '0.78rem', color: '#aaa', marginTop: '0.15rem' }}>Completá tus datos para confirmar</p>
          </div>
          <button onClick={onClose} style={{ color: '#aaa', background: '#f5f5f5', border: 'none', borderRadius: 8, padding: '0.3rem', cursor: 'pointer', display: 'flex' }}>
            <X size={18} />
          </button>
        </div>

        {/* Resumen del pedido */}
        <div style={{
          background: '#fef9f9', border: '1px solid rgba(227,0,0,0.12)',
          borderRadius: 'var(--r-md)', padding: '0.875rem 1rem', marginBottom: '1.25rem',
        }}>
          <p style={{ fontWeight: 700, fontSize: '0.7rem', color: 'var(--red)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>📦 Resumen</p>
          {items.map(i => (
            <div key={i.id_producto} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.83rem' }}>
              <span style={{ color: '#555' }}>{i.titulo} <span style={{ color: '#bbb' }}>×{i.cantidad}</span></span>
              <span style={{ fontWeight: 700, color: '#1a1a1a' }}>{formatP(i.precio * i.cantidad)}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid rgba(0,0,0,0.07)', marginTop: '0.5rem', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
            <span style={{ color: '#888' }}>Total</span>
            <span style={{ color: 'var(--red)', fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>{formatP(subtotal)}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={labelStyle}><User size={11} style={{ display: 'inline', marginRight: 4 }} />Nombre y apellido *</label>
            <input value={form.nombre_apellido} onChange={e => set('nombre_apellido', e.target.value)} placeholder="Juan Pérez" required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="form-group">
              <label style={labelStyle}><Phone size={11} style={{ display: 'inline', marginRight: 4 }} />Teléfono *</label>
              <input value={form.telefono} onChange={e => set('telefono', e.target.value)} placeholder="381 000 0000" required />
            </div>
            <div className="form-group">
              <label style={labelStyle}><Mail size={11} style={{ display: 'inline', marginRight: 4 }} />Email</label>
              <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="Opcional" />
            </div>
          </div>

          <div className="form-group">
            <label style={labelStyle}><Truck size={11} style={{ display: 'inline', marginRight: 4 }} />Forma de entrega *</label>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {FORMAS_ENTREGA.map(fe => (
                <button key={fe} type="button"
                  className={`btn btn-sm ${form.forma_entrega === fe ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => set('forma_entrega', fe)}>{fe}</button>
              ))}
            </div>
          </div>

          {form.forma_entrega === 'Envío a domicilio' && (
            <div className="form-group">
              <label style={labelStyle}><MapPin size={11} style={{ display: 'inline', marginRight: 4 }} />Dirección de envío *</label>
              <input value={form.direccion} onChange={e => set('direccion', e.target.value)} placeholder="Calle 123, Barrio, Tucumán" required />
            </div>
          )}

          <div className="form-group">
            <label style={labelStyle}><CreditCard size={11} style={{ display: 'inline', marginRight: 4 }} />Forma de pago *</label>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {FORMAS_PAGO.map(fp => (
                <button key={fp} type="button"
                  className={`btn btn-sm ${form.forma_pago === fp ? 'btn-cyan' : 'btn-ghost'}`}
                  onClick={() => set('forma_pago', fp)}>{fp}</button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label style={labelStyle}><MessageSquare size={11} style={{ display: 'inline', marginRight: 4 }} />Observaciones</label>
            <textarea value={form.observaciones} onChange={e => set('observaciones', e.target.value)}
              placeholder="Horario de entrega, referencias, etc." rows={2}
              style={{ resize: 'vertical' }} />
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-xl" disabled={cargando}
            style={{ marginTop: '0.5rem' }}>
            {cargando
              ? <><Loader className="spinner" size={18} /> Confirmando...</>
              : <><Zap size={18} /> Confirmar pedido</>}
          </button>
        </form>
      </div>
    </div>
  );
}
