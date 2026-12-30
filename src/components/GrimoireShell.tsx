import type { CSSProperties } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { profile } from '../data/portfolio';
import '../styles/grimoire.css';

export type NavItem = {
  key: string;
  label: string;
  path: string;
  index: number;
};

export const NAV_ITEMS: NavItem[] = [
  { key: 'index', label: 'INDEX', path: '/', index: 1 },
  { key: 'projects', label: 'PROJECTS', path: '/projects', index: 2 },
  { key: 'archives', label: 'ARCHIVES', path: '/archives', index: 3 },
  { key: 'about', label: 'ABOUT', path: '/about', index: 4 },
  { key: 'contact', label: 'CONTACT', path: '/contact', index: 5 },
];

function isActivePath(current: string, path: string) {
  if (path === '/') return current === '/';
  return current === path;
}

function Crest() {
  // Original symmetric geometric crest with a subtle "A" built into the structure.
  // Pixel/line art SVG, red on transparent.
  return (
    <svg
      className="crest-svg"
      viewBox="0 0 160 160"
      width="160"
      height="160"
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
    >
      <g stroke="var(--crest-red)" strokeWidth="2" fill="none">
        {/* Outer diamond */}
        <polygon points="80,10 150,80 80,150 10,80" />
        {/* Inner diamond */}
        <polygon points="80,28 132,80 80,132 28,80" />
        {/* Vertical axis */}
        <line x1="80" y1="28" x2="80" y2="132" />
        {/* Horizontal axis */}
        <line x1="28" y1="80" x2="132" y2="80" />
        {/* The "A" form: two legs + crossbar, integrated symmetrically */}
        <polyline points="52,112 80,44 108,112" />
        <line x1="62" y1="90" x2="98" y2="90" />
        {/* Inner chevrons to suggest pages/edges */}
        <polyline points="60,66 80,52 100,66" />
        <polyline points="60,94 80,108 100,94" />
        {/* Corner ticks */}
        <line x1="80" y1="10" x2="80" y2="20" />
        <line x1="80" y1="140" x2="80" y2="150" />
        <line x1="10" y1="80" x2="20" y2="80" />
        <line x1="140" y1="80" x2="150" y2="80" />
      </g>
      {/* Small square nodes (pixel accents) */}
      <g fill="var(--crest-red)">
        <rect x="78" y="8" width="4" height="4" />
        <rect x="78" y="148" width="4" height="4" />
        <rect x="8" y="78" width="4" height="4" />
        <rect x="148" y="78" width="4" height="4" />
        <rect x="78" y="42" width="4" height="4" />
        <rect x="78" y="114" width="4" height="4" />
        <rect x="50" y="110" width="4" height="4" />
        <rect x="106" y="110" width="4" height="4" />
      </g>
      {/* Faint inner glow line (muted, not neon) */}
      <polygon points="80,38 122,80 80,122 38,80" fill="none" stroke="var(--dark-red)" strokeWidth="1" />
    </svg>
  );
}

function CornerGuards() {
  // Four pixel metal corner guards
  return (
    <>
      <svg className="corner-guard corner-guard-tl" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
        <path d="M1 1h10v2H3v8H1V1z" fill="var(--bronze)" />
        <path d="M3 3h6v2H5v4H3V3z" fill="var(--dark-red)" />
        <rect x="1" y="1" width="2" height="2" fill="#b08a6a" />
      </svg>
      <svg className="corner-guard corner-guard-tr" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
        <use href="#cg-tr" />
        <path d="M23 1H13v2h8v8h2V1z" fill="var(--bronze)" />
        <path d="M21 3h-6v2h4v4h2V3z" fill="var(--dark-red)" />
        <rect x="21" y="1" width="2" height="2" fill="#b08a6a" />
      </svg>
      <svg className="corner-guard corner-guard-bl" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
        <path d="M1 23h10v-2H3v-8H1v10z" fill="var(--bronze)" />
        <path d="M3 21h6v-2H5v-4H3v6z" fill="var(--dark-red)" />
        <rect x="1" y="21" width="2" height="2" fill="#b08a6a" />
      </svg>
      <svg className="corner-guard corner-guard-br" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
        <path d="M23 23H13v-2h8v-8h2v10z" fill="var(--bronze)" />
        <path d="M21 21h-6v-2h4v-4h2v6z" fill="var(--dark-red)" />
        <rect x="21" y="21" width="2" height="2" fill="#b08a6a" />
      </svg>
    </>
  );
}

function SpineDecor() {
  return (
    <div className="spine-decor" aria-hidden="true">
      <span className="spine-line spine-line-bronze" />
      <span className="spine-line spine-line-red" />
      <span className="spine-line spine-line-bronze" />
    </div>
  );
}

