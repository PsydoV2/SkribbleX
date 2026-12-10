// src/components/landing/content.ts
// Landing page copy per language. Facts here (round length, rounds, categories)
// mirror the backend — keep them in sync when game rules change.

export interface FaqItem {
  q: string;
  a: string;
}

export interface LandingContent {
  lang: "en" | "de";
  path: string;
  chip: string;
  h1Kicker: string;
  h1Line1: string;
  h1Accent: string;
  sub: string;
  playNow: string;
  viewSource: string;
  trailerEyebrow: string;
  trailerName: string;
  trailerDescription: string;
  howEyebrow: string;
  howTitle: string;
  steps: { title: string; text: string }[];
  featuresEyebrow: string;
  featuresTitle: string;
  features: { title: string; text: string }[];
  altEyebrow: string;
  altTitle: string;
  altText: string[];
  faqEyebrow: string;
  faqTitle: string;
  faq: FaqItem[];
  bannerTitle: string;
  bannerSub: string;
  openGame: string;
  installLabel: string;
  footerTagline: string;
  terms: string;
  privacy: string;
  switchLang: { label: string; href: string; hrefLang: string };
}

export const en: LandingContent = {
  lang: "en",
  path: "/",
  chip: "Native Discord Activity",
  h1Kicker: "Free multiplayer drawing & guessing game",
  h1Line1: "Draw. Guess.",
  h1Accent: "Win.",
  sub: "A fast, free multiplayer drawing & guessing game. Start a round with your friends right inside Discord — or play in the browser.",
  playNow: "Play now",
  viewSource: "View source",
  trailerEyebrow: "See it in action",
  trailerName: "SkribbleX gameplay trailer",
  trailerDescription: "A short look at SkribbleX: draw a word, let your friends guess it in real time, and climb the scoreboard.",
  howEyebrow: "How to play",
  howTitle: "How to play SkribbleX",
  steps: [
    {
      title: "Open a room",
      text: "Launch SkribbleX as an Activity in a Discord voice channel, or open the game in your browser, pick a name and create a room.",
    },
    {
      title: "Invite your friends",
      text: "In Discord everyone in the call can join with one click. In the browser, share the 6-character room code. You need at least 2 players.",
    },
    {
      title: "Draw your word",
      text: "When it's your turn, pick one of 3 words and draw it on the canvas within 80 seconds. Letters are revealed as hints over time.",
    },
    {
      title: "Guess and score",
      text: "Everyone else types guesses into the chat. The faster you guess correctly, the more points you get. Highest score after the last round wins.",
    },
  ],
  featuresEyebrow: "Features",
  featuresTitle: "Everything you need for a quick game night",
  features: [
    { title: "Built for Discord", text: "Runs as a native Discord Activity inside voice channels — no bot, no extra tab." },
    { title: "Works in any browser", text: "Desktop or phone, no account and no download. Install it as an app if you like." },
    { title: "English & German", text: "About 460 words per language in 8 categories: animals, food & drinks, sports, jobs, nature, objects, fantasy and vehicles." },
    { title: "Your rules", text: "The host picks the language, categories and 2 to 10 rounds." },
    { title: "Free & open source", text: "MIT-licensed on GitHub. No ads, no paywall." },
    { title: "Privacy-friendly", text: "No sign-up and no cookies. Game data lives only in memory and is gone when the session ends." },
  ],
  altEyebrow: "Alternative",
  altTitle: "A skribbl.io alternative for Discord",
  altText: [
    "If you know skribbl.io or Pictionary, you already know how SkribbleX works: one person draws, everyone else guesses.",
    "SkribbleX is built to run natively inside Discord voice channels, so your group can start a round without leaving the call or sharing links. It is free, open source and also plays in any browser.",
  ],
  faqEyebrow: "FAQ",
  faqTitle: "Frequently asked questions",
  faq: [
    { q: "Is SkribbleX free?", a: "Yes. SkribbleX is completely free, has no ads and is open source under the MIT license." },
    { q: "Do I need an account or a download?", a: "No. In the browser you just pick a name. Inside Discord your Discord profile is used automatically. You can optionally install SkribbleX as an app (PWA)." },
    { q: "How do I play SkribbleX in Discord?", a: "Join a voice channel, open the Activities menu (the rocket icon) and start SkribbleX. Everyone in the call can join the same game." },
    { q: "How many players do I need?", a: "At least 2 players. There is no fixed upper limit, but it is most fun with about 3 to 10 friends." },
    { q: "How long does a game take?", a: "In each round one player draws for up to 80 seconds while the others guess. The host chooses between 2 and 10 rounds, so a game takes roughly 3 to 15 minutes."},
    { q: "Which languages are supported?", a: "The word lists are available in English and German, each with 8 categories." },
    { q: "Can I play on my phone?", a: "Yes. SkribbleX works in mobile browsers and in the Discord mobile app." },
  ],
  bannerTitle: "Ready to play?",
  bannerSub: "No account, no download — just open a room.",
  openGame: "Open the game",
  installLabel: "Install app",
  footerTagline: "SkribbleX — free & open source",
  terms: "Terms of Service",
  privacy: "Privacy Policy",
  switchLang: { label: "Deutsch", href: "/de/", hrefLang: "de" },
};

