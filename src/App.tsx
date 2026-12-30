import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { GrimoireShell } from './components/GrimoireShell';
import { AboutPage } from './pages/AboutPage';
import { ArchivesPage } from './pages/ArchivesPage';
import { ContactPage } from './pages/ContactPage';
import { IndexPage } from './pages/IndexPage';
import { ProjectsPage } from './pages/ProjectsPage';

const ROUTES = ['/', '/projects', '/archives', '/about', '/contact'] as const;

function KeyboardNav() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable) {
          return;
        }
      }

      if (e.key === 'Escape') {
        if (location.pathname !== '/') navigate('/');
        return;
      }

      const idx = Number(e.key);
      if (idx >= 1 && idx <= 5) {
        const next = ROUTES[idx - 1];
        if (next && location.pathname !== next) navigate(next);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, location.pathname]);

  return null;
}

function RoutedApp() {
  return (
    <>
      <KeyboardNav />
      <Routes>
        <Route element={<GrimoireShell />}>
          <Route index element={<IndexPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="archives" element={<ArchivesPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <RoutedApp />
    </HashRouter>
  );
}
