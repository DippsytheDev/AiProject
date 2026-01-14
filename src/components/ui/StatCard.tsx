import React from "react";
import Card from "./Card";
import ProgressBar from "./ProgressBar";

/**
 * StatCard Component
 *
 * A card component that displays a statistic with a progress bar visualization.
 * Used for displaying metrics like usage stats, quotas, etc.
 *
 * @example
 * ```tsx
 * // Basic stat card
 * <StatCard label="Daily Usage" value={75} max={100} />
 *
 * // With custom label
 * <StatCard
 *   label="Storage Used"
 *   value={8.5}
 *   max={10}
 *   unit="GB"
 *   variant="success"
 * />
 * ```
 */

export interface StatCardProps {
  /**
   * Label/Title for the statistic
   */
  label: string;

  /**
   * Current value
   */
  value: number;

  /**
   * Maximum value (for calculating percentage)
   * @default 100
   */
  max?: number;

  /**
   * Unit to display with the value (e.g., "GB", "hours", "%")
   */
  unit?: string;

  /**
   * Progress bar variant/color
   * @default "primary"
   */
  variant?: "primary" | "success" | "error" | "warning" | "info";

  /**
   * Show the progress percentage in the label area
   * @default true
   */
  showPercentage?: boolean;

  /**
   * Additional CSS classes
   */
  className?: string;
}

const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  (
    {
      label,
      value,
      max = 100,
      unit,
      variant = "primary",
      showPercentage = true,
      className = "",
    },
    ref
  ) => {
    const clampedValue = Math.max(0, Math.min(value, max));
    const percentage = (clampedValue / max) * 100;

    const displayValue = unit ? `${clampedValue} ${unit}` : clampedValue;
    const displayPercentage = `${Math.round(percentage)}%`;

    return (
      <Card ref={ref} className={className}>
        <div className="space-y-3">
          {/* Label and Value */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-text-primary">
              {label}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-text-heading">
                {displayValue}
              </span>
              {showPercentage && (
                <span className="text-sm text-text-secondary">
                  {displayPercentage}
                </span>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <ProgressBar value={percentage} variant={variant} showLabel={false} />
        </div>
      </Card>
    );
  }
);

StatCard.displayName = "StatCard";

export default StatCard;

