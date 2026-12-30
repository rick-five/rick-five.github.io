import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { GrimoireShell } from './components/GrimoireShell';
import { CoverPage } from './pages/CoverPage';
import { WorkbenchPage } from './pages/WorkbenchPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ResearchPage } from './pages/ResearchPage';
import { OpenSourcePage } from './pages/OpenSourcePage';
import { DevLogPage } from './pages/DevLogPage';

const ROUTES = ['/workbench', '/projects', '/research', '/opensource', '/logs'] as const;

function ScrollReset() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function KeyboardNav() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.isComposing || e.repeat || e.keyCode === 229) return;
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
      if (idx >= 1 && idx <= ROUTES.length) {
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
      <ScrollReset />
      <KeyboardNav />
      <Routes>
        <Route element={<GrimoireShell />}>
          <Route index element={<CoverPage />} />
          <Route path="workbench" element={<WorkbenchPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:id" element={<ProjectDetailPage />} />
          <Route path="research" element={<ResearchPage />} />
          <Route path="opensource" element={<OpenSourcePage />} />
          <Route path="logs" element={<DevLogPage />} />
          <Route path="archives" element={<Navigate to="/opensource" replace />} />
          <Route path="about" element={<Navigate to="/workbench" replace />} />
          <Route path="contact" element={<Navigate to="/workbench" replace />} />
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
