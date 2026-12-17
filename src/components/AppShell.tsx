import type { ReactNode } from "react";
import { TabBar } from "@/components/TabBar";
import { ToastSpot } from "@/components/Toast";
import { TopBar } from "@/components/TopBar";
import { getPlaces } from "@/data";

// The phone-shaped frame around every screen.
// On a phone it fills the screen. On a laptop it stays phone-sized, in the centre.
export async function AppShell({ children }: { children: ReactNode }) {
  const places = await getPlaces();

  return (
    <div className="relative mx-auto min-h-dvh w-full max-w-phone overflow-x-clip bg-shell pt-[env(safe-area-inset-top,0px)] laptop:shadow-frame">
      {/* Dark strip behind the phone's clock and notch */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[env(safe-area-inset-top,0px)] bg-ink"
      />
      {/* The top bar counts saved places, so it needs to know which city each one is in */}
      <TopBar places={places.map(({ id, city }) => ({ id, city }))} />
      <main className="px-page pt-page-top pb-[calc(var(--spacing-page-bottom)+env(safe-area-inset-bottom,0px))]">
        {children}
      </main>
      <ToastSpot />
      <TabBar />
    </div>
  );
}
