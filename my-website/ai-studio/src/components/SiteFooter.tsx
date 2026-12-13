import { useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { Button } from "./Button";
import { Link } from "./Link";
import { Tabs } from "./Tabs";
import type { AppRoute } from "./SiteHeader";

interface SiteFooterProps {
  onNavigate: (route: AppRoute) => void;
}

const GETAWAY_TABS = [
  "Popular",
  "Arts & culture",
  "Beach",
  "Mountains",
  "Outdoors",
  "Things to do",
  "Travel tips & inspiration",
  "Airbnb-friendly apartments",
] as const;

const DESTINATIONS: { city: string; kind: string }[] = [
  { city: "Washington", kind: "Apartment rentals" },
  { city: "West Palm Beach", kind: "Cottage rentals" },
  { city: "Savannah", kind: "Villa rentals" },
  { city: "Manhattan", kind: "Vacation rentals" },
  { city: "Kansas City", kind: "Apartment rentals" },
  { city: "Destin", kind: "House rentals" },
  { city: "Amsterdam", kind: "Cabin rentals" },
  { city: "St. Petersburg", kind: "Vacation rentals" },
  { city: "Las Vegas", kind: "House rentals" },
  { city: "Cartagena", kind: "Villa rentals" },
  { city: "Milan", kind: "Condo rentals" },
  { city: "Pocono Mountains", kind: "Monthly Rentals" },
  { city: "Sacramento", kind: "Apartment rentals" },
  { city: "Jersey City", kind: "House rentals" },
  { city: "Broken Bow", kind: "Cottage rentals" },
  { city: "Osaka", kind: "House rentals" },
  { city: "Sarasota", kind: "House rentals" },
];

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleDestinations = showAll
    ? [
        ...DESTINATIONS,
        { city: "Seoul", kind: "Guesthouse rentals" },
        { city: "Gangneung-si", kind: "Beachfront stays" },
        { city: "Groveland", kind: "Cabin rentals" },
        { city: "Lake Tahoe", kind: "Lakefront villas" },
        { city: "Big Sur", kind: "Coastal retreats" },
        { city: "Joshua Tree", kind: "Desert stays" },
      ]
    : DESTINATIONS;

  const destinationGrid = (
    <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
      {visibleDestinations.map((item) => (
        <Link
          key={item.city}
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          className="group !block !text-left !text-white !no-underline hover:!no-underline"
        >
          <div className="text-sm font-semibold text-white group-hover:underline">
            {item.city}
          </div>
          <div className="text-sm text-white/80">{item.kind}</div>
        </Link>
      ))}
      <Button
        variant="tertiary"
        size="s"
        onClick={() => setShowAll((s) => !s)}
        className="!justify-start !gap-1 !p-0 !min-h-0 !text-left !text-sm !font-semibold !text-white hover:!underline cursor-pointer"
      >
        <span>{showAll ? "Show less" : "Show more"}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </Button>
    </div>
  );

  return (
    <footer className="mt-20 bg-[var(--color-primary-active)] text-[var(--color-on-primary)]">
      <div className="mx-auto max-w-[1440px] px-6 pt-12 pb-8 lg:px-12">
        {/* Inspiration for future getaways — powered by signed DS Tabs & Link */}
        <div>
          <h2 className="m-0 text-[22px] font-semibold tracking-tight text-white">
            Inspiration for future getaways
          </h2>

          <Tabs
            variant="line"
            size="md"
            label="Getaway categories"
            defaultTab="Popular"
            items={GETAWAY_TABS.map((tab) => ({
              id: tab,
              label: tab,
              content: destinationGrid,
            }))}
            className="mt-4 [&_.ds-tabs__list]:gap-6 [&_.ds-tabs__list]:overflow-x-auto [&_.ds-tabs__list]:border-b [&_.ds-tabs__list]:border-white/25 [&_.ds-tabs__tab]:!px-0 [&_.ds-tabs__tab]:!pb-3 [&_.ds-tabs__tab]:!pt-0 [&_.ds-tabs__tab]:!text-sm [&_.ds-tabs__tab]:!font-medium [&_.ds-tabs__tab]:!text-white/80 [&_.ds-tabs__tab:hover]:!text-white [&_.ds-tabs__tab[aria-selected='true']]:!text-white [&_.ds-tabs__tab[aria-selected='true']::after]:!bg-white [&_.ds-tabs__panel]:!p-0 [&_.ds-tabs__panel]:!pt-7"
          />
        </div>

        {/* 3-Column Support / Hosting / Airbnb Links via signed DS Link */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/25 pt-10 md:grid-cols-3">
          <div>
            <h3 className="m-0 mb-3 text-sm font-semibold text-white">Support</h3>
            <ul className="m-0 list-none space-y-2.5 p-0 text-sm text-white/90">
              {[
                "Help Center",
                "Get help with a safety issue",
                "AirCover",
                "Travel insurance",
                "Anti-discrimination",
                "Disability support",
                "Cancellation options",
                "Report neighborhood concern",
              ].map((label) => (
                <li key={label}>
                  <Link
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("home");
                    }}
                    className="!text-sm !text-white/90 hover:!text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="m-0 mb-3 text-sm font-semibold text-white">Hosting</h3>
            <ul className="m-0 list-none space-y-2.5 p-0 text-sm text-white/90">
              {[
                "Airbnb your home",
                "Airbnb your hotel",
                "Airbnb your experience",
                "Airbnb your service",
                "AirCover for Hosts",
                "Earnings Protection",
                "Hosting resources",
                "Community Center",
                "Hosting responsibly",
                "Airbnb-friendly apartments",
                "Join a free hosting class",
                "Find a co-host",
                "Refer a host",
              ].map((label) => (
                <li key={label}>
                  <Link
                    href="#/listing"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("detail");
                    }}
                    className="!text-sm !text-white/90 hover:!text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="m-0 mb-3 text-sm font-semibold text-white">Airbnb</h3>
            <ul className="m-0 list-none space-y-2.5 p-0 text-sm text-white/90">
              {[
                "2026 Summer Release",
                "Newsroom",
                "Careers",
                "Investors",
                "Gift cards",
                "Airbnb.org emergency stays",
              ].map((label) => (
                <li key={label}>
                  <Link
                    href="#/booking"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("booking");
                    }}
                    className="!text-sm !text-white/90 hover:!text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Locale Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/25 pt-6 text-sm text-white/90 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span>© 2026 Airbnb, Inc.</span>
            <span aria-hidden="true">·</span>
            <span>Privacy</span>
            <span aria-hidden="true">·</span>
            <span>Terms</span>
            <span aria-hidden="true">·</span>
            <span>Your Privacy Choices</span>
          </div>

          <div className="flex items-center gap-5 text-sm font-semibold text-white">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-4 w-4" aria-hidden="true" />
              English (US)
            </span>
            <span>₩ KRW</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
