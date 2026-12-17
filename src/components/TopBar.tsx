"use client";

import type { ReactNode } from "react";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { CitySwitch } from "@/components/CitySwitch";
import { SavedCount } from "@/components/SavedCount";
import { app, headings } from "@/content/text";
import type { Place } from "@/data";

// The logo and icon drawings are copied from the design file.
function Logo() {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={app.name}
      className="size-logo-small flex-none roomy:size-logo"
    >
      <circle cx="60" cy="60" r="57" className="fill-page" />
      <circle
        cx="60"
        cy="60"
        r="49"
        className="fill-none stroke-ink"
        strokeWidth="2"
        strokeDasharray="3 4"
      />
      <path d="M22 58a38 38 0 0176 0z" className="fill-rust" />
      <path
        d="M60 58V20M60 58L34 32M60 58l26-26"
        className="stroke-gold"
        strokeWidth="4"
      />
      <g className="fill-ink font-poster" fontSize="18" textAnchor="middle">
        <text x="60" y="80">
          {app.logoLines[0]}
        </text>
        <text x="60" y="99">
          {app.logoLines[1]}
        </text>
      </g>
    </svg>
  );
}

// A button that turns gold while its screen is open.
// On narrow phones, the area you can tap is a little wider than it looks.
function TopLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  const current = usePathname() === href;

  return (
    <Link
      href={href}
      title={label}
      aria-current={current ? "page" : undefined}
      className={`relative flex h-tap w-tap-small flex-none items-center justify-center rounded-button border-2 text-body font-bold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold motion-safe:active:translate-0.5 roomy:w-tap after:absolute after:inset-y-0 after:-inset-x-1 roomy:after:hidden ${current ? "border-gold bg-gold text-ink" : "border-paper text-paper"}`}
    >
      <span className="sr-only">{label}</span>
      {children}
    </Link>
  );
}

export function TopBar({ places }: { places: Pick<Place, "id" | "city">[] }) {
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 flex items-center gap-1.5 bg-ink px-2.5 py-1.5 text-paper zoomed:flex-wrap roomy:gap-2.5 roomy:px-3.5 roomy:py-2">
      <Logo />
      <CitySwitch />
      <TopLink href="/passport" label={headings.passport.title}>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-6 fill-none stroke-current stroke-[1.9] [stroke-linecap:round] [stroke-linejoin:round]"
        >
          <rect x="4.5" y="2.5" width="15" height="19" rx="1.8" />
          <path d="M8 2.5v19" />
          <circle cx="13.8" cy="10" r="3.4" />
          <path d="M10.4 10h6.8M13.8 6.6c-1.6 1.8-1.6 5 0 6.8M13.8 6.6c1.6 1.8 1.6 5 0 6.8M11.5 17.5h4.6" />
        </svg>
      </TopLink>
      <TopLink href="/the-local" label={headings.saved.title}>
        {/* The hidden character after the heart stops phones showing it as an emoji */}
        <span aria-hidden="true">{"♥︎"}</span>
        <SavedCount places={places} />
      </TopLink>
    </header>
  );
}
