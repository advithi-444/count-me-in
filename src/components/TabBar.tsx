"use client";

import type { ReactNode } from "react";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { CountBadge } from "@/components/CountBadge";
import { planText, tabs } from "@/content/text";
import { useStored } from "@/lib/storage";

// The five buttons, in the design's order. The icon drawings are copied from the design file.
const TABS: { href: string; label: string; icon: ReactNode }[] = [
  {
    href: "/",
    label: tabs.home,
    icon: (
      <>
        <path d="M3 11.5 12 4l9 7.5" />
        <path d="M5.5 10v10h13V10" />
        <path d="M10 20v-5.5h4V20" />
      </>
    ),
  },
  {
    href: "/events",
    label: tabs.events,
    icon: (
      <>
        <path d="M3 7h18v3.2a2 2 0 0 0 0 3.6V17H3v-3.2a2 2 0 0 0 0-3.6z" />
        <path d="M14.5 7v10" strokeDasharray="1.6 2.2" />
        <path d="M7 11h4M7 13.5h3" />
      </>
    ),
  },
  {
    href: "/places",
    label: tabs.places,
    icon: (
      <>
        <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
        <circle cx="12" cy="10" r="2.4" />
      </>
    ),
  },
  {
    href: "/calendar",
    label: tabs.calendar,
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="1.5" />
        <path d="M4 10h16M8 3v4M16 3v4" />
        <path d="M8 14h2M12 14h2M8 17h2" />
      </>
    ),
  },
  {
    href: "/bus",
    label: tabs.bus,
    icon: (
      <>
        <rect x="4.5" y="3.5" width="15" height="14" rx="3" />
        <path d="M4.5 10.5h15" />
        <circle cx="8.5" cy="14" r=".6" />
        <circle cx="15.5" cy="14" r=".6" />
        <path d="M7.5 17.5V20M16.5 17.5V20" />
      </>
    ),
  },
];

// Home also lights up on area pages, because you reach them from its map.
// The others also match pages inside them, such as /places/panambur-beach.
function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/" || pathname.startsWith("/areas/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function TabBar() {
  const pathname = usePathname();
  const { city, plans } = useStored();

  return (
    <nav
      aria-label={tabs.label}
      className="fixed bottom-0 left-1/2 z-30 grid w-full max-w-phone -translate-x-1/2 grid-cols-5 border-t-3 border-gold bg-ink px-tab-gap pt-tab-edge pb-[calc(var(--spacing-tab-edge)+env(safe-area-inset-bottom,0px))]"
    >
      {TABS.map(({ href, label, icon }) => {
        const current = isCurrent(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={`relative flex min-h-tab flex-col items-center justify-center gap-0.5 rounded-button text-tab font-bold tracking-button text-paper uppercase focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-gold motion-safe:active:translate-0.5 ${current ? "bg-rust" : ""}`}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className={`size-tab-icon fill-none stroke-current stroke-[1.9] [stroke-linecap:round] [stroke-linejoin:round] ${current ? "text-paper" : "text-gold"}`}
            >
              {icon}
            </svg>
            {label}
            {href === "/calendar" && (
              <CountBadge
                count={plans[city].length}
                meaning={planText.stops}
                className="top-0.5 right-2.5"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
