import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callout.css";

export type CalloutType = "diamond" | "clock";
export type CalloutLayout = "horizontal" | "vertical";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  type?: CalloutType;
  layout?: CalloutLayout;
  title: string;
  children?: ReactNode;
}

function CalloutIcon({ type }: { type: CalloutType }) {
  if (type === "clock") {
    return (
      <svg
        className="ds-callout__icon"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden
        focusable="false"
      >
        <circle cx="16" cy="16" r="15.25" fill="var(--color-accent-01)" stroke="var(--color-accent-02)" strokeWidth="1.5" />
        <path d="M29 16C29 18.5712 28.2376 21.0846 26.8091 23.2224C25.3806 25.3603 23.3503 27.0265 20.9749 28.0104C18.5994 28.9944 15.9856 29.2518 13.4638 28.7502C10.9421 28.2486 8.62569 27.0105 6.80761 25.1924C4.98953 23.3743 3.7514 21.0579 3.24979 18.5362C2.74818 16.0144 3.00563 13.4006 3.98957 11.0251C4.97351 8.64968 6.63975 6.61935 8.77759 5.1909C10.9154 3.76244 13.4288 3 16 3V16H29Z" fill="var(--color-accent-01)" />
        <path d="M15.2544 6.32251V16.3225L22.2544 23.3225" stroke="var(--color-accent-02)" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg
      className="ds-callout__icon"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      focusable="false"
    >
      <defs>
        <mask id="callout-diamond-stroke">
          <path d="M16.0042 30.895L0.629064 10.2996L31.3709 10.2996L16.0042 30.895Z" fill="white" />
        </mask>
      </defs>
      <path d="M9.99849 3.07996L3.97559 10.6542L16.1289 26.2235L28.0368 10.6542L21.8922 3.07996H9.99849Z" fill="var(--color-accent-01)" />
      <path d="M16.0042 30.895L0.629064 10.2996L31.3709 10.2996L16.0042 30.895Z" stroke="var(--color-accent-02)" strokeWidth="2.38321" mask="url(#callout-diamond-stroke)" />
      <path d="M1.01489 10.6351L9.19519 1.10498H22.4731L30.9978 10.6391" stroke="var(--color-accent-02)" strokeWidth="1.1916" />
      <path d="M9.34058 1.29211L16.0113 30.0511L22.6682 1.29211" stroke="var(--color-accent-02)" strokeWidth="1.1916" />
    </svg>
  );
}

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { type = "diamond", layout = "horizontal", title, className, children, ...rest },
  ref,
) {
  const classes = ["ds-callout", `ds-callout--${layout}`, className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      <CalloutIcon type={type} />
      <div className="ds-callout__body">
        <p className="ds-callout__title">{title}</p>
        {children ? <div className="ds-callout__text">{children}</div> : null}
      </div>
    </div>
  );
});
