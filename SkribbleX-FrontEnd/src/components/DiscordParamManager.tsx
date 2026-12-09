"use client";
import { useEffect } from "react";
import { isInDiscordActivity } from "@/lib/discord";

export default function DiscordParamManager() {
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
    if (
      isInDiscordActivity() &&
      (window.location.pathname === "/" ||
        window.location.pathname === "/index.html")
    ) {
      window.location.replace("/game/" + window.location.search);
    }
  }, []);

  return null;
}
