import React from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";

/**
 * QuickActionCard Component
 *
 * A card component for quick actions on the dashboard.
 * Displays an icon, title, description, and action button.
 *
 * @example
 * ```tsx
 * <QuickActionCard
 *   icon={<PuzzleIcon />}
 *   title="Generate Puzzle"
 *   description="Create engaging 4-Picture puzzles"
 *   onAction={() => navigate("/puzzle")}
 * />
 * ```
 */

export interface QuickActionCardProps {
  /**
   * Icon to display
   */
  icon?: React.ReactNode;

  /**
   * Card title
   */
  title: string;

  /**
   * Card description
   */
  description: string;

  /**
   * Action button text
   * @default "Get Started"
   */
  actionText?: string;

  /**
   * Action button click handler
   */
  onAction?: () => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

const ArrowRightIcon = () => (
  <svg
    className="w-3 h-3 lg:w-4 lg:h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 5l7 7-7 7"
    />
  </svg>
);

const QuickActionCard = React.forwardRef<HTMLDivElement, QuickActionCardProps>(
  (
    {
      icon,
      title,
      description,
      actionText = "Get Started",
      onAction,
      className = "",
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={`bg-[#F2F2F2] border-[1.5px] border-[#F2F2F2] rounded-lg h-[156px] lg:h-[168px] flex flex-col relative hover:shadow-sm transition-shadow ${className}`.trim()}
      >
        {/* White inner card - Mobile: h-[128px], Desktop: h-[132px] */}
        <div className="bg-white rounded-lg h-[128px] lg:h-[132px] p-3 flex flex-col">
          <div className="flex flex-col gap-3 flex-1">
            {icon && (
              <div className="w-4 h-4 lg:w-6 lg:h-6 flex-shrink-0 flex items-center justify-center">
                {icon}
              </div>
            )}
            <div className="flex flex-col gap-1 flex-1">
              <h3 className="text-sm font-semibold text-text-heading leading-none lg:text-lg">
                {title}
              </h3>
              <p className="text-xs text-text-secondary leading-normal lg:text-sm">
                {description}
              </p>
            </div>
          </div>
        </div>
        {/* Get Started button - Mobile: text-[12px], Desktop: text-[14px] */}
        <div className="flex items-center justify-end px-3 pb-3 mt-auto">
          <button
            onClick={onAction}
            className="flex items-center gap-1 text-xs lg:text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            <span>{actionText}</span>
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    );
  }
);

QuickActionCard.displayName = "QuickActionCard";

export default QuickActionCard;

