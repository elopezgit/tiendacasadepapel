import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { getPedidoCompleto, updateEstadoPedido } from '../../services/pedidosService';
import { toast } from 'react-toastify';
import { ArrowLeft, Save, Loader } from 'lucide-react';

const ESTADOS = ['Pendiente', 'En preparación', 'Enviado', 'Finalizado', 'Cancelado'];
const BADGE = {
  'Pendiente': 'badge-pendiente', 'En preparación': 'badge-preparacion',
  'Enviado': 'badge-enviado', 'Finalizado': 'badge-finalizado', 'Cancelado': 'badge-cancelado',
};

export default function AdminDetallePedido() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pedido, setPedido] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [nuevoEstado, setNuevoEstado] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [guardando, setGuardando] = useState(false);

  const cargar = () => {
    getPedidoCompleto(id)
      .then(p => { setPedido(p); setNuevoEstado(p.estado_pedido); setObservaciones(p.observaciones_internas || ''); })
      .catch(() => toast.error('Error al cargar pedido'))
      .finally(() => setCargando(false));
  };
  useEffect(() => { cargar(); }, [id]);

  const handleGuardar = async () => {
    setGuardando(true);
    try {
      await updateEstadoPedido(id, nuevoEstado, observaciones || null);
      toast.success('Pedido actualizado');
      cargar();
    } catch { toast.error('Error al actualizar'); }
    finally { setGuardando(false); }
  };

  const formatP = (n) => `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
  const formatFecha = (d) => d ? new Date(d).toLocaleString('es-AR', { dateStyle: 'full', timeStyle: 'short' }) : '-';

  if (cargando) return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader className="spinner" size={40} />
      </main>
    </div>
  );

  if (!pedido) return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main"><p>Pedido no encontrado.</p></main>
    </div>
  );

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/pedidos')} style={{ color: 'var(--admin-muted)' }}>
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="admin-title" style={{ margin: 0, fontSize: '1.2rem' }}>
              {pedido.numero_ticket}
            </h2>
            <span className={`badge ${BADGE[pedido.estado_pedido] || ''}`} style={{ marginTop: '0.25rem', display: 'inline-block' }}>{pedido.estado_pedido}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {/* Datos cliente */}
          <div className="admin-card">
            <h3 style={{ color: 'var(--admin-text)', fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>👤 Cliente</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.875rem' }}>
              <p><span style={{ color: 'var(--admin-muted)' }}>Nombre:</span> <strong>{pedido.clientes?.nombre_apellido}</strong></p>
              <p><span style={{ color: 'var(--admin-muted)' }}>Teléfono:</span> {pedido.clientes?.telefono}</p>
              {pedido.clientes?.email && <p><span style={{ color: 'var(--admin-muted)' }}>Email:</span> {pedido.clientes.email}</p>}
              <p><span style={{ color: 'var(--admin-muted)' }}>Fecha:</span> {formatFecha(pedido.fecha_pedido)}</p>
              <p><span style={{ color: 'var(--admin-muted)' }}>Entrega:</span> {pedido.forma_entrega}</p>
              {pedido.direccion_entrega && <p><span style={{ color: 'var(--admin-muted)' }}>Dirección:</span> {pedido.direccion_entrega}</p>}
              <p><span style={{ color: 'var(--admin-muted)' }}>Pago:</span> {pedido.forma_pago}</p>
              {pedido.observaciones_cliente && <p><span style={{ color: 'var(--admin-muted)' }}>Obs. cliente:</span> {pedido.observaciones_cliente}</p>}
            </div>
          </div>

          {/* Gestión estado */}
          <div className="admin-card">
            <h3 style={{ color: 'var(--admin-text)', fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>⚙️ Gestión</h3>
            <div className="form-group">
              <label className="form-label">Estado del pedido</label>
              <select className="admin-input" value={nuevoEstado} onChange={e => setNuevoEstado(e.target.value)}>
                {ESTADOS.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Observaciones internas</label>
              <textarea className="admin-input" value={observaciones} onChange={e => setObservaciones(e.target.value)}
                rows={3} placeholder="Notas internas del pedido..." style={{ resize: 'vertical' }} />
            </div>
            <button className="btn btn-primary btn-block" onClick={handleGuardar} disabled={guardando}>
              {guardando ? <Loader className="spinner" size={16} /> : <><Save size={16} /> Guardar cambios</>}
            </button>
          </div>
        </div>

        {/* Detalle productos */}
        <div className="admin-card" style={{ marginTop: '1rem' }}>
          <h3 style={{ color: 'var(--admin-text)', fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>📦 Detalle de productos</h3>
          <table className="admin-table">
            <thead><tr><th>Producto</th><th>Precio unit.</th><th>Cantidad</th><th>Subtotal</th></tr></thead>
            <tbody>
              {pedido.detalle?.map(d => (
                <tr key={d.id_pedido_detalle}>
                  <td style={{ fontWeight: 600 }}>{d.titulo_producto}</td>
                  <td style={{ color: 'var(--admin-muted)' }}>{formatP(d.precio_unitario)}</td>
                  <td style={{ textAlign: 'center' }}>{d.cantidad}</td>
                  <td style={{ fontWeight: 700, color: '#4ade80' }}>{formatP(d.subtotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--admin-border)', fontWeight: 800, fontSize: '1.1rem', gap: '2rem' }}>
            <span style={{ color: 'var(--admin-muted)' }}>Total</span>
            <span style={{ color: '#4ade80' }}>{formatP(pedido.total)}</span>
          </div>
        </div>
      </main>
    </div>
  );
}
