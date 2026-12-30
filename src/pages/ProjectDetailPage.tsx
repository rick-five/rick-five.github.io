import type { ReactNode } from 'react';
import { NavLink, useParams } from 'react-router-dom';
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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="detail-section">
      <h3 className="detail-section-title"><span className="title-diamond" aria-hidden="true">◆</span> {title}</h3>
      {children}
    </div>
  );
}

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <>
        <section className="page page-left">
          <header className="page-header">
            <p className="page-kicker pixel-font">NOT FOUND</p>
            <h2 className="page-title">未找到项目</h2>
            <p className="page-subtitle">该项目不存在或链接已变更。</p>
          </header>
          <NavLink className="pixel-btn" to="/projects">返回项目工坊</NavLink>
        </section>
        <section className="page page-right">
          <div className="empty-state">
            <p className="empty-state-title pixel-font">PROJECT NOT FOUND</p>
            <p className="empty-state-text">请从项目工坊重新选择一个项目。</p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page page-left" aria-labelledby="project-detail-heading">
        <header className="page-header">
          <p className="page-kicker pixel-font">PROJECT DETAIL</p>
          <h2 id="project-detail-heading" className="page-title">{project.name}</h2>
          <p className="page-subtitle">{project.tagline}</p>
        </header>

        <div className="detail-meta">
          <StatusBadge status={project.status} />
          <span className="detail-period">{project.period}</span>
        </div>

        <Section title="项目背景">
          <p className="detail-text">{project.background}</p>
        </Section>

        <Section title="设计目标">
          <ul className="bullet-list">
            {project.goals.map((g, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{g}</span></li>)}
          </ul>
        </Section>

        <Section title="架构 / 技术方案">
          <ul className="bullet-list">
            {project.architecture.map((a, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{a}</span></li>)}
          </ul>
        </Section>

        {project.workflow && project.workflow.length > 0 && (
          <Section title="工作流 / 执行链路">
            <ul className="bullet-list">
              {project.workflow.map((w, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{w}</span></li>)}
            </ul>
          </Section>
        )}

        <Section title="核心模块">
          <div className="detail-modules">
            {project.modules.map((m) => (
              <div key={m.title} className="detail-module">
                <p className="detail-module-title">{m.title}</p>
                <ul className="bullet-list">
                  {m.details.map((d, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{d}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </section>

      <section className="page page-right" aria-labelledby="project-status-heading">
        <header className="page-header page-header-right">
          <p className="page-kicker pixel-font">STATUS & PLAN</p>
          <h2 id="project-status-heading" className="page-title page-title-sm">进度与计划</h2>
          <p className="page-subtitle">已实现 / 待实现 / 难点 / 下一步</p>
        </header>

        <Section title="已实现 / 当前已有">
          <ul className="bullet-list">
            {project.implemented.map((item, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{item}</span></li>)}
          </ul>
        </Section>

        <Section title="待实现 / 规划中">
          <ul className="bullet-list">
            {project.planned.map((item, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{item}</span></li>)}
          </ul>
        </Section>

        <Section title="技术难点">
          <ul className="bullet-list">
            {project.challenges.map((item, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{item}</span></li>)}
          </ul>
        </Section>

        <Section title="后续计划">
          <ul className="bullet-list">
            {project.nextSteps.map((item, i) => <li key={i}><span className="point-bullet" aria-hidden="true">▸</span><span>{item}</span></li>)}
          </ul>
        </Section>

        {project.notes && project.notes.length > 0 && (
          <div className="detail-notes">
            {project.notes.map((n, i) => <p key={i} className="detail-note">{n}</p>)}
          </div>
        )}

        <div className="detail-footer">
          <div className="tag-list">
            {project.tags.map((tag) => <span key={tag} className="tag-chip">{tag}</span>)}
          </div>
          <NavLink className="pixel-btn pixel-btn-ghost" to="/projects">← 返回项目工坊</NavLink>
        </div>
      </section>
    </>
  );
}
