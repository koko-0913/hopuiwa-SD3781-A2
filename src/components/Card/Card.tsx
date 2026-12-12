import { forwardRef, useState } from "react";
import type { AnchorHTMLAttributes } from "react";
import "./Card.css";

export interface CardProps {
  location?: string;
  park?: string;
  dates?: string;
  price?: string;
  rating?: string;
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  favorite?: boolean;
  defaultFavorite?: boolean;
  onFavoriteChange?: (favorite: boolean) => void;
  linkProps?: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;
}

function HeartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
        fill="currentColor"
        fillOpacity=".3"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 13.9913 13.3556" fill="currentColor" aria-hidden="true">
      <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" />
    </svg>
  );
}

function EllipsisIcon() {
  return (
    <svg width="49" height="6" viewBox="0 0 49 6" fill="none" aria-hidden="true">
      <circle cx="3" cy="3" r="3" fill="var(--color-on-primary)" />
      <circle cx="14" cy="3" r="3" fill="var(--color-border)" />
      <circle cx="25" cy="3" r="3" fill="var(--color-border)" />
      <circle cx="36" cy="3" r="3" fill="var(--color-border)" />
      <circle cx="47" cy="3" r="2" fill="var(--color-border)" />
    </svg>
  );
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    location = "Groveland, California",
    park = "Yosemite National Park",
    dates = "Oct 23 - 28",
    price = "$289",
    rating = "4.91",
    imageSrc,
    imageAlt = "",
    href = "/listing",
    favorite,
    defaultFavorite = false,
    onFavoriteChange,
    linkProps,
  },
  ref,
) {
  const [innerFavorite, setInnerFavorite] = useState(defaultFavorite);
  const isFavorite = favorite ?? innerFavorite;
  const chooseFavorite = () => {
    const next = !isFavorite;
    if (favorite === undefined) setInnerFavorite(next);
    onFavoriteChange?.(next);
  };

  return (
    <div ref={ref} className="ds-card" data-testid="ds-card">
      <a className="ds-card__link" href={href} {...linkProps}>
        <div className="ds-card__image">
          {imageSrc ? <img src={imageSrc} alt={imageAlt} /> : null}
        </div>
        <EllipsisIcon />
      </a>
      <button
        type="button"
        className="ds-card__heart"
        aria-label={isFavorite ? "Remove listing from favorites" : "Save listing"}
        aria-pressed={isFavorite}
        onClick={chooseFavorite}
      >
        <HeartIcon />
      </button>
      <div className="ds-card__location">
        <p className="ds-card__location-title">{location}</p>
        <p className="ds-card__park">{park}</p>
        <p className="ds-card__dates">{dates}</p>
      </div>
      <p className="ds-card__price"><strong>{price}</strong><span> night</span></p>
      <div className="ds-card__rating">
        <StarIcon />
        <span>{rating}</span>
      </div>
    </div>
  );
});
