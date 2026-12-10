// src/app/game/layout.tsx
// The game page is a client component and can't export metadata itself.
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Play SkribbleX – Create or Join a Drawing Game Room",
  description:
    "Start a free SkribbleX drawing & guessing game: pick a name, create a room and share the code with your friends — or join an existing room. No account needed.",
  path: "/game/",
});

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return children;
}
