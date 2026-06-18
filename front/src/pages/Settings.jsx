import { useState } from 'react';
import { User, Shield, Key, Mail, Edit2, Check, Copy, CheckCircle } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';
import { mockUser } from '../services/mockData';

function Toggle({ value, onChange }) {
  return (
    <div onClick={() => onChange(!value)} style={{ width: 44, height: 24, borderRadius: 12, background: value ? '#FF6B1A' : 'rgba(255,255,255,.12)', position: 'relative', cursor: 'pointer', transition: 'background .2s', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 3, left: value ? 20 : 3, width: 18, height: 18, borderRadius: 9, background: '#fff', transition: 'left .2s', boxShadow: '0 1px 4px rgba(0,0,0,.3)' }} />
    </div>
  );
}

const TABS = [
  { key: 'perfil',        icon: User,   label: 'Perfil'         },
  { key: 'seguranca',     icon: Shield, label: 'Segurança'      },
  { key: 'api',           icon: Key,    label: 'API'            },
  { key: 'notificacoes',  icon: Mail,   label: 'Notificações'   },
];

function Avatar({ name, size = 64 }) {
  const ini = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: 'linear-gradient(135deg,#FF6B1A,#FF8A42)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * .38, fontWeight: 600, color: '#fff', flexShrink: 0, letterSpacing: '-0.02em' }}>{ini}</div>
  );
}

