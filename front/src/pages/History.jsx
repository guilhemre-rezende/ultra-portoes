import { useState } from 'react';
import { Search, Download, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';
import { mockHistory } from '../services/mockData';

export default function History() {
  const [filter, setFilter] = useState('todos');
  const [search, setSearch] = useState('');

  const totalDocs = mockHistory.reduce((a, h) => a + (h.status === 'done' ? h.docs : 0), 0);
  const errors = mockHistory.filter(h => h.status === 'error').length;

  const filtered = mockHistory.filter(h => {
    if (filter === 'concluidos' && h.status !== 'done') return false;
    if (filter === 'erros' && h.status !== 'error') return false;
    if (search && !h.template.toLowerCase().includes(search.toLowerCase()) && !h.dataFile.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <AppLayout>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        <Topbar
          title="Histórico"
          subtitle="Todas as gerações realizadas"
          actions={
            <button style={{ height: 30, padding: '0 12px', borderRadius: 999, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', color: 'rgba(245,244,241,.7)', fontFamily: 'inherit', fontSize: 12.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              <RefreshCw size={13} strokeWidth={1.8} /> Atualizar
            </button>
          }
        />

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Stats */}
          <div style={{ display: 'flex', gap: 14 }}>
            {[
              { label: 'Gerações no mês',     value: mockHistory.length,          color: '#f5f4f1'  },
              { label: 'Documentos gerados',  value: totalDocs.toLocaleString('pt-BR'), color: '#4ADE80'  },
              { label: 'Erros',               value: errors,                       color: errors ? '#F87171' : 'rgba(245,244,241,.38)' },
              { label: 'Tempo médio',         value: '1.8s',                      color: '#60a5fa'  },
            ].map(({ label, value, color }) => (
              <div key={label} style={{ flex: 1, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 12, padding: '16px 18px' }}>
                <div style={{ fontSize: 11, color: 'rgba(245,244,241,.38)', textTransform: 'uppercase', letterSpacing: '.07em', fontWeight: 600, marginBottom: 6 }}>{label}</div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: '-0.03em', color }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, height: 36, padding: '0 12px', borderRadius: 9, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)' }}>
              <Search size={14} style={{ color: 'rgba(245,244,241,.35)', flexShrink: 0 }} />
              <input
                placeholder="Buscar por template ou planilha..."
                value={search} onChange={e => setSearch(e.target.value)}
                style={{ flex: 1, background: 'none', border: 'none', color: '#f5f4f1', fontSize: 13, outline: 'none' }}
              />
            </div>
            {['todos', 'concluidos', 'erros'].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ height: 36, padding: '0 14px', borderRadius: 999, fontFamily: 'inherit', fontSize: 12.5, fontWeight: 500, border: '1px solid', borderColor: filter === f ? 'rgba(255,107,26,.4)' : 'rgba(255,255,255,.07)', background: filter === f ? 'rgba(255,107,26,.1)' : 'transparent', color: filter === f ? '#FF6B1A' : 'rgba(245,244,241,.55)', cursor: 'pointer', textTransform: 'capitalize', transition: 'all .15s' }}>
                {f}
              </button>
            ))}
          </div>

          {/* Table */}
          <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 14, overflow: 'hidden' }}>
            <table className="gt-table">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Template</th>
                  <th>Planilha</th>
                  <th style={{ textAlign: 'right' }}>Docs</th>
                  <th style={{ textAlign: 'right' }}>Tempo</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Ação</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px 14px', color: 'rgba(245,244,241,.3)', fontSize: 13 }}>Nenhum resultado encontrado.</td></tr>
                ) : filtered.map(h => (
                  <tr key={h.id}>
                    <td style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: 'rgba(245,244,241,.5)', whiteSpace: 'nowrap' }}>{h.date}</td>
                    <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 500 }}>{h.template}</td>
                    <td style={{ color: 'rgba(245,244,241,.6)', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.dataFile}</td>
                    <td style={{ textAlign: 'right', fontFamily: "'Geist Mono', monospace", fontWeight: 600 }}>{h.docs}</td>
                    <td style={{ textAlign: 'right', fontFamily: "'Geist Mono', monospace", fontSize: 12.5, color: 'rgba(245,244,241,.45)' }}>{h.time}</td>
                    <td>
                      {h.status === 'done'
                        ? <span style={{ display:'inline-flex',alignItems:'center',gap:5,background:'rgba(74,222,128,.12)',border:'1px solid rgba(74,222,128,.3)',color:'#86efac',borderRadius:999,padding:'1px 9px',fontSize:11.5 }}><CheckCircle size={11}/>Concluído</span>
                        : <span style={{ display:'inline-flex',alignItems:'center',gap:5,background:'rgba(248,113,113,.12)',border:'1px solid rgba(248,113,113,.3)',color:'#F87171',borderRadius:999,padding:'1px 9px',fontSize:11.5 }}><XCircle size={11}/>Erro</span>}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      {h.status === 'done'
                        ? <button style={{ height:28,padding:'0 10px',borderRadius:999,background:'#1a1a1a',border:'1px solid rgba(255,255,255,.07)',color:'rgba(245,244,241,.6)',fontFamily:'inherit',fontSize:12,cursor:'pointer',display:'inline-flex',alignItems:'center',gap:5 }}><Download size={12}/>Baixar</button>
                        : <button style={{ height:28,padding:'0 10px',borderRadius:999,background:'transparent',border:'1px solid rgba(255,255,255,.12)',color:'rgba(245,244,241,.7)',fontFamily:'inherit',fontSize:12,cursor:'pointer',display:'inline-flex',alignItems:'center',gap:5 }}><RefreshCw size={12}/>Tentar novamente</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
