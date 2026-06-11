import * as React from "react";
import { ChevronDown, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export type SelectSize = "sm" | "md" | "lg";

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  size?: SelectSize;
  disabled?: boolean;
  clearable?: boolean;
  onChange?: (value: string) => void;
  onClear?: () => void;
  className?: string;
  label?: string;
  error?: boolean;
  helperText?: string;
  errorText?: string;
}

const sizeStyles: Record<SelectSize, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-3.5 text-sm",
  lg: "h-12 px-4 text-base",
};

const Select: React.FC<SelectProps> = ({
  options,
  value: controlledValue,
  defaultValue,
  placeholder = "请选择",
  size = "md",
  disabled = false,
  clearable = false,
  onChange,
  onClear,
  className,
  label,
  error = false,
  helperText,
  errorText,
}) => {
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = React.useState<string | undefined>(defaultValue);
  const value = isControlled ? controlledValue : internalValue;

  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);
  const showError = error || !!errorText;

  const handleSelect = (optValue: string) => {
    if (isControlled) {
      onChange?.(optValue);
    } else {
      setInternalValue(optValue);
      onChange?.(optValue);
    }
    setOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isControlled) {
      onClear?.();
    } else {
      setInternalValue(undefined);
      onClear?.();
    }
  };

  return (
    <div className="w-full" ref={containerRef}>
      {label && (
        <label className="block mb-1.5 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => !disabled && setOpen(!open)}
          className={cn(
            "w-full rounded-lg border bg-white flex items-center justify-between gap-2",
            "transition-all duration-200 text-left",
            "focus:outline-none focus:ring-2 focus:ring-offset-0",
            "disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed",
            showError
              ? "border-danger-300 focus:border-danger-500 focus:ring-danger-500/20"
              : "border-gray-300 focus:border-primary-500 focus:ring-primary-500/20 hover:border-gray-400",
            sizeStyles[size],
            className
          )}
        >
          <span
            className={cn(
              "truncate flex-1",
              selectedOption ? "text-gray-900" : "text-gray-400"
            )}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            {clearable && value && !disabled && (
              <span
                onClick={handleClear}
                className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer p-0.5"
              >
                <X className="h-3.5 w-3.5" />
              </span>
            )}
            <ChevronDown
              className={cn(
                "h-4 w-4 text-gray-400 transition-transform duration-200",
                open && "rotate-180"
              )}
            />
          </div>
        </button>

        {open && !disabled && (
          <div className="absolute z-20 top-full left-0 right-0 mt-1 py-1 bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
            {options.length === 0 ? (
              <div className="px-3 py-6 text-center text-sm text-gray-400">
                暂无选项
              </div>
            ) : (
              options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  disabled={opt.disabled}
                  onClick={() => !opt.disabled && handleSelect(opt.value)}
                  className={cn(
                    "w-full px-3 py-2 text-left text-sm flex items-center justify-between gap-2",
                    "transition-colors",
                    opt.disabled
                      ? "text-gray-300 cursor-not-allowed"
                      : opt.value === value
                      ? "bg-primary-50 text-primary-700 font-medium"
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                >
                  <span className="truncate">{opt.label}</span>
                  {opt.value === value && (
                    <Check className="h-4 w-4 text-primary-600 shrink-0" />
                  )}
                </button>
              ))
            )}
          </div>
        )}
      </div>
      {(helperText || errorText) && (
        <p
          className={cn(
            "mt-1.5 text-xs",
            showError ? "text-danger-600" : "text-gray-500"
          )}
        >
          {errorText || helperText}
        </p>
      )}
    </div>
  );
};

export { Select };
