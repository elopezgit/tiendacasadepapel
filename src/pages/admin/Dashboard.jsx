import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getDashboardStats } from '../../services/pedidosService';
import { useNavigate } from 'react-router-dom';
import { Clock, Package, Send, CheckCircle2, DollarSign, Loader, ArrowRight } from 'lucide-react';

const BADGE = {
  'Pendiente': 'badge-pendiente', 'En preparación': 'badge-preparacion',
  'Enviado': 'badge-enviado', 'Finalizado': 'badge-finalizado', 'Cancelado': 'badge-cancelado',
};

function StatCard({ icon: Icon, label, value, color, bg }) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid rgba(0,0,0,0.07)',
      borderRadius: 'var(--r-md)',
      padding: '1.25rem',
      position: 'relative', overflow: 'hidden',
      boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'default',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 1px 6px rgba(0,0,0,0.05)'; }}
    >
      {/* Franja de color superior */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: color }}/>

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.875rem' }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={19} color={color.includes('gradient') ? '#e30000' : color} />
        </div>
      </div>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: '#1a1a1a', lineHeight: 1, marginBottom: '0.3rem' }}>{value}</p>
      <p style={{ fontSize: '0.78rem', color: '#888', fontWeight: 500 }}>{label}</p>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [cargando, setCargando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getDashboardStats().then(setStats).catch(console.error).finally(() => setCargando(false));
  }, []);

  const formatP = (n) => `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
  const formatFecha = (d) => new Date(d).toLocaleString('es-AR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div style={{ marginBottom: '1.75rem' }}>
          <p style={{ fontSize: '0.68rem', color: '#bbb', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Panel de control</p>
          <h2 className="admin-title">Dashboard</h2>
        </div>

        {cargando ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', border: '3px solid #f0f0f0', borderTopColor: 'var(--red)', animation: 'spin 0.8s linear infinite' }}/>
          </div>
        ) : stats ? (
          <>
            {/* Stat cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              <StatCard icon={Clock} label="Pendientes" value={stats.pendiente}
                color="#f59e0b" bg="#fef3c7" />
              <StatCard icon={Package} label="En preparación" value={stats.preparacion}
                color="#7c3aed" bg="#ede9fe" />
              <StatCard icon={Send} label="Enviados" value={stats.enviado}
                color="#0284c7" bg="#e0f2fe" />
              <StatCard icon={CheckCircle2} label="Finalizados" value={stats.finalizado}
                color="#16a34a" bg="#dcfce7" />
              <StatCard icon={DollarSign} label="Venta del día" value={formatP(stats.ventaHoy)}
                color="#e30000" bg="#fff0f0" />
            </div>

            {/* Últimos pedidos */}
            <div className="admin-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <h3 style={{ color: '#1a1a1a', fontWeight: 700, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#16a34a', display: 'inline-block', boxShadow: '0 0 6px rgba(22,163,74,0.5)' }}/>
                  Últimos pedidos
                </h3>
                <button className="btn btn-sm btn-ghost" onClick={() => navigate('/admin/pedidos')}
                  style={{ fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  Ver todos <ArrowRight size={13} />
                </button>
              </div>

              {stats.ultimos.length === 0 ? (
                <p style={{ color: '#bbb', fontSize: '0.875rem', textAlign: 'center', padding: '2rem' }}>Aún no hay pedidos.</p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table className="admin-table">
                    <thead>
                      <tr><th>Ticket</th><th>Cliente</th><th>Total</th><th>Fecha</th><th>Estado</th><th></th></tr>
                    </thead>
                    <tbody>
                      {stats.ultimos.map(p => (
                        <tr key={p.id_pedido}>
                          <td style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--red)', fontFamily: 'var(--font-mono)' }}>{p.numero_ticket}</td>
                          <td style={{ fontWeight: 500, fontSize: '0.875rem' }}>{p.clientes?.nombre_apellido || '-'}</td>
                          <td style={{ fontWeight: 700, color: '#16a34a' }}>{formatP(p.total)}</td>
                          <td style={{ fontSize: '0.78rem', color: '#aaa' }}>{formatFecha(p.fecha_pedido)}</td>
                          <td><span className={`badge ${BADGE[p.estado_pedido] || ''}`}>{p.estado_pedido}</span></td>
                          <td>
                            <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/admin/pedidos/${p.id_pedido}`)}>
                              Ver <ArrowRight size={12} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        ) : null}
      </main>
    </div>
  );
}
