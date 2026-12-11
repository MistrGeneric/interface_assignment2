import { forwardRef } from "react";
import "./Icon.css";

export type IconName =
  | "add"
  | "close"
  | "search"
  | "chevron-right"
  | "chevron-left"
  | "star"
  | "heart"
  | "share"
  | "menu";

export type IconSize = "sm" | "md" | "lg";
export type IconTone = "inherit" | "default" | "secondary";

export interface IconProps {
  /** One name from a fixed list of icons whose source has been checked. */
  name: IconName;
  /** Size when the icon is shown on its own. Inside an IconButton, it follows the parent slot's size. */
  size?: IconSize;
  /** With inherit, the icon follows the parent's semantic color. */
  tone?: IconTone;
  /** Decorative icons are hidden from screen readers; meaningful mode (false) requires a label. */
  decorative?: boolean;
  /** The accessible name in meaningful mode. Do not provide it in decorative mode. */
  label?: string;
}

/**
 * Original sources in this repository for the approved spec Icon revision 2. Every viewBox is 0 0 16 16.
 * add: src/components/IconButton/IconButton.stories.tsx
 * close: src/components/Modal/Modal.tsx
 * search: src/components/Search/Search.tsx
 * New icons (chevron-right, chevron-left, star, heart, share): Airbnb UI Kit button icons.
 * The original geometry, stroke and fill are kept unchanged. These are not student Figma assets.
 */
const glyphs = {
  add: <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" fill="none" />,
  close: <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinecap="round" />,
  search: <>
    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth={1.5} fill="none" />
    <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
  </>,
  "chevron-right": <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  "chevron-left": <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  star: <path d="M8 2l1.8 4.2L14 7l-3.2 3 .8 4.4L8 12.2 4.4 14.4l.8-4.4L2 7l4.2-.8L8 2z" stroke="currentColor" strokeWidth={1.2} fill="none" strokeLinejoin="round" />,
  heart: <path d="M8 13s-5-3.5-5-7a3 3 0 015-2.2A3 3 0 0113 6c0 3.5-5 7-5 7z" stroke="currentColor" strokeWidth={1.2} fill="none" strokeLinejoin="round" />,
  share: <>
    <circle cx="12" cy="4" r="2" stroke="currentColor" strokeWidth={1.2} fill="none" />
    <circle cx="4" cy="8" r="2" stroke="currentColor" strokeWidth={1.2} fill="none" />
    <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth={1.2} fill="none" />
    <path d="M5.5 7l5-2M5.5 9l5 2" stroke="currentColor" strokeWidth={1.2} fill="none" />
  </>,
  menu: <>
    <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinecap="round" />
  </>,
};

/** A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = "md", tone = "inherit", decorative = true, label },
  ref,
) {
  if (!Object.hasOwn(glyphs, name)) throw new Error(`Icon: name is not registered: ${String(name)}`);
  if (decorative && label !== undefined) throw new Error("Icon: do not provide a label in decorative mode.");
  if (!decorative && (typeof label !== "string" || label.trim().length === 0)) {
    throw new Error("Icon: meaningful mode needs a non-empty label.");
  }

  return (
    <svg
      ref={ref}
      className={`ds-icon ds-icon--${size} ds-icon--${tone}`}
      data-testid="ds-icon"
      viewBox="0 0 16 16"
      fill="currentColor"
      focusable="false"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      {glyphs[name]}
    </svg>
  );
});
