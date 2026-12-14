import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/context/ToastContext';
import { useHashRouter } from '@/lib/share';
import { ProtectedLayout } from '@/components/routing/Guards';
import AppShell from '@/components/layout/AppShell';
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

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            {/* public */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/w/:slug" element={<Published />} />
            <Route path="/demo/:themeId" element={<Demo />} />
            <Route path="/privacy" element={<Legal kind="privacy" />} />
            <Route path="/terms" element={<Legal kind="terms" />} />
            <Route path="/contact" element={<Legal kind="contact" />} />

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
              <Route path="/editor/:id" element={<Editor />} />
              <Route path="/preview/:id" element={<Preview />} />
            </Route>

            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}
