// src/components/UsernameInput.tsx
"use client";
import { useState, useId, useMemo } from "react";
import { motion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import { guestAvatarUrl } from "@/lib/discord";
import Brand from "@/components/ui/Brand";
import styles from "@/styles/UsernameInput.module.css";

interface UsernameInputProps {
  /** Called when the user confirms their chosen name. Receives the trimmed name. */
  onConfirm: (name: string) => void;
}

/** Shown in browser mode (non-Discord Activity) so guests can pick a display name. */
export default function UsernameInput({ onConfirm }: UsernameInputProps) {
  const [name, setName] = useState("");
  const inputId = useId();

  const trimmed = name.trim();
  const valid = trimmed.length >= 2 && trimmed.length <= 24;

  // The avatar is generated from the name, so the preview follows the input
  const previewAvatar = useMemo(() => guestAvatarUrl(trimmed || "preview"), [trimmed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    onConfirm(trimmed);
  };

  return (
    <div className="screen">
      <Brand size="lg" />

      <motion.form
        className={`panel ${styles.card}`}
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.head}>
          <div className={styles.avatar}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={previewAvatar} alt="" width={84} height={84} />
          </div>
          <div>
            <h1 className={styles.title}>Who&apos;s drawing?</h1>
            <p className={styles.sub}>Pick a name — your avatar is generated from it.</p>
          </div>
        </div>

        <div className={styles.fieldWrap}>
          <label htmlFor={inputId} className="eyebrow">
            Display name
          </label>
          <div className={styles.inputRow}>
            <input
              id={inputId}
              className="field"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. CoolPainter99"
              maxLength={24}
              autoFocus
              autoComplete="off"
              spellCheck={false}
            />
            <span className={styles.counter}>{trimmed.length}/24</span>
          </div>
        </div>

        <button className="btn btnPrimary btnLg btnBlock" type="submit" disabled={!valid}>
          Continue <LuArrowRight />
        </button>
      </motion.form>
    </div>
  );
}
