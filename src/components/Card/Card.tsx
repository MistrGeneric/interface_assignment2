import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import "./Card.css";

export type CardVariant =
  | "default"
  | "sleep"
  | "reservation"
  | "confirmation"
  | "map";

export interface PriceBreakdownItem {
  label: string;
  value: string;
  discount?: boolean;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  title?: string;
  subtitle?: string;
  dates?: string;
  price?: string;
  originalPrice?: string;
  totalPrice?: string;
  rating?: number;
  reviewCount?: number;
  favorited?: boolean;
  superhost?: boolean;
  imageSrc?: string;
  priceBreakdown?: PriceBreakdownItem[];
  totalLabel?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  propertyType?: string;
  propertyName?: string;
  aircoverText?: string;
  imageCount?: number;
  children?: ReactNode;
  href?: string;
  onReserve?: () => void;
  onClose?: () => void;
  onFavorite?: () => void;
  onCardClick?: () => void;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    variant = "default",
    title,
    subtitle,
    dates,
    price,
    originalPrice,
    totalPrice,
    rating,
    reviewCount,
    favorited = false,
    superhost = false,
    imageSrc,
    priceBreakdown,
    totalLabel,
    checkIn,
    checkOut,
    guests,
    propertyType,
    propertyName,
    aircoverText,
    imageCount,
    className,
    children,
    href,
    onReserve,
    onClose,
    onFavorite,
    onCardClick,
    ...rest
  },
  ref,
) {
  const isClickable = variant === "default" || variant === "sleep" || variant === "map";
  const hasClickAction = isClickable && (href || onCardClick);

  const classes = [
    "ds-card",
    `ds-card--${variant}`,
    hasClickAction && "ds-card--clickable",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleClick = (e: React.MouseEvent) => {
    if (onCardClick) {
      e.preventDefault();
      onCardClick();
    }
  };

  const cardContent = (
    <>
      {variant === "default" && (
        <>
          <div className="ds-card__image-wrapper">
            <div className="ds-card__image">
              {imageSrc && <img src={imageSrc} alt={title || ""} />}
            </div>
            {superhost && (
              <span className="ds-card__badge">Superhost</span>
            )}
            <button
              className="ds-card__heart"
              type="button"
              aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
              onClick={onFavorite}
            >
              <Icon name="heart" size="md" decorative={false} label={favorited ? "Favorited" : "Favorite"} />
            </button>
            {(!imageCount || imageCount > 1) && (
              <div className="ds-card__dots">
                <span className="ds-card__dot ds-card__dot--active" />
                <span className="ds-card__dot" />
                <span className="ds-card__dot" />
                <span className="ds-card__dot" />
                <span className="ds-card__dot" />
              </div>
            )}
          </div>
          <div className="ds-card__body">
            <div className="ds-card__info">
              {title && <p className="ds-card__title">{title}</p>}
              {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
              {dates && <p className="ds-card__dates">{dates}</p>}
              <div className="ds-card__price-row">
                {originalPrice && (
                  <span className="ds-card__price-original">{originalPrice}</span>
                )}
                {price && (
                  <span className="ds-card__price-value">{price}</span>
                )}
                <span className="ds-card__price-unit"> night</span>
                {totalPrice && (
                  <>
                    <span className="ds-card__dot-separator" />
                    <span className="ds-card__price-total">{totalPrice}</span>
                  </>
                )}
              </div>
            </div>
            {rating !== undefined && (
              <div className="ds-card__rating">
                <Icon name="star" size="sm" decorative={false} label={`Rating ${rating}`} />
                <span className="ds-card__rating-value">{rating}</span>
                {reviewCount !== undefined && (
                  <span className="ds-card__rating-count">({reviewCount})</span>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {variant === "sleep" && (
        <>
          <div className="ds-card__image">
            {imageSrc && <img src={imageSrc} alt={title || ""} />}
          </div>
          <div className="ds-card__body">
            {title && <p className="ds-card__title">{title}</p>}
            {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
          </div>
        </>
      )}

      {variant === "reservation" && (
        <>
          <div className="ds-card__header">
            <div>
              {originalPrice && (
                <span className="ds-card__price-strikethrough">{originalPrice}</span>
              )}
              {price && (
                <span className="ds-card__price-current">{price}</span>
              )}
              <span className="ds-card__price-night"> night</span>
            </div>
            {rating !== undefined && (
              <div className="ds-card__rating-row">
                <Icon name="star" size="sm" decorative={false} label={`Rating ${rating}`} />
                <span className="ds-card__rating-value">{rating}</span>
                <span className="ds-card__dot-separator" />
                {reviewCount !== undefined && (
                  <span className="ds-card__rating-reviews">{reviewCount} reviews</span>
                )}
              </div>
            )}
          </div>

          <div className="ds-card__date-picker">
            <div className="ds-card__date-row-top">
              {checkIn && (
                <div className="ds-card__date-field">
                  <p className="ds-card__date-label">CHECK-IN</p>
                  <p className="ds-card__date-value">{checkIn}</p>
                </div>
              )}
              {checkOut && (
                <div className="ds-card__date-field">
                  <p className="ds-card__date-label">CHECKOUT</p>
                  <p className="ds-card__date-value">{checkOut}</p>
                </div>
              )}
            </div>
            {guests && (
              <div className="ds-card__date-row-bottom">
                <div className="ds-card__date-field">
                  <p className="ds-card__date-label">GUESTS</p>
                  <p className="ds-card__date-value">{guests}</p>
                </div>
              </div>
            )}
          </div>

          <button className="ds-card__reserve-btn" type="button" onClick={onReserve}>
            Reserve
          </button>

          <p className="ds-card__notice">You won't be charged yet</p>

          {priceBreakdown && priceBreakdown.length > 0 && (
            <div className="ds-card__breakdown">
              {priceBreakdown.map((item, index) => (
                <div key={index} className="ds-card__breakdown-row">
                  <span className="ds-card__breakdown-label">{item.label}</span>
                  <span className={`ds-card__breakdown-value${item.discount ? " ds-card__breakdown-value--discount" : ""}`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          <hr className="ds-card__divider" />

          {totalLabel && totalPrice && (
            <div className="ds-card__total-row">
              <span className="ds-card__total-label">{totalLabel}</span>
              <span className="ds-card__total-value">{totalPrice}</span>
            </div>
          )}
        </>
      )}

      {variant === "confirmation" && (
        <>
          <div className="ds-card__property-header">
            <div className="ds-card__property-thumb">
              {imageSrc && <img src={imageSrc} alt={propertyName || ""} />}
            </div>
            <div className="ds-card__property-info">
              {propertyType && <p className="ds-card__property-type">{propertyType}</p>}
              {propertyName && <p className="ds-card__property-name">{propertyName}</p>}
              <div className="ds-card__rating-row">
                {rating !== undefined && (
                  <>
                    <Icon name="star" size="sm" decorative={false} label={`Rating ${rating}`} />
                    <span className="ds-card__rating-value">{rating}</span>
                    {reviewCount !== undefined && (
                      <span className="ds-card__rating-reviews">({reviewCount} reviews)</span>
                    )}
                  </>
                )}
                {superhost && (
                  <>
                    <span className="ds-card__dot-separator" />
                    <span className="ds-card__superhost-inline">
                      <Icon name="heart" size="sm" decorative />
                      Superhost
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <hr className="ds-card__divider" />

          {aircoverText && (
            <p className="ds-card__aircover">
              {aircoverText}{" "}
              <img
                className="ds-card__aircover-logo"
                src="/icons/icon-aircover.svg"
                alt="Aircover"
              />
            </p>
          )}

          <hr className="ds-card__divider" />

          <h3 className="ds-card__section-title">Price details</h3>

          {priceBreakdown && priceBreakdown.length > 0 && (
            <div className="ds-card__breakdown">
              {priceBreakdown.map((item, index) => (
                <div key={index} className="ds-card__breakdown-row">
                  <span className="ds-card__breakdown-label">{item.label}</span>
                  <span className="ds-card__breakdown-value">{item.value}</span>
                </div>
              ))}
            </div>
          )}

          <hr className="ds-card__divider" />

          {totalLabel && totalPrice && (
            <div className="ds-card__total-row">
              <span className="ds-card__total-label">{totalLabel}</span>
              <span className="ds-card__total-value">{totalPrice}</span>
            </div>
          )}
        </>
      )}

      {variant === "map" && (
        <>
          <div className="ds-card__image-wrapper">
            <div className="ds-card__image">
              {imageSrc && <img src={imageSrc} alt={title || ""} />}
            </div>
            <button
              className="ds-card__close-btn"
              type="button"
              aria-label="Close"
              onClick={onClose}
            >
              <Icon name="close" size="sm" decorative={false} label="Close" />
            </button>
            <button
              className="ds-card__heart"
              type="button"
              aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
              onClick={onFavorite}
            >
              <Icon name="heart" size="md" decorative={false} label={favorited ? "Favorited" : "Favorite"} />
            </button>
            {(!imageCount || imageCount > 1) && (
              <div className="ds-card__dots">
                <span className="ds-card__dot ds-card__dot--active" />
                <span className="ds-card__dot" />
                <span className="ds-card__dot" />
                <span className="ds-card__dot" />
                <span className="ds-card__dot" />
              </div>
            )}
            <div className="ds-card__info-bar">
              <div className="ds-card__info-bar-left">
                {title && <p className="ds-card__title">{title}</p>}
                {price && (
                  <div className="ds-card__info-bar-price">
                    <span className="ds-card__price-value">{price}</span>
                    <span className="ds-card__price-unit">night</span>
                    {dates && (
                      <>
                        <span className="ds-card__dot-separator" />
                        <span className="ds-card__dates">{dates}</span>
                      </>
                    )}
                  </div>
                )}
              </div>
              {rating !== undefined && (
                <div className="ds-card__rating">
                  <Icon name="star" size="sm" decorative={false} label={`Rating ${rating}`} />
                  <span className="ds-card__rating-value">{rating}</span>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {children}
    </>
  );

  if (href && isClickable) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        data-testid="ds-card"
        onClick={onCardClick ? handleClick : undefined}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {cardContent}
      </a>
    );
  }

  if (onCardClick && isClickable) {
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        className={classes}
        data-testid="ds-card"
        onClick={handleClick}
        {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {cardContent}
      </button>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {cardContent}
    </div>
  );
});
