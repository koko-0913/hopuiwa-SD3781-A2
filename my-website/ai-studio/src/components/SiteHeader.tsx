import { useState } from "react";
import { Globe, Menu, User } from "lucide-react";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { IconButton } from "./IconButton";
import { Link } from "./Link";
import { Modal } from "./Modal";
import { Notification } from "./Notification";
import { TextInput } from "./TextInput";
import { Tile } from "./Tile";

export type AppRoute = "home" | "detail" | "booking";

interface SiteHeaderProps {
  activeRoute: AppRoute;
  savedCount: number;
  onNavigate: (route: AppRoute) => void;
  onOpenSearchFromDetail?: () => void;
}

function AirbnbLogo() {
  return (
    <svg
      width="102"
      height="32"
      viewBox="0 0 102 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M16 3C13.7 3 11.8 4.8 9.9 8.7C8 12.6 5.8 17.5 5.8 21.1C5.8 25.4 8.9 28.6 12.8 28.6C14.2 28.6 15.3 28 16 27.1C16.7 28 17.8 28.6 19.2 28.6C23.1 28.6 26.2 25.4 26.2 21.1C26.2 17.5 24 12.6 22.1 8.7C20.2 4.8 18.3 3 16 3ZM16 24C14.7 22.4 13.8 20.6 13.8 18.9C13.8 17.5 14.8 16.5 16 16.5C17.2 16.5 18.2 17.5 18.2 18.9C18.2 20.6 17.3 22.4 16 24Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="33"
        y="22"
        fill="currentColor"
        fontFamily="Plus Jakarta Sans, DM Sans, system-ui, sans-serif"
        fontSize="19"
        fontWeight="700"
        letterSpacing="-0.03em"
      >
        airbnb
      </text>
    </svg>
  );
}

