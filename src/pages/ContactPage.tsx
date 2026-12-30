import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';

function useCopyToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const t = window.setTimeout(() => setVisible(false), 1400);
    return () => window.clearTimeout(t);
  }, [visible]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setVisible(false);
    // restart animation
    window.requestAnimationFrame(() => setVisible(true));
  };

  return { visible, copy };
}

export function ContactPage() {
  const { visible, copy } = useCopyToast();

  return (
    <>
      <section className="page page-left" aria-labelledby="contact-heading">
        <header className="page-header">
          <p className="page-kicker pixel-font">CHAPTER V</p>
          <h2 id="contact-heading" className="page-title pixel-font">CONTACT</h2>
          <p className="page-subtitle">联系方式 / 欢迎交流与机会沟通</p>
        </header>

        <div className="contact-list">
          <div className="contact-row">
            <div className="contact-row-main">
              <p className="contact-label pixel-font">PHONE</p>
              <p className="contact-value">{profile.phone}</p>
            </div>
            <button
              type="button"
              className="pixel-btn pixel-btn-small"
              onClick={() => copy(profile.phone)}
              aria-label="复制电话号码"
            >
              COPY
            </button>
          </div>

          <div className="contact-row">
            <div className="contact-row-main">
              <p className="contact-label pixel-font">EMAIL</p>
              <p className="contact-value">
                <a className="contact-link" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </p>
            </div>
            <div className="contact-row-actions">
              <a className="pixel-btn pixel-btn-small pixel-btn-ghost" href={`mailto:${profile.email}`}>
                MAIL
              </a>
              <button
                type="button"
                className="pixel-btn pixel-btn-small"
                onClick={() => copy(profile.email)}
                aria-label="复制邮箱地址"
              >
                COPY
              </button>
            </div>
          </div>

          <div className="contact-row">
            <div className="contact-row-main">
              <p className="contact-label pixel-font">GITHUB</p>
              <p className="contact-value">
                <a className="contact-link" href={profile.github} target="_blank" rel="noopener noreferrer">
                  {profile.githubLabel}
                </a>
              </p>
            </div>
            <a className="pixel-btn pixel-btn-small" href={profile.github} target="_blank" rel="noopener noreferrer">
              OPEN ↗
            </a>
          </div>
        </div>

        <div className="contact-note">
          <p className="contact-note-title pixel-font">STATUS</p>
          <p className="contact-note-text">
            开放 2027 届后端 / AI Agent Backend 方向的实习与校招机会沟通。
          </p>
        </div>
      </section>

      <section className="page page-right" aria-labelledby="message-heading">
        <header className="page-header page-header-right">
          <p className="page-kicker pixel-font">MESSAGE</p>
          <h2 id="message-heading" className="page-title page-title-sm pixel-font">SUMMON</h2>
          <p className="page-subtitle">留下一条召唤信息</p>
        </header>

        <div className="summon-panel">
          <div className="summon-ornament" aria-hidden="true">
            <svg viewBox="0 0 120 120" width="120" height="120" shapeRendering="crispEdges">
              <g stroke="var(--crest-red)" strokeWidth="1.5" fill="none">
                <circle cx="60" cy="60" r="46" />
                <circle cx="60" cy="60" r="36" />
                <line x1="60" y1="14" x2="60" y2="106" />
                <line x1="14" y1="60" x2="106" y2="60" />
                <polyline points="40,82 60,38 80,82" />
                <line x1="48" y1="68" x2="72" y2="68" />
              </g>
              <g fill="var(--crest-red)">
                <rect x="58" y="12" width="4" height="4" />
                <rect x="58" y="104" width="4" height="4" />
                <rect x="12" y="58" width="4" height="4" />
                <rect x="104" y="58" width="4" height="4" />
              </g>
            </svg>
          </div>
          <p className="summon-text">
            如果你对我的项目、开源贡献或 Agent 后端方向感兴趣，欢迎通过邮箱或 GitHub 与我联系。
          </p>
          <div className="summon-actions">
            <a className="pixel-btn" href={`mailto:${profile.email}?subject=${encodeURIComponent('Hello Miao Tianfeng')}`}>
              SEND EMAIL
            </a>
            <a className="pixel-btn pixel-btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
              VISIT GITHUB ↗
            </a>
          </div>
          <p className="summon-signature pixel-font">{profile.nameEn}</p>
        </div>
      </section>

      <div className={`pixel-toast ${visible ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <span className="pixel-toast-inner pixel-font">COPIED</span>
      </div>
    </>
  );
}