function TabPerfil() {
  const [name, setName] = useState(mockUser.name);
  const [email, setEmail] = useState(mockUser.email);
  const [company, setCompany] = useState(mockUser.company);
  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div style={{ maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 20, letterSpacing: '-0.02em', marginBottom: 4 }}>Perfil</h3>
        <p style={{ fontSize: 13.5, color: 'rgba(245,244,241,.45)' }}>Informações da sua conta e empresa.</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 20, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 14 }}>
        <Avatar name={name} size={64} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 2 }}>{name}</div>
          <div style={{ fontSize: 13, color: 'rgba(245,244,241,.45)' }}>{email}</div>
        </div>
        <button style={{ height: 30, padding: '0 12px', borderRadius: 999, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', color: 'rgba(245,244,241,.62)', fontFamily: 'inherit', fontSize: 12.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Edit2 size={13} /> Alterar foto
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {[['Nome completo', name, setName], ['E-mail', email, setEmail]].map(([l, v, s]) => (
            <div key={l}>
              <label style={{ fontSize: 12, color: 'rgba(245,244,241,.55)', fontWeight: 500, display: 'block', marginBottom: 6 }}>{l}</label>
              <input value={v} onChange={e => s(e.target.value)} style={{ width: '100%', height: 42, padding: '0 14px', borderRadius: 10, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.1)', color: '#f5f4f1', fontSize: 14, outline: 'none' }} />
            </div>
          ))}
        </div>
        <div>
          <label style={{ fontSize: 12, color: 'rgba(245,244,241,.55)', fontWeight: 500, display: 'block', marginBottom: 6 }}>Empresa</label>
          <input value={company} onChange={e => setCompany(e.target.value)} style={{ width: '100%', height: 42, padding: '0 14px', borderRadius: 10, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.1)', color: '#f5f4f1', fontSize: 14, outline: 'none' }} />
        </div>
        <div>
          <label style={{ fontSize: 12, color: 'rgba(245,244,241,.55)', fontWeight: 500, display: 'block', marginBottom: 6 }}>Fuso horário</label>
          <select style={{ width: '100%', height: 42, padding: '0 14px', borderRadius: 10, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.1)', color: '#f5f4f1', fontSize: 14, outline: 'none', cursor: 'pointer' }}>
            <option>America/Sao_Paulo (UTC-3)</option>
            <option>America/New_York (UTC-5)</option>
            <option>Europe/Lisbon (UTC+0/+1)</option>
          </select>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={handleSave} style={{ height: 38, padding: '0 16px', borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
          {saved ? <><Check size={15} /> Salvo!</> : 'Salvar alterações'}
        </button>
        <button style={{ height: 38, padding: '0 16px', borderRadius: 999, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', color: 'rgba(245,244,241,.62)', fontFamily: 'inherit', fontSize: 13.5, cursor: 'pointer' }}>Descartar</button>
      </div>
    </div>
  );
}

function TabSeguranca() {
  const [twoFA, setTwoFA] = useState(false);
  return (
    <div style={{ maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 20, letterSpacing: '-0.02em', marginBottom: 4 }}>Segurança</h3>
        <p style={{ fontSize: 13.5, color: 'rgba(245,244,241,.45)' }}>Gerencie sua senha e autenticação em duas etapas.</p>
      </div>
      <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 14, padding: 24 }}>
        <h4 style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Alterar senha</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {['Senha atual', 'Nova senha', 'Confirmar nova senha'].map(l => (
            <div key={l}>
              <label style={{ fontSize: 12, color: 'rgba(245,244,241,.55)', fontWeight: 500, display: 'block', marginBottom: 6 }}>{l}</label>
              <input type="password" placeholder="••••••••" style={{ width: '100%', height: 42, padding: '0 14px', borderRadius: 10, background: '#111', border: '1px solid rgba(255,255,255,.1)', color: '#f5f4f1', fontSize: 14, outline: 'none' }} />
            </div>
          ))}
          <button style={{ height: 30, padding: '0 14px', borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', alignSelf: 'flex-start' }}>
            Atualizar senha
          </button>
        </div>
      </div>
      <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 14, padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Autenticação em duas etapas</h4>
            <p style={{ fontSize: 13, color: 'rgba(245,244,241,.45)' }}>Adicione uma camada extra de segurança.</p>
          </div>
          <Toggle value={twoFA} onChange={setTwoFA} />
        </div>
        {twoFA && <div style={{ marginTop: 16, padding: 14, background: 'rgba(74,222,128,.06)', border: '1px solid rgba(74,222,128,.2)', borderRadius: 10, fontSize: 13, color: 'rgba(245,244,241,.65)' }}>2FA ativo via aplicativo autenticador.</div>}
      </div>
    </div>
  );
}

function TabAPI() {
  const [copied, setCopied] = useState(false);
  const apiKey = 'gt_pk_live_Xk9mN3pQrT7vW2sL8aY4cE6dH0jF5nM';
  const handleCopy = () => { setCopied(true); setTimeout(() => setCopied(false), 1800); };
  return (
    <div style={{ maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 20, letterSpacing: '-0.02em', marginBottom: 4 }}>API</h3>
        <p style={{ fontSize: 13.5, color: 'rgba(245,244,241,.45)' }}>Integre o GT nos seus sistemas via API REST.</p>
      </div>
      <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 14, padding: '22px 24px' }}>
        <h4 style={{ fontWeight: 600, fontSize: 15, marginBottom: 14 }}>Chave de API</h4>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1, height: 42, padding: '0 14px', borderRadius: 10, background: '#111', border: '1px solid rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
            <span style={{ fontFamily: "'Geist Mono',monospace", fontSize: 12, color: 'rgba(245,244,241,.7)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{apiKey}</span>
          </div>
          <button onClick={handleCopy} style={{ height: 42, padding: '0 14px', borderRadius: 10, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', color: copied ? '#4ADE80' : 'rgba(245,244,241,.7)', fontFamily: 'inherit', fontSize: 13.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
            {copied ? <><Check size={14} /> Copiado!</> : <><Copy size={14} /> Copiar</>}
          </button>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, height: 22, padding: '0 9px', borderRadius: 999, fontSize: 11.5, fontWeight: 500, background: 'rgba(74,222,128,.12)', border: '1px solid rgba(74,222,128,.3)', color: '#86efac' }}>
            <CheckCircle size={11} /> Ativo
          </span>
          <span style={{ fontSize: 12, color: 'rgba(245,244,241,.38)' }}>Criado em 01/01/2025 · Nunca expira</span>
        </div>
      </div>
      <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 14, padding: '22px 24px' }}>
        <h4 style={{ fontWeight: 600, fontSize: 15, marginBottom: 6 }}>Webhook URL</h4>
        <p style={{ fontSize: 13, color: 'rgba(245,244,241,.45)', marginBottom: 14 }}>Receba notificações quando uma geração for concluída.</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <input placeholder="https://seu-dominio.com/webhook" style={{ flex: 1, height: 42, padding: '0 14px', borderRadius: 10, background: '#111', border: '1px solid rgba(255,255,255,.1)', color: '#f5f4f1', fontSize: 13.5, fontFamily: "'Geist Mono',monospace", outline: 'none' }} />
          <button style={{ height: 42, padding: '0 16px', borderRadius: 10, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>Salvar</button>
        </div>
      </div>
    </div>
  );
}

function TabNotificacoes() {
  const [notifs, setNotifs] = useState({ geracaoConcluida: true, limitePlano: true, novidades: false, relatorioSemanal: true });
  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const items = [
    { key: 'geracaoConcluida', label: 'Geração concluída',         desc: 'E-mail quando um lote terminar de processar.' },
    { key: 'limitePlano',      label: 'Alertas de limite do plano', desc: 'Aviso ao atingir 80% e 100% do limite mensal.' },
    { key: 'novidades',        label: 'Novidades e funcionalidades',desc: 'Fique por dentro das atualizações do produto.' },
    { key: 'relatorioSemanal', label: 'Relatório semanal',          desc: 'Resumo das gerações toda segunda-feira.' },
  ];
  return (
    <div style={{ maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 20, letterSpacing: '-0.02em', marginBottom: 4 }}>Notificações</h3>
        <p style={{ fontSize: 13.5, color: 'rgba(245,244,241,.45)' }}>Escolha quando e como quer ser notificado.</p>
      </div>
      <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 14, overflow: 'hidden' }}>
        {items.map(({ key, label, desc }, i, arr) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,.06)' : 'none' }}>
            <div style={{ flex: 1, paddingRight: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 3 }}>{label}</div>
              <div style={{ fontSize: 12.5, color: 'rgba(245,244,241,.45)' }}>{desc}</div>
            </div>
            <Toggle value={notifs[key]} onChange={v => setNotifs(n => ({ ...n, [key]: v }))} />
          </div>
        ))}
      </div>
      <button onClick={handleSave} style={{ height: 30, padding: '0 14px', borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 7 }}>
        {saved ? <><Check size={14} /> Salvo!</> : 'Salvar preferências'}
      </button>
    </div>
  );
}

export default function Settings() {
  const [tab, setTab] = useState('perfil');
  const content = { perfil: <TabPerfil />, seguranca: <TabSeguranca />, api: <TabAPI />, notificacoes: <TabNotificacoes /> };
  return (
    <AppLayout>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        <Topbar title="Configurações" subtitle="Gerencie sua conta e preferências" />
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Sidebar tabs */}
          <div style={{ width: 210, borderRight: '1px solid rgba(255,255,255,.07)', padding: '16px 12px', flexShrink: 0 }}>
            {TABS.map(({ key, icon: Icon, label }) => {
              const active = tab === key;
              return (
                <div key={key} onClick={() => setTab(key)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 9, cursor: 'pointer', background: active ? '#1f1f1f' : 'transparent', color: active ? '#f5f4f1' : 'rgba(245,244,241,.55)', marginBottom: 4, transition: 'all .12s' }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,.04)'; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
                >
                  <Icon size={16} strokeWidth={1.8} style={{ color: active ? '#FF6B1A' : 'rgba(245,244,241,.38)' }} />
                  <span style={{ fontSize: 13.5, fontWeight: active ? 500 : 400 }}>{label}</span>
                </div>
              );
            })}
          </div>
          {/* Content */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '28px 36px' }}>
            {content[tab]}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
