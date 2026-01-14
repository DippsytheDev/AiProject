import React, { useState } from 'react';

/**
 * Avatar Component
 * 
 * A user avatar component with image support, fallback to initials,
 * status indicators, and proper loading states.
 * 
 * @example
 * ```tsx
 * // Basic avatar with image
 * <Avatar src="/user.jpg" alt="John Doe" />
 * 
 * // Avatar with fallback initials
 * <Avatar name="John Doe" />
 * 
 * // Avatar with status
 * <Avatar 
 *   src="/user.jpg" 
 *   alt="John Doe"
 *   status="online"
 * />
 * 
 * // Different sizes
 * <Avatar name="John Doe" size="sm" />
 * <Avatar name="John Doe" size="lg" />
 * ```
 */

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Image source URL
   */
  src?: string;
  
  /**
   * Alt text for the image
   */
  alt?: string;
  
  /**
   * User's name for generating initials fallback
   */
  name?: string;
  
  /**
   * Avatar size
   * @default "md"
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /**
   * Status indicator
   */
  status?: 'online' | 'offline' | 'away';
  
  /**
   * Custom fallback content (overrides initials)
   */
  fallback?: React.ReactNode;
  
  /**
   * Show loading state
   * @default false
   */
  loading?: boolean;
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      size = 'md',
      status,
      fallback,
      loading = false,
      className = '',
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = useState(false);
    const [imageLoading, setImageLoading] = useState(!!src);

    // Size classes
    const sizeClasses = {
      xs: 'w-6 h-6 text-xs',
      sm: 'w-8 h-8 text-sm',
      md: 'w-10 h-10 text-base',
      lg: 'w-12 h-12 text-lg',
      xl: 'w-16 h-16 text-xl',
    };

    // Status dot size classes
    const statusSizeClasses = {
      xs: 'w-1.5 h-1.5',
      sm: 'w-2 h-2',
      md: 'w-2.5 h-2.5',
      lg: 'w-3 h-3',
      xl: 'w-3.5 h-3.5',
    };

    // Status dot position classes
    const statusPositionClasses = {
      xs: 'bottom-0 right-0',
      sm: 'bottom-0 right-0',
      md: 'bottom-0 right-0',
      lg: 'bottom-0.5 right-0.5',
      xl: 'bottom-1 right-1',
    };

    // Generate initials from name
    const getInitials = (name: string): string => {
      const parts = name.trim().split(/\s+/);
      if (parts.length === 1) {
        return parts[0].charAt(0).toUpperCase();
      }
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    };

    // Status color classes
    const getStatusColor = (status?: 'online' | 'offline' | 'away'): string => {
      switch (status) {
        case 'online':
          return 'bg-status-success';
        case 'offline':
          return 'bg-status-error';
        case 'away':
          return 'bg-status-warning';
        default:
          return '';
      }
    };

    const showImage = src && !imageError && !loading;
    const showFallback = !showImage || imageError;

    const baseClasses = `
      relative
      inline-flex
      items-center
      justify-center
      rounded-full
      bg-neutral-background-input
      text-text-primary
      font-medium
      flex-shrink-0
      overflow-hidden
      ${sizeClasses[size]}
    `;

    return (
      <div
        ref={ref}
        className={`${baseClasses} ${className}`.trim()}
        role="img"
        aria-label={alt || name || 'Avatar'}
        {...props}
      >
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-neutral-background-input">
            <svg
              className="animate-spin h-4 w-4 text-text-muted"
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
          </div>
        )}
        
        {showImage && (
          <img
            src={src}
            alt={alt || name || ''}
            className="w-full h-full object-cover"
            onLoad={() => setImageLoading(false)}
            onError={() => {
              setImageError(true);
              setImageLoading(false);
            }}
            loading="lazy"
          />
        )}
        
        {showFallback && !loading && (
          <span className="select-none">
            {fallback || (name ? getInitials(name) : '?')}
          </span>
        )}
        
        {status && !loading && (
          <span
            className={`
              absolute
              ${statusPositionClasses[size]}
              ${statusSizeClasses[size]}
              ${getStatusColor(status)}
              rounded-full
              border-2
              border-neutral-white
            `}
            aria-label={`Status: ${status}`}
            title={status}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

export default Avatar;
