import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogIn, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { NEGOCIO } from '../../utils/config';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setCargando(true);
    await new Promise(r => setTimeout(r, 500));
    const ok = login(usuario, clave);
    if (ok) navigate('/admin');
    else setError('Usuario o contraseña incorrectos');
    setCargando(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fff 0%, #fff5f5 60%, #fff0f0 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem', position: 'relative', overflow: 'hidden',
    }}>
      {/* Grid sutil */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: 'linear-gradient(rgba(227,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(227,0,0,0.04) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}/>
      {/* Orbe */}
      <div style={{ position: 'absolute', top: '10%', right: '15%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,0,0,0.07), transparent 70%)', filter: 'blur(70px)', zIndex: 0 }}/>

      <div style={{
        position: 'relative', zIndex: 1,
        background: '#fff',
        border: '1px solid rgba(0,0,0,0.08)',
        borderRadius: 'var(--r-xl)',
        padding: '2.5rem',
        width: '100%', maxWidth: 400,
        boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
        animation: 'slide-up 0.5s var(--ease-bounce)',
      }}>
        {/* Franja roja superior */}
        <div style={{ height: 4, background: 'var(--grad-primary)', borderRadius: 'var(--r-full)', marginBottom: '2rem', boxShadow: '0 2px 8px rgba(227,0,0,0.3)' }}/>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img
            src={NEGOCIO.logo}
            alt="Casa de Papel"
            style={{ height: 70, width: 'auto', margin: '0 auto 1.25rem', objectFit: 'contain' }}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          {/* Fallback */}
          <div style={{ display: 'none', flexDirection: 'column', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div style={{ width: 60, height: 60, borderRadius: 16, background: 'var(--grad-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', marginBottom: '0.75rem' }}>📚</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: '#1a1a1a' }}>Casa de Papel</h1>
          </div>
          <p style={{ color: '#aaa', fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
            Panel Administrativo
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Usuario</label>
            <input
              className="admin-input" value={usuario}
              onChange={e => setUsuario(e.target.value)}
              placeholder="admin" required autoFocus
            />
          </div>

          <div className="form-group" style={{ position: 'relative' }}>
            <label className="form-label">Contraseña</label>
            <input
              className="admin-input"
              type={showPass ? 'text' : 'password'}
              value={clave} onChange={e => setClave(e.target.value)}
              placeholder="••••••" required
              style={{ paddingRight: '2.5rem' }}
            />
            <button type="button" onClick={() => setShowPass(p => !p)} style={{
              position: 'absolute', right: '0.75rem', bottom: '0.65rem',
              color: '#bbb', background: 'none', border: 'none', cursor: 'pointer', display: 'flex',
            }}>
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              color: '#c00', fontSize: '0.82rem', marginBottom: '1rem',
              background: '#fff5f5', border: '1px solid rgba(227,0,0,0.2)',
              padding: '0.75rem', borderRadius: 'var(--r-sm)',
            }}>
              <AlertCircle size={15} />{error}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block btn-lg"
            disabled={cargando}
            style={{ borderRadius: 'var(--r-md)', marginTop: '0.5rem' }}>
            {cargando
              ? <><div style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', animation: 'spin 0.7s linear infinite' }}/> Ingresando...</>
              : <><LogIn size={18} /> Ingresar</>}
          </button>
        </form>
      </div>
    </div>
  );
}
