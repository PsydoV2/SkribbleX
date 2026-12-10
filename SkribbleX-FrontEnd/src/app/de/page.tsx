// src/app/de/page.tsx — German landing page
import LandingPage from "@/components/landing/LandingPage";
import { de } from "@/components/landing/content";
import { pageMetadata } from "@/lib/site";

const DESCRIPTION =
  "Kostenloses Online-Zeichen- und Ratespiel für Freunde. Direkt in Discord als Activity oder im Browser spielen — ohne Account, ohne Download, Open Source.";

export const metadata = pageMetadata({
  title: "SkribbleX – Kostenloses Multiplayer-Zeichen- & Ratespiel",
  description: DESCRIPTION,
  path: "/de/",
  locale: "de_DE",
  languages: { en: "/", de: "/de/", "x-default": "/" },
});

export default function HomeDe() {
  return <LandingPage c={de} description={DESCRIPTION} />;
}
