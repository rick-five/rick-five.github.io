import { useState } from 'react';
import { developmentLogs } from '../data/developmentLogs';

export function DevLogPage() {
  const [selectedId, setSelectedId] = useState(developmentLogs[0]?.id ?? '');
  const selected = developmentLogs.find((l) => l.id === selectedId) ?? developmentLogs[0];

  return (
    <>
      <section className="page page-left" aria-labelledby="logs-heading">
        <header className="page-header">
          <p className="page-kicker pixel-font">DEV LOG</p>
          <h2 id="logs-heading" className="page-title">开发日志</h2>
          <p className="page-subtitle">持续记录决策、问题、修复与阶段进展</p>
        </header>

        <div className="timeline">
          {developmentLogs.map((log) => (
            <button
              key={log.id}
              type="button"
              className={`timeline-item ${selected?.id === log.id ? 'is-active' : ''}`}
              onClick={() => setSelectedId(log.id)}
              aria-pressed={selected?.id === log.id}
            >
              <div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span className="log-date pixel-font">{log.date}</span>
                  <span className="log-project">{log.project}</span>
                </div>
                <h3 className="timeline-title">{log.title}</h3>
                <p className="timeline-summary">{log.summary}</p>
                <div className="tag-list tag-list-compact">
                  {log.tags.map((t) => <span key={t} className="tag-chip">{t}</span>)}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="page page-right" aria-labelledby="log-detail-heading">
        <header className="page-header page-header-right">
          <p className="page-kicker pixel-font">ENTRY</p>
          <h2 id="log-detail-heading" className="page-title page-title-sm">日志详情</h2>
          <p className="page-subtitle">记录细节与下一步</p>
        </header>

        {!selected ? (
          <div className="empty-state">
            <p className="empty-state-title pixel-font">NO LOGS</p>
            <p className="empty-state-text">暂无日志记录。</p>
          </div>
        ) : (
          <article className="log-detail">
            <div className="detail-meta">
              <span className="log-date pixel-font">{selected.date}</span>
              <span className="detail-period">{selected.project}</span>
            </div>
            <h3 className="log-detail-title">{selected.title}</h3>
            <div className="tag-list">
              {selected.tags.map((t) => <span key={t} className="tag-chip">{t}</span>)}
            </div>

            <div className="detail-section">
              <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 摘要</h4>
              <p className="detail-text">{selected.summary}</p>
            </div>

            <div className="detail-section">
              <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 详细记录</h4>
              <ul className="bullet-list">
                {selected.details.map((d, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{d}</span></li>)}
              </ul>
            </div>

            {selected.next && selected.next.length > 0 && (
              <div className="detail-section">
                <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 下一步</h4>
                <ul className="bullet-list">
                  {selected.next.map((n, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{n}</span></li>)}
                </ul>
              </div>
            )}
          </article>
        )}
      </section>
    </>
  );
}
