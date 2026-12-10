// src/components/game/WordSelectionOverlay.tsx
"use client";
import { motion } from "framer-motion";
import { LuPencil } from "react-icons/lu";
import modal from "@/styles/Modal.module.css";
import styles from "@/styles/WordSelectionOverlay.module.css";

interface WordSelectionOverlayProps {
  words: string[];
  onSelect: (word: string) => void;
}

export default function WordSelectionOverlay({
  words,
  onSelect,
}: WordSelectionOverlayProps) {
  return (
    <motion.div
      className={modal.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className={modal.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="word-select-title"
        initial={{ scale: 0.94, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        <span className={styles.icon}>
          <LuPencil />
        </span>
        <div className={modal.header}>
          <h2 id="word-select-title" className={modal.title}>
            Your turn to draw
          </h2>
          <p className={modal.sub}>Pick a word — others will try to guess it.</p>
        </div>

        <div className={styles.wordList}>
          {words.map((word, i) => (
            <motion.button
              key={word}
              className={styles.wordBtn}
              onClick={() => onSelect(word)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.06 }}
              autoFocus={i === 0}
            >
              <span className={styles.word}>{word}</span>
              <span className={styles.len}>{word.replace(/\s/g, "").length} letters</span>
            </motion.button>
          ))}
        </div>

        <p className={styles.hint}>A random word is picked if you wait too long.</p>
      </motion.div>
    </motion.div>
  );
}
