import React from "react";

/**
 * NavItem Component
 *
 * A navigation item component for sidebar navigation.
 * Supports icons, active states, and hover effects.
 *
 * @example
 * ```tsx
 * <NavItem icon={<HomeIcon />} label="Home" active />
 * <NavItem icon={<PuzzleIcon />} label="Generate Puzzle" />
 * ```
 */

export interface NavItemProps {
  /**
   * Icon to display on the left
   */
  icon?: React.ReactNode;

  /**
   * Label text
   */
  label: string;

  /**
   * Active state - shows gradient background
   * @default false
   */
  active?: boolean;

  /**
   * Click handler
   */
  onClick?: () => void;

  /**
   * Link href (if provided, renders as link)
   */
  href?: string;

  /**
   * Additional CSS classes
   */
  className?: string;
}

const NavItem = React.forwardRef<HTMLAnchorElement | HTMLButtonElement, NavItemProps>(
  ({ icon, label, active = false, onClick, href, className = "" }, ref) => {
    const baseClasses = `
      flex items-center gap-3 px-4 py-3 rounded-md
      font-medium text-sm
      transition-all duration-fast
      ${
        active
          ? "bg-gradient-to-r from-primary-gradient-start to-primary-gradient-end text-text-onGradient"
          : "text-text-primary hover:bg-neutral-background-hover"
      }
      ${className}
    `;

    if (href) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={baseClasses.trim()}
          onClick={onClick}
          aria-current={active ? "page" : undefined}
        >
          {icon && (
            <span className="flex-shrink-0" aria-hidden="true">
              {icon}
            </span>
          )}
          <span>{label}</span>
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        className={baseClasses.trim()}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
      >
        {icon && (
          <span className="flex-shrink-0" aria-hidden="true">
            {icon}
          </span>
        )}
        <span>{label}</span>
      </button>
    );
  }
);

NavItem.displayName = "NavItem";

export default NavItem;

