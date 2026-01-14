import React from "react";

/**
 * ProgressBar Component
 *
 * A linear progress indicator component.
 * Can display progress with or without a label showing the value/percentage.
 *
 * @example
 * ```tsx
 * // Basic progress bar
 * <ProgressBar value={75} />
 *
 * // With label
 * <ProgressBar value={50} showLabel />
 *
 * // Custom colors
 * <ProgressBar value={80} variant="success" />
 * ```
 */

export interface ProgressBarProps {
  /**
   * Progress value (0-100)
   */
  value: number;

  /**
   * Maximum value (defaults to 100)
   * @default 100
   */
  max?: number;

  /**
   * Show label with percentage/value
   * @default false
   */
  showLabel?: boolean;

  /**
   * Label text (if not provided, shows percentage)
   */
  label?: string;

  /**
   * Progress bar variant/color
   * @default "primary"
   */
  variant?: "primary" | "success" | "error" | "warning" | "info";

  /**
   * Height of the progress bar
   * @default "md"
   */
  size?: "sm" | "md" | "lg";

  /**
   * Additional CSS classes
   */
  className?: string;
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      value,
      max = 100,
      showLabel = false,
      label,
      variant = "primary",
      size = "md",
      className = "",
    },
    ref
  ) => {
    // Clamp value between 0 and max
    const clampedValue = Math.max(0, Math.min(value, max));
    const percentage = (clampedValue / max) * 100;

    // Variant classes for the fill
    const variantClasses = {
      primary:
        "bg-gradient-to-r from-primary-gradient-start to-primary-gradient-end",
      success: "bg-status-success",
      error: "bg-status-error",
      warning: "bg-status-warning",
      info: "bg-status-info",
    };

    // Size classes for height
    const sizeClasses = {
      sm: "h-1",
      md: "h-2",
      lg: "h-3",
    };

    // Format label
    const displayLabel = label || `${Math.round(percentage)}%`;

    return (
      <div ref={ref} className={`w-full ${className}`.trim()}>
        <div className="flex items-center justify-between mb-1">
          {showLabel && (
            <span className="text-sm font-medium text-text-primary">
              {displayLabel}
            </span>
          )}
        </div>
        <div
          className={`w-full bg-neutral-background-input rounded-full overflow-hidden ${sizeClasses[size]}`}
        >
          <div
            className={`${variantClasses[variant]} h-full rounded-full transition-all duration-300 ease-out`}
            style={{ width: `${percentage}%` }}
            role="progressbar"
            aria-valuenow={clampedValue}
            aria-valuemin={0}
            aria-valuemax={max}
            aria-label={label || `Progress: ${Math.round(percentage)}%`}
          />
        </div>
      </div>
    );
  }
);

ProgressBar.displayName = "ProgressBar";

export default ProgressBar;

