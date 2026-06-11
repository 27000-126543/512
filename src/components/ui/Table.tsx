import * as React from "react";
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex?: keyof T;
  sortable?: boolean;
  width?: string | number;
  align?: "left" | "center" | "right";
  render?: (value: T[keyof T] | undefined, record: T, index: number) => React.ReactNode;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey?: keyof T | ((record: T) => string);
  loading?: boolean;
  emptyText?: string;
  pagination?: {
    current: number;
    pageSize: number;
    total: number;
    onChange: (page: number, pageSize: number) => void;
    showSizeChanger?: boolean;
    pageSizeOptions?: number[];
  };
  onRowClick?: (record: T, index: number) => void;
  className?: string;
}

type SortOrder = "asc" | "desc" | null;

function Table<T extends object>({
  columns,
  data,
  rowKey,
  loading = false,
  emptyText = "暂无数据",
  pagination,
  onRowClick,
  className,
}: TableProps<T>) {
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortOrder, setSortOrder] = React.useState<SortOrder>(null);

  const handleSort = (key: string, sortable?: boolean) => {
    if (!sortable) return;
    if (sortKey !== key) {
      setSortKey(key);
      setSortOrder("asc");
    } else if (sortOrder === "asc") {
      setSortOrder("desc");
    } else if (sortOrder === "desc") {
      setSortKey(null);
      setSortOrder(null);
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey || !sortOrder) return data;
    return [...data].sort((a, b) => {
      const column = columns.find((c) => c.key === sortKey);
      const dataIndex = (column?.dataIndex || sortKey) as keyof T;
      const aVal = a[dataIndex] as unknown;
      const bVal = b[dataIndex] as unknown;
      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return sortOrder === "asc" ? -1 : 1;
      if (bVal == null) return sortOrder === "asc" ? 1 : -1;
      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      }
      const aStr = String(aVal);
      const bStr = String(bVal);
      return sortOrder === "asc" ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr);
    });
  }, [data, sortKey, sortOrder, columns]);

  const paginatedData = React.useMemo(() => {
    if (!pagination) return sortedData;
    const start = (pagination.current - 1) * pagination.pageSize;
    return sortedData.slice(start, start + pagination.pageSize);
  }, [sortedData, pagination]);

  const getRowKey = (record: T, index: number): string => {
    if (!rowKey) return String(index);
    if (typeof rowKey === "function") return rowKey(record);
    return String((record as Record<string, unknown>)[rowKey as string]);
  };

  const totalPages = pagination ? Math.ceil(pagination.total / pagination.pageSize) : 0;

  const renderPagination = () => {
    if (!pagination) return null;
    const { current, pageSize, total, onChange, showSizeChanger, pageSizeOptions = [10, 20, 50, 100] } = pagination;

    const getPageNumbers = () => {
      const pages: (number | string)[] = [];
      const maxVisible = 5;
      let start = Math.max(1, current - Math.floor(maxVisible / 2));
      let end = Math.min(totalPages, start + maxVisible - 1);
      if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1);
      }
      if (start > 1) {
        pages.push(1);
        if (start > 2) pages.push("...");
      }
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      if (end < totalPages) {
        if (end < totalPages - 1) pages.push("...");
        pages.push(totalPages);
      }
      return pages;
    };

    return (
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
        <div className="text-sm text-gray-500">
          共 {total} 条记录，第 {current} / {totalPages || 1} 页
        </div>
        <div className="flex items-center gap-2">
          {showSizeChanger && (
            <select
              value={pageSize}
              onChange={(e) => onChange(1, Number(e.target.value))}
              className="h-8 px-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size} 条/页
                </option>
              ))}
            </select>
          )}
          <button
            disabled={current <= 1}
            onClick={() => onChange(current - 1, pageSize)}
            className={cn(
              "inline-flex items-center justify-center h-8 w-8 rounded-lg border border-gray-300 transition-colors",
              "hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {getPageNumbers().map((page, idx) =>
            typeof page === "number" ? (
              <button
                key={idx}
                onClick={() => onChange(page, pageSize)}
                className={cn(
                  "inline-flex items-center justify-center h-8 min-w-[32px] px-2 rounded-lg text-sm transition-colors",
                  page === current
                    ? "bg-primary-600 text-white"
                    : "border border-gray-300 hover:bg-gray-50"
                )}
              >
                {page}
              </button>
            ) : (
              <span key={idx} className="px-1 text-gray-400">
                {page}
              </span>
            )
          )}
          <button
            disabled={current >= totalPages}
            onClick={() => onChange(current + 1, pageSize)}
            className={cn(
              "inline-flex items-center justify-center h-8 w-8 rounded-lg border border-gray-300 transition-colors",
              "hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  };

  const alignClass = (align?: "left" | "center" | "right") => {
    switch (align) {
      case "center":
        return "text-center";
      case "right":
        return "text-right";
      default:
        return "text-left";
    }
  };

  return (
    <div className={cn("w-full overflow-hidden bg-white rounded-lg border border-gray-200", className)}>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ width: typeof col.width === "number" ? `${col.width}px` : col.width }}
                  className={cn(
                    "px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider",
                    alignClass(col.align),
                    col.sortable && "cursor-pointer select-none hover:bg-gray-100 transition-colors"
                  )}
                  onClick={() => handleSort(col.key, col.sortable)}
                >
                  <div className={cn("inline-flex items-center gap-1", col.align === "center" && "justify-center w-full", col.align === "right" && "justify-end w-full")}>
                    {col.title}
                    {col.sortable && (
                      <span className="inline-flex flex-col">
                        <ChevronUp
                          className={cn(
                            "h-3 w-3 -mb-1",
                            sortKey === col.key && sortOrder === "asc" ? "text-primary-600" : "text-gray-300"
                          )}
                        />
                        <ChevronDown
                          className={cn(
                            "h-3 w-3",
                            sortKey === col.key && sortOrder === "desc" ? "text-primary-600" : "text-gray-300"
                          )}
                        />
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500">
                  加载中...
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500">
                  {emptyText}
                </td>
              </tr>
            ) : (
              paginatedData.map((record, index) => (
                <tr
                  key={getRowKey(record, index)}
                  onClick={() => onRowClick?.(record, index)}
                  className={cn(
                    "transition-colors",
                    onRowClick && "cursor-pointer hover:bg-primary-50"
                  )}
                >
                  {columns.map((col) => {
                    const value = col.dataIndex
                      ? ((record as Record<string, unknown>)[col.dataIndex as string] as T[keyof T] | undefined)
                      : undefined;
                    return (
                      <td
                        key={col.key}
                        className={cn("px-6 py-4 text-sm text-gray-700", alignClass(col.align))}
                      >
                        {col.render ? col.render(value, record, index) : (value as unknown as React.ReactNode)}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {renderPagination()}
    </div>
  );
}

export { Table };
