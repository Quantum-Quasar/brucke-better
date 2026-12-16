"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { BookOpen, Layers, Search, SlidersHorizontal } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { getDueCards } from "@/lib/srs";
import { LANGUAGES } from "@/data/languages";
import { EXP10_ROOT } from "@/lib/exp-routes";
import { LineMark } from "./e10-kit";

export function useDueCount(): number {
  const srsCards = useAppStore((s) => s.srsCards);
  const hydrated = useAppStore((s) => s.storeHydrated);
  return useMemo(() => (hydrated ? getDueCards(srsCards).length : 0), [srsCards, hydrated]);
}

const NAV = [
  { href: EXP10_ROOT, label: "Learn", icon: BookOpen },
  { href: `${EXP10_ROOT}/review`, label: "Review", icon: Layers },
  { href: `${EXP10_ROOT}/words`, label: "Words", icon: Search },
  { href: `${EXP10_ROOT}/settings`, label: "Settings", icon: SlidersHorizontal },
] as const;

function isCurrent(pathname: string, href: string): boolean {
  return href === EXP10_ROOT ? pathname === EXP10_ROOT : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * exp-ui10, "Linie": the interface reads as a transit system. A paper
 * wayfinding bar, a route-bullet logo, and a bottom dock on small screens.
 */
export function E10Nav() {
  const pathname = usePathname() ?? EXP10_ROOT;
  const due = useDueCount();
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const setActiveLanguage = useAppStore((s) => s.setActiveLanguage);
  const available = LANGUAGES.filter((language) => language.status === "available");

  return (
    <header className="x10-nav">
      <div className="x10-wrap x10-nav-inner">
        <Link href={EXP10_ROOT} className="x10-nav-home" aria-label="Brücke, home">
          <LineMark />
          <span className="x10-nav-word">Brücke</span>
          <span className="x10-nav-tag" aria-hidden="true">
            U10
          </span>
        </Link>
        <nav className="x10-nav-links" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="x10-nav-link"
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
              {item.label === "Review" && due > 0 && (
                <span className="x10-count" aria-label={`${due} due`}>
                  {due}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="x10-nav-end">
          <label className="x10-lang">
            <span className="x10-lang-key" aria-hidden="true">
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

export function E10Dock() {
  const pathname = usePathname() ?? EXP10_ROOT;
  const due = useDueCount();
  return (
    <nav className="x10-dock" aria-label="Main">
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
  { href: "/exp-ui9", label: "Flieder" },
  { href: "/exp-ui8", label: "Teich" },
  { href: "/exp-ui7", label: "Ledger" },
  { href: "/exp-ui5", label: "Trail map" },
  { href: "/atlas", label: "Sound atlas" },
  { href: "/panorama", label: "Grammar map" },
  { href: "/about", label: "About" },
] as const;

export function E10Footer() {
  return (
    <footer className="x10-footer">
      <div className="x10-wrap x10-footer-grid">
        <div className="x10-footer-brand">
          <span className="x10-footer-logo">
            <LineMark size="lg" />
            <span>Brücke</span>
            <span className="x10-footer-tag" aria-hidden="true">
              U10
            </span>
          </span>
          <p>German for English speakers, built on the words the two languages already share.</p>
        </div>
        <nav className="x10-footer-nav" aria-label="This interface">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <nav className="x10-footer-nav" aria-label="More">
          {MORE.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="x10-footer-legal">
          <span>Brücke · Linie 10 · {new Date().getFullYear()}</span>
          <span>Progress stays in this browser. No account, no tracking.</span>
        </p>
      </div>
    </footer>
  );
}
