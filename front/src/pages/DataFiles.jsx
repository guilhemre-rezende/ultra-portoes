import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Upload, RefreshCw, Zap, Table2 } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';
import { mockDataFiles, mockDataColumns, typeColor } from '../services/mockData';

const TAG_COLORS = {
  blue:    { bg:'rgba(96,165,250,.12)', border:'rgba(96,165,250,.3)',  color:'#93c5fd'  },
  orange:  { bg:'rgba(255,107,26,.12)', border:'rgba(255,107,26,.3)', color:'#FFB07A'  },
  green:   { bg:'rgba(74,222,128,.12)', border:'rgba(74,222,128,.3)', color:'#86efac'  },
  yellow:  { bg:'rgba(250,204,21,.12)', border:'rgba(250,204,21,.3)', color:'#fde047'  },
  default: { bg:'#1f1f1f',             border:'rgba(255,255,255,.07)',color:'rgba(245,244,241,.62)' },
};
function Tag({ children, color = 'default' }) {
  const c = TAG_COLORS[color] || TAG_COLORS.default;
  return <span style={{ display:'inline-flex',alignItems:'center',gap:5,height:22,padding:'0 9px',borderRadius:999,fontSize:11.5,fontWeight:500,background:c.bg,border:`1px solid ${c.border}`,color:c.color }}>{children}</span>;
}

const PREVIEW_DATA = [
  ['Ana Silva','123.456.789-01','ana@empresa.com','R$ 5.000,00','01/07/2025'],
  ['Bruno Santos','234.567.890-12','bruno@corp.com','R$ 8.500,00','15/07/2025'],
  ['Carla Mendes','345.678.901-23','carla@biz.io','R$ 3.200,00','01/08/2025'],
  ['Diego Lima','456.789.012-34','diego@ltd.com','R$ 6.800,00','15/08/2025'],
  ['Eva Pereira','567.890.123-45','eva@co.com','R$ 4.100,00','01/09/2025'],
];

