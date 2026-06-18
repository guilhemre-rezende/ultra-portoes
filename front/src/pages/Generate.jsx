import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Check, Zap, Download, FileText, Table2 } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';
import { mockTemplates, mockDataFiles, mockDataColumns, mockPreviewRows } from '../services/mockData';

const STEPS = [{ n: 1, label: 'Template' }, { n: 2, label: 'Dados' }, { n: 3, label: 'Mapeamento' }, { n: 4, label: 'Saída' }];

const INIT_MAPPING = { nome: 'Nome Completo', cpf: 'CPF', email: 'E-mail', valor_servico: 'Valor Serviço', data_inicio: 'Data Início', data_fim: 'Data Fim', forma_pagamento: 'Forma Pgto', endereco: 'Endereço' };

function DocPreview({ template, row }) {
  const r = row || { nome: '{{nome}}', cpf: '{{cpf}}', valor_servico: '{{valor_servico}}', data_inicio: '{{data_inicio}}', data_fim: '{{data_fim}}', forma_pagamento: '{{forma_pagamento}}', endereco: '{{endereco}}' };
  const isVar = v => v && v.startsWith('{{');
  const Var = ({ c }) => <span style={{ background: 'rgba(255,180,80,.18)', color: '#FFB07A', borderRadius: 3, padding: '0 3px', fontFamily: "'Geist Mono', monospace", fontSize: 12 }}>{c}</span>;
  const Val = ({ raw, text }) => isVar(raw) ? <Var c={raw} /> : <b style={{ color: '#333' }}>{text}</b>;
  return (
    <div style={{ background: '#fff', color: '#1a1a1a', padding: '48px 52px', fontFamily: 'Georgia, serif', fontSize: 13.5, lineHeight: 1.7, height: '100%', overflowY: 'auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 36, paddingBottom: 24, borderBottom: '2px solid #1a1a1a' }}>
        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: '#888', marginBottom: 8 }}>VITA CONSULTORIA LTDA · CNPJ 00.000.000/0001-00</div>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: '.06em', textTransform: 'uppercase', margin: 0 }}>{template?.name || 'Contrato de Prestação de Serviços'}</h2>
      </div>
      <p style={{ marginBottom: 18 }}>Pelo presente instrumento particular, de um lado, <Val raw={r.nome} text={r.nome} />, inscrito(a) no CPF sob o nº <Val raw={r.cpf} text={r.cpf} />, residente em <Val raw={r.endereco} text={r.endereco} /> ("CONTRATANTE");</p>
      <p style={{ marginBottom: 24 }}>e de outro lado, <b>VITA CONSULTORIA LTDA</b>, com sede à Av. Paulista, 1000, São Paulo – SP ("PRESTADOR"), têm entre si justo e acordado o seguinte:</p>
      <p style={{ fontWeight: 700, marginBottom: 10, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, textTransform: 'uppercase' }}>Cláusula 2ª – Do Valor</p>
      <p style={{ marginBottom: 24 }}>O CONTRATANTE pagará o valor de <Val raw={r.valor_servico} text={r.valor_servico} />, mediante <Val raw={r.forma_pagamento} text={r.forma_pagamento} />.</p>
      <p style={{ fontWeight: 700, marginBottom: 10, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, textTransform: 'uppercase' }}>Cláusula 3ª – Da Vigência</p>
      <p style={{ marginBottom: 36 }}>Vigência de <Val raw={r.data_inicio} text={r.data_inicio} /> a <Val raw={r.data_fim} text={r.data_fim} />, podendo ser prorrogado por mútuo acordo.</p>
      <div style={{ borderTop: '1px solid #ccc', paddingTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        {[{ label: 'CONTRATANTE', name: r.nome || '______________________' }, { label: 'PRESTADOR', name: 'Vita Consultoria Ltda' }].map(({ label, name }) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: 10, marginTop: 40 }}>
              <div>{isVar(name) ? <Var c={name} /> : name}</div>
              <div style={{ fontSize: 11, color: '#888', marginTop: 3 }}>{label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Generate() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [tplId, setTplId] = useState(window._gtSelectedTemplate || null);
  const [dataId, setDataId] = useState(null);
  const [mapping, setMapping] = useState(INIT_MAPPING);
  const [format, setFormat] = useState('docx');
  const [pattern, setPattern] = useState('{{nome}}_contrato');
  const [previewRow, setPreviewRow] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState('Preparando...');
  const [generated, setGenerated] = useState(false);

  const template = mockTemplates.find(t => t.id === tplId);
  const dataFile = mockDataFiles.find(d => d.id === dataId);
  const cols = dataId ? (mockDataColumns[dataId] || []) : [];
  const row = mockPreviewRows[previewRow] || null;
  const docsCount = dataFile ? dataFile.rows : 0;
  const canNext = step === 1 ? !!tplId : step === 2 ? !!dataId : true;

  const handleGenerate = () => {
    setGenerating(true); setProgress(0);
    const labels = ['Preparando arquivos...', 'Processando template...', 'Preenchendo dados...', 'Gerando documentos...', 'Compactando...', 'Finalizando...'];
    let p = 0;
    const iv = setInterval(() => {
      p += 3.5;
      if (p >= 100) { p = 100; clearInterval(iv); setTimeout(() => { setGenerating(false); setGenerated(true); }, 300); }
      setProgress(Math.round(p));
      setProgressLabel(labels[Math.floor((p / 100) * (labels.length - 1))]);
    }, 110);
  };

  const handleReset = () => { setGenerated(false); setStep(1); setTplId(null); setDataId(null); setProgress(0); };

  return (
    <AppLayout>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        <Topbar title="Gerar documentos" subtitle="4 passos para gerar seu lote completo" />

        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
          {/* Left panel */}
          <div style={{ width: 420, borderRight: '1px solid rgba(255,255,255,.07)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
            {/* Step indicators */}
            <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,.06)', display: 'flex', gap: 6 }}>
              {STEPS.map(s => (
                <div key={s.n} onClick={() => s.n < step && setStep(s.n)}
                  style={{ flex: 1, padding: '10px', borderRadius: 10, background: step === s.n ? 'rgba(255,107,26,.12)' : s.n < step ? 'rgba(74,222,128,.08)' : 'rgba(255,255,255,.03)', border: `1px solid ${step === s.n ? 'rgba(255,107,26,.35)' : s.n < step ? 'rgba(74,222,128,.2)' : 'rgba(255,255,255,.06)'}`, cursor: s.n < step ? 'pointer' : 'default', transition: 'all .15s' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 18, height: 18, borderRadius: '50%', background: step === s.n ? '#FF6B1A' : s.n < step ? '#4ADE80' : 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                      {s.n < step ? <Check size={11} strokeWidth={3} /> : s.n}
                    </div>
                    <span style={{ fontSize: 11.5, fontWeight: 600, color: step === s.n ? '#FF6B1A' : s.n < step ? '#4ADE80' : 'rgba(245,244,241,.45)' }}>{s.label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Step content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
              {/* Step 1: Template */}
              {step === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Selecione um template</div>
                  {mockTemplates.map(t => (
                    <div key={t.id} onClick={() => setTplId(t.id)}
                      style={{ padding: '12px 14px', borderRadius: 11, border: `1px solid ${tplId === t.id ? 'rgba(255,107,26,.4)' : 'rgba(255,255,255,.07)'}`, background: tplId === t.id ? 'rgba(255,107,26,.08)' : '#1a1a1a', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, transition: 'all .12s' }}>
                      <div style={{ width: 34, height: 34, borderRadius: 8, background: tplId === t.id ? 'rgba(255,107,26,.2)' : 'rgba(74,144,226,.12)', border: `1px solid ${tplId === t.id ? 'rgba(255,107,26,.35)' : 'rgba(74,144,226,.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: tplId === t.id ? '#FF6B1A' : '#60a5fa', flexShrink: 0 }}>
                        <FileText size={16} strokeWidth={1.8} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.name}</div>
                        <div style={{ fontSize: 11, color: 'rgba(245,244,241,.38)', marginTop: 2 }}>{t.vars} variáveis · {t.uses} gerações</div>
                      </div>
                      {tplId === t.id && <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#FF6B1A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Check size={11} strokeWidth={3} /></div>}
                    </div>
                  ))}
                </div>
              )}

              {/* Step 2: Data */}
              {step === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Selecione a planilha de dados</div>
                  {mockDataFiles.map(f => (
                    <div key={f.id} onClick={() => setDataId(f.id)}
                      style={{ padding: '12px 14px', borderRadius: 11, border: `1px solid ${dataId === f.id ? 'rgba(74,222,128,.4)' : 'rgba(255,255,255,.07)'}`, background: dataId === f.id ? 'rgba(74,222,128,.07)' : '#1a1a1a', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, transition: 'all .12s' }}>
                      <div style={{ width: 34, height: 34, borderRadius: 8, background: 'rgba(74,222,128,.12)', border: `1px solid rgba(74,222,128,${dataId === f.id ? .4 : .2})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4ADE80', flexShrink: 0 }}>
                        <Table2 size={16} strokeWidth={1.8} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</div>
                        <div style={{ fontSize: 11, color: 'rgba(245,244,241,.38)', marginTop: 2 }}>{f.rows} linhas · {f.cols} colunas · {f.size}</div>
                      </div>
                      {dataId === f.id && <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#4ADE80', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Check size={11} strokeWidth={3} color="#000" /></div>}
                    </div>
                  ))}
                </div>
              )}

              {/* Step 3: Mapping */}
              {step === 3 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>Mapeamento de variáveis</div>
                  <div style={{ fontSize: 12, color: 'rgba(245,244,241,.45)', marginBottom: 6 }}>Conecte cada variável do template a uma coluna da planilha.</div>
                  {Object.entries(mapping).map(([varName, colName]) => (
                    <div key={varName} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1, background: 'rgba(255,107,26,.1)', border: '1px solid rgba(255,107,26,.25)', borderRadius: 8, padding: '8px 12px', fontFamily: "'Geist Mono', monospace", fontSize: 12, color: '#FFB07A' }}>{`{{${varName}}}`}</div>
                      <ChevronRight size={14} style={{ color: 'rgba(245,244,241,.3)', flexShrink: 0 }} />
                      <select value={colName} onChange={e => setMapping(m => ({ ...m, [varName]: e.target.value }))}
                        style={{ flex: 1, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.1)', borderRadius: 8, padding: '8px 12px', color: '#f5f4f1', fontSize: 13, cursor: 'pointer', outline: 'none' }}>
                        {cols.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                        <option value="">— não mapear —</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}

              {/* Step 4: Output */}
              {step === 4 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Configurações de saída</div>
                  <div>
                    <div style={{ fontSize: 12, color: 'rgba(245,244,241,.55)', fontWeight: 500, marginBottom: 8 }}>Formato do arquivo</div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      {['docx', 'pdf'].map(f => (
                        <div key={f} onClick={() => setFormat(f)} style={{ flex: 1, padding: '12px', borderRadius: 10, border: `1px solid ${format === f ? 'rgba(255,107,26,.4)' : 'rgba(255,255,255,.08)'}`, background: format === f ? 'rgba(255,107,26,.1)' : '#1a1a1a', cursor: 'pointer', textAlign: 'center', transition: 'all .12s' }}>
                          <div style={{ fontFamily: "'Geist Mono', monospace", fontWeight: 700, fontSize: 16, color: format === f ? '#FF6B1A' : 'rgba(245,244,241,.6)', textTransform: 'uppercase' }}>.{f}</div>
                          <div style={{ fontSize: 11, color: 'rgba(245,244,241,.35)', marginTop: 3 }}>{f === 'docx' ? 'Editável' : 'Somente leitura'}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: 'rgba(245,244,241,.55)', fontWeight: 500, marginBottom: 8 }}>Padrão de nomenclatura</div>
                    <input value={pattern} onChange={e => setPattern(e.target.value)} style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid rgba(255,255,255,.1)', borderRadius: 9, color: '#f5f4f1', fontFamily: "'Geist Mono', monospace", fontSize: 13, outline: 'none' }} />
                    <div style={{ fontSize: 11, color: 'rgba(245,244,241,.35)', marginTop: 6 }}>Ex.: Ana_Silva_contrato.{format}</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ fontSize: 11.5, color: 'rgba(245,244,241,.38)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 600, marginBottom: 4 }}>Resumo</div>
                    {[['Template', template?.name || '—'], ['Planilha', dataFile?.name || '—'], ['Documentos', `${docsCount} arquivos`], ['Formato', `.${format.toUpperCase()}`]].map(([k, v]) => (
                      <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                        <span style={{ color: 'rgba(245,244,241,.45)' }}>{k}</span>
                        <span style={{ fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 200, textAlign: 'right' }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div style={{ padding: '14px 20px', borderTop: '1px solid rgba(255,255,255,.07)', display: 'flex', gap: 10 }}>
              {step > 1 && (
                <button onClick={() => setStep(s => s - 1)} style={{ height: 38, padding: '0 16px', borderRadius: 999, background: '#1a1a1a', border: '1px solid rgba(255,255,255,.07)', color: 'rgba(245,244,241,.62)', fontFamily: 'inherit', fontSize: 13.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
                  <ChevronLeft size={15} /> Voltar
                </button>
              )}
              <div style={{ flex: 1 }} />
              {step < 4
                ? <button onClick={() => setStep(s => s + 1)} disabled={!canNext} style={{ height: 38, padding: '0 16px', borderRadius: 999, background: canNext ? '#FF6B1A' : 'rgba(255,107,26,.3)', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 600, cursor: canNext ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: 7 }}>
                    Próximo <ChevronRight size={15} />
                  </button>
                : <button onClick={handleGenerate} disabled={generating} style={{ minWidth: 160, height: 38, padding: '0 20px', borderRadius: 999, background: generating ? 'rgba(255,107,26,.5)' : '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 600, cursor: generating ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Zap size={16} strokeWidth={2} /> {generating ? `Gerando... ${progress}%` : `Gerar ${docsCount} documentos`}
                  </button>}
            </div>
          </div>

          {/* Right panel: document preview */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0f0f0f', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,.06)', display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 12, color: 'rgba(245,244,241,.38)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 600 }}>Prévia do documento</span>
                {row && <span style={{ marginLeft: 12, fontSize: 12, color: 'rgba(245,244,241,.5)' }}>· {row.nome}</span>}
              </div>
              {mockPreviewRows.length > 1 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button onClick={() => setPreviewRow(r => Math.max(0, r - 1))} disabled={previewRow === 0} style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: previewRow === 0 ? 'not-allowed' : 'pointer', opacity: previewRow === 0 ? .4 : 1, color: 'rgba(245,244,241,.7)' }}>
                    <ChevronLeft size={13} />
                  </button>
                  <span style={{ fontSize: 12, color: 'rgba(245,244,241,.45)', minWidth: 60, textAlign: 'center' }}>Linha {previewRow + 1}/{mockPreviewRows.length}</span>
                  <button onClick={() => setPreviewRow(r => Math.min(mockPreviewRows.length - 1, r + 1))} disabled={previewRow === mockPreviewRows.length - 1} style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: previewRow === mockPreviewRows.length - 1 ? 'not-allowed' : 'pointer', opacity: previewRow === mockPreviewRows.length - 1 ? .4 : 1, color: 'rgba(245,244,241,.7)' }}>
                    <ChevronRight size={13} />
                  </button>
                </div>
              )}
            </div>

            <div style={{ flex: 1, overflow: 'hidden', padding: '24px', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
              <div style={{ width: '100%', maxWidth: 680, height: '100%', borderRadius: 12, border: '1px solid rgba(255,255,255,.1)', boxShadow: '0 20px 60px rgba(0,0,0,.6)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                {/* Title bar */}
                <div style={{ height: 36, background: '#f0ede6', borderBottom: '1px solid rgba(0,0,0,.08)', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 7, flexShrink: 0 }}>
                  {['#FF5F57', '#FFBD2E', '#28CA41'].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />)}
                  <div style={{ flex: 1, margin: '0 14px', height: 22, background: 'rgba(0,0,0,.06)', borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 10, color: 'rgba(0,0,0,.4)', fontFamily: "'Geist Mono', monospace" }}>{template?.name || 'documento'}.{format}</span>
                  </div>
                </div>
                <div style={{ flex: 1, overflow: 'auto' }}><DocPreview template={template} row={row} /></div>
              </div>
            </div>
          </div>

          {/* Progress overlay */}
          {generating && (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.8)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
              <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,.1)', borderRadius: 20, padding: '40px 48px', width: 420, textAlign: 'center', animation: 'fadeUp .2s ease-out' }}>
                <div style={{ width: 64, height: 64, borderRadius: 18, background: 'rgba(255,107,26,.15)', border: '1px solid rgba(255,107,26,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#FF6B1A' }}>
                  <Zap size={28} className="gt-pulse" />
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 22, letterSpacing: '-0.02em', marginBottom: 6 }}>Gerando documentos</h3>
                <p style={{ fontSize: 13.5, color: 'rgba(245,244,241,.5)', marginBottom: 24 }}>{progressLabel}</p>
                <div style={{ width: '100%', height: 8, background: 'rgba(255,255,255,.08)', borderRadius: 4, overflow: 'hidden', marginBottom: 10 }}>
                  <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg,#FF6B1A,#FF8A42)', borderRadius: 4, transition: 'width .15s ease' }} />
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, color: 'rgba(245,244,241,.45)' }}>{progress}% · {Math.round((progress / 100) * docsCount)} de {docsCount} documentos</div>
              </div>
            </div>
          )}

          {/* Success overlay */}
          {generated && (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.85)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
              <div style={{ background: '#161616', border: '1px solid rgba(74,222,128,.3)', borderRadius: 20, padding: '44px 52px', width: 460, textAlign: 'center', animation: 'fadeUp .25s ease-out' }}>
                <div style={{ width: 72, height: 72, borderRadius: 20, background: 'rgba(74,222,128,.15)', border: '1px solid rgba(74,222,128,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px', color: '#4ADE80' }}>
                  <Check size={36} strokeWidth={2.5} />
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: '-0.03em', marginBottom: 8 }}>Geração concluída!</h3>
                <p style={{ fontSize: 14, color: 'rgba(245,244,241,.55)', lineHeight: 1.6, marginBottom: 6 }}>
                  <b style={{ color: '#f5f4f1' }}>{docsCount}</b> documentos gerados com sucesso.
                </p>
                <p style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, color: 'rgba(245,244,241,.35)', marginBottom: 28 }}>3.2s · {(docsCount * .15).toFixed(1)} MB</p>
                <button onClick={() => { setGenerated(false); navigate('/history'); }} style={{ width: '100%', height: 46, borderRadius: 999, background: '#FF6B1A', color: '#fff', border: 'none', fontFamily: 'inherit', fontSize: 14.5, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }} onMouseEnter={e => e.currentTarget.style.background = '#FF8A42'} onMouseLeave={e => e.currentTarget.style.background = '#FF6B1A'}>
                  <Download size={17} /> Baixar .zip
                </button>
                <button onClick={handleReset} style={{ marginTop: 14, background: 'none', border: 'none', color: 'rgba(245,244,241,.45)', fontFamily: 'inherit', fontSize: 13, cursor: 'pointer' }}>
                  Gerar novamente
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
