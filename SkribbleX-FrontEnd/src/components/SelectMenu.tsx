// src/components/SelectMenu.tsx
"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import OtpInput from "react-otp-input";
import { LuPlus, LuDoorOpen, LuArrowRight, LuArrowLeft, LuPencil } from "react-icons/lu";
import { avatarUrl } from "@/lib/discord";
import Brand from "@/components/ui/Brand";
import type { DiscordUser } from "@/types/game";
import styles from "@/styles/SelectMenu.module.css";

interface SelectMenuProps {
  user?: DiscordUser | null;
  joinRoom: (roomID: string) => Promise<void>;
  createRoom: () => Promise<void>;
  /** Browser guests can go back and pick another name. */
  onChangeName?: () => void;
}

const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
};

export default function SelectMenu({ user, joinRoom, createRoom, onChangeName }: SelectMenuProps) {
  const [view, setView] = useState<"main" | "join">("main");
  const [roomID, setRoomID] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleJoin = async () => {
    if (roomID.length !== 6) {
      setError("Enter a 6-character code");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await joinRoom(roomID.toUpperCase());
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Room not found");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    setLoading(true);
    try {
      await createRoom();
    } finally {
      setLoading(false);
    }
  };

  const back = () => {
    setView("main");
    setRoomID("");
    setError("");
  };

  return (
    <div className="screen">
      <Brand size="lg" />

      <AnimatePresence mode="wait">
        {view === "main" ? (
          <motion.div key="main" className={`panel ${styles.panel}`} {...fade}>
            {user && (
              <div className={styles.userRow}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.userAvatar}
                  src={avatarUrl(user.id, user.avatar)}
                  alt=""
                  width={40}
                  height={40}
                />
                <div className={styles.userText}>
                  <span className="eyebrow">Playing as</span>
                  <span className={styles.userName}>{user.username}</span>
                </div>
                {onChangeName && (
                  <button
                    className="iconBtn"
                    onClick={onChangeName}
                    title="Change name"
                    aria-label="Change name"
                  >
                    <LuPencil />
                  </button>
                )}
              </div>
            )}

            <div className={styles.options}>
              <button
                className={`${styles.option} ${styles.optionPrimary}`}
                onClick={handleCreate}
                disabled={loading}
              >
                <span className={styles.optionIcon}>
                  {loading ? <span className="spinner" /> : <LuPlus />}
                </span>
                <span className={styles.optionText}>
                  <span className={styles.optionTitle}>Create room</span>
                  <span className={styles.optionDesc}>Start a new game and invite friends</span>
                </span>
                <LuArrowRight className={styles.optionArrow} />
              </button>

              <button
                className={styles.option}
                onClick={() => setView("join")}
                disabled={loading}
              >
                <span className={styles.optionIcon}>
                  <LuDoorOpen />
                </span>
                <span className={styles.optionText}>
                  <span className={styles.optionTitle}>Join room</span>
                  <span className={styles.optionDesc}>Got a code? Jump right in</span>
                </span>
                <LuArrowRight className={styles.optionArrow} />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="join" className={`panel ${styles.panel} ${styles.joinPanel}`} {...fade}>
            <div className={styles.joinHead}>
              <button className="iconBtn" onClick={back} disabled={loading} aria-label="Back">
                <LuArrowLeft />
              </button>
              <div>
                <h2 className={styles.joinTitle}>Join a room</h2>
                <p className={styles.joinSub}>Enter the 6-character code from your host.</p>
              </div>
            </div>

            <form
              className={styles.joinForm}
              onSubmit={(e) => {
                e.preventDefault();
                handleJoin();
              }}
            >
              <div className={`${styles.otpWrap} ${error ? styles.otpError : ""}`}>
                <OtpInput
                  value={roomID.toUpperCase()}
                  onChange={(v) => {
                    setRoomID(v);
                    setError("");
                  }}
                  numInputs={6}
                  inputType="text"
                  shouldAutoFocus
                  containerStyle={styles.otpRow}
                  renderInput={(props) => (
                    <input
                      {...props}
                      className={`${styles.otpInput} ${roomID.length === 6 ? styles.otpDone : ""}`}
                      name="otpinput"
                    />
                  )}
                />
              </div>

              <p className={styles.errorMsg} aria-live="polite">
                {error || " "}
              </p>

              <button
                type="submit"
                className="btn btnPrimary btnLg btnBlock"
                disabled={roomID.length !== 6 || loading}
              >
                {loading ? (
                  <>
                    <span className="spinner" /> Joining…
                  </>
                ) : (
                  <>
                    Join room <LuArrowRight />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
