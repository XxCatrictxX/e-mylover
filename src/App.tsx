import { Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { PageLoader } from './components/PageLoader';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminRoute } from './components/AdminRoute';
import { AuthProvider, useAuth } from './context/AuthContext';
import { routes } from './routes';

function AppRoutes() {
  const location = useLocation();
  const { isAdmin, loading, logout, profile, user } = useAuth();
  const isLogin = location.pathname === '/login';

  if (loading && !isLogin) return <PageLoader />;

  return (
    <>
      {!isLogin && user && <Header isAdmin={isAdmin} username={profile?.username ?? 'Cuenta'} onLogout={logout} />}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {routes.map((route) => {
            const Page = route.page;
            if (route.path === '/login') return <Route element={<Page />} key={route.path} path={route.path} />;
            const protectedPage = route.adminOnly ? <AdminRoute><Page /></AdminRoute> : <Page />;
            return <Route element={<ProtectedRoute>{protectedPage}</ProtectedRoute>} key={route.path} path={route.path} />;
          })}
        </Routes>
      </Suspense>
    </>
  );
}

export function App() {
  return <BrowserRouter><AuthProvider><AppRoutes /></AuthProvider></BrowserRouter>;
}
