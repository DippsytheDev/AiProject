import React from "react";

/**
 * Input Component
 *
 * A text input component with label, helper text, error states, and icon support.
 * Fully accessible with proper ARIA attributes.
 *
 * @example
 * ```tsx
 * // Basic input
 * <Input label="Email" placeholder="Enter your email" />
 *
 * // Input with error
 * <Input
 *   label="Email"
 *   error="Invalid email address"
 *   value={value}
 *   onChange={(e) => setValue(e.target.value)}
 * />
 *
 * // Input with left icon
 * <Input
 *   label="Search"
 *   leftIcon={<SearchIcon />}
 *   placeholder="Search..."
 * />
 *
 * // Disabled input
 * <Input label="Disabled" disabled value="Cannot edit" />
 * ```
 */

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /**
   * Label text displayed above the input
   */
  label?: string;

  /**
   * Helper text displayed below the input
   */
  helperText?: string;

  /**
   * Error message - when provided, input shows error state
   */
  error?: string;

  /**
   * Icon to display on the left side
   */
  leftIcon?: React.ReactNode;

  /**
   * Icon to display on the right side
   */
  rightIcon?: React.ReactNode;

  /**
   * Input size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";

  /**
   * Full width input
   * @default true
   */
  fullWidth?: boolean;

  /**
   * Required field indicator
   * @default false
   */
  required?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      size = "md",
      fullWidth = true,
      required = false,
      className = "",
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const hasError = !!error;

    // Size classes
    const sizeClasses = {
      sm: "px-3 py-2 text-sm",
      md: "px-3 py-2 text-base",
      lg: "px-4 py-3 text-lg",
    };

    const baseInputClasses = `
      w-full
      ${sizeClasses[size as keyof typeof sizeClasses]}
      bg-neutral-background-input
      border rounded-md
      text-text-primary
      placeholder:text-text-muted
      transition-all duration-fast
      focus:outline-none focus:ring-2
      disabled:opacity-50 disabled:cursor-not-allowed
      ${
        hasError
          ? "border-status-error focus:ring-status-error"
          : "border-neutral-border-light focus:border-primary-gradient-start focus:ring-primary-gradient-start"
      }
      ${leftIcon ? "pl-10" : ""}
      ${rightIcon ? "pr-10" : ""}
    `;

    return (
      <div className={fullWidth ? "w-full" : "inline-block"}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-text-primary mb-2"
          >
            {label}
            {required && <span className="text-status-error ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
              aria-hidden="true"
            >
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            className={`${baseInputClasses} ${className}`.trim()}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={errorId || helperId || undefined}
            aria-required={required}
            {...props}
          />

          {rightIcon && (
            <div
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
              aria-hidden="true"
            >
              {rightIcon}
            </div>
          )}
        </div>

        {error && (
          <p
            id={errorId}
            className="mt-2 text-sm text-status-error"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}

        {helperText && !error && (
          <p id={helperId} className="mt-2 text-sm text-text-secondary">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
