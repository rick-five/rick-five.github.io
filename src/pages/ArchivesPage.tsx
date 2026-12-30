import { useEffect, useMemo, useState } from 'react';
import { archives, profile } from '../data/portfolio';

type ContribCell = { date: string; count: number };

function normalizeContributions(data: unknown): ContribCell[] | null {
  // Accept: [{date, count}, ...] or { contributions: [...] } or { days: [...] } or { [date]: count }
  const toCell = (v: unknown): ContribCell | null => {
    if (!v || typeof v !== 'object') return null;
    const o = v as Record<string, unknown>;
    const date = typeof o.date === 'string' ? o.date : null;
    const count = typeof o.count === 'number' ? o.count : typeof o.level === 'number' ? o.level : null;
    if (!date || count === null || Number.isNaN(count)) return null;
    return { date, count };
  };

  if (Array.isArray(data)) {
    const cells = data.map(toCell).filter((x): x is ContribCell => x !== null);
    return cells.length > 0 ? cells : null;
  }
  if (data && typeof data === 'object') {
    const o = data as Record<string, unknown>;
    const arr = (o.contributions ?? o.days ?? o.data) as unknown;
    if (Array.isArray(arr)) {
      const cells = arr.map(toCell).filter((x): x is ContribCell => x !== null);
      return cells.length > 0 ? cells : null;
    }
    // map form { "2025-01-01": 2 }
    const entries = Object.entries(o).filter(([, v]) => typeof v === 'number');
    if (entries.length > 10) {
      return entries.map(([date, count]) => ({ date, count: count as number }));
    }
  }
  return null;
}

function buildGrid(cells: ContribCell[]) {
  // Build last 26 weeks (182 days) ending today, aligned to weeks (Sun-Sat columns like GitHub)
  const byDate = new Map<string, number>();
  for (const c of cells) byDate.set(c.date.slice(0, 10), c.count);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  // end on Saturday of current week
  const end = new Date(today);
  end.setDate(end.getDate() + (6 - end.getDay()));
  const weeks = 26;
  const start = new Date(end);
  start.setDate(start.getDate() - (weeks * 7 - 1));

  const columns: { date: Date; count: number; key: string }[][] = [];
  let cursor = new Date(start);
  for (let w = 0; w < weeks; w++) {
    const col: { date: Date; count: number; key: string }[] = [];
    for (let d = 0; d < 7; d++) {
      const key = cursor.toISOString().slice(0, 10);
      const inFuture = cursor > today;
      col.push({ date: new Date(cursor), count: inFuture ? -1 : (byDate.get(key) ?? 0), key });
      cursor.setDate(cursor.getDate() + 1);
    }
    columns.push(col);
  }
  return { columns, start, end: today };
}

function levelFor(count: number, max: number) {
  if (count <= 0) return 0;
  if (max <= 0) return 1;
  const r = count / max;
  if (r <= 0.25) return 1;
  if (r <= 0.5) return 2;
  if (r <= 0.75) return 3;
  return 4;
}

const LEVEL_COLORS = ['#211719', '#591C20', '#8a242a', '#B52E32', '#E04444'] as const;

