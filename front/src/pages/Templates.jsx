import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Upload, Plus, Zap, Edit2, Eye, Trash2, Star, MoreHorizontal } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';
import { mockTemplates, catColor } from '../services/mockData';

const TAG_COLORS = {
  blue:    { bg: 'rgba(96,165,250,.12)',  border: 'rgba(96,165,250,.3)',   color: '#93c5fd'  },
  orange:  { bg: 'rgba(255,107,26,.12)', border: 'rgba(255,107,26,.3)',  color: '#FFB07A'  },
  green:   { bg: 'rgba(74,222,128,.12)', border: 'rgba(74,222,128,.3)',  color: '#86efac'  },
  yellow:  { bg: 'rgba(250,204,21,.12)', border: 'rgba(250,204,21,.3)',  color: '#fde047'  },
  default: { bg: '#1f1f1f',              border: 'rgba(255,255,255,.07)', color: 'rgba(245,244,241,.62)' },
};

function Tag({ children, color = 'default' }) {
  const c = TAG_COLORS[color] || TAG_COLORS.default;
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, height: 22, padding: '0 9px', borderRadius: 999, fontSize: 11.5, fontWeight: 500, background: c.bg, border: `1px solid ${c.border}`, color: c.color }}>{children}</span>;
}

function TemplateCard({ t, onGenerate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hov, setHov] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: hov ? '#1f1f1f' : '#1a1a1a', border: hov ? '1px solid rgba(255,255,255,.12)' : '1px solid rgba(255,255,255,.07)', borderRadius: 14, padding: 20, display: 'flex', flexDirection: 'column', gap: 14, transition: 'all .15s', position: 'relative' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ width: 44, height: 44, borderRadius: 11, background: 'rgba(74,144,226,.15)', border: '1px solid rgba(74,144,226,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa', flexShrink: 0 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3, marginBottom: 5 }}>{t.name}</div>
          <Tag color={catColor[t.category] || 'default'}>{t.category}</Tag>
        </div>
        <div style={{ position: 'relative' }}>
          <button onClick={() => setMenuOpen(m => !m)} style={{ width: 30, height: 30, borderRadius: 7, background: menuOpen ? 'rgba(255,255,255,.08)' : 'transparent', border: '1px solid', borderColor: menuOpen ? 'rgba(255,255,255,.12)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(245,244,241,.4)', cursor: 'pointer' }}>
            <MoreHorizontal size={15} />
          </button>
          {menuOpen && (
            <div style={{ position: 'absolute', right: 0, top: 36, background: '#242424', border: '1px solid rgba(255,255,255,.1)', borderRadius: 10, overflow: 'hidden', zIndex: 50, width: 160, boxShadow: '0 8px 24px rgba(0,0,0,.5)' }} onClick={() => setMenuOpen(false)}>
              {[
                { icon: Eye,    label: 'Visualizar' },
                { icon: Edit2,  label: 'Editar' },
                { icon: Star,   label: t.pinned ? 'Desafixar' : 'Fixar favorito' },
                { icon: Trash2, label: 'Excluir', danger: true },
              ].map(({ icon: Icon, label, danger }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px 14px', cursor: 'pointer', color: danger ? '#F87171' : 'rgba(245,244,241,.75)', fontSize: 13, transition: 'background .1s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.04)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <Icon size={14} strokeWidth={1.8} />{label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 14 }}>
        {[['Variáveis', t.vars, '#FFB07A'], ['Gerações', t.uses, '#f5f4f1']].map(([l, v, c]) => (
          <div key={l} style={{ flex: 1, background: 'rgba(255,255,255,.04)', borderRadius: 8, padding: '8px 12px' }}>
            <div style={{ fontSize: 10.5, color: 'rgba(245,244,241,.38)', marginBottom: 3, textTransform: 'uppercase', letterSpacing: '.06em' }}>{l}</div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontWeight: 600, fontSize: 18, color: c }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 11.5, color: 'rgba(245,244,241,.35)' }}>Último uso: {t.lastUsed}</div>

      <div style={{ display: 'flex', gap: 8, paddingTop: 4, borderTop: '1px solid rgba(255,255,255,.06)' }}>
        <button onClick={() => onGenerate(t)} style={{ flex: 1, height: 30, borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }} onMouseEnter={e => e.currentTarget.style.background = '#FF8A42'} onMouseLeave={e => e.currentTarget.style.background = '#FF6B1A'}>
          <Zap size={13} strokeWidth={2} /> Gerar
        </button>
        <button style={{ flex: 1, height: 30, borderRadius: 999, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', color: 'rgba(245,244,241,.62)', fontFamily: 'inherit', fontSize: 12.5, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }} onMouseEnter={e => { e.currentTarget.style.background = '#1f1f1f'; e.currentTarget.style.color = '#f5f4f1'; }} onMouseLeave={e => { e.currentTarget.style.background = '#1a1a1a'; e.currentTarget.style.color = 'rgba(245,244,241,.62)'; }}>
          <Edit2 size={13} strokeWidth={1.8} /> Editar
        </button>
      </div>
    </div>
  );
}

function UploadModal({ open, onClose }) {
  const [dragging, setDragging] = useState(false);
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={onClose}>
      <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,.1)', borderRadius: 20, width: 520, maxWidth: '90vw', animation: 'fadeUp .2s ease-out' }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 0' }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 20, letterSpacing: '-0.02em' }}>Novo template</h3>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.08)', color: 'rgba(245,244,241,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); }}
            style={{ border: `2px dashed ${dragging ? '#FF6B1A' : 'rgba(255,255,255,.12)'}`, borderRadius: 14, padding: '40px 24px', textAlign: 'center', background: dragging ? 'rgba(255,107,26,.06)' : 'rgba(255,255,255,.02)', transition: 'all .15s', cursor: 'pointer' }}
          >
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,107,26,.1)', border: '1px solid rgba(255,107,26,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', color: '#FF6B1A' }}>
              <Upload size={22} strokeWidth={1.8} />
            </div>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 6 }}>Arraste o arquivo aqui</div>
            <div style={{ fontSize: 13, color: 'rgba(245,244,241,.45)', marginBottom: 16 }}>ou clique para selecionar · .docx, .doc</div>
            <button style={{ height: 32, padding: '0 14px', borderRadius: 999, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', color: 'rgba(245,244,241,.7)', fontFamily: 'inherit', fontSize: 12.5, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Upload size={14} /> Selecionar arquivo
            </button>
          </div>
          <div style={{ background: 'rgba(255,107,26,.06)', border: '1px solid rgba(255,107,26,.2)', borderRadius: 10, padding: '12px 14px', fontSize: 12.5, color: 'rgba(245,244,241,.65)', lineHeight: 1.6 }}>
            💡 <b style={{ color: 'rgba(245,244,241,.85)' }}>Dica:</b> Use {'{{nome}}'}, {'{{valor}}'}, {'{{data}}'} no Word para definir variáveis automáticas.
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button onClick={onClose} style={{ height: 38, padding: '0 16px', borderRadius: 999, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', color: 'rgba(245,244,241,.62)', fontFamily: 'inherit', fontSize: 13.5, cursor: 'pointer' }}>Cancelar</button>
            <button onClick={onClose} style={{ height: 38, padding: '0 16px', borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
              <Upload size={15} /> Fazer upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Templates() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('todos');
  const [search, setSearch] = useState('');
  const [uploadModal, setUploadModal] = useState(false);

  const filtered = mockTemplates.filter(t => {
    if (filter === 'favoritos' && !t.pinned) return false;
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleGenerate = (t) => {
    window._gtSelectedTemplate = t.id;
    navigate('/generate');
  };

  return (
    <AppLayout>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        <Topbar
          title="Meus Templates"
          subtitle="Modelos Word reutilizáveis"
          actions={
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setUploadModal(true)} style={{ height: 30, padding: '0 12px', borderRadius: 999, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', color: 'rgba(245,244,241,.7)', fontFamily: 'inherit', fontSize: 12.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Upload size={14} /> Upload
              </button>
              <button onClick={() => setUploadModal(true)} style={{ height: 30, padding: '0 12px', borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Plus size={14} /> Novo template
              </button>
            </div>
          }
        />

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, height: 38, padding: '0 12px', borderRadius: 10, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)' }}>
              <Search size={15} style={{ color: 'rgba(245,244,241,.35)', flexShrink: 0 }} />
              <input placeholder="Buscar template..." value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1, background: 'none', border: 'none', color: '#f5f4f1', fontSize: 13.5, outline: 'none' }} />
            </div>
            {['todos', 'favoritos', 'recentes'].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ height: 38, padding: '0 16px', borderRadius: 999, fontFamily: 'inherit', fontSize: 13, fontWeight: 500, border: '1px solid', borderColor: filter === f ? 'rgba(255,107,26,.4)' : 'rgba(255,255,255,.07)', background: filter === f ? 'rgba(255,107,26,.1)' : 'transparent', color: filter === f ? '#FF6B1A' : 'rgba(245,244,241,.55)', cursor: 'pointer', textTransform: 'capitalize', transition: 'all .15s' }}>
                {f}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: '60px 24px', color: 'rgba(245,244,241,.38)', textAlign: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              </div>
              <div style={{ fontWeight: 600, fontSize: 15, color: 'rgba(245,244,241,.62)' }}>Nenhum template encontrado</div>
              <div style={{ fontSize: 13, maxWidth: 300, lineHeight: 1.5 }}>Suba um arquivo .docx para criar seu primeiro template.</div>
              <button onClick={() => setUploadModal(true)} style={{ height: 32, padding: '0 14px', borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                <Upload size={14} /> Fazer upload
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {filtered.map(t => <TemplateCard key={t.id} t={t} onGenerate={handleGenerate} />)}
            </div>
          )}
        </div>
      </div>
      <UploadModal open={uploadModal} onClose={() => setUploadModal(false)} />
    </AppLayout>
  );
}
