import { NavLink } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { developmentLogs } from '../data/developmentLogs';

const statusTone: Record<string, string> = {
  '进行中': 'badge-progress',
  '已完成': 'badge-completed',
  '规划中': 'badge-planned',
  '实验中': 'badge-archived',
};

export function WorkbenchPage() {
  const activeProjects = projects.filter((p) => p.status === '进行中' || p.status === '规划中' || p.status === '实验中');
  const recentLogs = developmentLogs.slice(0, 4);

  return (
    <>
      <section className="page page-left" aria-labelledby="workbench-heading">
        <header className="page-header">
          <p className="page-kicker pixel-font">WORKBENCH</p>
          <h2 id="workbench-heading" className="page-title">工作台</h2>
          <p className="page-subtitle">当前在做什么 / 正在构建什么 / 下一步往哪走</p>
        </header>

        <div className="wb-block">
          <h3 className="wb-block-title"><span className="title-diamond" aria-hidden="true">◆</span> 当前主要方向</h3>
          <div className="tag-list">
            {profile.currentFocus.map((item) => (
              <span key={item} className="tag-chip">{item}</span>
            ))}
          </div>
        </div>

        <div className="wb-block">
          <h3 className="wb-block-title"><span className="title-diamond" aria-hidden="true">◆</span> 正在推进的项目</h3>
          <ul className="wb-project-list">
            {activeProjects.map((p) => (
              <li key={p.id} className="wb-project-item">
                <div className="wb-project-top">
                  <NavLink className="wb-project-name" to={`/projects/${p.id}`}>{p.name}</NavLink>
                  <span className={`status-badge pixel-font ${statusTone[p.status] || 'badge-planned'}`}>{p.status}</span>
                </div>
                <p className="wb-project-summary">{p.summary}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="wb-block">
          <h3 className="wb-block-title"><span className="title-diamond" aria-hidden="true">◆</span> 当前阶段计划</h3>
          <ul className="bullet-list">
            <li><span className="point-bullet" aria-hidden="true">▸</span><span>持续推进 Enterprise Agent Platform 的工作流可靠性与工具调用链路。</span></li>
            <li><span className="point-bullet" aria-hidden="true">▸</span><span>将 JobPilot / Astra SLM / Astra Runtime 维持在“真实进度可追踪”的小步迭代状态。</span></li>
            <li><span className="point-bullet" aria-hidden="true">▸</span><span>把实验与问题记录沉淀到研究实验室与开发日志，避免口头进度。</span></li>
          </ul>
        </div>
      </section>

      <section className="page page-right" aria-labelledby="updates-heading">
        <header className="page-header page-header-right">
          <p className="page-kicker pixel-font">UPDATES</p>
          <h2 id="updates-heading" className="page-title page-title-sm">最近动态</h2>
          <p className="page-subtitle">最近完成 / 开发记录 / 下一步</p>
        </header>

        <div className="wb-block">
          <h3 className="wb-block-title"><span className="title-diamond" aria-hidden="true">◆</span> 最近完成的工作</h3>
          <ul className="bullet-list">
            <li><span className="point-bullet" aria-hidden="true">▸</span><span>个人站重构为“开发工作台”结构，统一公开身份为 rick-five。</span></li>
            <li><span className="point-bullet" aria-hidden="true">▸</span><span>整理项目状态口径：区分已实现、规划中与待验证项。</span></li>
            <li><span className="point-bullet" aria-hidden="true">▸</span><span>沉淀开源协作记录（miniGU / mega）与开发日志入口。</span></li>
          </ul>
        </div>

        <div className="wb-block">
          <h3 className="wb-block-title"><span className="title-diamond" aria-hidden="true">◆</span> 最近更新记录</h3>
          <ul className="log-compact-list">
            {recentLogs.map((log) => (
              <li key={log.id} className="log-compact-item">
                <div className="log-compact-meta">
                  <span className="log-date pixel-font">{log.date}</span>
                  <span className="log-project">{log.project}</span>
                </div>
                <NavLink className="log-compact-title" to="/logs">{log.title}</NavLink>
                <p className="log-compact-summary">{log.summary}</p>
              </li>
            ))}
          </ul>
          <div className="wb-more">
            <NavLink className="pixel-btn pixel-btn-ghost" to="/logs">查看全部日志 →</NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
