import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { ROLE_LABELS } from '@/types/user';
import type { UserRole } from '@/types/user';
import { Layout } from '@/components/layout/Layout';
import type { NavItem } from '@/components/layout/Sidebar';
import Login from '@/pages/Login';
import Workspace from '@/pages/Workspace';
import NewReservation from '@/pages/NewReservation';
import Reservations from '@/pages/Reservations';
import Instruments from '@/pages/Instruments';
import Notifications from '@/pages/Notifications';
import Statistics from '@/pages/Statistics';
import Forbidden403 from '@/pages/Forbidden403';
import {
  LayoutDashboard,
  CalendarPlus,
  CalendarCheck,
  Microscope,
  Bell,
  BarChart3,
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
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const navItems = useMemo<NavItem[]>(() => {
    const allItems: NavItem[] = [
      { key: 'workspace', label: '\u5de5\u4f5c\u53f0', icon: <LayoutDashboard className="h-5 w-5" />, path: '/workspace' },
      { key: 'reservation-new', label: '\u65b0\u5efa\u9884\u7ea6', icon: <CalendarPlus className="h-5 w-5" />, path: '/reservation/new' },
      { key: 'reservations', label: '\u6211\u7684\u9884\u7ea6', icon: <CalendarCheck className="h-5 w-5" />, path: '/reservations' },
      { key: 'instruments', label: '\u4eea\u5668\u8bbe\u5907', icon: <Microscope className="h-5 w-5" />, path: '/instruments' },
      { key: 'notifications', label: '\u6d88\u606f\u901a\u77e5', icon: <Bell className="h-5 w-5" />, path: '/notifications' },
      { key: 'statistics', label: '\u7edf\u8ba1\u5206\u6790', icon: <BarChart3 className="h-5 w-5" />, path: '/statistics' },
    ];
    return allItems;
  }, []);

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
            navItems={navItems}
    >
      <Routes>
        <Route path="/" element={<Navigate to="/workspace" replace />} />
        <Route path="/workspace" element={<ProtectedRoute><Workspace /></ProtectedRoute>} />
        <Route path="/reservation/new" element={<ProtectedRoute><NewReservation /></ProtectedRoute>} />
        <Route path="/reservations" element={<ProtectedRoute><Reservations /></ProtectedRoute>} />
        <Route path="/instruments" element={<ProtectedRoute><Instruments /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
        <Route path="/statistics" element={<ProtectedRoute requiredRole={['admin','manager']}><Statistics /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/workspace" replace />} />
      </Routes>
    </Layout>
  );
}

function AppRoutes() {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated && location.pathname !== '/login' && location.pathname !== '/403') {}
  }, [isAuthenticated, location.pathname]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/403" element={<Forbidden403 />} />
      <Route path="/*" element={<ProtectedRoute><AppLayout /></ProtectedRoute>} />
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
