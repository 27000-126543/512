import * as React from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  key: string;
  label: React.ReactNode;
  children?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  activeKey?: string;
  defaultActiveKey?: string;
  onChange?: (key: string) => void;
  className?: string;
  tabBarClassName?: string;
  contentClassName?: string;
}

const Tabs: React.FC<TabsProps> = ({
  items,
  activeKey: controlledActiveKey,
  defaultActiveKey,
  onChange,
  className,
  tabBarClassName,
  contentClassName,
}) => {
  const isControlled = controlledActiveKey !== undefined;
  const [internalActiveKey, setInternalActiveKey] = React.useState(
    defaultActiveKey || (items[0]?.key ?? "")
  );
  const activeKey = isControlled ? controlledActiveKey! : internalActiveKey;

  const handleTabClick = (key: string) => {
    if (isControlled) {
      onChange?.(key);
    } else {
      setInternalActiveKey(key);
      onChange?.(key);
    }
  };

  const activeTab = items.find((item) => item.key === activeKey);

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "flex border-b border-gray-200",
          tabBarClassName
        )}
        role="tablist"
      >
        {items.map((item) => {
          const isActive = item.key === activeKey;
          return (
            <button
              key={item.key}
              role="tab"
              aria-selected={isActive}
              disabled={item.disabled}
              onClick={() => !item.disabled && handleTabClick(item.key)}
              className={cn(
                "relative px-4 py-3 text-sm font-medium transition-all duration-200",
                "focus:outline-none focus:z-10",
                isActive
                  ? "text-primary-600"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-50",
                item.disabled && "opacity-50 cursor-not-allowed hover:bg-transparent"
              )}
            >
              {item.label}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-t-full" />
              )}
            </button>
          );
        })}
      </div>
      <div className={cn("pt-4", contentClassName)} role="tabpanel">
        {activeTab?.children}
      </div>
    </div>
  );
};

export { Tabs };
