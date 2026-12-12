import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Callout.css";

export interface CalloutProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  status?: string;
  listingTitle?: string;
  reservationCode?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export const Callout = forwardRef<HTMLElement, CalloutProps>(function Callout(
  {
    title = "Your reservation",
    status = "CANCELED",
    listingTitle = "tiny house, tiny farm",
    reservationCode = "XMPQKAPZ6D",
    imageSrc,
    imageAlt = "",
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-callout", className].filter(Boolean).join(" ");
  return (
    <section ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      <h3 className="ds-callout__title">{title}</h3>
      <div className="ds-callout__content">
        <div className="ds-callout__image">
          {imageSrc ? <img src={imageSrc} alt={imageAlt} /> : null}
        </div>
        <div className="ds-callout__details">
          <p className="ds-callout__status">{status}</p>
          <p className="ds-callout__listing">{listingTitle}</p>
          <p className="ds-callout__code">Reservation code: {reservationCode}</p>
        </div>
      </div>
    </section>
  );
});
