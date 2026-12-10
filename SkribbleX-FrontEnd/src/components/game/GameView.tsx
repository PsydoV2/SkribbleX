// src/components/game/GameView.tsx
"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuTimer, LuLogOut, LuPencil } from "react-icons/lu";
import { getSocket } from "@/socket";
import { useDrawSocket } from "@/hooks/useDrawSocket";
import CanvasBoard, { type CanvasBoardHandle, type DrawTool } from "./CanvasBoard";
import Toolbar, { SIZES } from "./Toolbar";
import GuessChat, { type ChatMessage } from "./GuessChat";
import RoundEndOverlay from "./RoundEndOverlay";
import GameEndScreen from "./GameEndScreen";
import WordSelectionOverlay from "./WordSelectionOverlay";
import PlayerCard from "@/components/lobby/PlayerCard";
import type { PublicRoom, DiscordUser } from "@/types/game";
import {
  playCorrectGuess,
  playOwnCorrectGuess,
  playRoundStart,
  playRoundEnd,
  playTimerTick,
} from "@/lib/sounds";
import styles from "@/styles/GameView.module.css";
import shell from "@/styles/Shell.module.css";

interface GameViewProps {
  room: PublicRoom;
  localUser: DiscordUser;
  socketId: string;
  drawerWord: string | null;
  wordChoices: string[] | null;
  currentHint: string | null;
  onSelectWord: (word: string) => void;
  onBackLobby: () => void;
  onLeave: () => void;
  voiceParticipantIds?: Set<string>;
}

