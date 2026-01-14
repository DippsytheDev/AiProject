import React from "react";
import SearchBar from "../ui/SearchBar";
import Button from "../ui/Button";
import Avatar from "../ui/Avatar";

/**
 * Navbar Component
 *
 * Top navigation bar component with menu icon, search bar,
 * notifications, and user profile/login button.
 *
 * @example
 * ```tsx
 * <Navbar
 *   menuIcon={<MenuIcon />}
 *   logo={<Logo />}
 *   onMenuClick={() => setSidebarOpen(true)}
 *   user={{ name: "John Doe", avatar: "/avatar.jpg" }}
 *   onLogin={() => navigate("/login")}
 * />
 * ```
 */

export interface User {
  name: string;
  avatar?: string;
  plan?: string;
}

export interface NavbarProps {
  /**
   * Menu icon (hamburger menu for mobile)
   */
  menuIcon?: React.ReactNode;

  /**
   * Logo component (shown on mobile when sidebar is closed)
   */
  logo?: React.ReactNode;

  /**
   * Version icon URL (for Grifos v1.0 selector)
   */
  versionIconUrl?: string;

  /**
   * Version dropdown icon URL
   */
  versionDropdownIconUrl?: string;

  /**
   * Menu click handler
   */
  onMenuClick?: () => void;

  /**
   * Search placeholder
   * @default "Search..."
   */
  searchPlaceholder?: string;

  /**
   * Search value (controlled)
   */
  searchValue?: string;

  /**
   * Search change handler
   */
  onSearchChange?: (value: string) => void;

  /**
   * Show notification icon
   * @default false
   */
  showNotifications?: boolean;

  /**
   * Notification click handler
   */
  onNotificationClick?: () => void;

  /**
   * User information (if logged in)
   */
  user?: User;

  /**
   * Login button click handler (if not logged in)
   */
  onLogin?: () => void;

  /**
   * Profile click handler
   */
  onProfileClick?: () => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

const BellIcon = () => (
  <svg
    className="w-5 h-5"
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
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
    />
  </svg>
);

const Navbar = React.forwardRef<HTMLDivElement, NavbarProps>(
  (
    {
      menuIcon,
      logo,
      onMenuClick,
      versionIconUrl,
      versionDropdownIconUrl,
      searchPlaceholder = "Search...",
      searchValue,
      onSearchChange,
      showNotifications = false,
      onNotificationClick,
      user,
      onLogin,
      onProfileClick,
      className = "",
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={`
          fixed top-0 left-0 right-0 h-14 lg:h-16
          bg-white
          border-b-[1.5px] border-[#F2F2F2] lg:border-[#FCFCFC]
          flex items-center justify-between px-5 lg:px-4 gap-4
          z-40
          ${className}
        `.trim()}
      >
        {/* Left Section: Menu Icon / Logo / Version Selector */}
        <div className="flex items-center gap-4">
          {menuIcon && (
            <button
              onClick={onMenuClick}
              className="p-2 rounded-md hover:bg-neutral-background-hover transition-colors lg:hidden"
              aria-label="Toggle menu"
            >
              {menuIcon}
            </button>
          )}
          {logo && <div className="hidden lg:block lg:ml-64">{logo}</div>}
          {/* Grifos v1.0 Version Selector - Exact Figma: positioned after sidebar (256px) + 24px padding = 280px from left */}
          <button className="hidden lg:flex bg-white border border-[#0055FF] rounded-full px-2 py-1 items-center gap-2 hover:bg-neutral-background-hover transition-colors lg:ml-[280px]">
            {versionIconUrl ? (
              <div className="w-4 h-4 flex items-center justify-center">
                <img src={versionIconUrl} alt="" className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-4 h-4 flex items-center justify-center">
                <svg className="w-4 h-4 text-text-secondary" fill="none" viewBox="0 0 16 16">
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M8 4v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            )}
            <span className="text-xs text-text-secondary leading-normal">Grifos v1.0</span>
            {versionDropdownIconUrl ? (
              <div className="w-3 h-3 flex items-center justify-center">
                <img src={versionDropdownIconUrl} alt="" className="w-3 h-3 rotate-90" />
              </div>
            ) : (
              <div className="w-3 h-3 flex items-center justify-center">
                <svg className="w-3 h-3 text-text-secondary rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
            )}
          </button>
        </div>

        {/* Center Section: Search Bar (only if logged in) or Empty */}
        {user ? (
          <div className="flex-1 max-w-md">
            <SearchBar
              placeholder={searchPlaceholder}
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              label={undefined}
            />
          </div>
        ) : (
          <div className="flex-1" />
        )}

        {/* Right Section: Notifications & User */}
        <div className="flex items-center gap-2">
          {/* Notifications (only if logged in) */}
          {user && showNotifications && (
            <button
              onClick={onNotificationClick}
              className="p-2 rounded-md hover:bg-neutral-background-hover transition-colors text-text-primary relative"
              aria-label="Notifications"
            >
              <BellIcon />
              {/* You can add a notification badge here */}
            </button>
          )}

          {/* User Profile or Login Button */}
          {user ? (
            <div className="flex items-center gap-2">
              <div className="bg-neutral-background-hover border border-neutral-border-light rounded-full px-2 py-1">
                <span className="text-xs text-text-secondary">{user.plan || "Grifos-Lite"}</span>
              </div>
              <button
                onClick={onProfileClick}
                className="flex items-center gap-1 p-1 rounded-full hover:bg-neutral-background-hover transition-colors"
                aria-label="User profile"
              >
                {/* Avatar - Exact Figma: 32px circular image */}
                <div className="relative shrink-0 w-8 h-8 rounded-full overflow-hidden">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name || "User avatar"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Avatar src={user.avatar} name={user.name} size="sm" />
                  )}
                </div>
                {/* Dropdown arrow - Exact Figma: 16px, rotate-270 */}
                <svg className="w-4 h-4 rotate-270 text-text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="bg-neutral-background-hover border border-neutral-border-light rounded-full px-2 py-1">
                <span className="text-xs text-text-secondary">Grifos-Lite</span>
              </div>
              <Button variant="primary" size="sm" onClick={onLogin}>
                Login
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }
);

Navbar.displayName = "Navbar";

export default Navbar;

