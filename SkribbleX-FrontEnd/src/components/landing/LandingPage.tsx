// src/components/landing/LandingPage.tsx
// Marketing landing page, rendered once per language (/ and /de/).
import Link from "next/link";
import { LuArrowRight, LuGithub, LuGlobe } from "react-icons/lu";
import styles from "@/styles/Landing.module.css";
import BragVideo from "@/components/BragVideo";
import Brand from "@/components/ui/Brand";
import InstallButton from "@/components/InstallButton";
import JsonLd from "@/components/JsonLd";
import { GITHUB_URL, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import type { LandingContent } from "./content";

const TRAILER_UPLOAD_DATE = "2026-09-29";

function buildJsonLd(c: LandingContent, description: string) {
  const pageUrl = `${SITE_URL}${c.path}`;
  const author = { "@id": `${SITE_URL}/#author` };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: ["en", "de"],
        publisher: author,
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#author`,
        name: "Sebastian Falter",
        url: "https://github.com/PsydoV2",
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${SITE_NAME} – ${c.h1Kicker}`,
        description,
        inLanguage: c.lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#game` },
        primaryImageOfPage: `${SITE_URL}${OG_IMAGE.url}`,
      },
      {
        "@type": ["VideoGame", "WebApplication"],
        "@id": `${SITE_URL}/#game`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description,
        image: `${SITE_URL}${OG_IMAGE.url}`,
        screenshot: `${SITE_URL}/brag.jpg`,
        applicationCategory: "GameApplication",
        applicationSubCategory: "Party game",
        genre: ["Party game", "Drawing game", "Guessing game"],
        operatingSystem: "Any (web browser), Discord",
        gamePlatform: ["Web browser", "Discord Activity"],
        playMode: "MultiPlayer",
        numberOfPlayers: { "@type": "QuantitativeValue", minValue: 2 },
        inLanguage: ["en", "de"],
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", availability: "https://schema.org/InStock" },
        license: "https://opensource.org/licenses/MIT",
        sameAs: [GITHUB_URL],
        author,
        trailer: { "@id": `${SITE_URL}/#trailer` },
      },
      {
        "@type": "VideoObject",
        "@id": `${SITE_URL}/#trailer`,
        name: c.trailerName,
        description: c.trailerDescription,
        thumbnailUrl: `${SITE_URL}/brag.jpg`,
        contentUrl: `${SITE_URL}/brag.mp4`,
        uploadDate: TRAILER_UPLOAD_DATE,
      },
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#howto`,
        name: c.howTitle,
        inLanguage: c.lang,
        step: c.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.text,
          url: `${pageUrl}#how-to-play`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: c.lang,
        mainEntity: c.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export default function LandingPage({ c, description }: { c: LandingContent; description: string }) {
  return (
    <main className={styles.main} lang={c.lang}>
      <JsonLd data={buildJsonLd(c, description)} />

      {/* ── Nav ──────────────────────────────────────────────────── */}
      <nav className={styles.nav}>
        <Link href={c.path} aria-label={`${SITE_NAME} home`}>
          <Brand size="sm" />
        </Link>
        <div className={styles.navLinks}>
          <InstallButton className={`btn btnGhost btnSm ${styles.navInstall}`} label={c.installLabel} />
          <Link href={c.switchLang.href} hrefLang={c.switchLang.hrefLang} className="btn btnGhost btnSm">
            <LuGlobe /> {c.switchLang.label}
          </Link>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={`btn btnGhost btnSm ${styles.navGithub}`}>
            <LuGithub /> GitHub
          </a>
          <Link href="/game/" className="btn btnPrimary btnSm">
            {c.playNow}
          </Link>
        </div>
      </nav>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className="chip">
            <span className={styles.liveDot} /> {c.chip}
          </span>

          <h1 className={styles.headline}>
            <span className={styles.headlineKicker}>{c.h1Kicker}</span>
            {c.h1Line1}
            <br />
            <span className={styles.headlineAccent}>{c.h1Accent}</span>
          </h1>

          <p className={styles.sub}>{c.sub}</p>

          <div className={styles.actions}>
            <Link href="/game/" className="btn btnPrimary btnLg">
              {c.playNow} <LuArrowRight />
            </Link>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btnSecondary btnLg">
              <LuGithub /> {c.viewSource}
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
        <p className="eyebrow">{c.trailerEyebrow}</p>
        <BragVideo />
      </section>

      {/* ── How to play ──────────────────────────────────────────── */}
      <section className={styles.section} id="how-to-play" aria-labelledby="how-title">
        <p className="eyebrow">{c.howEyebrow}</p>
        <h2 id="how-title" className={styles.sectionTitle}>{c.howTitle}</h2>
        <ol className={styles.steps}>
          {c.steps.map((s, i) => (
            <li key={s.title} className={`panel ${styles.step}`}>
              <span className={styles.stepNum} aria-hidden>{i + 1}</span>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardText}>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Features ─────────────────────────────────────────────── */}
      <section className={styles.section} id="features" aria-labelledby="features-title">
        <p className="eyebrow">{c.featuresEyebrow}</p>
        <h2 id="features-title" className={styles.sectionTitle}>{c.featuresTitle}</h2>
        <ul className={styles.features}>
          {c.features.map((f) => (
            <li key={f.title} className={styles.feature}>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardText}>{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Alternative ──────────────────────────────────────────── */}
      <section className={styles.section} id="alternative" aria-labelledby="alt-title">
        <p className="eyebrow">{c.altEyebrow}</p>
        <h2 id="alt-title" className={styles.sectionTitle}>{c.altTitle}</h2>
        <div className={styles.prose}>
          {c.altText.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className={styles.section} id="faq" aria-labelledby="faq-title">
        <p className="eyebrow">{c.faqEyebrow}</p>
        <h2 id="faq-title" className={styles.sectionTitle}>{c.faqTitle}</h2>
        <div className={styles.faq}>
          {c.faq.map((f) => (
            <details key={f.q} className={styles.faqItem}>
              <summary className={styles.faqQ}>
                <h3>{f.q}</h3>
              </summary>
              <p className={styles.faqA}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────── */}
      <section className={`panel ${styles.banner}`}>
        <div>
          <h2 className={styles.bannerTitle}>{c.bannerTitle}</h2>
          <p className={styles.bannerSub}>{c.bannerSub}</p>
        </div>
        <div className={styles.bannerActions}>
          <InstallButton className="btn btnSecondary btnLg" label={c.installLabel} />
          <Link href="/game/" className="btn btnPrimary btnLg">
            {c.openGame} <LuArrowRight />
          </Link>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <span>{c.footerTagline}</span>
        <div className={styles.footerLinks}>
          <Link href="/tos/">{c.terms}</Link>
          <Link href="/privacy/">{c.privacy}</Link>
          <Link href={c.switchLang.href} hrefLang={c.switchLang.hrefLang}>
            {c.switchLang.label}
          </Link>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </main>
  );
}