export default function GameView({
  room,
  localUser,
  socketId,
  drawerWord,
  wordChoices,
  currentHint,
  onSelectWord,
  onBackLobby,
  onLeave,
  voiceParticipantIds = new Set(),
}: GameViewProps) {
  const canvasRef = useRef<CanvasBoardHandle>(null);
  const socket = getSocket();

  const isDrawer = room.drawerId === socketId;
  const localPlayer = room.players.find((p) => p.socketId === socketId);

  const [color, setColor] = useState("#000000");
  const [brushSize, setBrushSize] = useState(SIZES[1]);
  const [tool, setTool] = useState<DrawTool>("brush");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [revealWord, setRevealWord] = useState<string | null>(null);
  const [roundSnapshot, setRoundSnapshot] = useState<string | null>(null);
  const [gameEnded, setGameEnded] = useState(false);
  const [endPlayers, setEndPlayers] = useState(room.players);

  // Timer
  const [timeLeft, setTimeLeft] = useState(room.timeLeftMs ?? 0);
  // Full round length for the progress bar: the largest remaining time
  // seen this round (later room updates only carry what is left).
  const [roundTotal, setRoundTotal] = useState(room.timeLeftMs ?? 0);
  useEffect(() => setRoundTotal(0), [room.round]);
  useEffect(() => {
    if (room.phase !== "playing") return;
    playRoundStart();
    setTimeLeft(room.timeLeftMs ?? 0);
    setRoundTotal((t) => Math.max(t, room.timeLeftMs ?? 0));
    const id = setInterval(() => {
      setTimeLeft((t) => {
        const next = Math.max(0, t - 1000);
        if (next > 0 && next <= 10_000) playTimerTick();
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [room.phase, room.timeLeftMs]);
  const timeSec = Math.ceil(timeLeft / 1000);

  // Hint for guessers: prefer the server-sent hint (with revealed letters),
  // fall back to plain blanks based on word length. Rendered as letter tiles.
  const hintChars: string | null =
    currentHint ?? (room.wordLength ? "_".repeat(room.wordLength) : null);
  const hintWords = (hintChars ?? "").split(" ").filter(Boolean).map((w) => w.split(""));
  const letterCount = hintWords.reduce((n, w) => n + w.length, 0);

  const addMessage = useCallback((m: Omit<ChatMessage, "id">) => {
    setMessages((prev) => [...prev, { ...m, id: crypto.randomUUID() }]);
  }, []);

  // Socket listeners
  useEffect(() => {
    const onCorrectGuess = () => {
      playOwnCorrectGuess();
      addMessage({ type: "correct", text: "You guessed it! 🎉" });
    };
    const onGuessWarm = () => {
      addMessage({ type: "system", text: "🔥 So close! Try again…" });
    };
    const onPlayerGuessed = (d: { name: string }) => {
      playCorrectGuess();
      addMessage({ type: "system", text: `${d.name} got it!` });
    };
    const onRoundEnded = (d: { word: string }) => {
      playRoundEnd();
      setRoundSnapshot(canvasRef.current?.snapshot() ?? null);
      setRevealWord(d.word);
      canvasRef.current?.clear();
    };
    const onGameEnded = (d: { players: PublicRoom["players"] }) => {
      setEndPlayers(d.players);
      setGameEnded(true);
    };
    const onChatMsg = (d: {
      name?: string;
      playerID?: string;
      text: string;
      type?: string;
    }) => addMessage({ type: "chat", sender: d.name, text: d.text });

    socket.on("game:guess-correct", onCorrectGuess);
    socket.on("game:player-guessed", onPlayerGuessed);
    socket.on("game:guess-warm", onGuessWarm);
    socket.on("game:round-ended", onRoundEnded);
    socket.on("game:ended", onGameEnded);
    socket.on("room:message", onChatMsg);
    return () => {
      socket.off("game:guess-correct", onCorrectGuess);
      socket.off("game:player-guessed", onPlayerGuessed);
      socket.off("game:guess-warm", onGuessWarm);
      socket.off("game:round-ended", onRoundEnded);
      socket.off("game:ended", onGameEnded);
      socket.off("room:message", onChatMsg);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-dismiss round-end overlay
  useEffect(() => {
    if (!revealWord) return;
    const id = setTimeout(() => {
      setRevealWord(null);
      setRoundSnapshot(null);
    }, 4000);
    return () => clearTimeout(id);
  }, [revealWord]);

  // Draw socket — backend format: { strokes: StrokePoint[] }
  const { sendStroke, sendClear, sendFill, sendUndo } = useDrawSocket({
    roomID: room.roomID,
    isDrawer,
    onStroke: (payload) => canvasRef.current?.applyStrokes(payload),
    onClear: () => canvasRef.current?.clear(),
    onFill: ({ x, y, color: c }) => canvasRef.current?.applyFill(x, y, c),
    onCanvasSync: ({ strokes }) => canvasRef.current?.replayAll(strokes),
  });

  // Ctrl+Z → Undo (only for drawer)
  useEffect(() => {
    if (!isDrawer || room.phase !== "playing") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        sendUndo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isDrawer, room.phase, sendUndo]);

  const handleClear = () => {
    canvasRef.current?.clear();
    sendClear();
  };


  const sorted = [...room.players].sort((a, b) => b.score - a.score);

  if (gameEnded) {
    return (
      <GameEndScreen
        players={endPlayers}
        localUserId={localUser.id}
        onBackLobby={onBackLobby}
        onLeave={onLeave}
      />
    );
  }

  const isPlaying = room.phase === "playing";
  const progress = isPlaying && roundTotal > 0 ? timeLeft / roundTotal : 0;
  const urgent = isPlaying && timeSec <= 10;
  const drawer = room.players.find((p) => p.socketId === room.drawerId);

  return (
    <div className={shell.page}>
      <div className={`${shell.shell} ${styles.grid}`}>
        {/* ── Top bar ──────────────────────────────────────────── */}
        <header className={`panel ${shell.topbar}`}>
          <div className={shell.topLeft}>
            <span className={styles.round}>
              <span className={styles.roundLabel}>Round</span>
              <span className={styles.roundValue}>
                {room.round}
                <span>/{room.maxRounds}</span>
              </span>
            </span>
            <span className={styles.categories} title={room.categories.join(", ")}>
              {room.categories.join(" · ")}
            </span>
          </div>

          <div className={shell.topCenter}>
            {room.phase === "wordSelection" ? (
              <span className={styles.status}>
                <span className="spinner" />
                {isDrawer
                  ? "Pick a word to draw"
                  : `${drawer?.name ?? "The drawer"} is picking a word`}
              </span>
            ) : isDrawer && drawerWord ? (
              <span className={styles.drawWord}>
                <span className={styles.drawWordLabel}>Draw</span>
                <strong>{drawerWord}</strong>
              </span>
            ) : hintChars ? (
              <span className={styles.hint} aria-label={`Word with ${letterCount} letters`}>
                {hintWords.map((word, wi) => (
                  <span key={wi} className={styles.hintWord}>
                    {word.map((c, ci) => (
                      <span
                        key={ci}
                        className={`${styles.hintTile} ${c !== "_" ? styles.hintTileRevealed : ""}`}
                      >
                        {c !== "_" ? c : ""}
                      </span>
                    ))}
                  </span>
                ))}
                <sup className={styles.hintCount}>{letterCount}</sup>
              </span>
            ) : null}
          </div>

          <div className={shell.topRight}>
            {isPlaying && (
              <span className={`${styles.timer} ${urgent ? styles.timerWarn : ""}`}>
                <LuTimer />
                <span>{timeSec}</span>
              </span>
            )}
            <button
              className="iconBtn"
              onClick={onLeave}
              title="Leave game"
              aria-label="Leave game"
            >
              <LuLogOut />
            </button>
          </div>

          {/* Round timer progress */}
          <span
            className={`${styles.progress} ${urgent ? styles.progressWarn : ""}`}
            style={{ transform: `scaleX(${progress})` }}
            aria-hidden
          />
        </header>

        {/* ── Left: players ────────────────────────────────────── */}
        <aside className={`panel ${shell.column} ${styles.players}`}>
          <div className={shell.columnHead}>
            <h3 className={shell.columnTitle}>
              Players <span className={shell.count}>{room.players.length}</span>
            </h3>
          </div>
          <div className={`${shell.columnBody} ${styles.playerList}`}>
            {sorted.map((p, i) => (
              <motion.div key={p.playerID} layout transition={{ duration: 0.3 }}>
                <PlayerCard
                  player={p}
                  variant="game"
                  rank={i + 1}
                  isHost={room.hostId === p.socketId}
                  isLocalUser={p.playerID === localUser.id}
                  isDrawer={room.drawerId === p.socketId}
                  isInVoice={voiceParticipantIds.has(p.playerID)}
                />
              </motion.div>
            ))}
          </div>
        </aside>

        {/* ── Center: canvas + toolbar ─────────────────────────── */}
        <main className={`panel ${styles.stage}`}>
          <div className={styles.boardArea}>
            <div className={styles.board}>
              <CanvasBoard
                ref={canvasRef}
                isDrawer={isDrawer && isPlaying}
                color={color}
                brushSize={brushSize}
                tool={tool}
                onStroke={sendStroke}
                onClear={sendClear}
                onFill={sendFill}
              />
            </div>
          </div>
          {isDrawer && isPlaying ? (
            <Toolbar
              color={color}
              brushSize={brushSize}
              tool={tool}
              onColor={(c) => { setColor(c); setTool("brush"); }}
              onSize={(s) => { setBrushSize(s); setTool("brush"); }}
              onTool={setTool}
              onUndo={sendUndo}
              onClear={handleClear}
            />
          ) : (
            <div className={styles.stageFooter}>
              {isPlaying && drawer ? (
                <>
                  <LuPencil /> <strong>{drawer.name}</strong> is drawing
                </>
              ) : (
                " "
              )}
            </div>
          )}
        </main>

        {/* ── Right: guess chat ─────────────────────────────────── */}
        <aside className={`panel ${shell.column} ${styles.chat}`}>
          <GuessChat
            roomID={room.roomID}
            phase={room.phase}
            isDrawer={isDrawer}
            hasGuessed={localPlayer?.hasGuessed ?? false}
            messages={messages}
          />
        </aside>
      </div>

      {/* ── Overlays ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {room.phase === "wordSelection" && isDrawer && wordChoices && (
          <WordSelectionOverlay
            key="wordSelection"
            words={wordChoices}
            onSelect={onSelectWord}
          />
        )}
        {revealWord && (
          <RoundEndOverlay
            key="roundEnd"
            word={revealWord}
            players={room.players}
            round={room.round}
            maxRounds={room.maxRounds}
            snapshot={roundSnapshot}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
