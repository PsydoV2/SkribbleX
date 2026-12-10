// src/app/page.tsx
import Link from "next/link";
import { LuArrowRight, LuGithub } from "react-icons/lu";
import styles from "./page.module.css";
import BragVideo from "@/components/BragVideo";
import Brand from "@/components/ui/Brand";
import InstallButton from "@/components/InstallButton";

const GITHUB = "https://github.com/PsydoV2/SkribbleX";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* ── Nav ──────────────────────────────────────────────────── */}
      <nav className={styles.nav}>
        <Brand size="sm" />
        <div className={styles.navLinks}>
          <InstallButton className={`btn btnGhost btnSm ${styles.navInstall}`} />
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn btnGhost btnSm">
            <LuGithub /> GitHub
          </a>
          <Link href="/game" className="btn btnPrimary btnSm">
            Play now
          </Link>
        </div>
      </nav>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className="chip">
            <span className={styles.liveDot} /> Native Discord Activity
          </span>

          <h1 className={styles.headline}>
            Draw. Guess.
            <br />
            <span className={styles.headlineAccent}>Win.</span>
          </h1>

          <p className={styles.sub}>
            A fast, free multiplayer drawing &amp; guessing game. Start a round with
            your friends right inside Discord — or play in the browser.
          </p>

          <div className={styles.actions}>
            <Link href="/game" className="btn btnPrimary btnLg">
              Play now <LuArrowRight />
            </Link>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn btnSecondary btnLg">
              <LuGithub /> View source
            </a>
          </div>
        </div>

        {/* Decorative mockup of the game */}
        <div className={styles.mockup} aria-hidden>
          <div className={styles.mockTop}>
            <span className={styles.mockRound}>2/3</span>
            <span className={styles.mockHint}>
              <i>C</i>
              <i />
              <i />
            </span>
            <span className={styles.mockTimer}>42</span>
          </div>
          <div className={styles.mockBoard}>
            <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
              <g fill="none" stroke="#18181b" strokeLinecap="round" strokeLinejoin="round">
                <path d="M80 120 Q90 80 100 70 Q110 60 120 65 Q130 60 140 70 Q150 80 160 120 Z" strokeWidth="3" />
                <path d="M100 70 Q95 50 88 45 Q85 55 90 65" strokeWidth="2.5" />
                <path d="M140 70 Q145 50 152 45 Q155 55 150 65" strokeWidth="2.5" />
                <path d="M115 95 Q120 100 125 95" strokeWidth="2" />
                <path d="M100 92 L85 88 M100 95 L83 95 M100 98 L85 102" strokeWidth="1.8" />
                <path d="M140 92 L155 88 M140 95 L157 95 M140 98 L155 102" strokeWidth="1.8" />
              </g>
              <circle cx="110" cy="85" r="3.2" fill="#18181b" />
              <circle cx="130" cy="85" r="3.2" fill="#18181b" />
            </svg>
          </div>
          <div className={styles.mockChat}>
            <span className={styles.mockMsg}>
              <b>Mia</b> dog?
            </span>
            <span className={`${styles.mockMsg} ${styles.mockCorrect}`}>Player_42 guessed it!</span>
          </div>
        </div>
      </section>

      {/* ── Trailer ──────────────────────────────────────────────── */}
      <section className={styles.trailer}>
        <p className="eyebrow">See it in action</p>
        <BragVideo />
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────── */}
      <section className={`panel ${styles.banner}`}>
        <div>
          <h2 className={styles.bannerTitle}>Ready to play?</h2>
          <p className={styles.bannerSub}>No account, no download — just open a room.</p>
        </div>
        <div className={styles.bannerActions}>
          <InstallButton className="btn btnSecondary btnLg" />
          <Link href="/game" className="btn btnPrimary btnLg">
            Open the game <LuArrowRight />
          </Link>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <span>SkribbleX — free &amp; open source</span>
        <div className={styles.footerLinks}>
          <Link href="/tos">Terms of Service</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </main>
  );
}
