import React from "react";
import NavItem from "./NavItem";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";

/**
 * Sidebar Component
 *
 * Main sidebar navigation component with logo, navigation items,
 * user profile section, and plan upgrade CTA.
 *
 * @example
 * ```tsx
 * <Sidebar
 *   logo={<Logo />}
 *   navItems={navItems}
 *   user={{ name: "John Doe", avatar: "/avatar.jpg", plan: "Free" }}
 *   activePath="/dashboard"
 *   onNavigate={(path) => navigate(path)}
 * />
 * ```
 */

export interface NavItemConfig {
  id: string;
  label: string;
  icon?: React.ReactNode;
  path: string;
}

export interface User {
  name: string;
  avatar?: string;
  plan: string;
}

export interface SecondaryNavItemConfig {
  id: string;
  label: string;
  icon?: React.ReactNode;
  path: string;
  collapsible?: boolean;
}

export interface SidebarProps {
  /**
   * Logo component or element
   */
  logo?: React.ReactNode;

  /**
   * Navigation items configuration
   */
  navItems: NavItemConfig[];

  /**
   * Secondary navigation items (Recent History, All Projects, Profile, Settings)
   */
  secondaryNavItems?: SecondaryNavItemConfig[];

  /**
   * User information
   */
  user?: User;

  /**
   * Currently active path
   */
  activePath?: string;

  /**
   * Navigation handler
   */
  onNavigate?: (path: string) => void;

  /**
   * Logout handler
   */
  onLogout?: () => void;

  /**
   * Upgrade plan handler
   */
  onUpgrade?: () => void;

  /**
   * Login/Sign up handler (for not logged in state)
   */
  onLogin?: () => void;

  /**
   * Plan information (for not logged in state)
   */
  plan?: {
    name: string;
    dailyLimit: { current: number; max: number };
  };

  /**
   * Additional CSS classes
   */
  className?: string;
}

const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  (
    {
      logo,
      navItems,
      secondaryNavItems,
      user,
      activePath,
      onNavigate,
      onLogout,
      onUpgrade,
      onLogin,
      plan,
      className = "",
    },
    ref
  ) => {
    const handleNavClick = (path: string) => {
      onNavigate?.(path);
    };

    // Chevron down icon for collapsible items
    const ChevronDownIcon = () => (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    );

    return (
      <div
        ref={ref}
        className={`
          fixed left-0 top-0 h-full w-64
          bg-neutral-background-sidebar
          border-r border-neutral-border-light
          flex flex-col
          z-50
          ${className}
        `.trim()}
      >
        {/* Logo Section */}
        {logo && (
          <div className="p-6 border-b border-neutral-border-light">
            {logo}
          </div>
        )}

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="space-y-1">
            {navItems.map((item) => (
              <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activePath === item.path}
                onClick={() => handleNavClick(item.path)}
                href={item.path}
              />
            ))}
          </div>

          {/* Secondary Navigation Items */}
          {secondaryNavItems && secondaryNavItems.length > 0 && (
            <div className="mt-4 space-y-1">
              {secondaryNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.path)}
                  className={`
                    w-full flex items-center justify-between px-2 py-2 rounded-md
                    text-sm font-medium
                    transition-colors
                    ${
                      activePath === item.path
                        ? "bg-gradient-to-r from-primary-gradient-start to-primary-gradient-end text-text-onGradient"
                        : "text-text-secondary hover:bg-neutral-background-hover"
                    }
                  `}
                >
                  <div className="flex items-center gap-2">
                    {item.icon && <span className="w-4 h-4">{item.icon}</span>}
                    <span>{item.label}</span>
                  </div>
                  {item.collapsible && (
                    <ChevronDownIcon />
                  )}
                </button>
              ))}
            </div>
          )}
        </nav>

        {/* Bottom Section - User Profile (if logged in) or Plan/Login (if not logged in) */}
        <div className="p-4 border-t border-neutral-border-light space-y-4">
          {user ? (
            /* Logged In State */
            <>
              {/* User Profile */}
              <div className="flex items-center gap-3">
                <Avatar
                  src={user.avatar}
                  name={user.name}
                  size="sm"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-text-secondary truncate">
                    {user.plan} Plan
                  </p>
                </div>
              </div>

              {/* Upgrade CTA */}
              {onUpgrade && (
                <Button
                  variant="primary"
                  size="sm"
                  fullWidth
                  onClick={onUpgrade}
                >
                  Upgrade Plan
                </Button>
              )}
            </>
          ) : (
            /* Not Logged In State */
            <>
              {/* Plan Information */}
              {plan && (
                <div className="bg-white border border-primary-blue rounded-md p-2.5">
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                    <p className="text-xs font-medium text-text-heading">
                      Plan: {plan.name}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-text-secondary">
                      <span>Daily Rate Limit</span>
                      <span>{plan.dailyLimit.current}/{plan.dailyLimit.max}</span>
                    </div>
                    <div className="w-full bg-neutral-border-default rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-primary-gradient-start to-primary-gradient-end h-1.5 rounded-full"
                        style={{ width: `${(plan.dailyLimit.current / plan.dailyLimit.max) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Login/Sign Up Link */}
              {onLogin && (
                <button
                  onClick={onLogin}
                  className="flex items-center gap-2 text-xs font-medium text-primary-blue hover:text-primary-purple transition-colors w-full"
                >
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Login/Sign Up</span>
                  <svg className="w-4 h-4 rotate-180 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    );
  }
);

Sidebar.displayName = "Sidebar";

export default Sidebar;

