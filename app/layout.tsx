import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : undefined);

export const viewport: Viewport = {
  themeColor: "#da6c81",
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: `${site.name} | ${site.tagline}`,
  description:
    `${site.offer.name} for birthdays, weddings, and little celebrations. Order from ${site.name} in ${site.location}.`,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description:
      `${site.offer.name} for birthdays, weddings, and little celebrations. Made with love in ${site.shortLocation}.`,
    ...(siteUrl
      ? {
          images: [
            {
              url: "/og-image.jpg",
              width: 1200,
              height: 630,
              alt: "A white celebration cake topped with red hearts, gold leaf, and silver pearls from Junaira Bakes",
            },
          ],
        }
      : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
