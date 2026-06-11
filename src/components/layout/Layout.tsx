import * as React from "react";
import { Header, UserInfo } from "./Header";
import { Sidebar, NavItem } from "./Sidebar";
import { cn } from "@/lib/utils";

export interface LayoutProps {
  children: React.ReactNode;
  user?: UserInfo;
  onLogout?: () => void;
  onNotificationClick?: () => void;
  navItems?: NavItem[];
  className?: string;
  contentClassName?: string;
  defaultCollapsed?: boolean;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  user,
  onLogout,
  onNotificationClick,
  navItems,
  className,
  contentClassName,
  defaultCollapsed = false,
}) => {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleToggle = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen(!mobileOpen);
    } else {
      setCollapsed(!collapsed);
    }
  };

  return (
    <div className={cn("flex h-screen bg-gray-50 overflow-hidden", className)}>
      <div className="hidden lg:block">
        <Sidebar collapsed={collapsed} onToggle={handleToggle} items={navItems} />
      </div>

      {mobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 lg:hidden">
            <Sidebar collapsed={false} onToggle={() => setMobileOpen(false)} items={navItems} />
          </div>
        </>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          user={user}
          onLogout={onLogout}
          onNotificationClick={onNotificationClick}
          onMenuToggle={handleToggle}
          sidebarCollapsed={collapsed || !mobileOpen}
        />
        <main className={cn("flex-1 overflow-auto p-4 sm:p-6", contentClassName)}>
          {children}
        </main>
      </div>
    </div>
  );
};

export { Layout };
