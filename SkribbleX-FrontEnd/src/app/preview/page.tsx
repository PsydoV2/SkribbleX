"use client";
// TEMPORARY visual preview harness — delete before commit
import { useEffect, useState } from "react";
import { MotionGlobalConfig } from "framer-motion";
MotionGlobalConfig.instantAnimations = true; MotionGlobalConfig.skipAnimations = true;
import LoadingScreen from "@/components/LoadingScreen";
import UsernameInput from "@/components/UsernameInput";
import SelectMenu from "@/components/SelectMenu";
import LobbyView from "@/components/lobby/LobbyView";
import GameView from "@/components/game/GameView";
import GameEndScreen from "@/components/game/GameEndScreen";
import RoundEndOverlay from "@/components/game/RoundEndOverlay";
import ConnectionStatus from "@/components/ConnectionStatus";
import { useToast } from "@/hooks/ToastContext";
import type { PublicRoom } from "@/types/game";

const players = [
  { playerID: "1", socketId: "s1", name: "Sebastian", avatar: null, score: 320, hasGuessed: false },
  { playerID: "2", socketId: "s2", name: "Mia", avatar: null, score: 450, hasGuessed: true },
  { playerID: "3", socketId: "s3", name: "Player_42", avatar: null, score: 180, hasGuessed: false },
  { playerID: "4", socketId: "s4", name: "Jonas", avatar: null, score: 90, hasGuessed: false },
];
const room: PublicRoom = {
  roomID: "K7XQ2P", players, hostId: "s1", drawerId: "s3", round: 2, maxRounds: 3,
  phase: "playing", wordLength: 6, currentHint: "e_e_ant", timeLeftMs: 42000,
  language: "en", categories: ["Animals", "Food", "Objects"],
  availableCategories: ["Animals", "Food", "Objects", "Sports", "Nature", "Jobs", "Places", "Movies"],
};
const user = { id: "1", username: "Sebastian", discriminator: "0", avatar: null };

export default function Preview() {
  const [v, setV] = useState("");
  const { showToast } = useToast();
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("v") ?? "loading";
    setV(q);
    if (q === "toast") { showToast("error", "Discord login failed (authorize: denied)", 99); showToast("success", "Copied!", 99); }
  }, [showToast]);
  const noop = () => {};
  const anoop = async () => {};
  switch (v) {
    case "loading": return <LoadingScreen title="Connecting to Discord" subtitle="Verifying your account — this only takes a moment." />;
    case "username": return <UsernameInput onConfirm={noop} />;
    case "select": case "toast": return <><ConnectionStatus isConnected={false} /><SelectMenu user={user} createRoom={anoop} joinRoom={anoop} onChangeName={noop} /></>;
    case "lobby": return <LobbyView room={{ ...room, phase: "lobby" }} localUser={user} socketId="s1" onUpdateSettings={noop} onStartGame={noop} onLeave={noop} onKick={noop} voiceParticipantIds={new Set(["2"])} />;
    case "lobbyguest": return <LobbyView room={{ ...room, phase: "lobby", players: players.slice(0,1) }} localUser={user} socketId="s9" onUpdateSettings={noop} onStartGame={noop} onLeave={noop} onKick={noop} />;
    case "game": return <GameView room={room} localUser={user} socketId="s1" drawerWord={null} wordChoices={null} currentHint={"e_e__ant"} onSelectWord={noop} onBackLobby={noop} onLeave={noop} />;
    case "drawer": return <GameView room={room} localUser={user} socketId="s3" drawerWord="elephant" wordChoices={null} currentHint={null} onSelectWord={noop} onBackLobby={noop} onLeave={noop} />;
    case "pick": return <GameView room={{ ...room, phase: "wordSelection", drawerId: "s1" }} localUser={user} socketId="s1" drawerWord={null} wordChoices={["elephant", "pizza", "lighthouse"]} currentHint={null} onSelectWord={noop} onBackLobby={noop} onLeave={noop} />;
    case "pickguest": return <GameView room={{ ...room, phase: "wordSelection" }} localUser={user} socketId="s1" drawerWord={null} wordChoices={null} currentHint={null} onSelectWord={noop} onBackLobby={noop} onLeave={noop} />;
    case "roundend": return <RoundEndOverlay word="elephant" players={players} round={2} maxRounds={3} snapshot={null} />;
    case "end": return <GameEndScreen players={players} localUserId="1" onBackLobby={noop} onLeave={noop} />;
    default: return null;
  }
}
