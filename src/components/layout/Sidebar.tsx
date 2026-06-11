import * as React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarPlus,
  CalendarCheck,
  Microscope,
  Bell,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

export interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
  className?: string;
  items?: NavItem[];
}

const defaultNavItems: NavItem[] = [
  {
    key: "workspace",
    label: "工作台",
    icon: <LayoutDashboard className="h-5 w-5" />,
    path: "/workspace",
  },
  {
    key: "reservation-new",
    label: "新建预约",
    icon: <CalendarPlus className="h-5 w-5" />,
    path: "/reservation/new",
  },
  {
    key: "reservations",
    label: "我的预约",
    icon: <CalendarCheck className="h-5 w-5" />,
    path: "/reservations",
  },
  {
    key: "instruments",
    label: "仪器设备",
    icon: <Microscope className="h-5 w-5" />,
    path: "/instruments",
  },
  {
    key: "notifications",
    label: "消息通知",
    icon: <Bell className="h-5 w-5" />,
    path: "/notifications",
  },
  {
    key: "statistics",
    label: "统计分析",
    icon: <BarChart3 className="h-5 w-5" />,
    path: "/statistics",
  },
];

const Sidebar: React.FC<SidebarProps> = ({
  collapsed = false,
  onToggle,
  className,
  items = defaultNavItems,
}) => {
  return (
    <aside
      className={cn(
        "h-screen bg-white border-r border-gray-200 transition-all duration-300",
        "flex flex-col sticky top-0",
        collapsed ? "w-16" : "w-60",
        className
      )}
    >
      <div
        className={cn(
          "h-16 border-b border-gray-200 flex items-center gap-2.5",
          collapsed ? "justify-center px-2" : "px-5"
        )}
      >
        <div className="h-9 w-9 rounded-lg bg-primary-600 flex items-center justify-center shrink-0 shadow-sm">
          <Microscope className="h-5 w-5 text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-gray-900 text-base whitespace-nowrap">
            仪器预约
          </span>
        )}
      </div>

      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {items.map((item) => (
          <NavLink
            key={item.key}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg text-sm font-medium transition-all duration-200",
                collapsed ? "justify-center h-10 w-10 mx-auto" : "px-3 h-10",
                isActive
                  ? "bg-primary-50 text-primary-700 shadow-sm"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )
            }
            title={collapsed ? item.label : undefined}
          >
            <span className={cn("shrink-0", "text-inherit")}>
              {item.icon}
            </span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-2 border-t border-gray-100">
        <button
          onClick={onToggle}
          className={cn(
            "w-full h-9 rounded-lg flex items-center text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors",
            collapsed ? "justify-center" : "justify-center gap-2"
          )}
          title={collapsed ? "展开菜单" : "收起菜单"}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span className="text-xs">收起菜单</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

export { Sidebar };
