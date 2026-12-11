import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Icon } from "../Icon/Icon";
import "./ReviewCard.css";

export type ReviewCardSize = "wide" | "compact";
export type ReviewCardVariant = "review" | "breakdown";

export interface RatingItem {
  label: string;
  value: number;
}

export interface ReviewCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  variant?: ReviewCardVariant;
  size?: ReviewCardSize;
  rating?: number;
  text?: string;
  ratings?: RatingItem[];
}

function Stars({ count }: { count: number }) {
  return (
    <span className="ds-review-card__stars" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < count ? "ds-review-card__star ds-review-card__star--filled" : "ds-review-card__star"}>
          <Icon name="star" size="sm" decorative />
        </span>
      ))}
    </span>
  );
}

export const ReviewCard = forwardRef<HTMLDivElement, ReviewCardProps>(
  function ReviewCard(
    { name, variant = "review", size = "wide", rating, text, ratings, className, ...rest },
    ref,
  ) {
    const classes = [
      "ds-review-card",
      `ds-review-card--${size}`,
      variant === "breakdown" ? "ds-review-card--breakdown" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    if (variant === "breakdown" && ratings) {
      return (
        <div ref={ref} className={classes} data-testid="ds-review-card" {...rest}>
          {name.trim() && <span className="ds-review-card__name">{name}</span>}
          <div className="ds-review-card__ratings">
            {ratings.map((item) => {
              const clamped = Math.max(0, Math.min(5, item.value));
              const pct = (clamped / 5) * 100;
              return (
                <div key={item.label} className="ds-review-card__rating-row">
                  <span className="ds-review-card__rating-label">{item.label}</span>
                  <span className="ds-review-card__bar-track">
                    <span className="ds-review-card__bar-fill" style={{ width: `${pct}%` }} />
                  </span>
                  <span className="ds-review-card__rating-value">{clamped.toFixed(1)}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    const clamped = Math.max(0, Math.min(5, Math.round(rating ?? 0)));

    return (
      <div ref={ref} className={classes} data-testid="ds-review-card" {...rest}>
        <div className="ds-review-card__header">
          <span className="ds-review-card__name">{name}</span>
          <Stars count={clamped} />
        </div>
        {text && <p className="ds-review-card__text">{text}</p>}
      </div>
    );
  },
);
