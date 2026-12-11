import { forwardRef, useState } from "react";
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import "./Chips.css";

export type ChipsVariant = "default" | "map";

export interface ChipsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant: "default" for filter chips, "map" for price chips */
  variant?: ChipsVariant;
  /** Selected state — toggles selected styling (controlled when set; self-toggles on click when omitted) */
  selected?: boolean;
  /** Favorited state — shows heart icon on Map Chips */
  favorited?: boolean;
  children?: ReactNode;
}

export const Chips = forwardRef<HTMLButtonElement, ChipsProps>(function Chips(
  { variant = "default", selected, favorited = false, className, children, type = "button", onClick, ...rest },
  ref,
) {
  const [innerSelected, setInnerSelected] = useState(false);
  const isSelected = selected ?? innerSelected;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (selected === undefined && !rest.disabled) {
      setInnerSelected((prev) => !prev);
    }
    onClick?.(event);
  };

  const classes = [
    "ds-chips",
    `ds-chips--${variant}`,
    isSelected && "ds-chips--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-chips"
      aria-pressed={isSelected}
      disabled={rest.disabled}
      onClick={handleClick}
      {...rest}
    >
      {children}
      {favorited && variant === "map" && (
        <span className="ds-chips__icon">
          <Icon name="heart" decorative size="md" />
        </span>
      )}
    </button>
  );
});
