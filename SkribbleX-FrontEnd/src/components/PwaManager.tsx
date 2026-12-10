"use client";
import { useEffect } from "react";
import { initPwa } from "@/lib/pwa";

/** Registers the service worker and listens for the install prompt. */
export default function PwaManager() {
  useEffect(() => {
    initPwa();
  }, []);
  return null;
}
