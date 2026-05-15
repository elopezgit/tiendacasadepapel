import { useEffect, useState } from 'react';

export default function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 2700);
    const t3 = setTimeout(() => onDone(), 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: '#ffffff',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: '2rem', overflow: 'hidden',
      transition: 'opacity 0.6s ease, transform 0.6s ease',
      opacity: phase === 2 ? 0 : 1,
      transform: phase === 2 ? 'scale(1.04)' : 'scale(1)',
      pointerEvents: phase === 2 ? 'none' : 'all',
    }}>
      <style>{`
        @keyframes logo-drop-light {
          0%   { opacity:0; transform:translateY(-30px) scale(0.88); }
          65%  { transform:translateY(5px) scale(1.02); }
          100% { opacity:1; transform:translateY(0) scale(1); }
        }
        @keyframes bar-fill-red {
          from { width:0%; }
          to   { width:100%; }
        }
        @keyframes dot-pulse-red {
          0%,80%,100%{ transform:scale(0); opacity:0; }
          40%{ transform:scale(1); opacity:1; }
        }
        @keyframes orb-light {
          from { transform:translate(-30px,-20px) scale(1); }
          to   { transform:translate(30px,20px) scale(1.3); }
        }
      `}</style>

      {/* Grid de fondo muy sutil */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: 'linear-gradient(rgba(227,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(227,0,0,0.04) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}/>

      {/* Orbes rojos suaves */}
      <div style={{ position:'absolute', top:'10%', right:'15%', width:350, height:350, borderRadius:'50%', background:'radial-gradient(circle, rgba(227,0,0,0.08) 0%, transparent 70%)', filter:'blur(80px)', animation:'orb-light 10s ease-in-out infinite alternate', zIndex:0 }}/>
      <div style={{ position:'absolute', bottom:'15%', left:'10%', width:250, height:250, borderRadius:'50%', background:'radial-gradient(circle, rgba(227,0,0,0.06) 0%, transparent 70%)', filter:'blur(60px)', animation:'orb-light 8s ease-in-out infinite alternate-reverse', zIndex:0 }}/>

      {/* Logo */}
      <div style={{
        position:'relative', zIndex:1, textAlign:'center',
        animation:'logo-drop-light 0.8s cubic-bezier(0.34,1.56,0.64,1) both',
      }}>
        <img
          src="/logo.png"
          alt="Librería Casa de Papel"
          style={{
            width:'min(280px, 75vw)', height:'auto', objectFit:'contain',
            filter:'drop-shadow(0 4px 20px rgba(227,0,0,0.25))',
            marginBottom:'1rem',
          }}
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        <p style={{
          fontFamily:'var(--font-display)', fontSize:'clamp(0.75rem, 2.5vw, 0.9rem)',
          color:'#999', letterSpacing:'0.18em', textTransform:'uppercase',
          fontWeight:600,
          opacity: phase >= 1 ? 1 : 0,
          transition:'opacity 0.5s ease 0.2s',
        }}>
          Cargando tu librería...
        </p>
      </div>

      {/* Barra de progreso */}
      <div style={{ position:'relative', zIndex:1, width:'min(260px, 70vw)' }}>
        <div style={{ height:3, background:'rgba(0,0,0,0.07)', borderRadius:99, overflow:'hidden' }}>
          <div style={{
            height:'100%', borderRadius:99,
            background:'linear-gradient(135deg, #e30000, #900000)',
            boxShadow:'0 0 10px rgba(227,0,0,0.4)',
            animation: phase >= 1 ? 'bar-fill-red 1.8s cubic-bezier(0,0,0.2,1) forwards' : 'none',
            width: phase >= 1 ? undefined : '0%',
          }}/>
        </div>
        <div style={{ display:'flex', justifyContent:'center', gap:'0.5rem', marginTop:'1rem' }}>
          {[0,1,2].map(i => (
            <div key={i} style={{
              width:8, height:8, borderRadius:'50%',
              background:'#e30000',
              boxShadow:'0 0 4px rgba(227,0,0,0.4)',
              animation: phase >= 1 ? `dot-pulse-red 1.2s ease ${i*0.15}s infinite` : 'none',
            }}/>
          ))}
        </div>
      </div>
    </div>
  );
}
