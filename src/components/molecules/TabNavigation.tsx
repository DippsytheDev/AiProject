import React from "react";

/**
 * TabNavigation Component
 *
 * Horizontal tab navigation component for switching between views.
 *
 * @example
 * ```tsx
 * <TabNavigation
 *   tabs={["Recent", "Puzzles", "Stories"]}
 *   activeTab="Recent"
 *   onTabChange={(tab) => setActiveTab(tab)}
 * />
 * ```
 */

export interface TabNavigationProps {
  /**
   * Array of tab labels
   */
  tabs: string[];

  /**
   * Currently active tab
   */
  activeTab: string;

  /**
   * Tab change handler
   */
  onTabChange?: (tab: string) => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

const TabNavigation = React.forwardRef<HTMLDivElement, TabNavigationProps>(
  ({ tabs, activeTab, onTabChange, className = "" }, ref) => {
    return (
      <div
        ref={ref}
        className={`bg-[#FCFCFC] border-[1.5px] border-[#E6E6E6] rounded-lg flex items-center ${className}`.trim()}
      >
        {tabs.map((tab) => {
          const isActive = tab === activeTab;
          return (
            <button
              key={tab}
              onClick={() => onTabChange?.(tab)}
              className={`
                px-4 py-2 text-sm font-medium rounded-lg
                transition-all duration-fast
                relative
                ${
                  isActive
                    ? "bg-white text-text-heading shadow-[inset_0px_-2px_4px_0px_rgba(30,30,30,0.08)]"
                    : "text-text-secondary hover:text-text-primary"
                }
              `.trim()}
              aria-selected={isActive}
              role="tab"
            >
              {tab}
            </button>
          );
        })}
      </div>
    );
  }
);

TabNavigation.displayName = "TabNavigation";

export default TabNavigation;