export const de: LandingContent = {
  lang: "de",
  path: "/de/",
  chip: "Native Discord-Activity",
  h1Kicker: "Kostenloses Multiplayer-Zeichen- & Ratespiel",
  h1Line1: "Zeichnen. Raten.",
  h1Accent: "Gewinnen.",
  sub: "Ein schnelles, kostenloses Multiplayer-Zeichen- und Ratespiel. Starte eine Runde mit deinen Freunden direkt in Discord — oder spiel im Browser.",
  playNow: "Jetzt spielen",
  viewSource: "Quellcode ansehen",
  trailerEyebrow: "So sieht's aus",
  trailerName: "SkribbleX Gameplay-Trailer",
  trailerDescription: "Ein kurzer Blick auf SkribbleX: Begriff zeichnen, Freunde raten in Echtzeit, und hoch auf die Bestenliste.",
  howEyebrow: "Anleitung",
  howTitle: "So spielst du SkribbleX",
  steps: [
    {
      title: "Raum öffnen",
      text: "Starte SkribbleX als Activity in einem Discord-Sprachkanal oder öffne das Spiel im Browser, wähle einen Namen und erstelle einen Raum.",
    },
    {
      title: "Freunde einladen",
      text: "In Discord tritt jeder im Call mit einem Klick bei. Im Browser teilst du den 6-stelligen Raumcode. Ihr braucht mindestens 2 Spieler.",
    },
    {
      title: "Begriff zeichnen",
      text: "Wenn du dran bist, wählst du einen von 3 Begriffen und zeichnest ihn innerhalb von 80 Sekunden. Nach und nach werden Buchstaben als Hinweis aufgedeckt.",
    },
    {
      title: "Raten und punkten",
      text: "Alle anderen tippen ihre Tipps in den Chat. Je schneller du richtig rätst, desto mehr Punkte. Wer nach der letzten Runde vorne liegt, gewinnt.",
    },
  ],
  featuresEyebrow: "Features",
  featuresTitle: "Alles für einen schnellen Spieleabend",
  features: [
    { title: "Gemacht für Discord", text: "Läuft als native Discord-Activity im Sprachkanal — kein Bot, kein extra Tab." },
    { title: "Läuft in jedem Browser", text: "Am PC oder Handy, ohne Account und ohne Download. Auf Wunsch als App installierbar." },
    { title: "Deutsch & Englisch", text: "Rund 460 Begriffe pro Sprache in 8 Kategorien: Tiere, Essen & Trinken, Sport, Berufe, Natur, Objekte, Fantasy und Fahrzeuge." },
    { title: "Deine Regeln", text: "Der Host wählt Sprache, Kategorien und 2 bis 10 Runden." },
    { title: "Kostenlos & Open Source", text: "MIT-lizenziert auf GitHub. Keine Werbung, keine Bezahlschranke." },
    { title: "Datensparsam", text: "Keine Registrierung, keine Cookies. Spieldaten liegen nur im Arbeitsspeicher und sind nach der Session weg." },
  ],
  altEyebrow: "Alternative",
  altTitle: "Eine skribbl.io-Alternative für Discord",
  altText: [
    "Wer skribbl.io oder Montagsmaler kennt, weiß sofort, wie SkribbleX funktioniert: Eine Person zeichnet, alle anderen raten.",
    "SkribbleX läuft nativ in Discord-Sprachkanälen — deine Gruppe startet eine Runde, ohne den Call zu verlassen oder Links zu verschicken. Kostenlos, Open Source und auch in jedem Browser spielbar.",
  ],
  faqEyebrow: "FAQ",
  faqTitle: "Häufige Fragen",
  faq: [
    { q: "Ist SkribbleX kostenlos?", a: "Ja. SkribbleX ist komplett kostenlos, werbefrei und Open Source unter der MIT-Lizenz." },
    { q: "Brauche ich einen Account oder Download?", a: "Nein. Im Browser wählst du einfach einen Namen. In Discord wird automatisch dein Discord-Profil verwendet. Optional kannst du SkribbleX als App (PWA) installieren." },
    { q: "Wie spiele ich SkribbleX in Discord?", a: "Tritt einem Sprachkanal bei, öffne das Activities-Menü (Raketen-Symbol) und starte SkribbleX. Alle im Call können demselben Spiel beitreten." },
    { q: "Wie viele Spieler braucht man?", a: "Mindestens 2. Eine feste Obergrenze gibt es nicht, am meisten Spaß macht es mit etwa 3 bis 10 Leuten." },
    { q: "Wie lange dauert ein Spiel?", a: "In jeder Runde zeichnet eine Person bis zu 80 Sekunden, die anderen raten. Der Host wählt 2 bis 10 Runden — ein Spiel dauert also etwa 3 bis 15 Minuten."},
    { q: "Welche Sprachen gibt es?", a: "Die Begriffe gibt es auf Deutsch und Englisch, jeweils mit 8 Kategorien." },
    { q: "Kann ich am Handy spielen?", a: "Ja. SkribbleX läuft im mobilen Browser und in der Discord-App fürs Handy." },
  ],
  bannerTitle: "Bereit für eine Runde?",
  bannerSub: "Kein Account, kein Download — einfach Raum öffnen.",
  openGame: "Spiel öffnen",
  installLabel: "App installieren",
  footerTagline: "SkribbleX — kostenlos & Open Source",
  terms: "Nutzungsbedingungen",
  privacy: "Datenschutz",
  switchLang: { label: "English", href: "/", hrefLang: "en" },
};
