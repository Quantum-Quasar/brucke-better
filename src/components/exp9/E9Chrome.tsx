"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Layers, Search, SlidersHorizontal } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { LANGUAGES } from "@/data/languages";
import { setT9Theme, useT9Theme } from "./theme";
import { EXP9_ROOT } from "@/lib/exp-routes";
import { useDueCount } from "@/components/exp7/E7Chrome";
import { Slash, TileMark } from "./e9-kit";

export { useDueCount };

const NAV = [
  { href: EXP9_ROOT, label: "Learn", icon: BookOpen },
  { href: `${EXP9_ROOT}/review`, label: "Review", icon: Layers },
  { href: `${EXP9_ROOT}/words`, label: "Words", icon: Search },
  { href: `${EXP9_ROOT}/settings`, label: "Settings", icon: SlidersHorizontal },
] as const;

function isCurrent(pathname: string, href: string): boolean {
  return href === EXP9_ROOT ? pathname === EXP9_ROOT : pathname.startsWith(href);
}

function ThemeToggle() {
  const theme = useT9Theme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      className="t9-theme-btn"
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setT9Theme(dark ? "light" : "dark")}
    >
      <svg className="t9-theme-moon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a6.5 6.5 0 1 0 8.1 8.1Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <svg className="t9-theme-sun" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 1.8v2.1M10 16.1v2.1M1.8 10h2.1M16.1 10h2.1M4.2 4.2l1.5 1.5M14.3 14.3l1.5 1.5M4.2 15.8l1.5-1.5M14.3 5.7l1.5-1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </button>
  );
}

export function E9Nav() {
  const pathname = usePathname() ?? EXP9_ROOT;
  const due = useDueCount();
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const setActiveLanguage = useAppStore((s) => s.setActiveLanguage);
  const available = LANGUAGES.filter((language) => language.status === "available");

  return (
    <header className="t9-nav">
      <div className="t9-wrap t9-nav-inner">
        <Link href={EXP9_ROOT} className="t9-nav-home" aria-label="Brücke, home">
          <TileMark />
        </Link>
        <nav className="t9-nav-links" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="t9-slash" aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
              <Slash>
                {item.label}
                {item.label === "Review" && due > 0 && (
                  <span className="t9-count" aria-label={`${due} due`}>
                    {due}
                  </span>
                )}
              </Slash>
            </Link>
          ))}
        </nav>
        <div className="t9-nav-end">
          <ThemeToggle />
          <label className="t9-lang">
          <span className="t9-lang-key" aria-hidden="true">
            A
          </span>
          <select
            aria-label="Course language"
            value={activeLanguageId}
            onChange={(event) => {
              useViewStore.getState().closeSubview();
              setActiveLanguage(event.target.value);
            }}
          >
            {available.map((language) => (
              <option key={language.id} value={language.id}>
                {language.name}
              </option>
            ))}
          </select>
          </label>
        </div>
      </div>
    </header>
  );
}

export function E9Dock() {
  const pathname = usePathname() ?? EXP9_ROOT;
  const due = useDueCount();
  return (
    <nav className="t9-dock" aria-label="Main">
      {NAV.map((item) => {
        const Icon = item.icon;
        return (
          <Link key={item.href} href={item.href} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
            <Icon aria-hidden="true" />
            <span>
              {item.label}
              {item.label === "Review" && due > 0 ? ` · ${due}` : ""}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

const MORE = [
  { href: "/", label: "Classic interface" },
  { href: "/exp-ui8", label: "Teich" },
  { href: "/exp-ui7", label: "Ledger" },
  { href: "/exp-ui5", label: "Trail map" },
  { href: "/atlas", label: "Sound atlas" },
  { href: "/panorama", label: "Grammar map" },
  { href: "/about", label: "About" },
] as const;

export function E9Footer() {
  return (
    <footer className="t9-footer">
      <div className="t9-wrap t9-footer-grid">
        <div className="t9-footer-brand">
          <TileMark size="lg" />
          <p>German for English speakers, built on the words the two languages already share.</p>
        </div>
        <nav className="t9-footer-nav" aria-label="This interface">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="t9-slash t9-slash--dark">
              <Slash>{item.label}</Slash>
            </Link>
          ))}
        </nav>
        <nav className="t9-footer-nav" aria-label="More">
          {MORE.map((item) => (
            <Link key={item.href} href={item.href} className="t9-slash t9-slash--dark">
              <Slash>{item.label}</Slash>
            </Link>
          ))}
        </nav>
        <p className="t9-footer-legal">
          <span>Brücke · Flieder · {new Date().getFullYear()}</span>
          <span>Progress stays in this browser. No account, no tracking.</span>
        </p>
      </div>
    </footer>
  );
}
