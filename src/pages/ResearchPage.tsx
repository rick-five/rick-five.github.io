import { useState } from 'react';
import { researchItems } from '../data/research';

const statusTone: Record<string, string> = {
  '进行中': 'badge-progress',
  '计划中': 'badge-planned',
  '已归档': 'badge-archived',
};

export function ResearchPage() {
  const [selectedId, setSelectedId] = useState<string>(researchItems[0]?.id ?? '');
  const selected = researchItems.find((r) => r.id === selectedId) ?? researchItems[0];

  return (
    <>
      <section className="page page-left" aria-labelledby="research-heading">
        <header className="page-header">
          <p className="page-kicker pixel-font">RESEARCH LAB</p>
          <h2 id="research-heading" className="page-title">研究实验</h2>
          <p className="page-subtitle">技术研究 / 实验记录 / 方案沉淀</p>
        </header>

        {researchItems.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-title pixel-font">NO ENTRIES YET</p>
            <p className="empty-state-text">暂无公开研究记录。这里会在有真实实验或笔记时持续更新。</p>
          </div>
        ) : (
          <div className="research-list">
            {researchItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`research-card ${selected?.id === item.id ? 'is-active' : ''}`}
                onClick={() => setSelectedId(item.id)}
                aria-pressed={selected?.id === item.id}
              >
                <div className="research-card-top">
                  <span className="research-area pixel-font">{item.area}</span>
                  <span className={`status-badge pixel-font ${statusTone[item.status] || 'badge-planned'}`}>{item.status}</span>
                </div>
                <h3 className="research-card-title">{item.title}</h3>
                <p className="research-card-summary">{item.summary}</p>
                <p className="research-card-date">更新时间：{item.updated}</p>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="page page-right" aria-labelledby="research-detail-heading">
        <header className="page-header page-header-right">
          <p className="page-kicker pixel-font">NOTE</p>
          <h2 id="research-detail-heading" className="page-title page-title-sm">研究详情</h2>
          <p className="page-subtitle">问题 / 方案 / 实验 / 结论</p>
        </header>

        {!selected ? (
          <div className="empty-state">
            <p className="empty-state-title pixel-font">EMPTY</p>
            <p className="empty-state-text">选择一条记录查看详情。</p>
          </div>
        ) : (
          <article className="research-detail">
            <div className="detail-meta">
              <span className={`status-badge pixel-font ${statusTone[selected.status] || 'badge-planned'}`}>{selected.status}</span>
              <span className="detail-period">更新：{selected.updated}</span>
            </div>
            <h3 className="research-detail-title">{selected.title}</h3>
            <p className="research-detail-area">方向：{selected.area}</p>

            <div className="detail-section">
              <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 研究背景</h4>
              <p className="detail-text">{selected.background}</p>
            </div>
            <div className="detail-section">
              <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 问题描述</h4>
              <p className="detail-text">{selected.problem}</p>
            </div>
            <div className="detail-section">
              <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 技术方案</h4>
              <ul className="bullet-list">{selected.approach.map((x, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{x}</span></li>)}</ul>
            </div>
            <div className="detail-section">
              <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 实验过程</h4>
              <ul className="bullet-list">{selected.experiments.map((x, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{x}</span></li>)}</ul>
            </div>
            <div className="detail-section">
              <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 实验结果</h4>
              <ul className="bullet-list">{selected.results.map((x, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{x}</span></li>)}</ul>
            </div>
            <div className="detail-section">
              <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 个人结论</h4>
              <p className="detail-text">{selected.conclusion}</p>
            </div>
            <div className="detail-section">
              <h4 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> 参考链接</h4>
              {selected.references.length === 0 ? (
                <p className="detail-text muted">暂无外部参考链接。</p>
              ) : (
                <ul className="bullet-list">
                  {selected.references.map((r) => (
                    <li key={r.url}><span className="point-bullet" aria-hidden="true">▸</span><a className="inline-link" href={r.url} target="_blank" rel="noopener noreferrer">{r.label} ↗</a></li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        )}
      </section>
    </>
  );
}
