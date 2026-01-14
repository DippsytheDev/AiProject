import React from "react";

/**
 * Button Component
 *
 * A versatile button component with multiple variants, sizes, and states.
 * Supports icons, loading states, and full accessibility.
 *
 * @example
 * ```tsx
 * // Primary gradient button
 * <Button variant="primary" size="md">Get Started</Button>
 *
 * // Button with left icon
 * <Button variant="primary" leftIcon={<Icon />}>Generate</Button>
 *
 * // Loading state
 * <Button variant="primary" loading>Processing...</Button>
 *
 * // Secondary button
 * <Button variant="secondary">Cancel</Button>
 * ```
 */

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Button variant style
   * @default "primary"
   */
  variant?: "primary" | "secondary" | "ghost" | "outline" | "destructive";

  /**
   * Button size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";

  /**
   * Loading state - shows spinner and disables button
   * @default false
   */
  loading?: boolean;

  /**
   * Icon to display on the left side
   */
  leftIcon?: React.ReactNode;

  /**
   * Icon to display on the right side
   */
  rightIcon?: React.ReactNode;

  /**
   * Icon-only button (requires aria-label)
   */
  iconOnly?: boolean;

  /**
   * Full width button
   * @default false
   */
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => {
    const {
      variant = "primary",
      size = "md",
      loading = false,
      leftIcon,
      rightIcon,
      iconOnly = false,
      fullWidth = false,
      className = "",
      disabled,
      children,
      ...restProps
    } = props;
    const isDisabled = disabled || loading;

    // Size classes
    const sizeClasses = {
      sm: iconOnly ? "p-2" : "px-3 py-2 text-sm",
      md: iconOnly ? "p-3" : "px-4 py-2 text-base",
      lg: iconOnly ? "p-4" : "px-6 py-3 text-lg",
    };

    // Variant classes
    const variantClasses = {
      primary: `
        bg-gradient-to-r from-primary-gradient-start to-primary-gradient-end
        text-text-onGradient font-medium
        hover:opacity-90 active:opacity-80
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-primary-gradient-start focus:ring-offset-2
      `,
      secondary: `
        bg-neutral-white text-text-primary border border-neutral-border-light
        hover:bg-neutral-background-hover active:bg-neutral-background-hover
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-primary-gradient-start focus:ring-offset-2
      `,
      ghost: `
        bg-transparent text-text-primary
        hover:bg-neutral-background-hover active:bg-neutral-background-hover
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-primary-gradient-start focus:ring-offset-2
      `,
      outline: `
        bg-transparent text-primary-gradient-start border-2 border-primary-gradient-start
        hover:bg-primary-gradient-start hover:text-text-onGradient
        active:opacity-80
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-primary-gradient-start focus:ring-offset-2
      `,
      destructive: `
        bg-status-error text-text-onPrimary font-medium
        hover:opacity-90 active:opacity-80
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-status-error focus:ring-offset-2
      `,
    };

    // Loading spinner component
    const LoadingSpinner = () => (
      <svg
        className="animate-spin h-4 w-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    );

    const baseClasses = `
      inline-flex items-center justify-center
      rounded-md
      font-medium
      transition-all duration-fast
      ${sizeClasses[size as keyof typeof sizeClasses]}
      ${variantClasses[variant as keyof typeof variantClasses]}
      ${fullWidth ? "w-full" : ""}
      ${isDisabled ? "cursor-not-allowed" : "cursor-pointer"}
    `;

    return (
      <button
        ref={ref}
        className={`${baseClasses} ${className}`.trim()}
        disabled={isDisabled}
        aria-busy={loading}
        aria-disabled={isDisabled}
        {...restProps}
      >
        {loading && (
          <span className="mr-2" aria-hidden="true">
            <LoadingSpinner />
          </span>
        )}
        {!loading && leftIcon && (
          <span className="mr-2 flex-shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {!iconOnly && children && (
          <span className={loading ? "opacity-0" : ""}>{children}</span>
        )}
        {!loading && rightIcon && (
          <span className="ml-2 flex-shrink-0" aria-hidden="true">
            {rightIcon}
          </span>
        )}
        {iconOnly && !loading && (leftIcon || rightIcon) && (
          <span aria-hidden="true">{leftIcon || rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
