// src/components/game/RoundEndOverlay.tsx
"use client";
import { motion } from "framer-motion";
import type { Player } from "@/types/game";
import modal from "@/styles/Modal.module.css";
import styles from "@/styles/RoundEndOverlay.module.css";

interface RoundEndOverlayProps {
  word: string;
  players: Player[];
  round: number;
  maxRounds: number;
  snapshot?: string | null;
  onContinue?: () => void;
}

/** Matches the auto-dismiss timeout in GameView */
const DISPLAY_MS = 4000;

export default function RoundEndOverlay({
  word,
  players,
  round,
  maxRounds,
  snapshot,
}: RoundEndOverlayProps) {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const isLastRound = round >= maxRounds;

  return (
    <motion.div
      className={modal.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className={`${modal.dialog} ${styles.dialog}`}
        role="dialog"
        aria-modal="true"
        initial={{ scale: 0.94, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        <span className="chip">
          Round {round} of {maxRounds}
        </span>

        {snapshot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={snapshot} alt="The finished drawing" className={styles.snapshot} />
        )}

        <div className={modal.header}>
          <p className="eyebrow">The word was</p>
          <motion.h2
            className={styles.word}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.12, type: "spring", stiffness: 300, damping: 18 }}
          >
            {word}
          </motion.h2>
        </div>

        <ol className={styles.scores}>
          {sorted.map((p, i) => (
            <li key={p.playerID} className={styles.scoreRow}>
              <span className={`${styles.rank} ${i === 0 ? styles.rankFirst : ""}`}>{i + 1}</span>
              <span className={styles.name}>{p.name}</span>
              <span className={styles.pts}>{p.score}</span>
            </li>
          ))}
        </ol>

        <div className={styles.next}>
          <span>{isLastRound ? "Final results coming up" : "Next round starting"}</span>
          <span className={styles.nextBar}>
            <span style={{ animationDuration: `${DISPLAY_MS}ms` }} />
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