function UploadModal({ open, onClose }) {
  const [dragging, setDragging] = useState(false);
  if (!open) return null;
  return (
    <div style={{ position:'fixed',inset:0,background:'rgba(0,0,0,.7)',backdropFilter:'blur(4px)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000 }} onClick={onClose}>
      <div style={{ background:'#161616',border:'1px solid rgba(255,255,255,.1)',borderRadius:20,width:520,maxWidth:'90vw',animation:'fadeUp .2s ease-out' }} onClick={e=>e.stopPropagation()}>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',padding:'20px 24px 0' }}>
          <h3 style={{ fontFamily:"'Space Grotesk',sans-serif",fontWeight:600,fontSize:20,letterSpacing:'-0.02em' }}>Nova planilha de dados</h3>
          <button onClick={onClose} style={{ width:32,height:32,borderRadius:8,background:'rgba(255,255,255,.06)',border:'1px solid rgba(255,255,255,.08)',color:'rgba(245,244,241,.6)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div style={{ padding:24,display:'flex',flexDirection:'column',gap:16 }}>
          <div onDragOver={e=>{e.preventDefault();setDragging(true)}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false)}}
            style={{ border:`2px dashed ${dragging?'#4ADE80':'rgba(255,255,255,.12)'}`,borderRadius:14,padding:'40px 24px',textAlign:'center',background:dragging?'rgba(74,222,128,.04)':'rgba(255,255,255,.02)',transition:'all .15s',cursor:'pointer' }}>
            <div style={{ width:48,height:48,borderRadius:14,background:'rgba(74,222,128,.1)',border:'1px solid rgba(74,222,128,.25)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px',color:'#4ADE80' }}>
              <Table2 size={22} strokeWidth={1.8} />
            </div>
            <div style={{ fontWeight:600,fontSize:15,marginBottom:6 }}>Arraste sua planilha aqui</div>
            <div style={{ fontSize:13,color:'rgba(245,244,241,.45)',marginBottom:16 }}>ou clique para selecionar · .xlsx, .xls, .csv</div>
            <button style={{ height:32,padding:'0 14px',borderRadius:999,background:'#1a1a1a',border:'1px solid rgba(255,255,255,.07)',color:'rgba(245,244,241,.7)',fontFamily:'inherit',fontSize:12.5,cursor:'pointer',display:'inline-flex',alignItems:'center',gap:6 }}>
              <Upload size={14}/> Selecionar arquivo
            </button>
          </div>
          <div style={{ display:'flex',gap:10,justifyContent:'flex-end' }}>
            <button onClick={onClose} style={{ height:38,padding:'0 16px',borderRadius:999,background:'#1a1a1a',border:'1px solid rgba(255,255,255,.07)',color:'rgba(245,244,241,.62)',fontFamily:'inherit',fontSize:13.5,cursor:'pointer' }}>Cancelar</button>
            <button onClick={onClose} style={{ height:38,padding:'0 16px',borderRadius:999,background:'#FF6B1A',color:'#fff',border:'none',fontFamily:'inherit',fontSize:13.5,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:7 }}>
              <Upload size={15}/> Importar planilha
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DataFiles() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(mockDataFiles[0]);
  const [uploadModal, setUploadModal] = useState(false);
  const cols = mockDataColumns[selected.id] || [];

  return (
    <AppLayout>
      <div style={{ display:'flex',flexDirection:'column',height:'100%',overflow:'hidden' }}>
        <Topbar title="Meus Dados" subtitle="Planilhas Excel conectadas" actions={
          <button onClick={() => setUploadModal(true)} style={{ height:30,padding:'0 12px',borderRadius:999,background:'#FF6B1A',color:'#fff',border:'none',fontFamily:'inherit',fontSize:12.5,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:6 }}>
            <Upload size={14}/> Nova planilha
          </button>
        }/>

        <div style={{ flex:1,display:'flex',overflow:'hidden' }}>
          {/* File list */}
          <div style={{ width:280,borderRight:'1px solid rgba(255,255,255,.07)',display:'flex',flexDirection:'column',flexShrink:0 }}>
            <div style={{ padding:'16px 16px 8px',borderBottom:'1px solid rgba(255,255,255,.05)' }}>
              <div style={{ display:'flex',alignItems:'center',gap:8,height:34,padding:'0 10px',borderRadius:8,background:'#1a1a1a',border:'1px solid rgba(255,255,255,.07)' }}>
                <Search size={13} style={{color:'rgba(245,244,241,.35)',flexShrink:0}}/>
                <input placeholder="Buscar planilha..." style={{ flex:1,background:'none',border:'none',color:'#f5f4f1',fontSize:12.5,outline:'none' }}/>
              </div>
            </div>
            <div style={{ flex:1,overflowY:'auto',padding:8 }}>
              {mockDataFiles.map(f => {
                const isActive = selected.id === f.id;
                return (
                  <div key={f.id} onClick={() => setSelected(f)}
                    style={{ padding:'12px 14px',borderRadius:10,cursor:'pointer',background:isActive?'#1f1f1f':'transparent',border:isActive?'1px solid rgba(255,255,255,.09)':'1px solid transparent',marginBottom:4,transition:'all .1s' }}
                    onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,.04)'; }}
                    onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                  >
                    <div style={{ display:'flex',alignItems:'center',gap:10 }}>
                      <div style={{ width:32,height:32,borderRadius:8,background:'rgba(74,222,128,.12)',border:'1px solid rgba(74,222,128,.2)',display:'flex',alignItems:'center',justifyContent:'center',color:'#4ADE80',flexShrink:0 }}>
                        <Table2 size={15} strokeWidth={1.8}/>
                      </div>
                      <div style={{ flex:1,minWidth:0 }}>
                        <div style={{ fontSize:13,fontWeight:500,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',color:isActive?'#f5f4f1':'rgba(245,244,241,.75)' }}>{f.name}</div>
                        <div style={{ fontSize:11,color:'rgba(245,244,241,.35)',marginTop:2 }}>{f.rows} linhas · {f.cols} colunas</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ padding:12,borderTop:'1px solid rgba(255,255,255,.06)' }}>
              <button onClick={() => setUploadModal(true)} style={{ width:'100%',height:32,borderRadius:8,background:'#1a1a1a',border:'1px solid rgba(255,255,255,.07)',color:'rgba(245,244,241,.62)',fontFamily:'inherit',fontSize:12.5,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:6 }}>
                <Upload size={13}/> Adicionar planilha
              </button>
            </div>
          </div>

          {/* Detail */}
          <div style={{ flex:1,display:'flex',flexDirection:'column',overflow:'hidden' }}>
            <div style={{ padding:'20px 28px',borderBottom:'1px solid rgba(255,255,255,.07)',display:'flex',alignItems:'center',justifyContent:'space-between',flexShrink:0 }}>
              <div style={{ display:'flex',alignItems:'center',gap:16 }}>
                <div style={{ width:48,height:48,borderRadius:12,background:'rgba(74,222,128,.12)',border:'1px solid rgba(74,222,128,.2)',display:'flex',alignItems:'center',justifyContent:'center',color:'#4ADE80' }}>
                  <Table2 size={22} strokeWidth={1.8}/>
                </div>
                <div>
                  <h3 style={{ fontFamily:"'Space Grotesk',sans-serif",fontWeight:600,fontSize:18,letterSpacing:'-0.02em' }}>{selected.name}</h3>
                  <div style={{ display:'flex',gap:12,marginTop:4 }}>
                    <span style={{ fontSize:12,color:'rgba(245,244,241,.45)' }}>{selected.rows} linhas · {selected.cols} colunas · {selected.size}</span>
                    <span style={{ fontSize:12,color:'rgba(245,244,241,.35)' }}>Atualizado {selected.lastUpdated}</span>
                  </div>
                </div>
              </div>
              <div style={{ display:'flex',gap:8 }}>
                <button style={{ height:30,padding:'0 12px',borderRadius:999,background:'#1a1a1a',border:'1px solid rgba(255,255,255,.07)',color:'rgba(245,244,241,.7)',fontFamily:'inherit',fontSize:12.5,cursor:'pointer',display:'flex',alignItems:'center',gap:6 }}>
                  <RefreshCw size={13} strokeWidth={1.8}/> Atualizar
                </button>
                <button onClick={() => navigate('/generate')} style={{ height:30,padding:'0 12px',borderRadius:999,background:'#FF6B1A',color:'#fff',border:'none',fontFamily:'inherit',fontSize:12.5,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:6 }}>
                  <Zap size={13} strokeWidth={2}/> Usar na geração
                </button>
              </div>
            </div>

            <div style={{ flex:1,overflowY:'auto',padding:'20px 28px',display:'flex',flexDirection:'column',gap:20 }}>
              {selected.templates.length > 0 && (
                <div>
                  <div style={{ fontSize:11.5,color:'rgba(245,244,241,.38)',textTransform:'uppercase',letterSpacing:'.08em',fontWeight:600,marginBottom:10 }}>Templates vinculados</div>
                  <div style={{ display:'flex',gap:8,flexWrap:'wrap' }}>
                    {selected.templates.map(tn => (
                      <span key={tn} style={{ display:'inline-flex',alignItems:'center',gap:5,height:22,padding:'0 9px',borderRadius:999,fontSize:11.5,fontWeight:500,background:'rgba(96,165,250,.12)',border:'1px solid rgba(96,165,250,.3)',color:'#93c5fd' }}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> {tn}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div style={{ fontSize:11.5,color:'rgba(245,244,241,.38)',textTransform:'uppercase',letterSpacing:'.08em',fontWeight:600,marginBottom:10 }}>
                  Colunas detectadas ({cols.length})
                </div>
                <div style={{ display:'flex',flexWrap:'wrap',gap:8 }}>
                  {cols.map(c => (
                    <div key={c.name} style={{ display:'flex',alignItems:'center',gap:7,background:'#1a1a1a',border:'1px solid rgba(255,255,255,.07)',borderRadius:8,padding:'7px 12px' }}>
                      <span style={{ fontSize:13,fontWeight:500 }}>{c.name}</span>
                      <Tag color={typeColor[c.type] || 'default'}>{c.type}</Tag>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize:11.5,color:'rgba(245,244,241,.38)',textTransform:'uppercase',letterSpacing:'.08em',fontWeight:600,marginBottom:10 }}>
                  Prévia dos dados (5 de {selected.rows} linhas)
                </div>
                <div style={{ background:'#1a1a1a',border:'1px solid rgba(255,255,255,.07)',borderRadius:12,overflow:'auto' }}>
                  <table className="gt-table">
                    <thead>
                      <tr>{cols.slice(0,5).map(c => <th key={c.name}>{c.name}</th>)}</tr>
                    </thead>
                    <tbody>
                      {PREVIEW_DATA.map((row, i) => (
                        <tr key={i}>{row.map((cell, j) => <td key={j} style={{ fontFamily: j===1||j===3 ? "'Geist Mono',monospace" : undefined, fontSize: j===1||j===3 ? 12.5 : 13.5 }}>{cell}</td>)}</tr>
                      ))}
                      <tr><td colSpan={5} style={{ textAlign:'center',padding:'10px 14px',color:'rgba(245,244,241,.3)',fontSize:12,borderBottom:'none' }}>+ {selected.rows - 5} linhas adicionais...</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <UploadModal open={uploadModal} onClose={() => setUploadModal(false)} />
    </AppLayout>
  );
}
