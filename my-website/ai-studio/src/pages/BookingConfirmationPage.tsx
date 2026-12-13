import { useState } from "react";
import { ArrowLeft, Award, Gem, Star } from "lucide-react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { IconButton } from "../components/IconButton";
import { Modal } from "../components/Modal";
import { Notification } from "../components/Notification";
import { RadioButton } from "../components/RadioButton";
import { Select } from "../components/Select";
import { TextInput } from "../components/TextInput";
import { Tile } from "../components/Tile";
import {
  calculateNights,
  formatBookingDates,
  type Listing,
  type ReservationRecord,
} from "../data/listings";
import type { AppRoute } from "../components/SiteHeader";

interface BookingConfirmationPageProps {
  listing: Listing;
  reservation: ReservationRecord;
  onUpdateReservation: (patch: Partial<ReservationRecord>) => void;
  onNavigate: (route: AppRoute) => void;
  onSelectListing: (id: string) => void;
}

export function BookingConfirmationPage({
  listing,
  reservation,
  onUpdateReservation,
  onNavigate,
  onSelectListing,
}: BookingConfirmationPageProps) {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);
  const [infoModalTitle, setInfoModalTitle] = useState<string | null>(null);
  const [infoModalBody, setInfoModalBody] = useState<string>("");
  const [editDatesOpen, setEditDatesOpen] = useState(false);
  const [editGuestsOpen, setEditGuestsOpen] = useState(false);
  const [draftCheckIn, setDraftCheckIn] = useState(reservation.checkIn);
  const [draftCheckOut, setDraftCheckOut] = useState(reservation.checkOut);
  const [draftGuests, setDraftGuests] = useState(reservation.guests);

  const nights = calculateNights(reservation.checkIn, reservation.checkOut);
  const nightlyRate =
    listing.id === "kalani-guesthouse-tahaa"
      ? 1704.6
      : Number((listing.pricePerNight * 7.8).toFixed(2));
  const totalAmount = Number((nightlyRate * nights).toFixed(2));
  const klarnaPart = Number((totalAmount / 3).toFixed(2));
  const formatHkd = (amount: number) =>
    amount.toLocaleString("en-HK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const isConfirmed = reservation.status === "CONFIRMED";

  const openInfo = (title: string, body: string) => {
    setInfoModalTitle(title);
    setInfoModalBody(body);
  };

  return (
    <main className="mx-auto max-w-[1060px] px-6 pt-10 pb-20 lg:px-10">
      {/* Header Row matching Booking_c1d7efa6.png via signed DS IconButton */}
      <div className="flex items-center gap-6">
        <IconButton
          variant="ghost"
          size="lg"
          label="Back to listing detail"
          onClick={() => onSelectListing(listing.id)}
          icon={<ArrowLeft className="h-5 w-5" aria-hidden="true" />}
          className="!rounded-full"
        />
        <h1 className="m-0 text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-[28px]">
          Confirm and pay
        </h1>
      </div>

      {/* 2-Column Layout matching Booking_c1d7efa6.png */}
      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_360px] lg:items-start">
        {/* Left Column: 3 Step Cards built with signed DS Tile, Button, RadioButton, Notification, Callout */}
        <div className="flex flex-col gap-4">
          {/* Step 1: Choose when to pay */}
          <Tile
            variant="base"
            className="!min-w-0 !rounded-2xl !p-6 !shadow-[var(--shadow-sm)]"
          >
            <Button
              variant="tertiary"
              size="s"
              onClick={() => setActiveStep(1)}
              className="!w-full !justify-between !min-h-0 !p-0 !text-left cursor-pointer"
            >
              <h2 className="m-0 text-lg font-bold text-[var(--color-text)]">
                1. Choose when to pay
              </h2>
            </Button>

            {activeStep === 1 && (
              <div className="mt-5">
                {/* Option 1 */}
                <label className="flex items-start justify-between gap-4 pb-4 cursor-pointer">
                  <div>
                    <p className="m-0 text-[15px] font-semibold text-[var(--color-text)] tabular-nums">
                      Pay HK${formatHkd(totalAmount)} now
                    </p>
                  </div>
                  <RadioButton
                    name="paymentPlan"
                    checked={reservation.paymentPlan === "now"}
                    onChange={() => onUpdateReservation({ paymentPlan: "now" })}
                    className="mt-0.5 shrink-0 [&_.ds-radiobutton__field]:!h-5 [&_.ds-radiobutton__field]:!w-5 [&_.ds-radiobutton__field]:!accent-[var(--color-text)]"
                  />
                </label>

                <div className="border-t" style={{ borderColor: "var(--color-border)" }} />

                {/* Option 2 */}
                <label className="flex items-start justify-between gap-4 py-4 cursor-pointer">
                  <div className="min-w-0">
                    <p className="m-0 text-[15px] font-semibold text-[var(--color-text)]">
                      Pay HK$0 now
                    </p>
                    <p className="mt-1 mb-0 text-xs leading-relaxed text-[var(--color-text-secondary)] tabular-nums">
                      HK${formatHkd(totalAmount)} charged on 13 Jan 2027. No extra fee.{" "}
                      <Button
                        variant="tertiary"
                        size="s"
                        onClick={(e) => {
                          e.preventDefault();
                          openInfo(
                            "Pay HK$0 now",
                            `Your full balance of HK$${formatHkd(totalAmount)} will be automatically processed on 13 Jan 2027 with zero additional fees.`,
                          );
                        }}
                        className="!inline-flex !min-h-0 !p-0 !text-xs !font-semibold !underline cursor-pointer"
                      >
                        More info
                      </Button>
                    </p>
                  </div>
                  <RadioButton
                    name="paymentPlan"
                    checked={reservation.paymentPlan === "later"}
                    onChange={() => onUpdateReservation({ paymentPlan: "later" })}
                    className="mt-0.5 shrink-0 [&_.ds-radiobutton__field]:!h-5 [&_.ds-radiobutton__field]:!w-5 [&_.ds-radiobutton__field]:!accent-[var(--color-text)]"
                  />
                </label>

                <div className="border-t" style={{ borderColor: "var(--color-border)" }} />

                {/* Option 3 */}
                <label className="flex items-start justify-between gap-4 pt-4 cursor-pointer">
                  <div className="min-w-0">
                    <p className="m-0 text-[15px] font-semibold text-[var(--color-text)]">
                      Pay in 3 payments with Klarna
                    </p>
                    <p className="mt-1 mb-0 text-xs leading-relaxed text-[var(--color-text-secondary)] tabular-nums">
                      3 payments of HK${formatHkd(klarnaPart)} each (0% APR). 18+, T&amp;C apply, Credit subject
                      to status.{" "}
                      <Button
                        variant="tertiary"
                        size="s"
                        onClick={(e) => {
                          e.preventDefault();
                          openInfo(
                            "Pay in 3 payments with Klarna",
                            `Split HK$${formatHkd(totalAmount)} into 3 interest-free monthly installments of HK$${formatHkd(klarnaPart)}.`,
                          );
                        }}
                        className="!inline-flex !min-h-0 !p-0 !text-xs !font-semibold !underline cursor-pointer"
                      >
                        More info
                      </Button>
                    </p>
                  </div>
                  <RadioButton
                    name="paymentPlan"
                    checked={reservation.paymentPlan === "klarna"}
                    onChange={() => onUpdateReservation({ paymentPlan: "klarna" })}
                    className="mt-0.5 shrink-0 [&_.ds-radiobutton__field]:!h-5 [&_.ds-radiobutton__field]:!w-5 [&_.ds-radiobutton__field]:!accent-[var(--color-text)]"
                  />
                </label>

                <div className="mt-6 flex justify-end">
                  <Button
                    variant="primary"
                    size="m"
                    onClick={() => setActiveStep(2)}
                    className="!rounded-lg !bg-[var(--color-primary-active)] hover:!bg-[var(--color-primary)] !px-7 !py-2.5 !text-sm !font-semibold cursor-pointer"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </Tile>

          {/* Step 2: Add a payment method */}
          <Tile
            variant="base"
            className="!min-w-0 !rounded-2xl !p-6 !shadow-[var(--shadow-sm)]"
          >
            <Button
              variant="tertiary"
              size="s"
              onClick={() => setActiveStep(2)}
              className="!w-full !justify-between !min-h-0 !p-0 !text-left cursor-pointer"
            >
              <h2 className="m-0 text-lg font-bold text-[var(--color-text)]">
                2. Add a payment method
              </h2>
              {activeStep !== 2 && (
                <span className="text-xs font-medium text-[var(--color-text-secondary)]">
                  {reservation.paymentMethod}
                </span>
              )}
            </Button>

            {activeStep === 2 && (
              <div className="mt-5 flex flex-col gap-3">
                <p className="m-0 text-sm text-[var(--color-text-secondary)]">
                  No payment form is required for this booking summary. Choose a saved confirmation
                  method:
                </p>
                {["Visa ending in 4242", "Apple Pay", "PayPal"].map((method) => (
                  <label
                    key={method}
                    className="flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium cursor-pointer"
                    style={{ borderColor: "var(--color-border)" }}
                  >
                    <span>{method}</span>
                    <RadioButton
                      name="paymentMethod"
                      checked={reservation.paymentMethod === method}
                      onChange={() => onUpdateReservation({ paymentMethod: method })}
                      className="shrink-0 [&_.ds-radiobutton__field]:!accent-[var(--color-text)]"
                    />
                  </label>
                ))}
                <div className="mt-3 flex justify-end gap-2">
                  <Button
                    variant="secondary"
                    size="m"
                    onClick={() => setActiveStep(1)}
                    className="cursor-pointer"
                  >
                    Back
                  </Button>
                  <Button
                    variant="primary"
                    size="m"
                    onClick={() => setActiveStep(3)}
                    className="!rounded-lg !bg-[var(--color-primary-active)] hover:!bg-[var(--color-primary)] !px-7 !py-2.5 !text-sm !font-semibold cursor-pointer"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </Tile>

          {/* Step 3: Review your reservation (with DS Callout + Notification) */}
          <Tile
            variant="base"
            className="!min-w-0 !rounded-2xl !p-6 !shadow-[var(--shadow-sm)]"
          >
            <Button
              variant="tertiary"
              size="s"
              onClick={() => setActiveStep(3)}
              className="!w-full !justify-between !min-h-0 !p-0 !text-left cursor-pointer"
            >
              <h2 className="m-0 text-lg font-bold text-[var(--color-text)]">
                3. Review your reservation
              </h2>
              <span
                className={`text-xs font-bold ${
                  isConfirmed ? "text-[var(--color-success)]" : "text-[var(--color-danger)]"
                }`}
              >
                {reservation.status}
              </span>
            </Button>

            {activeStep === 3 && (
              <div className="mt-5 flex flex-col gap-4">
                <Notification
                  tone={isConfirmed ? "success" : "danger"}
                  title={
                    isConfirmed
                      ? `Booking confirmed · ${reservation.reservationCode}`
                      : `Reservation canceled · ${reservation.reservationCode}`
                  }
                >
                  {isConfirmed
                    ? `Your stay at ${listing.shortName} (${formatBookingDates(
                        reservation.checkIn,
                        reservation.checkOut,
                      )}) is confirmed.`
                    : "This reservation is currently marked CANCELED."}
                </Notification>

                <Callout
                  title="Your reservation"
                  status={reservation.status}
                  listingTitle={listing.shortName}
                  reservationCode={reservation.reservationCode}
                  imageSrc={listing.bookingImageSrc ?? listing.imageSrc}
                  imageAlt={listing.title}
                  className={isConfirmed ? "ds-callout--confirmed" : ""}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <Button
                    variant="secondary"
                    size="m"
                    onClick={() =>
                      onUpdateReservation({
                        status: isConfirmed ? "CANCELED" : "CONFIRMED",
                      })
                    }
                    className="cursor-pointer"
                  >
                    {isConfirmed ? "Cancel reservation" : "Restore booking"}
                  </Button>
                  <Button
                    variant="primary"
                    size="m"
                    onClick={() => onNavigate("home")}
                    className="!rounded-lg !bg-[var(--color-primary-active)] hover:!bg-[var(--color-primary)] !px-7 !py-2.5 !text-sm !font-semibold cursor-pointer"
                  >
                    Back to Home
                  </Button>
                </div>
              </div>
            )}
          </Tile>
        </div>

        {/* Right Column: Summary Card via signed DS Tile + Badge + Button */}
        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <Tile
            variant="base"
            className="!min-w-0 !rounded-2xl !p-6 !shadow-[var(--shadow-sm)]"
            style={{ borderColor: "var(--color-accent-01)" }}
          >
            {/* Top Listing Info */}
            <div
              className="flex items-start gap-4 border-b pb-5"
              style={{ borderColor: "var(--color-border)" }}
            >
              <img
                src={listing.bookingImageSrc ?? listing.imageSrc}
                alt={listing.title}
                referrerPolicy="no-referrer"
                className="h-24 w-24 shrink-0 rounded-xl object-cover bg-[var(--color-surface)]"
              />
              <div className="min-w-0 pt-1">
                <p className="m-0 text-base font-bold text-[var(--color-text)]">
                  {listing.shortName}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-text)] tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span className="font-semibold">4.98 (487)</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Guest favourite
                  </span>
                </div>
              </div>
            </div>

            {/* Free Cancellation */}
            <div className="border-b py-4" style={{ borderColor: "var(--color-border)" }}>
              <p className="m-0 text-sm font-bold text-[var(--color-text)]">Free cancellation</p>
              <p className="mt-1 mb-0 text-xs text-[var(--color-text-secondary)]">
                {listing.cancellationPolicy}{" "}
                <Button
                  variant="tertiary"
                  size="s"
                  onClick={() =>
                    openInfo(
                      "Cancellation policy",
                      "Cancel before 21 January for a full refund of the accommodation total.",
                    )
                  }
                  className="!inline-flex !min-h-0 !p-0 !text-xs !font-semibold !underline cursor-pointer"
                >
                  Full policy
                </Button>
              </p>
            </div>

            {/* Dates */}
            <div
              className="flex items-center justify-between gap-4 border-b py-4"
              style={{ borderColor: "var(--color-border)" }}
            >
              <div>
                <p className="m-0 text-sm font-bold text-[var(--color-text)]">Dates</p>
                <p className="mt-1 mb-0 text-sm text-[var(--color-text-secondary)] tabular-nums">
                  {formatBookingDates(reservation.checkIn, reservation.checkOut)}
                </p>
              </div>
              <Button
                variant="secondary"
                size="s"
                onClick={() => {
                  setDraftCheckIn(reservation.checkIn);
                  setDraftCheckOut(reservation.checkOut);
                  setEditDatesOpen(true);
                }}
                className="!rounded-lg !border-0 !bg-[var(--color-neutral-02)] !px-4 !py-1.5 !text-xs !font-semibold hover:!bg-[var(--color-border)] cursor-pointer"
              >
                Change
              </Button>
            </div>

            {/* Guests */}
            <div
              className="flex items-center justify-between gap-4 border-b py-4"
              style={{ borderColor: "var(--color-border)" }}
            >
              <div>
                <p className="m-0 text-sm font-bold text-[var(--color-text)]">Guests</p>
                <p className="mt-1 mb-0 text-sm text-[var(--color-text-secondary)] tabular-nums">
                  {reservation.guests} {reservation.guests === 1 ? "adult" : "adults"}
                </p>
              </div>
              <Button
                variant="secondary"
                size="s"
                onClick={() => {
                  setDraftGuests(reservation.guests);
                  setEditGuestsOpen(true);
                }}
                className="!rounded-lg !border-0 !bg-[var(--color-neutral-02)] !px-4 !py-1.5 !text-xs !font-semibold hover:!bg-[var(--color-border)] cursor-pointer"
              >
                Change
              </Button>
            </div>

            {/* Price Details */}
            <div className="border-b py-4" style={{ borderColor: "var(--color-border)" }}>
              <p className="m-0 text-sm font-bold text-[var(--color-text)]">Price details</p>
              <div className="mt-2 flex items-center justify-between text-sm text-[var(--color-text)] tabular-nums">
                <span>
                  {nights} {nights === 1 ? "night" : "nights"} x HK${formatHkd(nightlyRate)}
                </span>
                <span>HK${formatHkd(totalAmount)}</span>
              </div>
            </div>

            {/* Total HKD */}
            <div className="pt-4">
              <div className="flex items-center justify-between text-sm font-bold text-[var(--color-text)] tabular-nums">
                <span>
                  Total <span className="underline">HKD</span>
                </span>
                <span>HK${formatHkd(totalAmount)}</span>
              </div>
              <Button
                variant="tertiary"
                size="s"
                onClick={() =>
                  openInfo(
                    "Price breakdown",
                    `${nights} nights × HK$${formatHkd(nightlyRate)} = HK$${formatHkd(totalAmount)} total (taxes included).`,
                  )
                }
                className="mt-1.5 !min-h-0 !p-0 !text-xs !font-semibold !underline cursor-pointer"
              >
                Price breakdown
              </Button>
            </div>
          </Tile>

          {/* Rare find pink banner via signed DS Badge */}
          <Badge
            tone="neutral"
            className="!w-full !justify-center !gap-2.5 !rounded-xl !border-0 !bg-[var(--color-accent-01)] !px-4 !py-3.5 !text-xs !font-semibold !text-[var(--color-text)]"
          >
            <Gem className="h-4 w-4 text-[var(--color-primary-active)]" aria-hidden="true" />
            <span>Rare find! This place is usually booked</span>
          </Badge>
        </aside>
      </div>

      {/* Info Modal */}
      <Modal
        open={Boolean(infoModalTitle)}
        size="sm"
        title={infoModalTitle ?? ""}
        onClose={() => setInfoModalTitle(null)}
        footer={
          <div className="flex w-full justify-end">
            <Button variant="primary" size="m" onClick={() => setInfoModalTitle(null)} className="cursor-pointer">
              Got it
            </Button>
          </div>
        }
      >
        <p className="m-0 text-sm text-[var(--color-text-secondary)]">{infoModalBody}</p>
      </Modal>

      {/* Edit Dates Modal using signed DS TextInput */}
      <Modal
        open={editDatesOpen}
        size="sm"
        title="Change dates"
        onClose={() => setEditDatesOpen(false)}
        footer={
          <div className="flex w-full justify-end gap-2">
            <Button variant="secondary" size="m" onClick={() => setEditDatesOpen(false)} className="cursor-pointer">
              Cancel
            </Button>
            <Button
              variant="primary"
              size="m"
              onClick={() => {
                onUpdateReservation({ checkIn: draftCheckIn, checkOut: draftCheckOut });
                setEditDatesOpen(false);
              }}
              className="cursor-pointer"
            >
              Save dates
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          <TextInput
            id="edit-checkin"
            type="date"
            label="Check-in"
            value={draftCheckIn}
            onChange={(e) => setDraftCheckIn(e.target.value)}
            className="w-full"
          />
          <TextInput
            id="edit-checkout"
            type="date"
            label="Check-out"
            value={draftCheckOut}
            min={draftCheckIn}
            onChange={(e) => setDraftCheckOut(e.target.value)}
            className="w-full"
          />
        </div>
      </Modal>

      {/* Edit Guests Modal using signed DS Select */}
      <Modal
        open={editGuestsOpen}
        size="sm"
        title="Change guests"
        onClose={() => setEditGuestsOpen(false)}
        footer={
          <div className="flex w-full justify-end gap-2">
            <Button variant="secondary" size="m" onClick={() => setEditGuestsOpen(false)} className="cursor-pointer">
              Cancel
            </Button>
            <Button
              variant="primary"
              size="m"
              onClick={() => {
                onUpdateReservation({ guests: draftGuests });
                setEditGuestsOpen(false);
              }}
              className="cursor-pointer"
            >
              Save guests
            </Button>
          </div>
        }
      >
        <Select
          aria-label="Number of adults"
          value={String(draftGuests)}
          onChange={(e) => setDraftGuests(Number(e.target.value))}
          items={Array.from({ length: listing.capacity.guests }, (_, i) => {
            const n = i + 1;
            return {
              value: String(n),
              label: `${n} ${n === 1 ? "adult" : "adults"}`,
            };
          })}
          className="w-full"
        />
      </Modal>
    </main>
  );
}
