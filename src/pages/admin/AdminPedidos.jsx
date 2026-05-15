import { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getPedidos } from '../../services/pedidosService';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, Loader } from 'lucide-react';

const ESTADOS = ['Todos', 'Pendiente', 'En preparación', 'Enviado', 'Finalizado', 'Cancelado'];
const BADGE = {
  'Pendiente': 'badge-pendiente', 'En preparación': 'badge-preparacion',
  'Enviado': 'badge-enviado', 'Finalizado': 'badge-finalizado', 'Cancelado': 'badge-cancelado',
};

export default function AdminPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [estado, setEstado] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();

  const cargar = () => {
    setCargando(true);
    const filtros = {};
    if (estado !== 'Todos') filtros.estado = estado;
    if (busqueda.trim()) filtros.busqueda = busqueda.trim();
    getPedidos(filtros).then(setPedidos).catch(console.error).finally(() => setCargando(false));
  };

  useEffect(() => { cargar(); }, [estado]);
  
  const handleBuscar = (e) => {
    e.preventDefault();
    cargar();
  };

  const formatP = (n) => `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
  const formatFecha = (d) => new Date(d).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <h2 className="admin-title">🛒 Pedidos</h2>

        {/* Filtros */}
        <div className="admin-card" style={{ marginBottom: '1rem', padding: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', flex: 1 }}>
              {ESTADOS.map(e => (
                <button key={e} className={`btn btn-sm ${estado === e ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setEstado(e)}
                  style={{ border: '1px solid var(--admin-border)', fontSize: '0.8rem' }}>{e}</button>
              ))}
            </div>
            <form onSubmit={handleBuscar} style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ position: 'relative' }}>
                <Search size={14} style={{ position: 'absolute', left: '0.6rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--admin-muted)' }} />
                <input className="admin-input" value={busqueda} onChange={e => setBusqueda(e.target.value)}
                  placeholder="Buscar ticket..." style={{ paddingLeft: '2rem', width: '180px' }} />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">Buscar</button>
            </form>
          </div>
        </div>

        <div className="admin-card">
          {cargando ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}><Loader className="spinner" size={32} style={{ margin: '0 auto' }} /></div>
          ) : pedidos.length === 0 ? (
            <p style={{ color: 'var(--admin-muted)', textAlign: 'center', padding: '2rem' }}>No hay pedidos.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr><th>Ticket</th><th>Fecha</th><th>Cliente</th><th>Entrega</th><th>Pago</th><th>Total</th><th>Estado</th><th></th></tr>
              </thead>
              <tbody>
                {pedidos.map(p => (
                  <tr key={p.id_pedido}>
                    <td style={{ fontWeight: 700, color: '#93c5fd', fontSize: '0.8rem' }}>{p.numero_ticket}</td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--admin-muted)' }}>{formatFecha(p.fecha_pedido)}</td>
                    <td>
                      <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{p.clientes?.nombre_apellido || '-'}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--admin-muted)' }}>{p.clientes?.telefono}</p>
                    </td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--admin-muted)' }}>{p.forma_entrega}</td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--admin-muted)' }}>{p.forma_pago}</td>
                    <td style={{ fontWeight: 700, color: '#4ade80' }}>{formatP(p.total)}</td>
                    <td><span className={`badge ${BADGE[p.estado_pedido] || ''}`}>{p.estado_pedido}</span></td>
                    <td>
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/admin/pedidos/${p.id_pedido}`)}>
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
