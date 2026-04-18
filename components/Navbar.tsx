"use client";

import { NAV_LINKS } from "@/constants/data";
import { useTheme } from "./ThemeProvider";

/**
 * Top navbar with section links (smooth-scroll via hash anchors)
 * and a light/dark mode toggle in the top-right corner.
 */
export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      style={{
        backgroundColor: "var(--bg-page)",
        borderBottom: "1px solid var(--border-card)",
      }}
      className="sticky top-0 z-50 w-full backdrop-blur-sm transition-colors"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Brand */}
        <a
          href="#hero"
          className="text-lg font-bold tracking-wide"
          style={{ color: "var(--accent)" }}
        >
          Shiwangi Dubey
        </a>

        {/* Section links (hidden on small screens to keep the toggle visible) */}
        <ul className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium transition-colors hover:opacity-80"
                style={{ color: "var(--body)" }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
          className="flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:scale-110"
          style={{
            backgroundColor: "var(--tag-bg)",
            color: "var(--accent)",
            border: "1px solid var(--border-card)",
          }}
        >
          {theme === "light" ? <SunIcon /> : <MoonIcon />}
        </button>
      </nav>
    </header>
  );
}

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={18}
      height={18}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={18}
      height={18}
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
