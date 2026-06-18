import { useNavigate } from 'react-router-dom';
import { Zap, FileText, Table2, Package, CheckCircle } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';
import { mockUser, mockTemplates, mockDataFiles, mockHistory } from '../services/mockData';

function StatCard({ label, value, sub, color, Icon }) {
  const bg = { orange: 'rgba(255,107,26,.15)', green: 'rgba(74,222,128,.12)', blue: 'rgba(96,165,250,.12)', default: 'rgba(255,255,255,.06)' };
  const ic = { orange: '#FF6B1A', green: '#4ADE80', blue: '#60a5fa', default: 'rgba(245,244,241,.4)' };
  return (
    <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 14, padding: '20px 22px', flex: 1, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <span style={{ fontSize: 12, color: 'rgba(245,244,241,.45)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.06em' }}>{label}</span>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: bg[color] || bg.default, display: 'flex', alignItems: 'center', justifyContent: 'center', color: ic[color] || ic.default }}>
          <Icon size={16} strokeWidth={1.8} />
        </div>
      </div>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 32, letterSpacing: '-0.04em', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12, color: 'rgba(245,244,241,.38)', marginTop: 6 }}>{sub}</div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const pinned = mockTemplates.filter(t => t.pinned);
  const recent = mockHistory.slice(0, 5);
  const usePct = Math.round((mockUser.generationsUsed / mockUser.generationsLimit) * 100);
  const totalRows = mockDataFiles.reduce((a, f) => a + f.rows, 0);

  return (
    <AppLayout>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        <Topbar title={`${greeting}, ${mockUser.name.split(' ')[0]}.`} subtitle="17 de junho de 2025 · Plano Pro" />

        <div style={{ flex: 1, overflowY: 'auto', padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Stats */}
          <div style={{ display: 'flex', gap: 16 }}>
            <StatCard label="Gerações hoje"      value="12"                       sub="+3 desde ontem"                                        color="orange"  Icon={Zap} />
            <StatCard label="Este mês"           value={mockUser.generationsUsed} sub={`de ${mockUser.generationsLimit} disponíveis (${usePct}%)`} color="blue"    Icon={Package} />
            <StatCard label="Templates"          value={mockTemplates.length}     sub="2 favoritos fixados"                                   color="green"   Icon={FileText} />
            <StatCard label="Arquivos de dados"  value={mockDataFiles.length}     sub={`${totalRows} linhas no total`}                        color="default" Icon={Table2} />
          </div>

          {/* CTA + Plan */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16 }}>
            <div style={{ background: 'linear-gradient(135deg,rgba(255,107,26,.18) 0%,rgba(255,107,26,.04) 60%),#1a1a1a', border: '1px solid rgba(255,107,26,.3)', borderRadius: 16, padding: '28px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden', position: 'relative' }}>
              <div style={{ position: 'absolute', right: -20, top: -20, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,107,26,.12),transparent 70%)', pointerEvents: 'none' }} />
              <div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: 'rgba(255,107,26,.8)', letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 10 }}>AÇÃO PRINCIPAL</div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 26, letterSpacing: '-0.025em', marginBottom: 8 }}>Gerar documentos agora</h3>
                <p style={{ fontSize: 13.5, color: 'rgba(245,244,241,.55)', lineHeight: 1.5, maxWidth: 400 }}>Selecione um template + planilha e gere todo o lote em segundos.</p>
              </div>
              <button onClick={() => navigate('/generate')} style={{ height: 46, padding: '0 22px', borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 14.5, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, transition: 'background .15s' }} onMouseEnter={e => e.currentTarget.style.background = '#FF8A42'} onMouseLeave={e => e.currentTarget.style.background = '#FF6B1A'}>
                <Zap size={17} strokeWidth={2} /> Começar geração
              </button>
            </div>

            <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 16, padding: '24px 26px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 12, color: 'rgba(245,244,241,.38)', marginBottom: 3 }}>Plano atual</div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 10 }}>
                    Pro <span style={{ background: 'rgba(255,107,26,.12)', border: '1px solid rgba(255,107,26,.3)', color: '#FFB07A', borderRadius: 999, padding: '1px 9px', fontSize: 11.5, fontWeight: 500 }}>Ativo</span>
                  </div>
                </div>
                <button onClick={() => navigate('/pricing')} style={{ height: 30, padding: '0 12px', borderRadius: 999, background: 'transparent', border: '1px solid rgba(255,255,255,.12)', color: '#f5f4f1', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 500, cursor: 'pointer' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.04)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  Upgrade
                </button>
              </div>
              <div style={{ width: '100%', height: 6, background: 'rgba(255,255,255,.08)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${usePct}%`, background: 'linear-gradient(90deg,#FF6B1A,#FF8A42)', borderRadius: 3, transition: 'width .3s ease' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12 }}>
                <span style={{ color: 'rgba(245,244,241,.55)' }}><b style={{ color: '#f5f4f1' }}>{mockUser.generationsUsed}</b> usadas</span>
                <span style={{ color: 'rgba(245,244,241,.38)' }}>{mockUser.generationsLimit - mockUser.generationsUsed} restantes</span>
              </div>
              <div style={{ marginTop: 14, padding: '10px 12px', background: 'rgba(255,107,26,.08)', borderRadius: 8, border: '1px solid rgba(255,107,26,.2)', fontSize: 12, color: 'rgba(255,107,26,.9)', lineHeight: 1.5 }}>
                Você usou <b>{usePct}%</b> do limite. Renova em 14 dias.
              </div>
            </div>
          </div>

          {/* Pinned templates + Recent */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16, letterSpacing: '-0.02em' }}>Templates favoritos</h3>
                <button onClick={() => navigate('/templates')} style={{ height: 30, padding: '0 12px', borderRadius: 999, background: 'transparent', border: '1px solid rgba(255,255,255,.12)', color: 'rgba(245,244,241,.7)', fontFamily: 'inherit', fontSize: 12.5, cursor: 'pointer' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.04)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  Ver todos
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {pinned.map(t => (
                  <div key={t.id} style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 12, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', transition: 'border-color .15s' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,.12)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,.07)'}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(74,144,226,.15)', border: '1px solid rgba(74,144,226,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa', flexShrink: 0 }}>
                      <FileText size={18} strokeWidth={1.8} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.name}</div>
                      <div style={{ fontSize: 11.5, color: 'rgba(245,244,241,.38)', marginTop: 3 }}>{t.vars} variáveis · {t.uses} gerações</div>
                    </div>
                    <button onClick={() => navigate('/generate')} style={{ height: 30, padding: '0 12px', borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }} onMouseEnter={e => e.currentTarget.style.background = '#FF8A42'} onMouseLeave={e => e.currentTarget.style.background = '#FF6B1A'}>
                      <Zap size={13} strokeWidth={2} /> Gerar
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16, letterSpacing: '-0.02em' }}>Atividade recente</h3>
                <button onClick={() => navigate('/history')} style={{ height: 30, padding: '0 12px', borderRadius: 999, background: 'transparent', border: '1px solid rgba(255,255,255,.12)', color: 'rgba(245,244,241,.7)', fontFamily: 'inherit', fontSize: 12.5, cursor: 'pointer' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.04)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  Histórico
                </button>
              </div>
              <div style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', borderRadius: 12, overflow: 'hidden' }}>
                <table className="gt-table">
                  <thead><tr><th>Template</th><th>Docs</th><th>Status</th></tr></thead>
                  <tbody>
                    {recent.map(h => (
                      <tr key={h.id}>
                        <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.template}</td>
                        <td style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 500 }}>{h.docs}</td>
                        <td>
                          {h.status === 'done'
                            ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(74,222,128,.12)', border: '1px solid rgba(74,222,128,.3)', color: '#86efac', borderRadius: 999, padding: '1px 9px', fontSize: 11.5 }}><CheckCircle size={11} />Concluído</span>
                            : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(248,113,113,.12)', border: '1px solid rgba(248,113,113,.3)', color: '#F87171', borderRadius: 999, padding: '1px 9px', fontSize: 11.5 }}>Erro</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
