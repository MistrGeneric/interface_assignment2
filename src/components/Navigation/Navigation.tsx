import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { imageUrl } from "../../assets/images";
import { Icon } from "../Icon/Icon";
import "./Navigation.css";

export type NavigationVariant = "main" | "header" | "stays" | "stays-expanded";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  /** Which navigation variant to render */
  variant?: NavigationVariant;
  /** Callback when search button is clicked */
  onSearch?: () => void;
  /** Callback when "Anywhere" / "Where" is clicked */
  onLocationClick?: () => void;
  /** Callback when "Any week" / "Check-in" is clicked */
  onDateClick?: () => void;
  /** Callback when "Check-out" is clicked (expanded only) */
  onCheckOutClick?: () => void;
  /** Callback when "Add guests" / "Who" is clicked */
  onGuestsClick?: () => void;
  /** Callback when "Become a Host" link is clicked (main only) */
  onBecomeHostClick?: () => void;
  /** Callback when language/globe icon is clicked (main only) */
  onLanguageClick?: () => void;
  /** Callback when hamburger menu icon is clicked (main only) */
  onMenuClick?: () => void;
  /** Callback when user avatar is clicked (main only) */
  onProfileClick?: () => void;
  /** Optional URL for the top-left Airbnb logo link (renders as <a> when set) */
  logoHref?: string;
  /** Airbnb logo element — uses my-assets/icons/Airbnb_Logo.svg */
  logo?: ReactNode;
  /** User avatar element — uses my-assets/icons/Avatar.svg */
  avatar?: ReactNode;
}

/**
 * Airbnb-style navigation bar with 3 variants:
 * - "main": full nav bar with logo, search bar, and right actions (1440×81)
 * - "stays": small search bar pill — "Anywhere | Any week | Add guests" (352×48)
 * - "stays-expanded": expanded search bar with labels — "Where | Check-in | Check-out | Who" (743×63)
 */