function Bookmarks({ vertical = true }: { vertical?: boolean }) {
  const location = useLocation();
  return (
    <nav className={`bookmarks ${vertical ? 'bookmarks-vertical' : 'bookmarks-horizontal'}`} aria-label="主导航">
      {NAV_ITEMS.map((item, i) => {
        const active = isActivePath(location.pathname, item.path);
        return (
          <NavLink
            key={item.key}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              [
                'bookmark',
                `bookmark-${item.key}`,
                isActive || active ? 'is-active' : '',
              ].join(' ').trim()
            }
            style={{ ['--bm-index' as string]: i } as CSSProperties}
            aria-label={`${item.label}（快捷键 ${item.index}）`}
          >
            <span className="bookmark-notch" aria-hidden="true" />
            <span className="bookmark-label pixel-font">{item.label}</span>
            <span className="bookmark-key pixel-font" aria-hidden="true">{item.index}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

function MobileNav() {
  const location = useLocation();
  return (
    <header className="mobile-nav">
      <div className="mobile-brand">
        <span className="mobile-brand-mark pixel-font" aria-hidden="true">A</span>
        <div className="mobile-brand-text">
          <span className="mobile-brand-title pixel-font">THE GRIMOIRE</span>
          <span className="mobile-brand-sub">{profile.nameEn}</span>
        </div>
      </div>
      <nav className="mobile-tabs" aria-label="主导航">
        {NAV_ITEMS.map((item) => {
          const active = isActivePath(location.pathname, item.path);
          return (
            <NavLink
              key={item.key}
              to={item.path}
              end={item.path === '/'}
              className={['mobile-tab pixel-font', active ? 'is-active' : ''].join(' ').trim()}
            >
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </header>
  );
}

export function GrimoireShell() {
  const location = useLocation();
  const isOpen = location.pathname !== '/';

  return (
    <div className="site-root">
      <div className="desk" aria-hidden="true">
        <div className="desk-vignette" />
      </div>

      <MobileNav />

      <main className="stage">
        <div className={`book-scene ${isOpen ? 'is-open' : 'is-closed'}`}>
          <div className="book-perspective">
            <div className={`book ${isOpen ? 'book-open' : 'book-closed'}`}>
              {/* CLOSED COVER */}
              <div className={`book-cover ${isOpen ? 'is-hidden' : ''}`} aria-hidden={isOpen}>
                <div className="book-cover-leather">
                  <SpineDecor />
                  <CornerGuards />
                  <div className="cover-inner-frame">
                    <div className="cover-top-rule" aria-hidden="true">
                      <span />
                      <span className="cover-top-diamond" />
                      <span />
                    </div>
                    <p className="cover-kicker pixel-font">THE</p>
                    <h1 className="cover-title pixel-font">GRIMOIRE</h1>
                    <div className="cover-crest-wrap">
                      <Crest />
                    </div>
                    <p className="cover-subtitle">{profile.title}</p>
                    <div className="cover-author-block">
                      <span className="cover-rule-line" aria-hidden="true" />
                      <p className="cover-author pixel-font">{profile.nameEn}</p>
                      <span className="cover-rule-line" aria-hidden="true" />
                    </div>
                    <p className="cover-role">{profile.roleLine}</p>
                  </div>
                  <div className="cover-spine-edge" aria-hidden="true" />
                </div>
              </div>

              {/* OPEN SPREAD */}
              <div className={`book-spread ${isOpen ? 'is-visible' : ''}`} aria-hidden={!isOpen}>
                <div className="spread-frame">
                  <div className="spread-spine" aria-hidden="true">
                    <span className="spread-spine-notch" />
                    <span className="spread-spine-notch" />
                    <span className="spread-spine-notch" />
                  </div>
                  <div className="spread-pages">
                    <Outlet />
                  </div>
                </div>
              </div>

              {/* Desktop bookmarks attached to book */}
              <div className="desktop-bookmarks">
                <Bookmarks vertical />
              </div>
            </div>
          </div>

          {/* Index hint below book */}
          {!isOpen && (
            <p className="index-hint pixel-font">
              <span className="index-hint-arrow" aria-hidden="true">▸</span>
              SELECT A BOOKMARK TO OPEN
              <span className="index-hint-arrow" aria-hidden="true">◂</span>
            </p>
          )}
        </div>
      </main>

      <footer className="site-footer">
        <span className="site-footer-left pixel-font">© 2026 {profile.nameEn}</span>
        <span className="site-footer-right">
          <span className="footer-hint"><kbd>ESC</kbd> INDEX</span>
          <span className="footer-hint"><kbd>1</kbd>-<kbd>5</kbd> NAV</span>
        </span>
      </footer>
    </div>
  );
}
