import * as React from "react";
import { cn } from "@/lib/utils";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: InputSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: boolean;
  label?: string;
  helperText?: string;
  errorText?: string;
}

const sizeStyles: Record<InputSize, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-3.5 text-sm",
  lg: "h-12 px-4 text-base",
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      size = "md",
      leftIcon,
      rightIcon,
      error = false,
      label,
      helperText,
      errorText,
      disabled,
      ...props
    },
    ref
  ) => {
    const showError = error || !!errorText;

    return (
      <div className="w-full">
        {label && (
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            disabled={disabled}
            className={cn(
              "w-full rounded-lg border bg-white text-gray-900 placeholder:text-gray-400",
              "transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-offset-0",
              "disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed",
              showError
                ? "border-danger-300 focus:border-danger-500 focus:ring-danger-500/20"
                : "border-gray-300 focus:border-primary-500 focus:ring-primary-500/20 hover:border-gray-400",
              leftIcon && "pl-10",
              rightIcon && "pr-10",
              sizeStyles[size],
              className
            )}
            {...props}
          />
          {rightIcon && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
              {rightIcon}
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
  }
);
Input.displayName = "Input";

export { Input };
