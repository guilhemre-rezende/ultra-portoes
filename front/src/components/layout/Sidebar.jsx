import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutGrid, FileText, Table2, Zap, Clock, Settings, CreditCard, Plus, ChevronDown, User, LogOut } from 'lucide-react';
import { mockUser } from '../../services/mockData';

const NAV_MAIN = [
  { to: '/',          icon: LayoutGrid, label: 'Dashboard'  },
  { to: '/templates', icon: FileText,   label: 'Templates'  },
  { to: '/data',      icon: Table2,     label: 'Dados'      },
  { to: '/generate',  icon: Zap,        label: 'Gerar', accent: true },
  { to: '/history',   icon: Clock,      label: 'Histórico'  },
];
const NAV_BOTTOM = [
  { to: '/settings', icon: Settings,   label: 'Configurações' },
  { to: '/pricing',  icon: CreditCard, label: 'Plano & Cobrança' },
];

function NavItem({ item, active, navigate }) {
  const [hov, setHov] = useState(false);
  const { icon: Icon, label, to, accent } = item;
  return (
    <div
      onClick={() => navigate(to)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 11,
        padding: '8px 10px', borderRadius: 8, cursor: 'pointer',
        color: active ? '#f5f4f1' : hov ? '#f5f4f1' : 'rgba(245,244,241,.62)',
        background: active ? '#1f1f1f' : hov ? 'rgba(255,255,255,.04)' : 'transparent',
        transition: 'background .12s, color .12s', userSelect: 'none',
      }}
    >
      <span style={{ color: active ? '#FF6B1A' : 'rgba(245,244,241,.38)', display: 'flex', flexShrink: 0 }}>
        <Icon size={17} strokeWidth={1.8} />
      </span>
      <span style={{ fontSize: 13.5, fontWeight: active ? 500 : 400 }}>{label}</span>
      {accent && !active && (
        <span style={{
          marginLeft: 'auto', fontSize: 10.5,
          background: 'rgba(255,107,26,.15)', border: '1px solid rgba(255,107,26,.3)',
          color: '#FF6B1A', borderRadius: 999, padding: '1px 7px', fontWeight: 600,
        }}>NOVO</span>
      )}
    </div>
  );
}

