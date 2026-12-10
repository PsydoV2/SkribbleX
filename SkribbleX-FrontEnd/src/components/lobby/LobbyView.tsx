// src/components/lobby/LobbyView.tsx
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuCopy, LuCheck, LuLogOut, LuPlay, LuGlobe, LuRepeat, LuLayers, LuUserPlus } from "react-icons/lu";
import PlayerCard from "./PlayerCard";
import Brand from "@/components/ui/Brand";
import type { PublicRoom, DiscordUser, Language } from "@/types/game";
import shell from "@/styles/Shell.module.css";
import styles from "@/styles/LobbyView.module.css";
import { useToast } from "@/hooks/ToastContext";

interface LobbyViewProps {
  room: PublicRoom;
  localUser: DiscordUser;
  socketId: string;
  onUpdateSettings: (patch: {
    language?: Language;
    categories?: string[];
    maxRounds?: number;
  }) => void;
  onStartGame: () => void;
  onLeave: () => void;
  onKick: (targetSocketId: string) => void;
  voiceParticipantIds?: Set<string>;
}

const LANG_LABELS: Record<Language, string> = {
  de: "Deutsch",
  en: "English",
};

const ROUND_OPTIONS = [2, 3, 5, 8, 10];

export default function LobbyView({
  room,
  localUser,
  socketId,
  onUpdateSettings,
  onStartGame,
  onLeave,
  onKick,
  voiceParticipantIds = new Set(),
}: LobbyViewProps) {
  const isHost = room.hostId === socketId;
  const playerCount = room.players.length;

  const [lang, setLang] = useState<Language>(room.language);
  const [categories, setCategories] = useState<string[]>(room.categories);
  const [maxRounds, setMaxRounds] = useState<number>(room.maxRounds);
  const [copied, setCopied] = useState(false);

  // Sync local state when the host changes settings (non-hosts receive server updates via room prop)
  useEffect(() => { setLang(room.language); }, [room.language]);
  useEffect(() => { setCategories(room.categories); }, [room.categories]);
  useEffect(() => { setMaxRounds(room.maxRounds); }, [room.maxRounds]);

  const canStart = isHost && playerCount >= 2 && categories.length > 0;
  const missingPlayers = Math.max(0, 2 - playerCount);

  const { showToast } = useToast();

  const toggleCategory = (cat: string) => {
    const next = categories.includes(cat)
      ? categories.filter((c) => c !== cat)
      : [...categories, cat];
    if (next.length === 0) return;
    setCategories(next);
    onUpdateSettings({ categories: next });
  };

  const changeLang = (l: Language) => {
    setLang(l);
    setCategories(room.availableCategories);
    onUpdateSettings({ language: l });
  };

  const changeRounds = (n: number) => {
    setMaxRounds(n);
    onUpdateSettings({ maxRounds: n });
  };

  const pillClass = (active: boolean) => (active ? "pill pillActive" : "pill");

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(room.roomID);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      console.error(err);
      showToast("error", "Couldn't copy the room code");
    }
  };

  const startHint = !isHost
    ? "Waiting for the host to start the game"
    : missingPlayers > 0
      ? `Waiting for ${missingPlayers} more player${missingPlayers === 1 ? "" : "s"}`
      : categories.length === 0
        ? "Select at least one category"
        : "Everyone's here — ready when you are";

  return (
    <div className={shell.page}>
      <motion.div
        className={`${shell.shell} ${styles.grid}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* ── Top bar ─────────────────────────────────────────── */}
        <header className={`panel ${shell.topbar}`}>
          <div className={shell.topLeft}>
            <Brand size="sm" collapsible />
          </div>

          <div className={shell.topCenter}>
            <button
              className={styles.code}
              onClick={copyCode}
              title="Copy room code"
            >
              <span className={styles.codeLabel}>Room</span>
              <span className={styles.codeValue}>{room.roomID}</span>
              <span className={`${styles.codeIcon} ${copied ? styles.codeIconDone : ""}`}>
                {copied ? <LuCheck /> : <LuCopy />}
              </span>
            </button>
          </div>

          <div className={shell.topRight}>
            <button className="btn btnDanger btnSm" onClick={onLeave}>
              <LuLogOut /> <span className={styles.hideSm}>Leave</span>
            </button>
          </div>
        </header>

        {/* ── Players ─────────────────────────────────────────── */}
        <section className={`panel ${shell.column} ${styles.players}`}>
          <div className={shell.columnHead}>
            <h3 className={shell.columnTitle}>
              Players <span className={shell.count}>{playerCount}</span>
            </h3>
          </div>
          <div className={`${shell.columnBody} ${styles.playerList}`}>
            <AnimatePresence initial={false}>
              {room.players.map((p) => (
                <motion.div
                  key={p.playerID}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                >
                  <PlayerCard
                    player={p}
                    variant="lobby"
                    isHost={room.hostId === p.socketId}
                    isLocalUser={p.playerID === localUser.id}
                    isDrawer={false}
                    isInVoice={voiceParticipantIds.has(p.playerID)}
                    onKick={
                      isHost && p.playerID !== localUser.id
                        ? () => onKick(p.socketId)
                        : undefined
                    }
                  />
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Empty slot — invites more players */}
            <button className={styles.inviteSlot} onClick={copyCode}>
              <span className={styles.inviteIcon}>
                <LuUserPlus />
              </span>
              <span className={styles.inviteText}>
                <strong>Invite friends</strong>
                <span>Share code {room.roomID}</span>
              </span>
            </button>
          </div>
        </section>

        {/* ── Settings ────────────────────────────────────────── */}
        <section className={`panel ${shell.column} ${styles.settings}`}>
          <div className={shell.columnHead}>
            <h3 className={shell.columnTitle}>Game settings</h3>
            {!isHost && <span className="chip">Host only</span>}
          </div>

          <div className={`${shell.columnBody} ${styles.settingsBody}`}>
            <div className={styles.settingBlock}>
              <div className={styles.settingHead}>
                <LuGlobe />
                <span>Language</span>
              </div>
              <div className={styles.pills}>
                {(["de", "en"] as Language[]).map((l) => (
                  <button
                    key={l}
                    className={pillClass(lang === l)}
                    onClick={() => isHost && changeLang(l)}
                    disabled={!isHost}
                  >
                    <span className={styles.langCode}>{l.toUpperCase()}</span>
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.settingBlock}>
              <div className={styles.settingHead}>
                <LuRepeat />
                <span>Rounds</span>
              </div>
              <div className={styles.segmented}>
                {ROUND_OPTIONS.map((n) => (
                  <button
                    key={n}
                    className={`${styles.segment} ${maxRounds === n ? styles.segmentActive : ""}`}
                    onClick={() => isHost && changeRounds(n)}
                    disabled={!isHost}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.settingBlock}>
              <div className={styles.settingHead}>
                <LuLayers />
                <span>Categories</span>
                <span className={styles.settingMeta}>
                  {categories.length}/{room.availableCategories.length}
                </span>
              </div>
              <div className={styles.pills}>
                {room.availableCategories.map((cat) => {
                  const active = categories.includes(cat);
                  return (
                    <button
                      key={cat}
                      className={pillClass(active)}
                      onClick={() => isHost && toggleCategory(cat)}
                      disabled={!isHost}
                    >
                      {active && <LuCheck />}
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <footer className={styles.footer}>
            <p className={styles.footerHint}>
              {!isHost && <span className="spinner" />}
              {startHint}
            </p>
            {isHost && (
              <button
                className="btn btnPrimary btnLg"
                onClick={onStartGame}
                disabled={!canStart}
              >
                <LuPlay /> Start game
              </button>
            )}
          </footer>
        </section>
      </motion.div>
    </div>
  );
}
