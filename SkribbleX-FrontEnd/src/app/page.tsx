// src/app/page.tsx
import LandingPage from "@/components/landing/LandingPage";
import { en } from "@/components/landing/content";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  languages: { en: "/", de: "/de/", "x-default": "/" },
});

export default function Home() {
  return <LandingPage c={en} description={DEFAULT_DESCRIPTION} />;
}
