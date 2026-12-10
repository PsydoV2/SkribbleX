// src/components/lobby/PlayerCard.tsx
"use client";
import { LuCrown, LuPencil, LuMic, LuCheck, LuX } from "react-icons/lu";
import { avatarUrl } from "@/lib/discord";
import type { Player } from "@/types/game";
import styles from "@/styles/PlayerCard.module.css";

interface PlayerCardProps {
  player: Player;
  isHost: boolean;
  isLocalUser: boolean;
  isDrawer: boolean;
  isInVoice?: boolean;
  /** 1-based leaderboard position — shown in-game */
  rank?: number;
  /** "lobby" hides the score, "game" shows rank + score */
  variant?: "lobby" | "game";
  onKick?: () => void;
}

export default function PlayerCard({
  player,
  isHost,
  isLocalUser,
  isDrawer,
  isInVoice = false,
  rank,
  variant = "lobby",
  onKick,
}: PlayerCardProps) {
  const avatar = avatarUrl(player.playerID, player.avatar);
  const isGame = variant === "game";

  const classes = [
    styles.card,
    isLocalUser && styles.self,
    isGame && isDrawer && styles.drawer,
    isGame && player.hasGuessed && styles.guessed,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {isGame && rank !== undefined && (
        <span className={`${styles.rank} ${rank === 1 ? styles.rankFirst : ""}`}>{rank}</span>
      )}

      <div className={styles.avatarWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatar} alt="" width={36} height={36} className={styles.avatar} />
        {isInVoice && (
          <span className={styles.voice} title="In voice channel">
            <LuMic />
          </span>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.name}>
          <span className={styles.nameText}>{player.name}</span>
          {isLocalUser && !isGame && <span className={styles.you}>you</span>}
        </span>
        <span className={styles.meta}>
          {isGame ? (
            <>
              <strong>{player.score}</strong> pts
              {isLocalUser && <span className={styles.youInline}> · you</span>}
            </>
          ) : isHost ? (
            "Host"
          ) : (
            "Player"
          )}
        </span>
      </div>

      <div className={styles.badges}>
        {isHost && (
          <span className={`${styles.badge} ${styles.badgeHost}`} title="Host">
            <LuCrown />
          </span>
        )}
        {isGame && isDrawer && (
          <span className={`${styles.badge} ${styles.badgeDrawer}`} title="Drawing">
            <LuPencil />
          </span>
        )}
        {isGame && player.hasGuessed && (
          <span className={`${styles.badge} ${styles.badgeGuessed}`} title="Guessed it">
            <LuCheck />
          </span>
        )}
        {onKick && (
          <button
            className={styles.kickBtn}
            onClick={onKick}
            title={`Kick ${player.name}`}
            aria-label={`Kick ${player.name}`}
          >
            <LuX />
          </button>
        )}
      </div>
    </div>
  );
}
