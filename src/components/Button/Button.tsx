import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import type { IconName } from "../Icon/Icon";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";
export type ButtonSize = "l" | "s";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Icon=On/Off — icon name from Icon component */
  icon?: IconName;
  /** Loading state — shows spinner, disables button */
  loading?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "l", icon, loading = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    loading && "ds-button--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="ds-button" disabled={loading || rest.disabled} {...rest}>
      {loading && <span className="ds-button__spinner" aria-hidden="true" />}
      {icon && !loading && (
        <span className="ds-button__icon">
          <Icon name={icon} decorative size="md" />
        </span>
      )}
      <span className="ds-button__label">{children}</span>
    </button>
  );
});
