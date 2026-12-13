import { useCallback, useEffect, useMemo, useState } from "react";
import { DsLocaleProvider } from "./lib/i18n";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader, type AppRoute } from "./components/SiteHeader";
import {
  FEATURED_DETAIL_ID,
  INITIAL_RESERVATION,
  LISTINGS,
  type ReservationRecord,
} from "./data/listings";
import { BookingConfirmationPage } from "./pages/BookingConfirmationPage";
import { HomePage } from "./pages/HomePage";
import { ListingDetailPage } from "./pages/ListingDetailPage";

const STORAGE_FAVORITES_KEY = "airbnb_ds_favorites_v2";
const STORAGE_RESERVATION_KEY = "airbnb_ds_reservation_v2";

function parseHash(): { route: AppRoute; listingId?: string } {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash.startsWith("/booking")) {
    return { route: "booking" };
  }
  if (hash.startsWith("/listing")) {
    const id = hash.replace(/^\/listing\/?/, "").trim();
    return { route: "detail", listingId: id || undefined };
  }
  return { route: "home" };
}

function generateConfirmationCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 10; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export default function App() {
  const initialHash = useMemo(() => parseHash(), []);
  const [route, setRoute] = useState<AppRoute>(initialHash.route);
  const [selectedListingId, setSelectedListingId] = useState<string>(
    initialHash.listingId && LISTINGS.some((l) => l.id === initialHash.listingId)
      ? initialHash.listingId
      : FEATURED_DETAIL_ID,
  );

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FAVORITES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [FEATURED_DETAIL_ID];
  });

  const [reservation, setReservation] = useState<ReservationRecord>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RESERVATION_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ReservationRecord;
        if (parsed && parsed.listingId && parsed.reservationCode) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_RESERVATION;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RESERVATION_KEY, JSON.stringify(reservation));
    } catch {
      // Ignore storage errors
    }
  }, [reservation]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setRoute(parsed.route);
      if (parsed.listingId && LISTINGS.some((l) => l.id === parsed.listingId)) {
        setSelectedListingId(parsed.listingId);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback(
    (nextRoute: AppRoute, listingId?: string) => {
      const targetId = listingId ?? selectedListingId;
      if (nextRoute === "home") {
        window.location.hash = "/";
      } else if (nextRoute === "detail") {
        setSelectedListingId(targetId);
        window.location.hash = `/listing/${targetId}`;
      } else {
        window.location.hash = "/booking";
      }
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [selectedListingId],
  );

  const handleSelectListing = useCallback(
    (id: string) => {
      navigate("detail", id);
    },
    [navigate],
  );

  const handleToggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const handleReserve = useCallback(
    (payload: {
      listingId: string;
      checkIn: string;
      checkOut: string;
      guests: number;
    }) => {
      const now = new Date();
      const createdAt = now.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      setReservation((prev) => ({
        reservationCode: generateConfirmationCode(),
        listingId: payload.listingId,
        checkIn: payload.checkIn,
        checkOut: payload.checkOut,
        guests: payload.guests,
        paymentPlan: prev.paymentPlan,
        paymentMethod: prev.paymentMethod,
        status: "CONFIRMED",
        createdAt,
      }));
      navigate("booking");
    },
    [navigate],
  );

  const handleUpdateReservation = useCallback((patch: Partial<ReservationRecord>) => {
    setReservation((prev) => ({ ...prev, ...patch }));
  }, []);

  const activeListing =
    LISTINGS.find((l) => l.id === selectedListingId) ?? LISTINGS[0];
  const bookedListing =
    LISTINGS.find((l) => l.id === reservation.listingId) ?? LISTINGS[0];

  return (
    <DsLocaleProvider locale="en">
      <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
        <SiteHeader
          activeRoute={route}
          savedCount={favorites.length}
          onNavigate={(next) => navigate(next)}
          onOpenSearchFromDetail={() => navigate("home")}
        />

        <div className="flex-1">
          {route === "home" && (
            <HomePage
              favorites={favorites}
              activeReservation={reservation}
              onToggleFavorite={handleToggleFavorite}
              onSelectListing={handleSelectListing}
              onNavigate={navigate}
            />
          )}

          {route === "detail" && (
            <ListingDetailPage
              key={activeListing.id}
              listing={activeListing}
              isFavorite={favorites.includes(activeListing.id)}
              onToggleFavorite={handleToggleFavorite}
              onReserve={handleReserve}
            />
          )}

          {route === "booking" && (
            <BookingConfirmationPage
              listing={bookedListing}
              reservation={reservation}
              onUpdateReservation={handleUpdateReservation}
              onNavigate={navigate}
              onSelectListing={handleSelectListing}
            />
          )}
        </div>

        <SiteFooter onNavigate={navigate} />
      </div>
    </DsLocaleProvider>
  );
}
