import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { projects } from '../data/projects';
import type { Project } from '../types';

const statusTone: Record<string, string> = {
  '进行中': 'badge-progress',
  '已完成': 'badge-completed',
  '规划中': 'badge-planned',
  '实验中': 'badge-archived',
};

function StatusBadge({ status }: { status: Project['status'] }) {
  return <span className={`status-badge pixel-font ${statusTone[status] || 'badge-planned'}`}>{status}</span>;
}

function AgentArchitecture() {
  const box = (x: number, y: number, w: number, h: number, label: string, sub?: string) => (
    <g key={`${label}-${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} fill="#211719" stroke="#98745A" strokeWidth="1.5" />
      <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} fill="none" stroke="#2A2022" strokeWidth="1" />
      <text x={x + w / 2} y={y + (sub ? 18 : 22)} textAnchor="middle" fill="#E5D8CE" fontSize="9" fontFamily="'Silkscreen', monospace">{label}</text>
      {sub && <text x={x + w / 2} y={y + 31} textAnchor="middle" fill="#B8A79A" fontSize="7" fontFamily="'IBM Plex Mono', monospace">{sub}</text>}
    </g>
  );
  const arrow = (x1: number, y1: number, x2: number, y2: number) => (
    <g key={`a-${x1}-${y1}-${x2}-${y2}`}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#B52E32" strokeWidth="1.5" />
      <polygon points={x2 === x1 ? `${x2},${y2} ${x2 - 3},${y2 - 5} ${x2 + 3},${y2 - 5}` : `${x2},${y2} ${x2 - 5},${y2 - 3} ${x2 - 5},${y2 + 3}`} fill="#B52E32" />
    </g>
  );
  return (
    <svg viewBox="0 0 360 470" className="arch-svg" role="img" aria-label="Enterprise Agent Platform 架构示意图">
      <defs><pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M 8 0 L 0 0 0 8" fill="none" stroke="#211719" strokeWidth="0.5" /></pattern></defs>
      <rect x="0" y="0" width="360" height="470" fill="#151012" />
      <rect x="0" y="0" width="360" height="470" fill="url(#grid)" opacity="0.35" />
      <text x="180" y="24" textAnchor="middle" fill="#98745A" fontSize="9" fontFamily="'Silkscreen', monospace" letterSpacing="1">AGENT BACKEND FLOW</text>
      <line x1="40" y1="34" x2="320" y2="34" stroke="#2A2022" strokeWidth="1" />
      {box(110, 50, 140, 38, '用户请求', 'HTTP / Client')}
      {arrow(180, 88, 180, 112)}
      {box(110, 112, 140, 38, 'FastAPI', 'Async REST + Pydantic')}
      {arrow(180, 150, 180, 174)}
      {box(110, 174, 140, 38, 'LangGraph', 'State / Nodes / Edges')}
      {arrow(180, 212, 180, 236)}
      {box(110, 236, 140, 38, '模型推理', 'LLM Reasoning')}
      {arrow(180, 274, 180, 298)}
      {box(110, 298, 140, 40, 'Tool Calling', 'Register / Validate / Exec')}
      {arrow(180, 338, 180, 362)}
      {box(110, 362, 140, 38, '工具执行', 'Timeout / Retry / Confirm')}
      <path d="M250 381 L300 381 L300 255 L250 255" fill="none" stroke="#98745A" strokeWidth="1.5" />
      <polygon points="250,255 258,252 258,258" fill="#98745A" />
      <text x="305" y="322" fill="#98745A" fontSize="6.5" fontFamily="'IBM Plex Mono', monospace" transform="rotate(90 305 322)">结果回传</text>
      <path d="M110 131 L50 131 L50 430 L110 430" fill="none" stroke="#B52E32" strokeWidth="1.5" />
      <polygon points="110,430 102,427 102,433" fill="#B52E32" />
      <text x="38" y="285" fill="#B52E32" fontSize="7" fontFamily="'IBM Plex Mono', monospace" transform="rotate(-90 38 285)">SSE 流式响应 / 状态事件</text>
      {box(110, 412, 140, 38, 'SSE 流式响应', 'Incremental Events')}
    </svg>
  );
}

function FileTransferArchitecture() {
  return (
    <svg viewBox="0 0 360 420" className="arch-svg" role="img" aria-label="分布式文件传输系统架构示意图">
      <defs><pattern id="grid2" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M 8 0 L 0 0 0 8" fill="none" stroke="#211719" strokeWidth="0.5" /></pattern></defs>
      <rect x="0" y="0" width="360" height="420" fill="#151012" />
      <rect x="0" y="0" width="360" height="420" fill="url(#grid2)" opacity="0.35" />
      <text x="180" y="24" textAnchor="middle" fill="#98745A" fontSize="9" fontFamily="'Silkscreen', monospace" letterSpacing="1">DISTRIBUTED FILE TRANSFER</text>
      <line x1="40" y1="34" x2="320" y2="34" stroke="#2A2022" strokeWidth="1" />
      <rect x="30" y="60" width="90" height="46" fill="#211719" stroke="#98745A" strokeWidth="1.5" />
      <text x="75" y="80" textAnchor="middle" fill="#E5D8CE" fontSize="9" fontFamily="'Silkscreen', monospace">CLIENT A</text>
      <text x="75" y="96" textAnchor="middle" fill="#B8A79A" fontSize="7" fontFamily="'IBM Plex Mono', monospace">file chunks</text>
      <rect x="240" y="60" width="90" height="46" fill="#211719" stroke="#98745A" strokeWidth="1.5" />
      <text x="285" y="80" textAnchor="middle" fill="#E5D8CE" fontSize="9" fontFamily="'Silkscreen', monospace">CLIENT B</text>
      <text x="285" y="96" textAnchor="middle" fill="#B8A79A" fontSize="7" fontFamily="'IBM Plex Mono', monospace">file chunks</text>
      <line x1="75" y1="106" x2="75" y2="150" stroke="#B52E32" strokeWidth="1.5" />
      <line x1="75" y1="150" x2="150" y2="150" stroke="#B52E32" strokeWidth="1.5" />
      <line x1="285" y1="106" x2="285" y2="150" stroke="#B52E32" strokeWidth="1.5" />
      <line x1="285" y1="150" x2="210" y2="150" stroke="#B52E32" strokeWidth="1.5" />
      <polygon points="150,150 142,147 142,153" fill="#B52E32" />
      <polygon points="210,150 218,147 218,153" fill="#B52E32" />
      <rect x="110" y="132" width="140" height="44" fill="#211719" stroke="#B52E32" strokeWidth="1.5" />
      <text x="180" y="152" textAnchor="middle" fill="#E5D8CE" fontSize="9" fontFamily="'Silkscreen', monospace">TCP PROTOCOL</text>
      <text x="180" y="167" textAnchor="middle" fill="#B8A79A" fontSize="7" fontFamily="'IBM Plex Mono', monospace">custom app-layer framing</text>
      <line x1="180" y1="176" x2="180" y2="200" stroke="#B52E32" strokeWidth="1.5" />
      <polygon points="180,200 177,192 183,192" fill="#B52E32" />
      <rect x="95" y="200" width="170" height="44" fill="#211719" stroke="#98745A" strokeWidth="1.5" />
      <text x="180" y="220" textAnchor="middle" fill="#E5D8CE" fontSize="9" fontFamily="'Silkscreen', monospace">TASK QUEUE</text>
      <text x="180" y="235" textAnchor="middle" fill="#B8A79A" fontSize="7" fontFamily="'IBM Plex Mono', monospace">dispatch / schedule / retry</text>
      <line x1="180" y1="244" x2="180" y2="268" stroke="#B52E32" strokeWidth="1.5" />
      <polygon points="180,268 177,260 183,260" fill="#B52E32" />
      <rect x="60" y="268" width="240" height="58" fill="#1A1416" stroke="#98745A" strokeWidth="1.5" />
      <text x="180" y="286" textAnchor="middle" fill="#E5D8CE" fontSize="9" fontFamily="'Silkscreen', monospace">THREAD POOL</text>
      <g fill="#211719" stroke="#B52E32" strokeWidth="1">{[75,125,175,225].map((x) => <rect key={x} x={x} y={294} width={44} height={20} />)}</g>
      <g fill="#E5D8CE" fontSize="7" fontFamily="'IBM Plex Mono', monospace" textAnchor="middle">{[97,147,197,247].map((x) => <text key={x} x={x} y={308}>WORKER</text>)}</g>
      <line x1="180" y1="326" x2="180" y2="350" stroke="#B52E32" strokeWidth="1.5" />
      <polygon points="180,350 177,342 183,342" fill="#B52E32" />
      <rect x="50" y="350" width="260" height="54" fill="#211719" stroke="#98745A" strokeWidth="1.5" />
      <text x="180" y="368" textAnchor="middle" fill="#E5D8CE" fontSize="8" fontFamily="'Silkscreen', monospace">TRANSFER CAPABILITIES</text>
      <text x="180" y="384" textAnchor="middle" fill="#B8A79A" fontSize="7" fontFamily="'IBM Plex Mono', monospace">分片 / 合并 / 断点续传 / 完整性校验</text>
      <text x="180" y="397" textAnchor="middle" fill="#B8A79A" fontSize="7" fontFamily="'IBM Plex Mono', monospace">节点发现 · 状态监测 · 错误重试</text>
    </svg>
  );
}

function GenericArchitecture({ project }: { project: Project }) {
  return (
    <div className="generic-arch">
      <p className="generic-arch-title pixel-font">ARCHITECTURE NOTES</p>
      <ul className="bullet-list">
        {project.architecture.map((line, i) => (
          <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{line}</span></li>
        ))}
      </ul>
      <div className="generic-arch-block">
        <p className="meta-label pixel-font">FOCUS</p>
        <div className="tag-list">
          {project.focus.map((f) => <span key={f} className="tag-chip">{f}</span>)}
        </div>
      </div>
      <p className="generic-arch-note">该项目当前以文字架构记录为主；图示会随真实实现进度补充。</p>
    </div>
  );
}

export function ProjectsPage() {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? '');
  const selected = projects.find((p) => p.id === selectedId) ?? projects[0];

  return (
    <>
      <section className="page page-left" aria-labelledby="projects-heading">
        <header className="page-header">
          <p className="page-kicker pixel-font">PROJECT WORKSHOP</p>
          <h2 id="projects-heading" className="page-title">项目工坊</h2>
          <p className="page-subtitle">正在构建与已落地的工程项目</p>
        </header>

        <div className="project-list">
          {projects.map((p) => {
            const active = p.id === selected.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`project-card ${active ? 'is-active' : ''}`}
                onClick={() => setSelectedId(p.id)}
                aria-pressed={active}
                aria-label={`查看 ${p.name} 概览`}
              >
                <div className="project-card-top">
                  <div className="project-card-title-wrap">
                    <h3 className="project-card-name">
                      <span className="project-card-name-en">{p.name}</span>
                      <span className="project-card-name-zh">{p.tagline}</span>
                    </h3>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <p className="project-card-meta">
                  <span className="meta-label pixel-font">TIME</span>
                  <span className="meta-value">{p.period}</span>
                </p>
                <p className="project-brief">{p.summary}</p>
                <div className="tag-list tag-list-compact">
                  {p.tags.slice(0, 5).map((tag) => <span key={tag} className="tag-chip">{tag}</span>)}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="page page-right" aria-labelledby="arch-heading">
        <header className="page-header page-header-right">
          <p className="page-kicker pixel-font">DETAIL</p>
          <h2 id="arch-heading" className="page-title page-title-sm">项目概览</h2>
          <p className="page-subtitle">选中项目的架构与入口</p>
        </header>

        {!selected ? (
          <div className="empty-state">
            <p className="empty-state-title pixel-font">NO PROJECTS YET</p>
            <p className="empty-state-text">暂无公开项目。这里会在有真实进展时持续更新。</p>
          </div>
        ) : (
          <div className="arch-panel">
            <div className="arch-panel-head">
              <div>
                <span className="arch-project-name">{selected.name}</span>
                <p className="arch-project-tagline">{selected.tagline}</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>

            <div className="arch-diagram-wrap">
              {selected.id === 'enterprise-agent-platform' ? <AgentArchitecture /> :
               selected.id === 'distributed-file-transfer' ? <FileTransferArchitecture /> :
               <GenericArchitecture project={selected} />}
            </div>

            <div className="arch-tags">
              <p className="arch-tags-label pixel-font">TECH STACK</p>
              <ul className="tag-list">
                {selected.tags.map((tag) => <li key={tag} className="tag-chip">{tag}</li>)}
              </ul>
            </div>

            <div className="detail-entry">
              <NavLink className="pixel-btn" to={`/projects/${selected.id}`}>查看项目详情 →</NavLink>
              <span className="detail-entry-note">独立页面，支持直接访问/刷新</span>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
