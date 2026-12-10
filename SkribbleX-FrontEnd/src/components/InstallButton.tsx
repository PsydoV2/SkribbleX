"use client";
import { useSyncExternalStore } from "react";
import { LuDownload } from "react-icons/lu";
import { canInstall, promptInstall, subscribeInstallPrompt } from "@/lib/pwa";

interface InstallButtonProps {
  className?: string;
  label?: string;
}

/** "Install app" — only rendered when the browser offers installation. */
export default function InstallButton({ className = "btn btnGhost btnSm", label = "Install app" }: InstallButtonProps) {
  const available = useSyncExternalStore(subscribeInstallPrompt, canInstall, () => false);
  if (!available) return null;

  return (
    <button type="button" className={className} onClick={() => promptInstall()}>
      <LuDownload /> {label}
    </button>
  );
}
