"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Layers, Search, SlidersHorizontal } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { LANGUAGES } from "@/data/languages";
import { EXP8_ROOT } from "@/lib/exp-routes";
import { useDueCount } from "@/components/exp7/E7Chrome";
import { Slash, TileMark } from "./e8-kit";

export { useDueCount };

const NAV = [
  { href: EXP8_ROOT, label: "Learn", icon: BookOpen },
  { href: `${EXP8_ROOT}/review`, label: "Review", icon: Layers },
  { href: `${EXP8_ROOT}/words`, label: "Words", icon: Search },
  { href: `${EXP8_ROOT}/settings`, label: "Settings", icon: SlidersHorizontal },
] as const;

function isCurrent(pathname: string, href: string): boolean {
  return href === EXP8_ROOT ? pathname === EXP8_ROOT : pathname.startsWith(href);
}

export function E8Nav() {
  const pathname = usePathname() ?? EXP8_ROOT;
  const due = useDueCount();
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const setActiveLanguage = useAppStore((s) => s.setActiveLanguage);
  const available = LANGUAGES.filter((language) => language.status === "available");

  return (
    <header className="t8-nav">
      <div className="t8-wrap t8-nav-inner">
        <Link href={EXP8_ROOT} className="t8-nav-home" aria-label="Brücke, home">
          <TileMark />
        </Link>
        <nav className="t8-nav-links" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="t8-slash" aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
              <Slash>
                {item.label}
                {item.label === "Review" && due > 0 && (
                  <span className="t8-count" aria-label={`${due} due`}>
                    {due}
                  </span>
                )}
              </Slash>
            </Link>
          ))}
        </nav>
        <label className="t8-lang">
          <span className="t8-lang-key" aria-hidden="true">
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
    </header>
  );
}

export function E8Dock() {
  const pathname = usePathname() ?? EXP8_ROOT;
  const due = useDueCount();
  return (
    <nav className="t8-dock" aria-label="Main">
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
  { href: "/exp-ui7", label: "Ledger" },
  { href: "/exp-ui5", label: "Trail map" },
  { href: "/atlas", label: "Sound atlas" },
  { href: "/panorama", label: "Grammar map" },
  { href: "/about", label: "About" },
] as const;

export function E8Footer() {
  return (
    <footer className="t8-footer">
      <div className="t8-wrap t8-footer-grid">
        <div className="t8-footer-brand">
          <TileMark size="lg" />
          <p>German for English speakers, built on the words the two languages already share.</p>
        </div>
        <nav className="t8-footer-nav" aria-label="This interface">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="t8-slash t8-slash--dark">
              <Slash>{item.label}</Slash>
            </Link>
          ))}
        </nav>
        <nav className="t8-footer-nav" aria-label="More">
          {MORE.map((item) => (
            <Link key={item.href} href={item.href} className="t8-slash t8-slash--dark">
              <Slash>{item.label}</Slash>
            </Link>
          ))}
        </nav>
        <p className="t8-footer-legal">
          <span>Brücke · Teich · {new Date().getFullYear()}</span>
          <span>Progress stays in this browser. No account, no tracking.</span>
        </p>
      </div>
    </footer>
  );
}
