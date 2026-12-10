"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isInDiscordActivity } from "@/lib/discord";

export default function DiscordParamManager() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);

    // Liste der wichtigen Discord-Parameter
    const keys = ["frame_id", "instance_id", "platform", "language"];

    let found = false;
    keys.forEach((key) => {
      const value = params.get(key);
      if (value) {
        sessionStorage.setItem(`discord_${key}`, value);
        found = true;
      }
    });

    if (found) console.log("[Discord] All params anchored in storage");

    // Inside the Discord Activity the landing page makes no sense —
    // jump straight into the game, keeping the Discord query params.
    // MUST be a client-side navigation: a full reload would set
    // document.referrer to our own URL, and the Discord SDK posts its
    // handshake to document.referrer — Discord would never answer and
    // sdk.ready() would hang.
    if (
      isInDiscordActivity() &&
      (window.location.pathname === "/" ||
        window.location.pathname === "/index.html")
    ) {
      router.replace("/game/" + window.location.search);
    }
  }, [router]);

  return null;
}
