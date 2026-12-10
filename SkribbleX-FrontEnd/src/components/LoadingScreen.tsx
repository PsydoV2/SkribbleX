// src/components/LoadingScreen.tsx
"use client";
import { motion } from "framer-motion";
import Brand from "@/components/ui/Brand";
import styles from "@/styles/LoadingScreen.module.css";

interface LoadingScreenProps {
  title: string;
  subtitle?: string;
}

/** Full-screen, centred loading state (e.g. while the Discord SDK handshakes). */
export default function LoadingScreen({ title, subtitle }: LoadingScreenProps) {
  return (
    <motion.div
      className={`screen ${styles.root}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      role="status"
      aria-live="polite"
    >
      <Brand size="lg" />

      <div className={`panel ${styles.card}`}>
        <svg className={styles.scribble} viewBox="0 0 220 60" fill="none" aria-hidden>
          <path
            d="M8 40c14-22 26-30 36-30 15 0-8 40 10 40 13 0 20-34 36-34 11 0 4 30 18 30 12 0 17-26 31-26 10 0 7 20 19 20 9 0 15-12 26-12 8 0 12 8 28 8"
            pathLength={1}
          />
        </svg>

        <div className={styles.text}>
          <p className={styles.title}>{title}</p>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        <div className={styles.bar} aria-hidden>
          <span />
        </div>
      </div>
    </motion.div>
  );
}
