import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Tag, Layers, Package, ClipboardList, LogOut } from 'lucide-react';
import { NEGOCIO } from '../utils/config';

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/categorias', label: 'Categorías', icon: Tag },
  { to: '/admin/subcategorias', label: 'Subcategorías', icon: Layers },
  { to: '/admin/productos', label: 'Productos', icon: Package },
  { to: '/admin/pedidos', label: 'Pedidos', icon: ClipboardList },
];

export default function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-logo">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', paddingBottom: '0.25rem' }}>
          <img
            src={NEGOCIO.logo}
            alt="Casa de Papel"
            style={{ width: '100%', maxWidth: 140, height: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 0 10px rgba(227,0,0,0.5))' }}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div style={{ display: 'none', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--grad-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', boxShadow: 'var(--glow-primary)' }}>📚</div>
            <div>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.85rem', background: 'linear-gradient(135deg,#fff,var(--red))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Casa de Papel</p>
            </div>
          </div>
          <p style={{ fontSize: '0.6rem', color: 'var(--admin-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', textAlign: 'center' }}>Panel Administrativo</p>
        </div>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}>
            <Icon size={17} />{label}
          </NavLink>
        ))}
      </nav>

      <button
        className="sidebar-link"
        onClick={() => { logout(); navigate('/admin/login'); }}
        style={{ color: '#f87171', marginTop: '1rem', border: '1px solid rgba(248,113,113,0.15)', borderRadius: 'var(--r-sm)', cursor: 'pointer' }}
      >
        <LogOut size={17} /> Cerrar sesión
      </button>
    </aside>
  );
}
