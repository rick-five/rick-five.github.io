import { useState } from 'react';
import { contributions } from '../data/contributions';
import { profile } from '../data/profile';

export function OpenSourcePage() {
  const [selectedId, setSelectedId] = useState(contributions[0]?.id ?? '');
  const selected = contributions.find((c) => c.id === selectedId) ?? contributions[0];

  return (
    <>
      <section className="page page-left" aria-labelledby="oss-heading">
        <header className="page-header">
          <p className="page-kicker pixel-font">OPEN SOURCE</p>
          <h2 id="oss-heading" className="page-title">开源协作</h2>
          <p className="page-subtitle">真实 PR / 评审 / 合并记录</p>
        </header>

        <div className="archive-list">
          {contributions.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`archive-card archive-card-select ${selected?.id === item.id ? 'is-active' : ''}`}
              onClick={() => setSelectedId(item.id)}
              aria-pressed={selected?.id === item.id}
            >
              <div className="archive-card-top">
                <div className="archive-repo-block">
                  <p className="archive-repo-label pixel-font">REPOSITORY</p>
                  <h3 className="archive-repo-name">{item.repo}</h3>
                  <p className="archive-repo-type">{item.summary}</p>
                </div>
                <span className={`status-badge pixel-font ${item.status.includes('归档') ? 'badge-archived' : 'badge-merged'}`}>{item.status}</span>
              </div>
              <div className="archive-meta-grid">
                <div className="archive-meta-item"><span className="meta-label pixel-font">PERIOD</span><span className="meta-value">{item.period}</span></div>
                {item.mergedDate && <div className="archive-meta-item"><span className="meta-label pixel-font">MERGED</span><span className="meta-value">{item.mergedDate}</span></div>}
              </div>
              <div className="archive-stats">
                <span className="meta-label pixel-font">STATS</span>
                <p className="archive-stats-text">{item.stats.join(' · ')}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="oss-profile-link">
          <span className="meta-label pixel-font">GITHUB</span>
          <a className="inline-link" href={profile.github} target="_blank" rel="noopener noreferrer">{profile.githubLabel} ↗</a>
        </div>
      </section>

      <section className="page page-right" aria-labelledby="oss-detail-heading">
        <header className="page-header page-header-right">
          <p className="page-kicker pixel-font">COLLABORATION</p>
          <h2 id="oss-detail-heading" className="page-title page-title-sm">协作细节</h2>
          <p className="page-subtitle">背景 / 贡献内容 / 评审 / 结果</p>
        </header>

        {!selected ? (
          <div className="empty-state"><p className="empty-state-text">选择一条记录查看详情。</p></div>
        ) : (
          <div className="oss-detail">
            <div className="detail-meta">
              <span className={`status-badge pixel-font ${selected.status.includes('归档') ? 'badge-archived' : 'badge-merged'}`}>{selected.status}</span>
              <span className="detail-period">{selected.prLabel}{selected.issueLabel ? ` · ${selected.issueLabel}` : ''}</span>
            </div>

            <div className="detail-section">
              <h3 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 贡献背景</h3>
              <p className="detail-text">{selected.background}</p>
            </div>
            <div className="detail-section">
              <h3 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 参与内容</h3>
              <ul className="bullet-list">{selected.responsibilities.map((x, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{x}</span></li>)}</ul>
            </div>
            <div className="detail-section">
              <h3 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 协作与评审</h3>
              <ul className="bullet-list">{selected.collaboration.map((x, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{x}</span></li>)}</ul>
            </div>
            <div className="detail-section">
              <h3 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 合并结果</h3>
              <ul className="bullet-list">{selected.outcome.map((x, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{x}</span></li>)}</ul>
            </div>

            <div className="tag-list">
              {selected.tags.map((t) => <span key={t} className="tag-chip">{t}</span>)}
            </div>

            <div className="oss-actions">
              <a className="pixel-btn" href={selected.prUrl} target="_blank" rel="noopener noreferrer">查看 PR ↗</a>
              <a className="pixel-btn pixel-btn-ghost" href={selected.repoUrl} target="_blank" rel="noopener noreferrer">仓库 ↗</a>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
