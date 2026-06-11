import * as React from "react";
import { Bell, User, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNotificationStore } from "@/store/useNotificationStore";

export interface UserInfo {
  name: string;
  role?: string;
  avatar?: string;
}

export interface HeaderProps {
  user?: UserInfo;
  onLogout?: () => void;
  onNotificationClick?: () => void;
  onMenuToggle?: () => void;
  sidebarCollapsed?: boolean;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  user,
  onLogout,
  onNotificationClick,
  onMenuToggle,
  sidebarCollapsed,
  className,
}) => {
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const userMenuRef = React.useRef<HTMLDivElement>(null);
  const notifRef = React.useRef<HTMLDivElement>(null);
  const unreadCount = useNotificationStore((s) => s.unreadCount);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={cn(
        "h-16 bg-white border-b border-gray-200 px-4 sm:px-6",
        "flex items-center justify-between gap-4",
        "sticky top-0 z-30",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {onMenuToggle && (
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors lg:hidden"
          >
            {sidebarCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
          </button>
        )}
        <div className="hidden sm:block">
          <h1 className="text-lg font-semibold text-gray-900">科研仪器共享预约平台</h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => {
              setNotifOpen(!notifOpen);
              setUserMenuOpen(false);
              onNotificationClick?.();
            }}
            className={cn(
              "relative p-2 rounded-lg transition-colors",
              notifOpen
                ? "bg-primary-50 text-primary-600"
                : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
            )}
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-xs font-medium text-white bg-danger-500 rounded-full">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
              <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">消息通知</span>
                <span className="text-xs text-primary-600 hover:text-primary-700 cursor-pointer">全部已读</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                <div className="px-4 py-6 text-center text-sm text-gray-400">暂无新消息</div>
              </div>
              <div className="px-4 py-2.5 border-t border-gray-200 text-center">
                <span className="text-sm text-primary-600 hover:text-primary-700 cursor-pointer font-medium">查看全部消息</span>
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => {
              setUserMenuOpen(!userMenuOpen);
              setNotifOpen(false);
            }}
            className={cn(
              "flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-lg transition-colors",
              userMenuOpen ? "bg-gray-100" : "hover:bg-gray-100"
            )}
          >
            <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 overflow-hidden">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
              ) : (
                <User className="h-4 w-4" />
              )}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-gray-900 leading-tight">{user?.name || "管理员"}</p>
              {user?.role && <p className="text-xs text-gray-500 leading-tight">{user.role}</p>}
            </div>
          </button>
          {userMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
              <div className="px-4 py-3 border-b border-gray-200 sm:hidden">
                <p className="text-sm font-medium text-gray-900">{user?.name || "管理员"}</p>
                {user?.role && <p className="text-xs text-gray-500 mt-0.5">{user.role}</p>}
              </div>
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
              >
                <LogOut className="h-4 w-4 text-gray-400" />
                退出登录
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export { Header };
