// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";
import { ToastProvider } from "@/hooks/ToastContext";
import DiscordParamManager from "@/components/DiscordParamManager";
import PwaManager from "@/components/PwaManager";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

// Self-hosted at build time — no runtime request to Google, which the
// Discord Activity CSP would block anyway.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const TITLE = SITE_NAME;

// Defaults for every route; pages override title/description/canonical/OG via
// pageMetadata() from @/lib/site.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s — ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "drawing game",
    "guessing game",
    "multiplayer drawing game",
    "Discord activity",
    "Discord game",
    "skribbl.io alternative",
    "pictionary online",
    "Zeichenspiel",
    "Montagsmaler online",
  ],
  authors: [{ name: "Sebastian Falter", url: "https://github.com/PsydoV2" }],
  creator: "Sebastian Falter",
  category: "games",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
  applicationName: TITLE,
  appleWebApp: {
    capable: true,
    title: TITLE,
    statusBarStyle: "black-translucent",
  },
  // No og:url / canonical here — they'd be inherited by every route. Each page
  // sets its own via pageMetadata().
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${bricolage.variable}`}
    >
      <body>
        <Script
          defer
          src="https://webstats.sfalter.de/script.js"
          data-website-id="0bc60681-ab72-4c18-913a-5697e427fe82"
          strategy="afterInteractive"
        />
        <DiscordParamManager />
        <PwaManager />
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
