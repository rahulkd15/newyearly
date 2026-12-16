import { useEffect } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/context/ToastContext';
import { useHashRouter } from '@/lib/share';
import { ProtectedLayout } from '@/components/routing/Guards';
import AppShell from '@/components/layout/AppShell';
import { Fade } from '@/components/ui/motion';
import Landing from '@/pages/Landing';
import Login from '@/pages/Login';
import Onboarding from '@/pages/Onboarding';
import Dashboard from '@/pages/Dashboard';
import Projects from '@/pages/Projects';
import Create from '@/pages/Create';
import Templates from '@/pages/Templates';
import Settings from '@/pages/Settings';
import Help from '@/pages/Help';
import Share from '@/pages/Share';
import Editor from '@/pages/Editor';
import Preview from '@/pages/Preview';
import Published from '@/pages/Published';
import Demo from '@/pages/Demo';
import Legal from '@/pages/Legal';
import NotFound from '@/pages/NotFound';

const Router = useHashRouter ? HashRouter : BrowserRouter;

/** After every navigation: jump to the top of the new page, or glide to the #section if the link has one. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      let id = hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* keep the raw text if the link is malformed */
      }
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      return () => window.clearTimeout(t);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' } as unknown as ScrollToOptions); // 'instant' = no slow glide on a fresh page
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollManager />
      {/* reducedMotion="user": people who turned off animations in their phone settings get calm transitions */}
      <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <Routes>
            {/* public */}
            <Route path="/" element={<Fade><Landing /></Fade>} />
            <Route path="/login" element={<Fade><Login /></Fade>} />
            <Route path="/onboarding" element={<Fade><Onboarding /></Fade>} />
            <Route path="/w/:slug" element={<Fade><Published /></Fade>} />
            <Route path="/demo/:themeId" element={<Fade><Demo /></Fade>} />
            <Route path="/privacy" element={<Fade><Legal kind="privacy" /></Fade>} />
            <Route path="/terms" element={<Fade><Legal kind="terms" /></Fade>} />
            <Route path="/contact" element={<Fade><Legal kind="contact" /></Fade>} />

            {/* signed-in */}
            <Route element={<ProtectedLayout />}>
              <Route element={<AppShell />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/create" element={<Create />} />
                <Route path="/templates" element={<Templates />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/help" element={<Help />} />
                <Route path="/share/:id" element={<Share />} />
              </Route>
              <Route path="/editor/:id" element={<Fade><Editor /></Fade>} />
              <Route path="/preview/:id" element={<Fade><Preview /></Fade>} />
            </Route>

            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Fade><NotFound /></Fade>} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
      </MotionConfig>
    </Router>
  );
}
