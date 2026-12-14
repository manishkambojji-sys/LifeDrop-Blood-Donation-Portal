import { Suspense, lazy, useEffect } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { usePortal } from './context/PortalContext.jsx';
import { useReveal } from './hooks/useReveal.js';
import HomePage from './pages/HomePage.jsx';
const DonorsPage = lazy(() => import('./pages/DonorsPage.jsx'));
const DonorDetailPage = lazy(() => import('./pages/DonorDetailPage.jsx'));
const RegisterPage = lazy(() => import('./pages/RegisterPage.jsx'));
const RequestsPage = lazy(() => import('./pages/RequestsPage.jsx'));
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'));
const AuthPage = lazy(() => import('./pages/AuthPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));
function PageContent() {
  useReveal();
  return <Outlet />;
}

function SiteLayout() {
  const { pathname } = useLocation();
  const { loading, error } = usePortal();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <>
      <Header />
      {loading && <div className="global-loading" role="status"><span aria-hidden="true" />Loading portal data…</div>}
      {error && <div className="storage-error-banner" role="alert">{error} Please try reloading.</div>}
      <Suspense fallback={<div className="global-loading" role="status"><span aria-hidden="true" />Loading page…</div>}>
        <PageContent />
      </Suspense>
      <Footer />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="donors" element={<DonorsPage />} />
        <Route path="donors/:id" element={<DonorDetailPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="requests" element={<RequestsPage />} />
        <Route path="login" element={<AuthPage />} />
        <Route path="dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
