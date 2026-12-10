// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";
import { ToastProvider } from "@/hooks/ToastContext";
import DiscordParamManager from "@/components/DiscordParamManager";

// Self-hosted at build time — no runtime request to Google, which the
// Discord Activity CSP would block anyway.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "SkribbleX",
  description: "A fast, modern multiplayer drawing & guessing game.",
  icons: {
    icon: "/SkribbleX.png",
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
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
