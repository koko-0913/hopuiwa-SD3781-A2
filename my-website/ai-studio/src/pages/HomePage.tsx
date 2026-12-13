import { useMemo, useState } from "react";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { Card } from "../components/Card";
import { Icon } from "../components/Icon";
import { IconButton } from "../components/IconButton";
import { TextInput } from "../components/TextInput";
import { Tile } from "../components/Tile";
import {
  FEATURED_DETAIL_ID,
  HERO_BANNER_IMAGE,
  HOME_CHIPS,
  LISTINGS,
  type HomeChipCategory,
  type ReservationRecord,
} from "../data/listings";
import type { AppRoute } from "../components/SiteHeader";

interface HomePageProps {
  favorites: string[];
  activeReservation: ReservationRecord;
  onToggleFavorite: (id: string) => void;
  onSelectListing: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({
  favorites,
  activeReservation,
  onToggleFavorite,
  onSelectListing,
  onNavigate,
}: HomePageProps) {
  const [whereQuery, setWhereQuery] = useState("");
  const [checkInText, setCheckInText] = useState("");
  const [checkOutText, setCheckOutText] = useState("");
  const [whoText, setWhoText] = useState("");
  const [activeChip, setActiveChip] = useState<HomeChipCategory>("Hotels");
  const [filterByChip, setFilterByChip] = useState(false);

  const visibleListings = useMemo(() => {
    const query = whereQuery.trim().toLowerCase();
    return LISTINGS.filter((item) => {
      if (filterByChip && item.category !== activeChip) return false;
      if (!query) return true;
      return (
        item.location.toLowerCase().includes(query) ||
        item.park.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [activeChip, filterByChip, whereQuery]);

  const bookedListing =
    LISTINGS.find((l) => l.id === activeReservation.listingId) ?? LISTINGS[0];
  const tinyFarmListing =
    LISTINGS.find((l) => l.id === "sonoma-tiny-farm") ?? LISTINGS[2];

  const serviceTiles = [
    {
      label: "HOME",
      iconSrc: "/assets/figma/home-icon-home.png",
      active: true,
      href: "#/",
      action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
    {
      label: "HOTEL",
      iconSrc: "/assets/figma/home-icon-hotel.png",
      active: false,
      href: "#stay-in-seoul",
      action: () => {
        setActiveChip("Hotels");
        setFilterByChip(false);
        document.getElementById("stay-in-seoul")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "NEW BOOKING",
      iconSrc: "/assets/figma/home-icon-booking.png",
      active: false,
      href: `#/listing/${FEATURED_DETAIL_ID}`,
      action: () => onSelectListing(FEATURED_DETAIL_ID),
    },
    {
      label: "MY SCHEDULE",
      iconSrc: "/assets/figma/home-icon-schedule.png",
      active: false,
      href: "#/booking",
      action: () => onNavigate("booking"),
    },
    {
      label: "HELP",
      iconSrc: "/assets/figma/home-icon-help.png",
      active: false,
      href: "#reservation-callouts",
      action: () => {
        document.getElementById("reservation-callouts")?.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  const heroInputClass =
    "w-full !gap-0 [&_.ds-textinput__label]:!text-xs [&_.ds-textinput__label]:!font-bold [&_.ds-textinput__label]:!text-[var(--color-text)] [&_.ds-textinput__field]:!min-h-0 [&_.ds-textinput__field]:!border-0 [&_.ds-textinput__field]:!bg-transparent [&_.ds-textinput__field]:!p-0 [&_.ds-textinput__field]:!text-sm [&_.ds-textinput__field]:!shadow-none [&_.ds-textinput__field]:focus-visible:!outline-none";

  return (
    <main>
      {/* Full-Width Hero Banner matching Figma Home_1508a56f.png */}
      <section className="relative overflow-hidden bg-[#1D3B4D]">
        <img
          src={HERO_BANNER_IMAGE}
          alt="Coastal resort pool terrace"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/45"
        />

        <div className="relative mx-auto max-w-[1440px] px-6 pt-10 pb-8 lg:px-10">
          <h1 className="m-0 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
            Start Your Trip with Airbnb
          </h1>

          {/* 5 Service Icon Tiles via signed DS Tile */}
          <div className="mt-6 flex flex-wrap items-center gap-6 sm:gap-7">
            {serviceTiles.map((tile) => (
              <Tile
                key={tile.label}
                variant="clickable"
                href={tile.href}
                onClick={(e) => {
                  e.preventDefault();
                  tile.action();
                }}
                className="group !flex !min-w-0 flex-col items-center gap-2 !border-0 !bg-transparent !p-0 !text-white !shadow-none hover:!shadow-none cursor-pointer"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl shadow-[var(--shadow-md)] transition-transform duration-150 group-hover:-translate-y-0.5 ${
                    tile.active
                      ? "bg-[#FFF5F7] ring-2 ring-[var(--color-primary-active)]"
                      : "bg-white"
                  }`}
                >
                  <img
                    src={tile.iconSrc}
                    alt=""
                    aria-hidden="true"
                    className="h-12 w-12 object-contain"
                  />
                </span>
                <span className="text-[11px] font-semibold tracking-wide text-white uppercase">
                  {tile.label}
                </span>
              </Tile>
            ))}
          </div>

          {/* Wide 4-Field Search Pill inside Hero using signed DS TextInput + IconButton + Icon */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("stay-in-seoul")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-7 grid grid-cols-1 items-center rounded-2xl bg-[var(--color-surface-raised)] p-2 shadow-[var(--shadow-lg)] md:grid-cols-[1.35fr_1fr_1fr_1fr_auto] md:rounded-full"
          >
            <div className="px-5 py-2 md:border-r" style={{ borderColor: "var(--color-border)" }}>
              <TextInput
                id="hero-where"
                size="sm"
                label="Where"
                value={whereQuery}
                onChange={(e) => setWhereQuery(e.target.value)}
                placeholder="Search destinations"
                className={heroInputClass}
              />
            </div>

            <div className="px-5 py-2 md:border-r" style={{ borderColor: "var(--color-border)" }}>
              <TextInput
                id="hero-checkin"
                size="sm"
                label="Check-in"
                value={checkInText}
                onChange={(e) => setCheckInText(e.target.value)}
                placeholder="Add dates"
                className={heroInputClass}
              />
            </div>

            <div className="px-5 py-2 md:border-r" style={{ borderColor: "var(--color-border)" }}>
              <TextInput
                id="hero-checkout"
                size="sm"
                label="Check-out"
                value={checkOutText}
                onChange={(e) => setCheckOutText(e.target.value)}
                placeholder="Add dates"
                className={heroInputClass}
              />
            </div>

            <div className="px-5 py-2">
              <TextInput
                id="hero-who"
                size="sm"
                label="Who"
                value={whoText}
                onChange={(e) => setWhoText(e.target.value)}
                placeholder="Add guests"
                className={heroInputClass}
              />
            </div>

            <IconButton
              type="submit"
              variant="primary"
              size="lg"
              label="Search destinations"
              icon={<Icon name="search" size="md" />}
              className="!h-12 !w-full !rounded-full !bg-[var(--color-primary-active)] hover:!bg-[var(--color-primary)] md:!mr-1 md:!w-12"
            />
          </form>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 pt-10 pb-8 lg:px-10">
        {/* 4 Reservation Callouts Row using signed DS Tile + Callout */}
        <section
          id="reservation-callouts"
          aria-label="Your reservation notifications"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <Tile
            variant="clickable"
            href="#/booking"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("booking");
            }}
            className="!min-w-0 !border-0 !bg-transparent !p-0 !shadow-none hover:!shadow-none cursor-pointer"
          >
            <Callout
              title="Your reservation"
              status={activeReservation.status}
              listingTitle={
                activeReservation.status === "CONFIRMED"
                  ? bookedListing.shortName
                  : "tiny house, tiny farm"
              }
              reservationCode={activeReservation.reservationCode}
              imageSrc={bookedListing.bookingImageSrc ?? bookedListing.imageSrc}
              imageAlt={bookedListing.title}
              className={activeReservation.status === "CONFIRMED" ? "ds-callout--confirmed" : ""}
            />
          </Tile>

          {[1, 2, 3].map((idx) => (
            <Tile
              key={`canceled-callout-${idx}`}
              variant="clickable"
              href={`#/listing/${tinyFarmListing.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectListing(tinyFarmListing.id);
              }}
              className="!min-w-0 !border-0 !bg-transparent !p-0 !shadow-none hover:!shadow-none cursor-pointer"
            >
              <Callout
                title="Your reservation"
                status="CANCELED"
                listingTitle="tiny house, tiny farm"
                reservationCode="XMPQKAPZ6D"
                imageSrc={tinyFarmListing.imageSrc}
                imageAlt={tinyFarmListing.title}
              />
            </Tile>
          ))}
        </section>

        {/* Stay in Seoul Section matching Figma Home_1508a56f.png */}
        <section id="stay-in-seoul" className="mt-12">
          <h2 className="m-0 text-2xl font-bold tracking-tight text-[var(--color-text)]">
            Stay in Seoul
          </h2>

          {/* 4 Filter Chips via signed DS Button */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {HOME_CHIPS.map((chip) => {
              const isActive = activeChip === chip;
              return (
                <Button
                  key={chip}
                  variant={isActive ? "primary" : "outline"}
                  size="m"
                  aria-pressed={isActive}
                  onClick={() => {
                    if (isActive && filterByChip) {
                      setFilterByChip(false);
                    } else {
                      setActiveChip(chip);
                      setFilterByChip(chip !== "Hotels");
                    }
                  }}
                  className={`!h-10 !rounded-full !px-5 !text-sm !font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "!border-[var(--color-primary-active)] !bg-[var(--color-primary-active)] !text-[var(--color-on-primary)] hover:!bg-[var(--color-primary)]"
                      : "!border-[var(--color-border)] !bg-[var(--color-surface-raised)] !text-[var(--color-text)] hover:!border-[var(--color-border-strong)]"
                  }`}
                >
                  {chip}
                </Button>
              );
            })}
          </div>

          {/* 12 Listing Cards (3 rows x 4 columns) via signed DS Card */}
          {visibleListings.length === 0 ? (
            <Tile
              variant="base"
              className="mt-8 !flex !min-w-0 flex-col items-center justify-center !rounded-xl !bg-[var(--color-surface)] !px-6 !py-14 text-center"
            >
              <p className="m-0 text-base font-semibold text-[var(--color-text)]">
                No matching stays found
              </p>
              <div className="mt-4">
                <Button
                  variant="primary"
                  size="m"
                  onClick={() => {
                    setWhereQuery("");
                    setActiveChip("Hotels");
                    setFilterByChip(false);
                  }}
                  className="cursor-pointer"
                >
                  Reset search
                </Button>
              </div>
            </Tile>
          ) : (
            <div className="mt-8 grid grid-cols-1 justify-items-center gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {visibleListings.map((listing) => (
                <Card
                  key={listing.id}
                  location={listing.location}
                  park={listing.park}
                  dates={listing.dates}
                  price={`$${listing.pricePerNight}`}
                  rating={listing.rating}
                  imageSrc={listing.imageSrc}
                  imageAlt={listing.title}
                  href={`#/listing/${listing.id}`}
                  favorite={favorites.includes(listing.id)}
                  onFavoriteChange={() => onToggleFavorite(listing.id)}
                  linkProps={{
                    onClick: (e) => {
                      e.preventDefault();
                      onSelectListing(listing.id);
                    },
                  }}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
