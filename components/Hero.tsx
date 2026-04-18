import { ArrowDown, Sparkles } from "lucide-react";
import { HERO } from "@/constants/data";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

/**
 * Hero — diagonal cut background plus:
 *  - greeting with Sparkles icon
 *  - name, tagline, availability badge
 *  - icon buttons (GitHub, LinkedIn)
 *  - Japanese kanji watermark
 *  - floating cherry-blossom petals
 *  - bouncing scroll-down arrow
 */

// Petal positions & timing are static (not random) so SSR and CSR markup match.
const PETALS = [
  { left: "8%",  delay: "0s",   duration: "14s" },
  { left: "22%", delay: "3s",   duration: "18s" },
  { left: "38%", delay: "6s",   duration: "16s" },
  { left: "55%", delay: "1.5s", duration: "20s" },
  { left: "72%", delay: "4.5s", duration: "15s" },
  { left: "88%", delay: "7.5s", duration: "17s" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden"
      style={{
        backgroundColor: "var(--hero-bottom)",
        minHeight: "620px",
      }}
    >
      {/* Soft curved divider — replaces the harsh diagonal.
          Two stacked SVG paths create a layered "wave ribbon" feel,
          inspired by Japanese Mount Fuji / seigaiha silhouettes. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Back curve — a softer, lighter wash for depth */}
        <path
          d="M0,0 L1100,0 C920,180 760,330 560,480 C380,600 200,650 0,680 Z"
          fill="var(--hero-top)"
          opacity="0.35"
        />
        {/* Front curve — main shape */}
        <path
          d="M0,0 L980,0 C820,160 640,300 460,440 C300,560 150,630 0,660 Z"
          fill="var(--hero-top)"
        />
      </svg>

      {/* Kanji watermark — 夢 ("dream") */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute select-none font-bold leading-none"
        style={{
          right: "-2rem",
          bottom: "-3rem",
          fontSize: "22rem",
          color: "var(--accent)",
          opacity: 0.06,
        }}
      >
        夢
      </span>

      {/* Floating petals */}
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
          aria-hidden="true"
        >
          🌸
        </span>
      ))}

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-24 md:flex-row md:justify-between md:py-32">
        {/* Avatar */}
        <div
          className="relative flex h-40 w-40 items-center justify-center rounded-full text-6xl font-bold shadow-lg md:h-52 md:w-52 md:text-7xl"
          style={{
            backgroundColor: "var(--bg-card)",
            color: "var(--accent)",
            border: "3px solid var(--border-card)",
          }}
          aria-label={`${HERO.name} avatar`}
        >
          {HERO.avatarInitial}
          {/* Little accent dot on the avatar ring */}
          <span
            className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full shadow-md"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <Sparkles size={14} color="#fff" />
          </span>
        </div>

        {/* Right side content */}
        <div className="flex flex-col items-center gap-4 text-center md:items-end md:text-right">
          {/* Greeting */}
          <div
            className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            <Sparkles size={16} />
            <span>Hello, I&apos;m</span>
          </div>

          <h1 style={{ color: "var(--heading)" }}>{HERO.name}</h1>

          <p className="text-lg" style={{ color: "var(--body)" }}>
            {HERO.title}
          </p>

          <p
            className="max-w-md text-sm italic"
            style={{ color: "var(--body)", opacity: 0.85 }}
          >
            Crafting web experiences with a Japanese soul — clean,
            thoughtful, and made to last.
          </p>

          {/* Availability badge */}
          <div
            className="mt-2 flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border-card)",
              color: "var(--body)",
            }}
          >
            <span className="pulse-dot" />
            Available for opportunities
          </div>

          {/* Buttons */}
          <div className="mt-4 flex flex-wrap justify-center gap-3 md:justify-end">
            <a
              href={HERO.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <GithubIcon size={18} />
              GitHub
            </a>
            <a
              href={HERO.socials[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <LinkedinIcon size={18} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Scroll-down arrow */}
      <a
        href="#education"
        aria-label="Scroll to next section"
        className="scroll-arrow absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full p-2 transition-opacity hover:opacity-80"
        style={{ color: "var(--accent)" }}
      >
        <ArrowDown size={24} />
      </a>
    </section>
  );
}
