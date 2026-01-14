import React from "react";

/**
 * Card Component
 *
 * A flexible container component for grouping related content.
 * Supports multiple variants, padding options, and optional header/footer.
 *
 * @example
 * ```tsx
 * // Basic card
 * <Card>
 *   <p>Card content</p>
 * </Card>
 *
 * // Card with header and footer
 * <Card>
 *   <Card.Header>
 *     <h3>Card Title</h3>
 *   </Card.Header>
 *   <Card.Body>
 *     <p>Card body content</p>
 *   </Card.Body>
 *   <Card.Footer>
 *     <Button>Action</Button>
 *   </Card.Footer>
 * </Card>
 *
 * // Elevated card with custom padding
 * <Card variant="elevated" padding="lg">
 *   <p>Elevated card content</p>
 * </Card>
 * ```
 */

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Card variant style
   * @default "default"
   */
  variant?: "default" | "elevated" | "outlined";

  /**
   * Padding size
   * @default "md"
   */
  padding?: "sm" | "md" | "lg" | "none";

  /**
   * Full width card
   * @default false
   */
  fullWidth?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "default",
      padding = "md",
      fullWidth = false,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    // Padding classes
    const paddingClasses = {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    // Variant classes
    const variantClasses = {
      default: "bg-neutral-white border border-neutral-border-light",
      elevated: "bg-neutral-white shadow-sm",
      outlined: "bg-neutral-white border-2 border-neutral-border-default",
    };

    const baseClasses = `
      rounded-lg
      ${variantClasses[variant as keyof typeof variantClasses]}
      ${paddingClasses[padding as keyof typeof paddingClasses]}
      ${fullWidth ? "w-full" : ""}
    `;

    return (
      <div
        ref={ref}
        className={`${baseClasses} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

// Card Header Component
export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Remove bottom padding/margin for seamless connection with body
   * @default false
   */
  noSpacing?: boolean;
}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className = "", noSpacing = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`${noSpacing ? "" : "mb-4"} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardHeader.displayName = "CardHeader";

// Card Body Component
export interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Remove vertical padding for seamless connection
   * @default false
   */
  noSpacing?: boolean;
}

const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className = "", noSpacing = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`${noSpacing ? "" : "py-4"} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardBody.displayName = "CardBody";

// Card Footer Component
export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Remove top padding/margin for seamless connection with body
   * @default false
   */
  noSpacing?: boolean;
}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className = "", noSpacing = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`${
          noSpacing ? "" : "mt-4 pt-4 border-t border-neutral-border-light"
        } ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = "CardFooter";

// Attach sub-components
(Card as any).Header = CardHeader;
(Card as any).Body = CardBody;
(Card as any).Footer = CardFooter;

// Define the compound component type
type CardComponent = React.ForwardRefExoticComponent<
  CardProps & React.RefAttributes<HTMLDivElement>
> & {
  Header: typeof CardHeader;
  Body: typeof CardBody;
  Footer: typeof CardFooter;
};

export default Card as CardComponent;
