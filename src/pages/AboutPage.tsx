import { useEffect, useState } from 'react';
import { profile, skillGroups } from '../data/portfolio';

export function AboutPage() {
  const [resumeAvailable, setResumeAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function checkResume() {
      try {
        const base = import.meta.env.BASE_URL || '/';
        const url = `${base.replace(/\/$/, '')}${profile.resumePath}`;
        const res = await fetch(url, { method: 'HEAD' });
        if (!cancelled) setResumeAvailable(res.ok);
      } catch {
        if (!cancelled) setResumeAvailable(false);
      }
    }
    checkResume();
    return () => {
      cancelled = true;
    };
  }, []);

  const resumeHref = `${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}${profile.resumePath}`;

  return (
    <>
      <section className="page page-left" aria-labelledby="about-heading">
        <header className="page-header">
          <p className="page-kicker pixel-font">CHAPTER IV</p>
          <h2 id="about-heading" className="page-title pixel-font">ABOUT</h2>
          <p className="page-subtitle">个人信息 / 背景与方向</p>
        </header>

        <div className="about-profile">
          <div className="about-id-block">
            <div className="about-avatar" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="72" height="72" shapeRendering="crispEdges">
                <rect x="0" y="0" width="64" height="64" fill="#211719" />
                <rect x="2" y="2" width="60" height="60" fill="none" stroke="#591C20" strokeWidth="2" />
                <rect x="6" y="6" width="52" height="52" fill="none" stroke="#2A2022" strokeWidth="1" />
                <g fill="#98745A">
                  <rect x="26" y="16" width="12" height="4" />
                  <rect x="22" y="20" width="20" height="4" />
                  <rect x="22" y="24" width="4" height="8" />
                  <rect x="38" y="24" width="4" height="8" />
                  <rect x="26" y="28" width="4" height="4" />
                  <rect x="34" y="28" width="4" height="4" />
                  <rect x="22" y="32" width="20" height="4" />
                  <rect x="26" y="36" width="12" height="4" />
                  <rect x="18" y="40" width="28" height="4" />
                  <rect x="14" y="44" width="36" height="6" />
                </g>
                <g fill="#B52E32">
                  <rect x="28" y="28" width="2" height="2" />
                  <rect x="34" y="28" width="2" height="2" />
                </g>
              </svg>
            </div>
            <div className="about-id-text">
              <p className="about-name-zh">{profile.nameZh}</p>
              <p className="about-name-en pixel-font">{profile.nameEn}</p>
              <p className="about-role">{profile.roleLine}</p>
              <p className="about-cohort">
                <span className="meta-label pixel-font">TARGET</span>
                <span className="meta-value">{profile.cohort}</span>
              </p>
            </div>
          </div>

          <div className="about-block">
            <h3 className="about-block-title pixel-font">
              <span className="title-diamond" aria-hidden="true">◆</span> EDUCATION
            </h3>
            <div className="about-edu">
              <p className="about-edu-school">{profile.education.school}</p>
              <p className="about-edu-major">{profile.education.major}</p>
              <p className="about-edu-period pixel-font">{profile.education.period}</p>
            </div>
            <div className="about-courses">
              <p className="meta-label pixel-font">COURSES</p>
              <ul className="course-list">
                {profile.education.courses.map((c) => (
                  <li key={c} className="course-item">{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-block">
            <h3 className="about-block-title pixel-font">
              <span className="title-diamond" aria-hidden="true">◆</span> LINKS
            </h3>
            <ul className="about-links">
              <li>
                <span className="meta-label pixel-font">GITHUB</span>
                <a className="about-link" href={profile.github} target="_blank" rel="noopener noreferrer">
                  {profile.githubLabel} ↗
                </a>
              </li>
              <li>
                <span className="meta-label pixel-font">EMAIL</span>
                <a className="about-link" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>

          {resumeAvailable && (
            <div className="about-actions">
              <a className="pixel-btn" href={resumeHref} download="MiaoTianfeng-Resume.pdf">
                DOWNLOAD RESUME
              </a>
              <p className="about-actions-note">/public/resume.pdf</p>
            </div>
          )}
        </div>
      </section>

      <section className="page page-right" aria-labelledby="skills-heading">
        <header className="page-header page-header-right">
          <p className="page-kicker pixel-font">ABILITIES</p>
          <h2 id="skills-heading" className="page-title page-title-sm pixel-font">SKILLS</h2>
          <p className="page-subtitle">专业技能 / 简洁分类</p>
        </header>

        <div className="skills-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.label}>
              <h3 className="skill-group-title">
                <span className="skill-group-index pixel-font" aria-hidden="true">▣</span>
                <span className="skill-group-label">{group.label}</span>
              </h3>
              <ul className="skill-tags">
                {group.items.map((item) => (
                  <li key={item} className="skill-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="about-note">
          <p className="about-note-title pixel-font">PRINCIPLE</p>
          <p className="about-note-text">
            以真实项目与可验证的开源记录为锚点，持续打磨后端与 Agent 系统工程能力。
          </p>
        </div>
      </section>
    </>
  );
}
