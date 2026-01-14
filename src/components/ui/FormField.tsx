import React from "react";

/**
 * FormField Component
 *
 * A reusable wrapper component for form fields that provides consistent
 * label, error message, and helper text handling. Can wrap Input, Textarea,
 * Select, or other form controls.
 *
 * @example
 * ```tsx
 * // With Input
 * <FormField label="Email" error="Invalid email" required>
 *   <Input type="email" />
 * </FormField>
 *
 * // With optional label
 * <FormField label="Name (Optional)">
 *   <Input />
 * </FormField>
 *
 * // With helper text
 * <FormField label="Password" helperText="Must be at least 8 characters">
 *   <Input type="password" />
 * </FormField>
 * ```
 */

export interface FormFieldProps {
  /**
   * Label text displayed above the field
   */
  label?: string;

  /**
   * Helper text displayed below the field (when no error)
   */
  helperText?: string;

  /**
   * Error message - when provided, shows error state
   */
  error?: string;

  /**
   * Required field indicator
   * @default false
   */
  required?: boolean;

  /**
   * Optional field indicator - shows "(Optional)" text
   * @default false
   */
  optional?: boolean;

  /**
   * Full width form field
   * @default true
   */
  fullWidth?: boolean;

  /**
   * The form control to wrap (Input, Textarea, Select, etc.)
   */
  children: React.ReactElement;

  /**
   * Additional CSS classes
   */
  className?: string;
}

const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  (
    {
      label,
      helperText,
      error,
      required = false,
      optional = false,
      fullWidth = true,
      children,
      className = "",
    },
    ref
  ) => {
    const fieldId =
      children.props.id ||
      `field-${Math.random().toString(36).substr(2, 9)}`;
    const errorId = error ? `${fieldId}-error` : undefined;
    const helperId = helperText ? `${fieldId}-helper` : undefined;
    const hasError = !!error;

    // Clone the child element and inject props (id, error state, etc.)
    const childWithProps = React.cloneElement(children, {
      id: fieldId,
      error: error ? error : undefined,
      "aria-invalid": hasError,
      "aria-describedby": errorId || helperId || undefined,
      "aria-required": required,
    });

    return (
      <div
        ref={ref}
        className={`${fullWidth ? "w-full" : "inline-block"} ${className}`.trim()}
      >
        {label && (
          <label
            htmlFor={fieldId}
            className="block text-sm font-medium text-text-primary mb-2"
          >
            {label}
            {required && <span className="text-status-error ml-1">*</span>}
            {optional && !required && (
              <span className="text-text-muted ml-1 font-normal">
                (Optional)
              </span>
            )}
          </label>
        )}

        {childWithProps}

        {error && (
          <p
            id={errorId}
            className="mt-2 text-sm text-status-error"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}

        {helperText && !error && (
          <p id={helperId} className="mt-2 text-sm text-text-secondary">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

FormField.displayName = "FormField";

export default FormField;

