import type { Metadata } from "next";
import { app, headings } from "@/content/text";

// The name in the browser tab, and the preview that apps such as WhatsApp show
// under a shared link. Pictures can be added when the app has a web address.
export function pageInfo(
  name?: string,
  description: string = app.description,
): Metadata {
  return {
    title: name ? `${name} | ${app.name}` : app.name,
    description,
    openGraph: {
      title: name ?? app.name,
      description,
      siteName: app.name,
      type: "website",
    },
  };
}

// For a wrong or old link. It also asks search engines not to list the page.
export function notFoundInfo(): Metadata {
  return { ...pageInfo(headings.notFound.title), robots: { index: false } };
}
