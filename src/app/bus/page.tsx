import type { Metadata } from "next";
import { app, tabs } from "@/content/text";

export const metadata: Metadata = {
  title: `${tabs.bus} | ${app.name}`,
};

// Temporary page, so the tab has somewhere to go. The real screen comes later.
export default function BusPage() {
  return <h1 className="font-poster text-title uppercase">{tabs.bus}</h1>;
}
