import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { ROLE_LABELS, ROLE_PERMISSIONS } from '@/types/user';
import type { UserRole } from '@/types/user';
import { Layout } from '@/components/layout/Layout';
import type { NavItem } from '@/components/layout/Sidebar';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import Monitor from '@/pages/Monitor';
import Alerts from '@/pages/Alerts';
import Prediction from '@/pages/Prediction';
import Reports from '@/pages/Reports';
import ReportDetail from '@/pages/ReportDetail';
import Permissions from '@/pages/Permissions';
import Forbidden403 from '@/pages/Forbidden403';
import {
  LayoutDashboard,
  Activity,
  AlertTriangle,
  LineChart,
  FileText,
  Shield,
} from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole | UserRole[];
  requiredPermission?: string | string[];
}

function ProtectedRoute({ children, requiredRole, requiredPermission }: ProtectedRouteProps) {
  const { isAuthenticated, hasRole, hasPermission } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return <Navigate to="/403" replace />;
  }

  if (requiredPermission && !hasPermission(requiredPermission)) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
}

function AppLayout() {
  const { user, logout, hasPermission } = useAuthStore();
  const navigate = useNavigate();

  const navItems = useMemo<NavItem[]>(() => {
    const allItems: NavItem[] = [
      {
        key: 'dashboard',
        label: '核心看板',
        icon: <LayoutDashboard className="h-5 w-5" />,
        path: '/dashboard',
      },
      {
        key: 'monitor',
        label: '实时监控',
        icon: <Activity className="h-5 w-5" />,
        path: '/monitor',
      },
      {
        key: 'alerts',
        label: '预警管理',
        icon: <AlertTriangle className="h-5 w-5" />,
        path: '/alerts',
      },
      {
        key: 'prediction',
        label: '发电预测',
        icon: <LineChart className="h-5 w-5" />,
        path: '/prediction',
      },
      {
        key: 'reports',
        label: '运维报告',
        icon: <FileText className="h-5 w-5" />,
        path: '/reports',
      },
      {
        key: 'permissions',
        label: '权限管理',
        icon: <Shield className="h-5 w-5" />,
        path: '/permissions',
      },
    ];

    return allItems.filter((item) => hasPermission(item.key));
  }, [hasPermission]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <Layout
      user={user ? {
        name: user.name,
        role: user.role ? ROLE_LABELS[user.role] : undefined,
        avatar: user.avatar,
      } : undefined}
      onLogout={handleLogout}
      notificationCount={3}
      navItems={navItems}
    >
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredPermission="dashboard">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/monitor"
          element={
            <ProtectedRoute requiredPermission="monitor">
              <Monitor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/alerts"
          element={
            <ProtectedRoute requiredPermission="alerts">
              <Alerts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/prediction"
          element={
            <ProtectedRoute requiredRole={['leader', 'manager', 'director']} requiredPermission="prediction">
              <Prediction />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute requiredRole={['manager', 'director']} requiredPermission="reports">
              <Reports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports/:id"
          element={
            <ProtectedRoute requiredRole={['manager', 'director']} requiredPermission="reports">
              <ReportDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/permissions"
          element={
            <ProtectedRoute requiredRole="director" requiredPermission="permissions">
              <Permissions />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Layout>
  );
}

function AppRoutes() {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated && location.pathname !== '/login' && location.pathname !== '/403') {
    }
  }, [isAuthenticated, location.pathname]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/403" element={<Forbidden403 />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