export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  {
    className,
    variant = "main",
    onSearch,
    onLocationClick,
    onDateClick,
    onCheckOutClick,
    onGuestsClick,
    onBecomeHostClick,
    onLanguageClick,
    onMenuClick,
    onProfileClick,
    logoHref,
    logo,
    avatar,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-navigation",
    `ds-navigation--${variant}`,
    className,
  ].filter(Boolean).join(" ");

  if (variant === "stays") {
    return (
      <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
        <button
          type="button"
          className="ds-navigation__search-filter"
          onClick={onLocationClick}
          aria-label="Search by location"
        >
          <span className="ds-navigation__search-label">Anywhere</span>
          <Icon name="chevron-right" size="sm" decorative tone="default" />
        </button>

        <div className="ds-navigation__search-divider" aria-hidden="true" />

        <button
          type="button"
          className="ds-navigation__search-filter"
          onClick={onDateClick}
          aria-label="Search by date"
        >
          <span className="ds-navigation__search-label">Any week</span>
          <Icon name="chevron-right" size="sm" decorative tone="default" />
        </button>

        <div className="ds-navigation__search-divider" aria-hidden="true" />

        <button
          type="button"
          className="ds-navigation__search-guests"
          onClick={onGuestsClick}
          aria-label="Add guests"
        >
          <span className="ds-navigation__search-guests-text">Add guests</span>
        </button>

        <button
          type="button"
          className="ds-navigation__search-button"
          onClick={onSearch}
          aria-label="Search"
        >
          <Icon name="search" size="sm" decorative tone="inherit" />
        </button>
      </nav>
    );
  }

  if (variant === "stays-expanded") {
    return (
      <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
        <button
          type="button"
          className="ds-navigation__expanded-field ds-navigation__expanded-field--where"
          onClick={onLocationClick}
          aria-label="Search destinations"
        >
          <span className="ds-navigation__expanded-label">Where</span>
          <span className="ds-navigation__expanded-sublabel">Search destinations</span>
        </button>

        <div className="ds-navigation__expanded-divider" aria-hidden="true" />

        <button
          type="button"
          className="ds-navigation__expanded-field"
          onClick={onDateClick}
          aria-label="Add check-in dates"
        >
          <span className="ds-navigation__expanded-label">Check-in</span>
          <span className="ds-navigation__expanded-sublabel">Add dates</span>
        </button>

        <div className="ds-navigation__expanded-divider" aria-hidden="true" />

        <button
          type="button"
          className="ds-navigation__expanded-field"
          onClick={onCheckOutClick}
          aria-label="Add check-out dates"
        >
          <span className="ds-navigation__expanded-label">Check-out</span>
          <span className="ds-navigation__expanded-sublabel">Add dates</span>
        </button>

        <div className="ds-navigation__expanded-divider" aria-hidden="true" />

        <button
          type="button"
          className="ds-navigation__expanded-field ds-navigation__expanded-field--who"
          onClick={onGuestsClick}
          aria-label="Add guests"
        >
          <span className="ds-navigation__expanded-label">Who</span>
          <span className="ds-navigation__expanded-sublabel">Add guests</span>
        </button>

        <button
          type="button"
          className="ds-navigation__search-button ds-navigation__search-button--expanded"
          onClick={onSearch}
          aria-label="Search"
        >
          <Icon name="search" size="md" decorative tone="inherit" />
        </button>
      </nav>
    );
  }

  // variant === "main" | "header"
  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      {/* Logo */}
      {logoHref ? (
        <a href={logoHref} className="ds-navigation__logo" aria-label="Airbnb Home">
          {logo ?? (
            <img
              src={imageUrl("img-airbnb-logo")}
              alt="Airbnb"
              className="ds-navigation__logo-img"
            />
          )}
        </a>
      ) : (
        <div className="ds-navigation__logo">
          {logo ?? (
            <img
              src={imageUrl("img-airbnb-logo")}
              alt="Airbnb"
              className="ds-navigation__logo-img"
            />
          )}
        </div>
      )}

      {/* Search Bar (main only; hidden in header variant) */}
      {variant === "main" && (
        <div className="ds-navigation__search">
          <button
            type="button"
            className="ds-navigation__search-filter"
            onClick={onLocationClick}
            aria-label="Search by location"
          >
            <span className="ds-navigation__search-label">Anywhere</span>
            <Icon name="chevron-right" size="sm" decorative tone="default" />
          </button>

          <div className="ds-navigation__search-divider" aria-hidden="true" />

          <button
            type="button"
            className="ds-navigation__search-filter"
            onClick={onDateClick}
            aria-label="Search by date"
          >
            <span className="ds-navigation__search-label">Any week</span>
            <Icon name="chevron-right" size="sm" decorative tone="default" />
          </button>

          <div className="ds-navigation__search-divider" aria-hidden="true" />

          <button
            type="button"
            className="ds-navigation__search-guests"
            onClick={onGuestsClick}
            aria-label="Add guests"
          >
            <span className="ds-navigation__search-guests-text">Add guests</span>
          </button>

          <button
            type="button"
            className="ds-navigation__search-button"
            onClick={onSearch}
            aria-label="Search"
          >
            <Icon name="search" size="sm" decorative tone="inherit" />
          </button>
        </div>
      )}

      {/* Right Actions */}
      <div className="ds-navigation__actions">
        <button
          type="button"
          className="ds-navigation__host-link"
          onClick={onBecomeHostClick}
        >
          Become a Host
        </button>

        <button
          type="button"
          className="ds-navigation__action-btn"
          onClick={onLanguageClick}
          aria-label="Select language"
        >
          <img
            src={imageUrl("icon-language2x")}
            alt=""
            className="ds-navigation__action-icon"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          className="ds-navigation__action-btn"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Icon name="menu" size="md" decorative tone="default" />
        </button>

        <button
          type="button"
          className="ds-navigation__profile-btn"
          onClick={onProfileClick}
          aria-label="User profile"
        >
          {avatar ?? (
            <span className="ds-navigation__avatar-placeholder" aria-hidden="true">
              <svg
                viewBox="0 0 34 36"
                className="ds-navigation__avatar-svg"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="17" cy="19" r="15" fill="#717171" />
                <circle cx="28" cy="6" r="5.5" fill="#FF385C" stroke="white" />
                <mask
                  id="mask0_312_1541"
                  style={{ maskType: "alpha" }}
                  maskUnits="userSpaceOnUse"
                  x="4"
                  y="6"
                  width="26"
                  height="26"
                >
                  <circle cx="17" cy="19" r="12.1875" fill="#737373" />
                </mask>
                <g mask="url(#mask0_312_1541)">
                  <circle cx="17" cy="17.125" r="6.5625" fill="white" />
                  <circle cx="17" cy="33.0625" r="11.25" fill="white" />
                </g>
              </svg>
            </span>
          )}
        </button>
      </div>
    </nav>
  );
});
