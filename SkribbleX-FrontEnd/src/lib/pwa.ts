// src/lib/pwa.ts
// Service-worker registration + a tiny store for the browser's install prompt.
import { isInDiscordActivity } from "@/lib/discord";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
let started = false;

/** Inside Discord or an already-installed window there is nothing to install. */
function pwaAllowed(): boolean {
  return !isInDiscordActivity() && window.self === window.top;
}

/** Call once on app start (client only). */
export function initPwa() {
  if (started || typeof window === "undefined" || !pwaAllowed()) return;
  started = true;

  // Capture the prompt early — it can fire before any button is mounted
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    emit();
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    emit();
  });

  if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .catch((err) => console.warn("[pwa] service worker registration failed", err));
  }
}

export function subscribeInstallPrompt(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export const canInstall = () => deferredPrompt !== null;

/** Shows the native install dialog. Resolves true if the user accepted. */
export async function promptInstall(): Promise<boolean> {
  const prompt = deferredPrompt;
  if (!prompt) return false;
  deferredPrompt = null; // a prompt can only be used once
  emit();
  await prompt.prompt();
  const { outcome } = await prompt.userChoice;
  return outcome === "accepted";
}
