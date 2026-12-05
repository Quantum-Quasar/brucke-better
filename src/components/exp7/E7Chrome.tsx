"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Layers, Search, SlidersHorizontal } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { getDueCards } from "@/lib/srs";
import { LANGUAGES } from "@/data/languages";
import { EXP7_ROOT } from "@/lib/exp-routes";

/** The mark: an arch over a keystone line, the bridge drawn plain. */
export function LedgerMark() {
  return (
    <svg viewBox="0 0 34 22" aria-hidden="true" focusable="false">
      <path d="M0 22V13C0 5.8 7.6 0 17 0s17 5.8 17 13v9h-5v-8.4C29 8.6 23.6 5.2 17 5.2S5 8.6 5 13.6V22H0z" fill="currentColor" />
      <rect x="0" y="16.5" width="34" height="2.5" fill="currentColor" />
    </svg>
  );
}

export function useDueCount(): number {
  const srsCards = useAppStore((s) => s.srsCards);
  const hydrated = useAppStore((s) => s.storeHydrated);
  return useMemo(() => (hydrated ? getDueCards(srsCards).length : 0), [srsCards, hydrated]);
}

const NAV = [
  { href: EXP7_ROOT, label: "Learn", icon: BookOpen },
  { href: `${EXP7_ROOT}/review`, label: "Review", icon: Layers },
  { href: `${EXP7_ROOT}/words`, label: "Words", icon: Search },
  { href: `${EXP7_ROOT}/settings`, label: "Settings", icon: SlidersHorizontal },
] as const;

export function E7Nav() {
  const pathname = usePathname() ?? EXP7_ROOT;
  const due = useDueCount();
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const setActiveLanguage = useAppStore((s) => s.setActiveLanguage);
  const available = LANGUAGES.filter((language) => language.status === "available");

  return (
    <header className="x7-nav">
      <div className="x7-wrap x7-nav-inner">
        <Link href={EXP7_ROOT} className="x7-wordmark" aria-label="Brücke, home">
          <LedgerMark />
          <span>Brücke</span>
        </Link>
        <nav className="x7-nav-links" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="x7-nav-link"
              aria-current={(item.href === EXP7_ROOT ? pathname === EXP7_ROOT : pathname.startsWith(item.href)) ? "page" : undefined}
            >
              {item.label}
              {item.label === "Review" && due > 0 && (
                <span className="x7-count" aria-label={`${due} due`}>
                  {due}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <select
          id="x7-lang"
          className="x7-lang"
          aria-label="Course language"
          title="Course language"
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
      </div>
    </header>
  );
}

export function E7Dock() {
  const pathname = usePathname() ?? EXP7_ROOT;
  const due = useDueCount();
  return (
    <nav className="x7-dock" aria-label="Main">
      {NAV.map((item) => {
        const Icon = item.icon;
        return (
          <Link key={item.href} href={item.href} aria-current={(item.href === EXP7_ROOT ? pathname === EXP7_ROOT : pathname.startsWith(item.href)) ? "page" : undefined}>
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

export function E7Footer() {
  return (
    <footer className="x7-footer">
      <div className="x7-wrap">
        <div className="x7-footer-brand">
          <span className="x7-wordmark">
            <LedgerMark />
            <span>Brücke</span>
          </span>
          <p>German for English speakers, built on the words the two languages already share. Your progress stays in this browser.</p>
        </div>
        <nav className="x7-footer-nav" aria-label="More">
          <Link href="/">Classic interface</Link>
          <Link href="/exp-ui">Colour chapters</Link>
          <Link href="/exp-ui5">Trail map</Link>
          <Link href="/taste">Taste</Link>
          <Link href="/design">Atelier</Link>
          <Link href={`${EXP7_ROOT}/words`}>Words</Link>
          <Link href={`${EXP7_ROOT}/review`}>Review</Link>
          <Link href={`${EXP7_ROOT}/settings`}>Settings</Link>
          <Link href="/atlas">Sound atlas</Link>
          <Link href="/panorama">Grammar map</Link>
          <Link href="/about">About</Link>
        </nav>
        <div className="x7-footer-legal">
          <span>Brücke · {new Date().getFullYear()}</span>
          <span>Offline-first. No account. No tracking.</span>
        </div>
      </div>
    </footer>
  );
}