export default function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [userMenu, setUserMenu] = useState(false);
  const menuRef = useRef(null);
  const usePct = Math.round((mockUser.generationsUsed / mockUser.generationsLimit) * 100);

  useEffect(() => {
    const close = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setUserMenu(false); };
    if (userMenu) document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [userMenu]);

  const route = pathname === '/' ? '/' : pathname;

  return (
    <div style={{
      width: 232, background: '#111111',
      borderRight: '1px solid rgba(255,255,255,.07)',
      display: 'flex', flexDirection: 'column', height: '100%', flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 22px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 28, height: 28, borderRadius: 7, background: '#FF6B1A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="18" height="18" viewBox="0 0 64 64" fill="#fff">
            <path d="M28 14 H10 L4 22 V42 L10 50 H28 V36 H18 V44 H12 L10 42 V22 L12 20 H28 Z"/>
            <path d="M32 14 H60 V22 H50 V50 H42 V22 H32 Z"/>
          </svg>
        </div>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 17, letterSpacing: '-0.03em' }}>GT</span>
      </div>

      {/* CTA button */}
      <div style={{ padding: '0 12px 16px' }}>
        <button
          onClick={() => navigate('/generate')}
          style={{
            width: '100%', height: 36, borderRadius: 10, background: '#FF6B1A',
            color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 13.5,
            fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: 7,
          }}
        >
          <Plus size={16} strokeWidth={2.5} /> Gerar documentos
        </button>
      </div>

      <div style={{ height: 1, background: 'rgba(255,255,255,.06)', margin: '0 14px 8px' }} />

      {/* Main nav */}
      <div style={{ flex: 1, padding: '0 12px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
        <div style={{ fontSize: 10.5, color: 'rgba(245,244,241,.28)', textTransform: 'uppercase', letterSpacing: '.09em', padding: '10px 10px 5px', fontWeight: 600 }}>
          Principal
        </div>
        {NAV_MAIN.map(item => (
          <NavItem key={item.to} item={item}
            active={route === item.to || (item.to === '/' && route === '/dashboard')}
            navigate={navigate}
          />
        ))}
        <div style={{ fontSize: 10.5, color: 'rgba(245,244,241,.28)', textTransform: 'uppercase', letterSpacing: '.09em', padding: '14px 10px 5px', fontWeight: 600 }}>
          Conta
        </div>
        {NAV_BOTTOM.map(item => (
          <NavItem key={item.to} item={item} active={route === item.to} navigate={navigate} />
        ))}
      </div>

      {/* Plan progress */}
      <div style={{ padding: 14 }}>
        <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 12, padding: '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(245,244,241,.62)' }}>Plano {mockUser.plan}</span>
            <span style={{ background: 'rgba(255,107,26,.12)', border: '1px solid rgba(255,107,26,.3)', color: '#FFB07A', borderRadius: 999, padding: '1px 9px', fontSize: 11.5, fontWeight: 500 }}>Pro</span>
          </div>
          <div style={{ width: '100%', height: 6, background: 'rgba(255,255,255,.08)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${usePct}%`, background: 'linear-gradient(90deg,#FF6B1A,#FF8A42)', borderRadius: 3, transition: 'width .3s ease' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11.5, color: 'rgba(245,244,241,.38)' }}>
            <span>{mockUser.generationsUsed}</span>
            <span>{mockUser.generationsLimit} gerações</span>
          </div>
        </div>
      </div>

      {/* User area with dropdown */}
      <div style={{ padding: '0 12px 16px', position: 'relative' }} ref={menuRef}>
        <div
          onClick={e => { e.stopPropagation(); setUserMenu(m => !m); }}
          style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px',
            borderRadius: 10, cursor: 'pointer',
            background: userMenu ? 'rgba(255,255,255,.06)' : 'transparent',
            transition: 'background .12s',
          }}
          onMouseEnter={e => { if (!userMenu) e.currentTarget.style.background = 'rgba(255,255,255,.04)'; }}
          onMouseLeave={e => { if (!userMenu) e.currentTarget.style.background = 'transparent'; }}
        >
          {/* Avatar */}
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,#FF6B1A,#FF8A42)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
            {mockUser.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{mockUser.name}</div>
            <div style={{ fontSize: 11, color: 'rgba(245,244,241,.38)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{mockUser.email}</div>
          </div>
          <ChevronDown size={14} style={{ color: 'rgba(245,244,241,.38)', flexShrink: 0, transform: userMenu ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
        </div>

        {/* Dropdown */}
        {userMenu && (
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'absolute', bottom: '100%', left: 12, right: 12,
              background: '#242424', border: '1px solid rgba(255,255,255,.1)',
              borderRadius: 12, overflow: 'hidden',
              boxShadow: '0 -8px 24px rgba(0,0,0,.5)', marginBottom: 4,
              animation: 'fadeUp .15s ease-out',
            }}
          >
            <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,.07)' }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{mockUser.name}</div>
              <div style={{ fontSize: 11.5, color: 'rgba(245,244,241,.45)', marginTop: 2 }}>{mockUser.email}</div>
            </div>
            {[
              { icon: User,     label: 'Meu perfil',      to: '/settings' },
              { icon: Settings, label: 'Configurações',   to: '/settings' },
              { icon: CreditCard, label: 'Plano & Cobrança', to: '/pricing' },
            ].map(({ icon: Icon, label, to }) => (
              <div key={label}
                onClick={() => { navigate(to); setUserMenu(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', cursor: 'pointer', fontSize: 13.5, color: 'rgba(245,244,241,.75)', transition: 'background .1s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.04)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <Icon size={15} strokeWidth={1.8} />{label}
              </div>
            ))}
            <div style={{ height: 1, background: 'rgba(255,255,255,.07)', margin: '4px 0' }} />
            <div
              onClick={() => { navigate('/login'); setUserMenu(false); }}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', cursor: 'pointer', fontSize: 13.5, color: '#F87171', transition: 'background .1s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(248,113,113,.06)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <LogOut size={15} strokeWidth={1.8} /> Sair da conta
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
