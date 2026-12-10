// src/components/game/GameEndScreen.tsx
"use client";
import { motion } from "framer-motion";
import { LuHouse, LuLogOut, LuTrophy } from "react-icons/lu";
import { avatarUrl } from "@/lib/discord";
import type { Player } from "@/types/game";
import styles from "@/styles/GameEndScreen.module.css";

interface GameEndScreenProps {
  players: Player[];
  localUserId?: string;
  onBackLobby: () => void;
  onLeave: () => void;
}

/** Visual order on the podium: 2nd, 1st, 3rd */
const PODIUM_ORDER = [1, 0, 2];

export default function GameEndScreen({
  players,
  localUserId,
  onBackLobby,
  onLeave,
}: GameEndScreenProps) {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const podium = PODIUM_ORDER.map((i) => sorted[i] ? { player: sorted[i], place: i + 1 } : null).filter(
    (x): x is { player: Player; place: number } => x !== null,
  );
  const rest = sorted.slice(3);
  const winner = sorted[0];

  return (
    <motion.div
      className={`screen ${styles.screen}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className={`panel ${styles.card}`}
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <div className={styles.header}>
          <span className={styles.trophy}>
            <LuTrophy />
          </span>
          <p className="eyebrow">Game over</p>
          <h1 className={styles.title}>
            {winner ? (
              <>
                <span className={styles.winner}>{winner.name}</span> wins!
              </>
            ) : (
              "Game over"
            )}
          </h1>
        </div>

        <div className={styles.podium}>
          {podium.map(({ player, place }) => (
            <motion.div
              key={player.playerID}
              className={`${styles.step} ${styles[`place${place}`]}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + (3 - place) * 0.12, type: "spring", stiffness: 220, damping: 20 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={styles.avatar}
                src={avatarUrl(player.playerID, player.avatar)}
                alt=""
                width={56}
                height={56}
              />
              <span className={styles.stepName}>
                {player.name}
                {player.playerID === localUserId && <span className={styles.you}>you</span>}
              </span>
              <span className={styles.stepScore}>{player.score} pts</span>
              <div className={styles.block}>
                <span>{place}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {rest.length > 0 && (
          <ol className={styles.rest} start={4}>
            {rest.map((p, i) => (
              <li key={p.playerID} className={styles.restRow}>
                <span className={styles.restRank}>{i + 4}</span>
                <span className={styles.restName}>
                  {p.name}
                  {p.playerID === localUserId && <span className={styles.you}>you</span>}
                </span>
                <span className={styles.restScore}>{p.score}</span>
              </li>
            ))}
          </ol>
        )}

        <div className={styles.actions}>
          <button className="btn btnPrimary btnLg" onClick={onBackLobby}>
            <LuHouse /> Back to lobby
          </button>
          <button className="btn btnSecondary btnLg" onClick={onLeave}>
            <LuLogOut /> Leave
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
