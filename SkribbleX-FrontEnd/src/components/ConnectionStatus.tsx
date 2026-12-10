// src/components/ConnectionStatus.tsx
"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuWifiOff } from "react-icons/lu";
import styles from "@/styles/StatusWrapper.module.css";

interface StatusProps {
  isConnected: boolean;
}

/**
 * Stays invisible while everything is fine. Only when the socket has been
 * down for a moment does a small banner slide in at the top — no flash
 * during the normal initial connect.
 */
export default function ConnectionStatus({ isConnected }: StatusProps) {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (isConnected) return;
    const id = setTimeout(() => setShowBanner(true), 1500);
    return () => {
      clearTimeout(id);
      setShowBanner(false);
    };
  }, [isConnected]);

  return (
    <AnimatePresence>
      {showBanner && !isConnected && (
        <motion.div
          className={styles.banner}
          role="status"
          initial={{ opacity: 0, y: -16, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: -16, x: "-50%" }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <LuWifiOff className={styles.icon} />
          <span>Connecting to server</span>
          <span className="spinner" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
