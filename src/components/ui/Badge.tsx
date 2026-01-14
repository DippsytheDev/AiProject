import React from 'react';

/**
 * Badge Component
 * 
 * A status indicator component for displaying labels, tags, and status information.
 * Supports multiple variants, sizes, and dot indicator option.
 * 
 * @example
 * ```tsx
 * // Status badge
 * <Badge variant="success">Online</Badge>
 * <Badge variant="error">Offline</Badge>
 * 
 * // Badge with dot
 * <Badge variant="success" dot>Active</Badge>
 * 
 * // Different sizes
 * <Badge variant="primary" size="sm">New</Badge>
 * <Badge variant="primary" size="lg">Featured</Badge>
 * 
 * // Neutral badge
 * <Badge variant="neutral">Draft</Badge>
 * ```
 */

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Badge variant/color
   * @default "neutral"
   */
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'primary';
  
  /**
   * Badge size
   * @default "md"
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Show dot indicator on the left
   * @default false
   */
  dot?: boolean;
  
  /**
   * Dot-only variant (no text, just the dot)
   * @default false
   */
  dotOnly?: boolean;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'neutral',
      size = 'md',
      dot = false,
      dotOnly = false,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    // Size classes
    const sizeClasses = {
      sm: 'text-xs px-2 py-0.5',
      md: 'text-sm px-2 py-1',
      lg: 'text-base px-3 py-1.5',
    };

    // Variant classes
    const variantClasses = {
      success: 'bg-status-success/10 text-status-success border-status-success/20',
      warning: 'bg-status-warning/10 text-status-warning border-status-warning/20',
      error: 'bg-status-error/10 text-status-error border-status-error/20',
      info: 'bg-status-info/10 text-status-info border-status-info/20',
      neutral: 'bg-neutral-background-input text-text-secondary border-neutral-border-light',
      primary: 'bg-gradient-to-r from-primary-gradient-start/10 to-primary-gradient-end/10 text-primary-gradient-end border-primary-gradient-end/20',
    };

    // Dot color classes
    const dotColorClasses = {
      success: 'bg-status-success',
      warning: 'bg-status-warning',
      error: 'bg-status-error',
      info: 'bg-status-info',
      neutral: 'bg-text-muted',
      primary: 'bg-gradient-to-r from-primary-gradient-start to-primary-gradient-end',
    };

    // Dot size classes
    const dotSizeClasses = {
      sm: 'w-1.5 h-1.5',
      md: 'w-2 h-2',
      lg: 'w-2.5 h-2.5',
    };

    const baseClasses = `
      inline-flex items-center justify-center
      rounded-full
      font-medium
      border
      ${sizeClasses[size]}
      ${variantClasses[variant]}
    `;

    if (dotOnly) {
      return (
        <span
          ref={ref}
          className={`inline-block rounded-full ${dotSizeClasses[size]} ${dotColorClasses[variant]} ${className}`.trim()}
          aria-label={typeof children === 'string' ? children : 'Status indicator'}
          {...props}
        />
      );
    }

    return (
      <span
        ref={ref}
        className={`${baseClasses} ${className}`.trim()}
        {...props}
      >
        {dot && (
          <span
            className={`inline-block rounded-full mr-2 flex-shrink-0 ${dotSizeClasses[size]} ${dotColorClasses[variant]}`}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;
