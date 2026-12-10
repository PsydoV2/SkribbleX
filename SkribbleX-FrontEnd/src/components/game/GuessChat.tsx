// src/components/game/GuessChat.tsx
"use client";
import { useState, useRef, useEffect } from "react";
import { LuSendHorizontal, LuMessageCircle } from "react-icons/lu";
import { getSocket } from "@/socket";
import styles from "@/styles/GuessChat.module.css";

export interface ChatMessage {
  id: string;
  type: "chat" | "correct" | "system";
  sender?: string;
  text: string;
}

interface GuessChatProps {
  roomID: string;
  phase: string;
  isDrawer: boolean;
  hasGuessed: boolean;
  messages: ChatMessage[];
}

export default function GuessChat({
  roomID,
  phase,
  isDrawer,
  hasGuessed,
  messages,
}: GuessChatProps) {
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const socket = getSocket();
  const isPlaying = phase === "playing";
  const canGuess = isPlaying && !isDrawer && !hasGuessed;
  const canChat = !isPlaying;
  const locked = isPlaying && (isDrawer || hasGuessed);

  // Auto-scroll to the newest message
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const submit = () => {
    const text = input.trim();
    if (!text) return;
    setInput("");

    if (canGuess) {
      socket.emit("game:guess", { roomID, guess: text });
      // No local echo — backend broadcasts wrong guesses as room:message
      // and correct guesses trigger game:guess-correct / game:player-guessed
    } else if (canChat) {
      socket.emit("room:message", { roomID, text });
    }
  };

  const placeholder = isDrawer && isPlaying
    ? "You're drawing — no hints!"
    : hasGuessed && isPlaying
      ? "Nice! Wait for the others…"
      : isPlaying
        ? "Type your guess…"
        : "Say something…";

  return (
    <div className={styles.chatWrap}>
      <div className={styles.head}>
        <h3 className={styles.title}>{isPlaying ? "Guesses" : "Chat"}</h3>
      </div>

      <div className={styles.messages} ref={listRef}>
        {messages.length === 0 && (
          <div className={styles.empty}>
            <LuMessageCircle />
            <span>Guesses show up here</span>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={`${styles.msg} ${styles[m.type]}`}>
            {m.sender && <span className={styles.sender}>{m.sender}</span>}
            <span className={styles.text}>{m.text}</span>
          </div>
        ))}
      </div>

      <form
        className={styles.inputRow}
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <input
          className={`field ${styles.input}`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          disabled={locked}
          maxLength={100}
          autoComplete="off"
        />
        <button
          type="submit"
          className={styles.sendBtn}
          disabled={locked || !input.trim()}
          aria-label="Send"
        >
          <LuSendHorizontal />
        </button>
      </form>
    </div>
  );
}
