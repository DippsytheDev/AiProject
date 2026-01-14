import React from "react";
import Input, { InputProps } from "./Input";

/**
 * SearchBar Component
 *
 * A search input component with a search icon.
 * Built on top of the Input component with a search icon pre-configured.
 *
 * @example
 * ```tsx
 * // Basic search bar
 * <SearchBar placeholder="Search..." />
 *
 * // Controlled search bar
 * <SearchBar
 *   value={searchTerm}
 *   onChange={(e) => setSearchTerm(e.target.value)}
 *   placeholder="Search items..."
 * />
 * ```
 */

export interface SearchBarProps extends Omit<InputProps, "leftIcon"> {
  /**
   * Search icon to display (optional, defaults to search icon SVG)
   */
  icon?: React.ReactNode;
}

const SearchIcon = () => (
  <svg
    className="w-4 h-4"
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
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  ({ icon, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        leftIcon={icon || <SearchIcon />}
        type="search"
        {...props}
      />
    );
  }
);

SearchBar.displayName = "SearchBar";

export default SearchBar;

