import { useState } from "react";
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Flag,
  Heart,
  Info,
  LayoutGrid,
  MapPin,
  Share,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";
import { Button } from "../components/Button";
import { Modal } from "../components/Modal";
import { Notification } from "../components/Notification";
import { Select } from "../components/Select";
import { TextInput } from "../components/TextInput";
import { Tile } from "../components/Tile";
import { calculateNights, type Listing } from "../data/listings";

interface ListingDetailPageProps {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onReserve: (payload: {
    listingId: string;
    checkIn: string;
    checkOut: string;
    guests: number;
  }) => void;
}

export function ListingDetailPage({
  listing,
  isFavorite,
  onToggleFavorite,
  onReserve,
}: ListingDetailPageProps) {
  const [checkIn, setCheckIn] = useState(listing.checkInDefault);
  const [checkOut, setCheckOut] = useState(listing.checkOutDefault);
  const [guests, setGuests] = useState(1);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [showOriginal, setShowOriginal] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const nights = calculateNights(checkIn, checkOut);
  const baseUnitPrice = listing.originalPrice ?? listing.pricePerNight;
  const grossStay = baseUnitPrice * nights;
  const discount =
    nights >= 5 && listing.longStayDiscount > 0
      ? listing.longStayDiscount
      : listing.originalPrice
        ? (listing.originalPrice - listing.pricePerNight) * nights
        : 0;
  const totalBeforeTaxes = grossStay - discount + listing.cleaningFee + listing.serviceFee;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard fallback
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2200);
  };

  const compactDateFieldClass =
    "w-full !gap-0 [&_.ds-textinput__label]:!text-[10px] [&_.ds-textinput__label]:!font-bold [&_.ds-textinput__label]:!tracking-wide [&_.ds-textinput__label]:!text-[var(--color-text)] [&_.ds-textinput__field]:!mt-0.5 [&_.ds-textinput__field]:!min-h-0 [&_.ds-textinput__field]:!border-0 [&_.ds-textinput__field]:!bg-transparent [&_.ds-textinput__field]:!p-0 [&_.ds-textinput__field]:!text-sm [&_.ds-textinput__field]:tabular-nums";

  return (
    <main className="mx-auto max-w-[1120px] px-6 pt-7 pb-16 lg:px-10">
      {/* Title & Share / Save row matching Detail_6bed9b4d.png */}
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h1 className="m-0 text-2xl font-semibold tracking-tight text-[var(--color-text)] sm:text-[26px]">
          {listing.title}
        </h1>

        <div className="flex items-center gap-4 shrink-0">
          <Button
            variant="tertiary"
            size="s"
            hasIcon
            onClick={handleShare}
            className="!px-1.5 !text-sm !font-medium !underline hover:!opacity-80 cursor-pointer"
          >
            {copiedShare ? (
              <>
                <Check className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Share className="h-4 w-4" aria-hidden="true" />
                <span>Share</span>
              </>
            )}
          </Button>

          <Button
            variant="tertiary"
            size="s"
            hasIcon
            onClick={() => onToggleFavorite(listing.id)}
            aria-pressed={isFavorite}
            className="!px-1.5 !text-sm !font-medium !underline hover:!opacity-80 cursor-pointer"
          >
            <Heart
              className={`h-4 w-4 ${
                isFavorite ? "fill-[var(--color-primary)] text-[var(--color-primary)]" : ""
              }`}
              aria-hidden="true"
            />
            <span>{isFavorite ? "Saved" : "Save"}</span>
          </Button>
        </div>
      </section>

      {/* 5-Photo Bento Gallery matching Detail_6bed9b4d.png */}
      <section aria-label="Listing photos" className="relative mt-5">
        <div className="grid grid-cols-1 gap-2 overflow-hidden rounded-xl md:h-[400px] md:grid-cols-4 md:grid-rows-2">
          <Tile
            variant="clickable"
            onClick={() => {
              setActivePhotoIdx(0);
              setGalleryOpen(true);
            }}
            className="group relative col-span-1 row-span-2 !min-w-0 overflow-hidden !rounded-none !border-0 !bg-[var(--color-surface)] !p-0 !shadow-none cursor-pointer md:col-span-2"
            aria-label="View primary property photo"
          >
            <img
              src={listing.gallery[0]}
              alt={listing.title}
              referrerPolicy="no-referrer"
              className="h-72 w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] md:h-full"
            />
          </Tile>

          {listing.gallery.slice(1, 5).map((img, idx) => (
            <Tile
              key={`${listing.id}-grid-${idx}`}
              variant="clickable"
              onClick={() => {
                setActivePhotoIdx(idx + 1);
                setGalleryOpen(true);
              }}
              className="group relative hidden !min-w-0 overflow-hidden !rounded-none !border-0 !bg-[var(--color-surface)] !p-0 !shadow-none cursor-pointer md:block"
              aria-label={`View property photo ${idx + 2}`}
            >
              <img
                src={img}
                alt={`${listing.title} photo ${idx + 2}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </Tile>
          ))}
        </div>

        <Button
          variant="secondary"
          size="s"
          hasIcon
          onClick={() => {
            setActivePhotoIdx(0);
            setGalleryOpen(true);
          }}
          className="mt-3 !rounded-lg !border-[var(--color-text)] !bg-[var(--color-surface-raised)] !px-3.5 !py-1.5 !text-xs !font-semibold !shadow-[var(--shadow-sm)] hover:!bg-[var(--color-surface)] cursor-pointer md:mt-0 md:absolute md:right-4 md:bottom-4"
        >
          <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Show all photos</span>
        </Button>
      </section>

      {/* Main 2-Column Split matching Detail_6bed9b4d.png */}
      <section className="mt-9 grid grid-cols-1 gap-14 lg:grid-cols-[1fr_360px] lg:items-start">
        {/* Left Column */}
        <div className="min-w-0">
          <h2 className="m-0 text-[22px] font-semibold text-[var(--color-text)]">
            {listing.subtitle}
          </h2>
          <p className="mt-1 mb-0 text-[15px] text-[var(--color-text)] tabular-nums">
            {listing.capacity.guests} guests · {listing.capacity.bedrooms} bedrooms ·{" "}
            {listing.capacity.beds} beds · {listing.capacity.baths} bathrooms
          </p>

          {/* Guest Favourite Banner Box via signed DS Tile */}
          <Tile
            variant="base"
            className="mt-6 !flex !min-w-0 flex-wrap items-center justify-between gap-4 !rounded-xl !px-6 !py-4"
          >
            <div className="flex items-center gap-3">
              <Award className="h-7 w-7 text-[var(--color-text)]" aria-hidden="true" />
              <div className="text-base font-bold leading-tight text-[var(--color-text)]">
                Guest
                <br />
                favourite
              </div>
            </div>

            <p className="m-0 max-w-[230px] text-sm font-medium leading-snug text-[var(--color-text)]">
              One of the most loved homes on Airbnb, according to guests
            </p>

            <div className="flex items-center gap-5 tabular-nums">
              <div className="text-center">
                <div className="text-xl font-bold text-[var(--color-text)]">4.98</div>
                <div className="text-[10px] tracking-tighter text-[var(--color-text)]">★★★★★</div>
              </div>
              <div className="h-8 w-px bg-[var(--color-border)]" aria-hidden="true" />
              <div className="text-center">
                <div className="text-xl font-bold text-[var(--color-text)]">487</div>
                <div className="text-xs font-medium text-[var(--color-text)] underline">Reviews</div>
              </div>
            </div>
          </Tile>

          {/* 4 Highlights + Host + Summary Info matching Detail_6bed9b4d.png */}
          <div
            className="mt-6 flex flex-col gap-5 border-b pb-6"
            style={{ borderColor: "var(--color-border)" }}
          >
            {listing.highlights.map((item, idx) => {
              const Icons = [Award, MapPin, Utensils, Sparkles];
              const RowIcon = Icons[idx % Icons.length];
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <RowIcon className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-text)]" aria-hidden="true" />
                  <div>
                    <p className="m-0 text-[15px] font-semibold text-[var(--color-text)]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 mb-0 text-sm text-[var(--color-text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="flex items-center gap-4 pt-1">
              {listing.host.avatarSrc ? (
                <img
                  src={listing.host.avatarSrc}
                  alt={listing.host.name}
                  className="h-10 w-10 shrink-0 rounded-md object-contain"
                />
              ) : (
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-text)] text-sm font-bold text-[var(--color-on-primary)]"
                  aria-hidden="true"
                >
                  {listing.host.name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div>
                <p className="m-0 text-[15px] font-semibold text-[var(--color-text)]">
                  Hosted by {listing.host.name}
                </p>
                <p className="mt-0.5 mb-0 text-sm text-[var(--color-text-secondary)]">
                  {listing.host.superhost ? "Superhost · " : ""}
                  {listing.host.yearsHosting} years hosting
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-[var(--color-text-secondary)]">
              <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Learn more about summaries</span>
            </div>
          </div>

          {/* Translation Note & Description via signed DS Button */}
          <div
            className="border-b py-6"
            style={{ borderColor: "var(--color-border)" }}
          >
            <p className="m-0 text-sm text-[var(--color-text)]">
              Some info has been automatically translated{" "}
              <Button
                variant="tertiary"
                size="s"
                onClick={() => setShowOriginal((s) => !s)}
                className="!inline-flex !min-h-0 !p-0 !text-sm !font-semibold !underline cursor-pointer"
              >
                {showOriginal ? "Show translation" : "Show original"}
              </Button>
            </p>

            <div className="mt-5 space-y-3 whitespace-pre-line text-[15px] leading-relaxed text-[var(--color-text)]">
              {showOriginal
                ? `인별그램 | @stay_2572\n안목 커피거리 가는 길에 위치한 'stay 2572' 입니다.\n게스트분들께 온전한 '쉼'을 드리려 노력하겠습니다.\n\n스테이2572는 호스트가 단독 주택으로 사용하던 40평 공간을 제공합니다. (4인 기준)`
                : listing.description}
              {showFullDesc && (
                <p className="m-0 text-sm text-[var(--color-text-secondary)]">
                  Includes full kitchen cookware, high-speed Wi-Fi, curated dining table for four, and self check-in instructions sent prior to arrival.
                </p>
              )}
            </div>

            <Button
              variant="secondary"
              size="m"
              onClick={() => setShowFullDesc((s) => !s)}
              className="mt-5 !rounded-lg !border-0 !bg-[var(--color-neutral-02)] !px-4 !py-2 !text-sm !font-semibold hover:!bg-[var(--color-border)] cursor-pointer"
            >
              {showFullDesc ? "Show less" : "Show more"}
            </Button>
          </div>

          {/* Where you'll sleep (2 Bedroom Photo Cards) matching Detail_6bed9b4d.png */}
          <div className="pt-7">
            <h3 className="m-0 mb-5 text-[22px] font-semibold text-[var(--color-text)]">
              Where you&apos;ll sleep
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  label: "Bedroom 1",
                  bed: "1 queen bed",
                  img: listing.bedroomImages?.[0] ?? listing.gallery[1],
                },
                {
                  label: "Bedroom 2",
                  bed: "1 queen bed",
                  img: listing.bedroomImages?.[1] ?? listing.gallery[2],
                },
              ].map((room) => (
                <div key={room.label}>
                  <div className="overflow-hidden rounded-xl bg-[var(--color-surface)]">
                    <img
                      src={room.img}
                      alt={`${room.label} with ${room.bed}`}
                      referrerPolicy="no-referrer"
                      className="h-44 w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 mb-0 text-[15px] font-semibold text-[var(--color-text)]">
                    {room.label}
                  </p>
                  <p className="mt-0.5 mb-0 text-sm text-[var(--color-text-secondary)]">
                    {room.bed}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Booking Card using signed DS Tile, TextInput, Select, Button */}
        <aside className="lg:sticky lg:top-24">
          <Tile
            variant="base"
            className="!min-w-0 !rounded-xl !p-6 !shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1.5 tabular-nums">
                {listing.originalPrice && (
                  <span className="text-xl font-semibold text-[var(--color-text-secondary)] line-through">
                    ${listing.originalPrice}
                  </span>
                )}
                <span className="text-[22px] font-bold text-[var(--color-text)]">
                  ${listing.pricePerNight}
                </span>
                <span className="text-sm text-[var(--color-text)]">night</span>
              </div>

              <div className="flex items-center gap-1 text-xs tabular-nums">
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span className="font-semibold">{listing.rating}</span>
                <span className="text-[var(--color-text-secondary)]">·</span>
                <span className="text-[var(--color-text-secondary)] underline">
                  {listing.reviewCount} reviews
                </span>
              </div>
            </div>

            {/* Bordered Check-in / Checkout / Guests Box via signed DS TextInput & Select */}
            <div
              className="mt-5 overflow-hidden rounded-lg border"
              style={{ borderColor: "var(--color-border-strong)" }}
            >
              <div
                className="grid grid-cols-2 border-b"
                style={{ borderColor: "var(--color-border-strong)" }}
              >
                <div
                  className="border-r p-2.5"
                  style={{ borderColor: "var(--color-border-strong)" }}
                >
                  <TextInput
                    id="detail-checkin"
                    type="date"
                    size="sm"
                    label="CHECK-IN"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className={compactDateFieldClass}
                  />
                </div>

                <div className="p-2.5">
                  <TextInput
                    id="detail-checkout"
                    type="date"
                    size="sm"
                    label="CHECKOUT"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className={compactDateFieldClass}
                  />
                </div>
              </div>

              <div className="p-2.5">
                <Select
                  id="detail-guests"
                  size="sm"
                  label="GUESTS"
                  value={String(guests)}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  items={Array.from({ length: listing.capacity.guests }, (_, i) => {
                    const n = i + 1;
                    return {
                      value: String(n),
                      label: `${n} ${n === 1 ? "guest" : "guests"}`,
                    };
                  })}
                  className="w-full !gap-0 [&_.ds-select__label]:!text-[10px] [&_.ds-select__label]:!font-bold [&_.ds-select__label]:!tracking-wide [&_.ds-select__label]:!text-[var(--color-text)] [&_.ds-select__field]:!mt-0.5 [&_.ds-select__field]:!min-h-0 [&_.ds-select__field]:!border-0 [&_.ds-select__field]:!bg-transparent [&_.ds-select__field]:!p-0 [&_.ds-select__field]:!text-sm"
                />
              </div>
            </div>

            <Button
              variant="primary"
              size="l"
              onClick={() =>
                onReserve({
                  listingId: listing.id,
                  checkIn,
                  checkOut,
                  guests,
                })
              }
              className="mt-4 !h-12 w-full !rounded-lg !bg-[var(--color-primary-active)] hover:!bg-[var(--color-primary)] !text-base !font-semibold cursor-pointer"
            >
              Reserve
            </Button>

            <p className="mt-3 mb-0 text-center text-xs text-[var(--color-text-secondary)]">
              You won&apos;t be charged yet
            </p>

            {/* Price Breakdown matching Detail_6bed9b4d.png */}
            <div className="mt-5 flex flex-col gap-3 text-sm tabular-nums">
              <div className="flex items-center justify-between">
                <span className="underline">
                  {baseUnitPrice} x {nights} {nights === 1 ? "night" : "nights"}
                </span>
                <span>${grossStay.toLocaleString()}</span>
              </div>

              {discount > 0 && (
                <div className="flex items-center justify-between">
                  <span className="underline">Long stay discount</span>
                  <span className="font-medium text-[var(--color-success)]">
                    -${discount.toLocaleString()}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="underline">Cleaning fee</span>
                <span>${listing.cleaningFee}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="underline">Service fee</span>
                <span>${listing.serviceFee}</span>
              </div>

              <div
                className="mt-2 flex items-center justify-between border-t pt-4 text-base font-bold"
                style={{ borderColor: "var(--color-border)" }}
              >
                <span>Total before taxes</span>
                <span>${totalBeforeTaxes.toLocaleString()}</span>
              </div>
            </div>
          </Tile>

          <div className="mt-5 flex justify-center">
            <Button
              variant="tertiary"
              size="s"
              hasIcon
              onClick={() => setReportOpen(true)}
              className="!text-xs !font-medium !text-[var(--color-text-secondary)] !underline cursor-pointer"
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Report this listing</span>
            </Button>
          </div>
        </aside>
      </section>

      {/* Photo Lightbox Modal */}
      <Modal
        open={galleryOpen}
        size="lg"
        title={`${listing.title} (${activePhotoIdx + 1} / ${listing.gallery.length})`}
        onClose={() => setGalleryOpen(false)}
        footer={
          <div className="flex w-full items-center justify-between gap-3">
            <Button
              variant="secondary"
              size="m"
              onClick={() =>
                setActivePhotoIdx((i) => (i - 1 + listing.gallery.length) % listing.gallery.length)
              }
              className="cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </Button>
            <Button
              variant="primary"
              size="m"
              onClick={() => setActivePhotoIdx((i) => (i + 1) % listing.gallery.length)}
              className="cursor-pointer"
            >
              <span>Next photo</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        }
      >
        <div className="overflow-hidden rounded-lg bg-[var(--color-surface)]">
          <img
            src={listing.gallery[activePhotoIdx]}
            alt={`${listing.title} view ${activePhotoIdx + 1}`}
            referrerPolicy="no-referrer"
            className="max-h-[60vh] w-full object-cover"
          />
        </div>
      </Modal>

      <Modal
        open={reportOpen}
        size="sm"
        title="Report this listing"
        onClose={() => setReportOpen(false)}
        footer={
          <div className="flex w-full justify-end">
            <Button variant="primary" size="m" onClick={() => setReportOpen(false)} className="cursor-pointer">
              Done
            </Button>
          </div>
        }
      >
        <Notification tone="info" title="Feedback noted">
          Thank you for helping keep Airbnb listings accurate and trustworthy.
        </Notification>
      </Modal>
    </main>
  );
}
