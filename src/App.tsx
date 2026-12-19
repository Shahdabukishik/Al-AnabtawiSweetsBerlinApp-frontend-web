import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { AuthProvider } from './contexts/AuthContext';

import LoginPage from './pages/auth/LoginPage';
import AuthCallbackPage from './pages/auth/AuthCallbackPage';
import DashboardPage from './pages/dashboard/DashboardPage';

import ProtectedRoute from './components/auth/ProtectedRoute';
import RoleDashboard from './pages/dashboard/RoleDashboard';
import { useAuth } from './contexts/AuthContext';

function HomeRedirect() {
  const { user } = useAuth();
  const role = user?.role?.toUpperCase();
  const path = role === 'EMPLOYEE' ? '/employee' : role === 'DRIVER' ? '/driver' : role === 'ACCOUNTANT' ? '/accountant' : '/dashboard';
  return <Navigate to={user ? path : '/login'} replace />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/auth/callback"
            element={<AuthCallbackPage />}
          />

          <Route element={<ProtectedRoute roles={['ADMIN']} />}>
            <Route
              path="/dashboard/*"
              element={<DashboardPage />}
            />
          </Route>

          <Route element={<ProtectedRoute roles={['EMPLOYEE', 'DRIVER', 'ACCOUNTANT']} />}>
            <Route path="/employee/*" element={<RoleDashboard role="EMPLOYEE" />} />
            <Route path="/driver/*" element={<RoleDashboard role="DRIVER" />} />
            <Route path="/accountant/*" element={<RoleDashboard role="ACCOUNTANT" />} />
          </Route>

          <Route
            path="/"
            element={<HomeRedirect />}
          />

          <Route
            path="*"
            element={<HomeRedirect />}
          />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