function ContributionHeatmap() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing'>('loading');
  const [cells, setCells] = useState<ContribCell[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        // public/contributions.json is served from base; with HashRouter we can use relative path
        const base = import.meta.env.BASE_URL || '/';
        const url = `${base.replace(/\/$/, '')}/contributions.json`;
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) throw new Error('not found');
        const data = await res.json();
        const normalized = normalizeContributions(data);
        if (!cancelled) {
          if (normalized && normalized.length > 0) {
            setCells(normalized);
            setStatus('ready');
          } else {
            setStatus('missing');
          }
        }
      } catch {
        if (!cancelled) setStatus('missing');
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const grid = useMemo(() => (cells ? buildGrid(cells) : null), [cells]);
  const max = useMemo(() => (cells ? Math.max(0, ...cells.map((c) => c.count)) : 0), [cells]);
  const total = useMemo(() => (cells ? cells.reduce((a, c) => a + (c.count > 0 ? c.count : 0), 0) : 0), [cells]);

  return (
    <div className="heatmap-panel">
      <div className="heatmap-head">
        <div>
          <p className="page-kicker pixel-font">CONTRIBUTION MAP</p>
          <h3 className="heatmap-title pixel-font">PIXEL HEATMAP</h3>
        </div>
        <a className="pixel-btn pixel-btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
          GITHUB ↗
        </a>
      </div>

      {status === 'loading' && (
        <div className="heatmap-placeholder">
          <p className="pixel-font heatmap-placeholder-title">LOADING...</p>
          <p className="heatmap-placeholder-text">正在读取 <code>public/contributions.json</code></p>
        </div>
      )}

      {status === 'missing' && (
        <div className="heatmap-placeholder">
          <p className="pixel-font heatmap-placeholder-title">NO DATA CONFIGURED</p>
          <p className="heatmap-placeholder-text">
            未检测到真实贡献数据。此处不会生成虚假 commit 记录。
          </p>
          <p className="heatmap-placeholder-text">
            将真实数据写入 <code>public/contributions.json</code>（格式：<code>[{`{"date":"2025-01-01","count":2}`}]</code>），或运行 <code>scripts/fetch-contributions.mjs</code> 生成。
          </p>
          <div className="heatmap-placeholder-actions">
            <a className="pixel-btn" href={profile.github} target="_blank" rel="noopener noreferrer">
              VIEW GITHUB PROFILE ↗
            </a>
          </div>
          <div className="heatmap-skeleton" aria-hidden="true">
            {Array.from({ length: 26 }).map((_, col) => (
              <div className="heatmap-col" key={col}>
                {Array.from({ length: 7 }).map((__, row) => (
                  <span
                    key={row}
                    className="heatmap-cell"
                    style={{ backgroundColor: LEVEL_COLORS[(col + row) % 3 === 0 ? 1 : 0] }}
                  />
                ))}
              </div>
            ))}
          </div>
          <p className="heatmap-placeholder-note">上方为示意色阶排布（非真实贡献数据）。</p>
        </div>
      )}

      {status === 'ready' && grid && (
        <div className="heatmap-ready">
          <div className="heatmap-meta">
            <span className="heatmap-meta-item">
              <span className="meta-label pixel-font">TOTAL</span>
              <span className="meta-value">{total}</span>
            </span>
            <span className="heatmap-meta-item">
              <span className="meta-label pixel-font">RANGE</span>
              <span className="meta-value">LAST 26 WEEKS</span>
            </span>
          </div>
          <div className="heatmap-grid" role="img" aria-label={`最近 26 周贡献热力图，共 ${total} 次贡献`}>
            {grid.columns.map((col, ci) => (
              <div className="heatmap-col" key={ci}>
                {col.map((cell) => {
                  const color = cell.count < 0 ? 'transparent' : LEVEL_COLORS[levelFor(cell.count, max)];
                  return (
                    <span
                      key={cell.key}
                      className={`heatmap-cell ${cell.count < 0 ? 'is-future' : ''}`}
                      style={{ backgroundColor: color }}
                      title={cell.count < 0 ? '' : `${cell.key}: ${cell.count} contributions`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
          <div className="heatmap-legend">
            <span className="heatmap-legend-label">LESS</span>
            {LEVEL_COLORS.map((c, i) => (
              <span key={i} className="heatmap-cell heatmap-legend-cell" style={{ backgroundColor: c }} />
            ))}
            <span className="heatmap-legend-label">MORE</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ArchivesPage() {
  return (
    <>
      <section className="page page-left" aria-labelledby="archives-heading">
        <header className="page-header">
          <p className="page-kicker pixel-font">CHAPTER III</p>
          <h2 id="archives-heading" className="page-title pixel-font">ARCHIVES</h2>
          <p className="page-subtitle">开源社区贡献 / 真实合并记录</p>
        </header>

        <div className="archive-list">
          {archives.map((item) => (
            <article key={item.id} className="archive-card">
              <div className="archive-card-top">
                <div className="archive-repo-block">
                  <p className="archive-repo-label pixel-font">REPOSITORY</p>
                  <h3 className="archive-repo-name">{item.repo}</h3>
                  <p className="archive-repo-type">{item.repoType}</p>
                </div>
                <span className={`status-badge pixel-font ${item.statusTone === 'archived' ? 'badge-archived' : 'badge-merged'}`}>
                  {item.status}
                </span>
              </div>

              <div className="archive-meta-grid">
                <div className="archive-meta-item">
                  <span className="meta-label pixel-font">PERIOD</span>
                  <span className="meta-value">{item.period}</span>
                </div>
                {item.mergedDate && (
                  <div className="archive-meta-item">
                    <span className="meta-label pixel-font">MERGED</span>
                    <span className="meta-value">{item.mergedDate}</span>
                  </div>
                )}
              </div>

              <div className="archive-stats">
                <span className="meta-label pixel-font">STATS</span>
                <p className="archive-stats-text">{item.stats}</p>
              </div>

              <p className="archive-desc">
                <span className="point-bullet" aria-hidden="true">▸</span>
                <span>{item.description}</span>
              </p>

              <div className="archive-actions">
                <a className="pixel-btn" href={item.url} target="_blank" rel="noopener noreferrer">
                  VIEW PULL REQUEST ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page page-right" aria-labelledby="heatmap-heading">
        <header className="page-header page-header-right">
          <p className="page-kicker pixel-font">ACTIVITY</p>
          <h2 id="heatmap-heading" className="page-title page-title-sm pixel-font">GITHUB TRACE</h2>
          <p className="page-subtitle">贡献热力图 / 真实数据优先</p>
        </header>
        <ContributionHeatmap />
        <div className="heatmap-footnote">
          <p className="footnote-title pixel-font">DATA SOURCE</p>
          <p className="footnote-text">
            组件优先读取 <code>public/contributions.json</code>。若文件不存在，则显示诚实占位状态与 GitHub 主页链接，不生成虚假数据。
          </p>
        </div>
      </section>
    </>
  );
}