export function SiteHeader({
  activeRoute,
  savedCount,
  onNavigate,
  onOpenSearchFromDetail,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [email, setEmail] = useState("yoyoho9138a@gmail.com");
  const [signedIn, setSignedIn] = useState(false);

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b bg-[var(--color-bg)]"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-6 lg:px-10">
          {/* Left: Airbnb Logo via signed DS Link */}
          <Link
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onNavigate("home");
            }}
            aria-label="Airbnb home"
            className="flex items-center !text-[var(--color-primary)] !no-underline hover:!no-underline whitespace-nowrap shrink-0"
          >
            <AirbnbLogo />
          </Link>

          {/* Center: Compact Search Pill on Listing Detail ONLY (signed DS Button) */}
          {activeRoute === "detail" && (
            <Button
              variant="secondary"
              size="l"
              onClick={() => {
                if (onOpenSearchFromDetail) onOpenSearchFromDetail();
                else onNavigate("home");
              }}
              className="hidden md:inline-flex !h-12 !gap-0 !rounded-full !pl-5 !pr-2 !shadow-[var(--shadow-sm)] hover:!shadow-[var(--shadow-md)] cursor-pointer"
            >
              <span
                className="border-r pr-4 text-sm font-semibold text-[var(--color-text)] whitespace-nowrap"
                style={{ borderColor: "var(--color-border)" }}
              >
                Anywhere
              </span>
              <span
                className="border-r px-4 text-sm font-semibold text-[var(--color-text)] whitespace-nowrap"
                style={{ borderColor: "var(--color-border)" }}
              >
                Any week
              </span>
              <span className="pl-4 pr-3 text-sm font-normal text-[var(--color-text-secondary)] whitespace-nowrap">
                Add guests
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-active)] text-[var(--color-on-primary)]">
                <Icon name="search" size="sm" />
              </span>
            </Button>
          )}

          {/* Right: Become a Host · Globe · Menu/Avatar Pill via signed DS components */}
          <div className="relative flex items-center gap-3 shrink-0">
            <Button
              variant="tertiary"
              size="m"
              onClick={() => onNavigate("home")}
              className="hidden sm:inline-flex !rounded-full !px-3 !text-sm !font-medium hover:!bg-[var(--color-surface)] cursor-pointer whitespace-nowrap"
            >
              Become a Host
            </Button>

            <IconButton
              variant="ghost"
              size="md"
              label="Language and currency"
              onClick={() => setMenuOpen((o) => !o)}
              className="hidden sm:inline-flex !h-9 !w-9 !rounded-full"
              icon={<Globe className="h-4 w-4" aria-hidden="true" />}
            />

            <Button
              variant="secondary"
              size="m"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="relative !h-[42px] !gap-3 !rounded-full !py-1.5 !pl-3.5 !pr-2 !shadow-[var(--shadow-sm)] hover:!shadow-[var(--shadow-md)] cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-text-secondary)] text-[var(--color-on-primary)]">
                <User className="h-4 w-4" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-primary)]"
                />
              </span>
            </Button>

            {/* Quick Navigation & Account Popover using signed DS Tile + Button */}
            {menuOpen && (
              <Tile
                variant="base"
                role="menu"
                className="absolute top-14 right-0 z-50 !w-60 !min-w-0 !rounded-xl !px-0 !py-2 !shadow-[var(--shadow-lg)]"
              >
                <Button
                  variant="tertiary"
                  size="m"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate("home");
                  }}
                  className={`!w-full !justify-between !rounded-none !px-4 !text-sm hover:!bg-[var(--color-surface)] cursor-pointer ${
                    activeRoute === "home" ? "!font-semibold" : "!font-normal"
                  }`}
                >
                  <span>Home — Stays</span>
                </Button>
                <Button
                  variant="tertiary"
                  size="m"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate("detail");
                  }}
                  className={`!w-full !justify-between !rounded-none !px-4 !text-sm hover:!bg-[var(--color-surface)] cursor-pointer ${
                    activeRoute === "detail" ? "!font-semibold" : "!font-normal"
                  }`}
                >
                  <span>Listing Detail</span>
                </Button>
                <Button
                  variant="tertiary"
                  size="m"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate("booking");
                  }}
                  className={`!w-full !justify-between !rounded-none !px-4 !text-sm hover:!bg-[var(--color-surface)] cursor-pointer ${
                    activeRoute === "booking" ? "!font-semibold" : "!font-normal"
                  }`}
                >
                  <span>Confirm and pay</span>
                </Button>
                <div className="my-1.5 border-t" style={{ borderColor: "var(--color-border)" }} />
                <Button
                  variant="tertiary"
                  size="m"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setLoginOpen(true);
                  }}
                  className="!w-full !justify-between !rounded-none !px-4 !text-sm !font-medium hover:!bg-[var(--color-surface)] cursor-pointer"
                >
                  <span>{signedIn ? "Account" : "Log in / Sign up"}</span>
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    Saved ({savedCount})
                  </span>
                </Button>
              </Tile>
            )}
          </div>
        </div>
      </header>

      <Modal
        open={loginOpen}
        size="sm"
        title={signedIn ? "Account overview" : "Log in or sign up"}
        onClose={() => setLoginOpen(false)}
        footer={
          <div className="flex w-full justify-end gap-2">
            <Button
              variant="secondary"
              size="m"
              onClick={() => setLoginOpen(false)}
              className="cursor-pointer"
            >
              Close
            </Button>
            {!signedIn ? (
              <Button
                variant="primary"
                size="m"
                onClick={() => setSignedIn(true)}
                className="cursor-pointer"
              >
                Continue
              </Button>
            ) : (
              <Button
                variant="outline"
                size="m"
                onClick={() => setSignedIn(false)}
                className="cursor-pointer"
              >
                Sign out
              </Button>
            )}
          </div>
        }
      >
        {signedIn ? (
          <Notification tone="success" title="Signed in">
            Signed in as {email}. Your saved stays ({savedCount}) and booking are synced.
          </Notification>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="m-0 text-sm text-[var(--color-text-secondary)]">
              Welcome to Airbnb. Sign in to view saved stays and reservations.
            </p>
            <TextInput
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        )}
      </Modal>
    </>
  );
}
