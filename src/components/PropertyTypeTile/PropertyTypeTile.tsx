import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./PropertyTypeTile.css";

const defaultIcon = (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path
      d="M18.2688 1.74968L18.4502 1.91968L31.9999 15.231L30.5467 16.7091L28.6809 14.8765L28.6819 28.9269C28.6819 30.0194 27.8361 30.915 26.7633 30.9938L26.6088 31H5.8779C4.78538 31 3.8898 30.1542 3.80999 29.0814L3.8048 28.9269L3.80377 14.8776L1.94006 16.7091L0.486816 15.231L14.022 1.93315C15.1757 0.755636 17.0363 0.690334 18.2688 1.74968ZM15.5883 3.30865L15.4888 3.39883L5.87686 12.8407L5.8779 28.9269L11.0596 28.9259L11.0606 18.5614C11.0606 17.4689 11.9065 16.5733 12.9793 16.4935L13.1337 16.4883H19.353C20.4455 16.4883 21.3411 17.3342 21.4209 18.407L21.4261 18.5614L21.4251 28.9259L26.6088 28.9269L26.6078 12.8397L16.9689 3.36981C16.5916 2.99976 16.0029 2.97696 15.5883 3.30865ZM19.353 18.5614H13.1337L13.1327 28.9259H19.352L19.353 18.5614Z"
      fill="currentColor"
    />
  </svg>
);

export type PropertyTypeTileSpacing = "default" | "compact";

export interface PropertyTypeTileProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode;
  label: string;
  description?: string;
  spacing?: PropertyTypeTileSpacing;
}

export const PropertyTypeTile = forwardRef<HTMLDivElement, PropertyTypeTileProps>(
  function PropertyTypeTile({ icon = defaultIcon, label, description, spacing = "default", className, ...rest }, ref) {
    const classes = [
      "ds-property-type-tile",
      spacing === "compact" && "ds-property-type-tile--compact",
      description && "ds-property-type-tile--has-description",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={ref}
        className={classes}
        data-testid="ds-property-type-tile"
        {...rest}
      >
        <span className="ds-property-type-tile__icon">{icon}</span>
        <span className="ds-property-type-tile__label">{label}</span>
        {description ? <span className="ds-property-type-tile__description">{description}</span> : null}
      </div>
    );
  },
);
