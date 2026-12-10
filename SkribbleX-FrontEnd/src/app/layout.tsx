// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";
import { ToastProvider } from "@/hooks/ToastContext";
import DiscordParamManager from "@/components/DiscordParamManager";
import PwaManager from "@/components/PwaManager";

// Self-hosted at build time — no runtime request to Google, which the
// Discord Activity CSP would block anyway.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const SITE_URL = "https://skribblex.sfalter.de";
const TITLE = "SkribbleX";
const DESCRIPTION = "A fast, modern multiplayer drawing & guessing game.";
const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "SkribbleX — Draw. Guess. Win.",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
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
  openGraph: {
    type: "website",
    url: "/",
    siteName: TITLE,
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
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
