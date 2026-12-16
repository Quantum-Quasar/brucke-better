"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { BookOpen, Layers, Search, SlidersHorizontal } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { getDueCards } from "@/lib/srs";
import { LANGUAGES } from "@/data/languages";
import { EXP11_ROOT } from "@/lib/exp-routes";
import { PressMark, RegMark } from "./e11-kit";

export function useDueCount(): number {
  const srsCards = useAppStore((s) => s.srsCards);
  const hydrated = useAppStore((s) => s.storeHydrated);
  return useMemo(() => (hydrated ? getDueCards(srsCards).length : 0), [srsCards, hydrated]);
}

const NAV = [
  { href: EXP11_ROOT, label: "Learn", index: "01", icon: BookOpen },
  { href: `${EXP11_ROOT}/review`, label: "Review", index: "02", icon: Layers },
  { href: `${EXP11_ROOT}/words`, label: "Words", index: "03", icon: Search },
  { href: `${EXP11_ROOT}/settings`, label: "Settings", index: "04", icon: SlidersHorizontal },
] as const;

function isCurrent(pathname: string, href: string): boolean {
  return href === EXP11_ROOT ? pathname === EXP11_ROOT : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * exp-ui11, "Satz": the masthead of a small print shop. A double rule, a
 * registration-mark logo, edition slug, and numbered nav tabs.
 */
export function E11Nav() {
  const pathname = usePathname() ?? EXP11_ROOT;
  const due = useDueCount();
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const setActiveLanguage = useAppStore((s) => s.setActiveLanguage);
  const available = LANGUAGES.filter((language) => language.status === "available");

  return (
    <header className="x11-nav">
      <div className="x11-edition" aria-hidden="true">
        <div className="x11-wrap x11-edition-in">
          <span>Satz &amp; Druck · Ausgabe 11</span>
          <span className="x11-edition-mid">Deutsch durch Englisch</span>
          <span>Offline · ohne Konto</span>
        </div>
      </div>
      <div className="x11-wrap x11-nav-inner">
        <Link href={EXP11_ROOT} className="x11-brand" aria-label="Brücke, home">
          <PressMark />
          <span className="x11-brand-name">Brücke</span>
          <span className="x11-brand-tag">Satz</span>
        </Link>
        <nav className="x11-nav-links" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="x11-nav-link"
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
            >
              <span className="x11-nav-index" aria-hidden="true">
                {item.index}
              </span>
              <span>{item.label}</span>
              {item.label === "Review" && due > 0 && (
                <span className="x11-count" aria-label={`${due} due`}>
                  {due}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="x11-nav-end">
          <label className="x11-lang">
            <span className="x11-lang-key" aria-hidden="true">
              Sprachen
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
      <RegMark className="x11-nav-reg" />
    </header>
  );
}

export function E11Dock() {
  const pathname = usePathname() ?? EXP11_ROOT;
  const due = useDueCount();
  return (
    <nav className="x11-dock" aria-label="Main">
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
  { href: "/exp-ui10", label: "Linie" },
  { href: "/exp-ui9", label: "Flieder" },
  { href: "/exp-ui8", label: "Teich" },
  { href: "/exp-ui7", label: "Ledger" },
  { href: "/atlas", label: "Sound atlas" },
  { href: "/panorama", label: "Grammar map" },
  { href: "/", label: "Classic interface" },
] as const;

export function E11Footer() {
  return (
    <footer className="x11-footer">
      <div className="x11-wrap x11-footer-grid">
        <div className="x11-footer-brand">
          <span className="x11-footer-logo">
            <PressMark size="lg" />
            <span>Brücke</span>
            <span className="x11-footer-tag">Satz</span>
          </span>
          <p>German for English speakers, built on the words the two languages already share.</p>
          <p className="x11-footer-colophon">
            Set in Newsreader, Geist and Geist Mono on uncoated paper. <span aria-hidden="true">№</span> 11.
          </p>
        </div>
        <nav className="x11-footer-nav" aria-label="This interface">
          <p className="x11-footer-head">Impressum</p>
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <nav className="x11-footer-nav" aria-label="More">
          <p className="x11-footer-head">Andere Ausgaben</p>
          {MORE.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="x11-footer-legal">
          <span>Brücke · Satz · {new Date().getFullYear()}</span>
          <span>Progress stays in this browser. No account, no tracking.</span>
        </p>
      </div>
    </footer>
  );
}
