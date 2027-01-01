"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { getDueCards } from "@/lib/srs";
import { LANGUAGES, getLanguageDefinition } from "@/data/languages";
import { COURSE_COUNTS, getWordCount } from "@/data/word-counts";
import { prefetchLesson } from "@/lib/content-client";
import { EXP12_ROOT } from "@/lib/exp-routes";
import { ArrowRight, RingMark } from "./e12-kit";
import { useMainAction } from "./e12-course";
import { useActionBar } from "./e12-motion";

export function useDueCount(): number {
  const srsCards = useAppStore((s) => s.srsCards);
  const hydrated = useAppStore((s) => s.storeHydrated);
  return hydrated ? getDueCards(srsCards).length : 0;
}

const NAV = [
  { href: EXP12_ROOT, label: "Learn" },
  { href: `${EXP12_ROOT}/review`, label: "Review" },
  { href: `${EXP12_ROOT}/words`, label: "Words" },
  { href: `${EXP12_ROOT}/settings`, label: "Settings" },
] as const;

const MORE = [
  { href: "/exp-ui11", label: "Satz (11)" },
  { href: "/exp-ui10", label: "Linie (10)" },
  { href: "/exp-ui9", label: "Flieder (9)" },
  { href: "/exp-ui8", label: "Teich (8)" },
  { href: "/exp-ui7", label: "Ledger (7)" },
  { href: "/", label: "Classic interface" },
] as const;

const BRUCKE = [
  { href: "/atlas", label: "Sound atlas" },
  { href: "/panorama", label: "Grammar map" },
  { href: "/about", label: "About Brücke" },
] as const;

function isCurrent(pathname: string, href: string): boolean {
  return href === EXP12_ROOT ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * exp-ui12 "Oliv": the masthead as the kit's nav-mega. Four one-word links; "Learn" opens a
 * full-width panel with the course grouped by what the learner wants and the next lesson on a
 * picture card. Under 1024 the words go to a full-screen sheet and the bar keeps the main action.
 */
export function E12Nav() {
  const pathname = usePathname() ?? EXP12_ROOT;
  const due = useDueCount();
  const action = useMainAction();
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const setActiveLanguage = useAppStore((s) => s.setActiveLanguage);
  const available = LANGUAGES.filter((language) => language.status === "available");
  const wordCount = getWordCount(activeLanguageId);
  const twin = getLanguageDefinition(activeLanguageId).onboarding.philosophy.demos.find((demo) => demo.gender) ?? null;
  const navRef = useRef<HTMLElement>(null);
  const intent = useRef(0);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // the phone sheet locks the page while it is open
  useEffect(() => {
    document.documentElement.classList.toggle("x12-nav-locked", open);
    return () => document.documentElement.classList.remove("x12-nav-locked");
  }, [open]);

  // a tablet turned wide closes the sheet (the kit's nav())
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const enter = (hasMenu: boolean) => () => {
    window.clearTimeout(intent.current);
    // 150ms of intent: the panel has started to show, and while one is open the next word swaps it at once
    if (hasMenu) intent.current = window.setTimeout(() => navRef.current?.classList.add("m-menu-open"), 150);
    else navRef.current?.classList.remove("m-menu-open");
  };
  const leave = () => {
    window.clearTimeout(intent.current);
    navRef.current?.classList.remove("m-menu-open");
  };
  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape") return;
    setOpen(false);
    (event.currentTarget.querySelector<HTMLElement>(".nav__toggle") ?? event.currentTarget.querySelector<HTMLElement>("a"))?.focus();
  };
  const closeOnLink = (event: React.MouseEvent<HTMLElement>) => {
    if (open && (event.target as HTMLElement).closest("a[href]")) setOpen(false);
  };
  const switchCourse = (id: string) => {
    useViewStore.getState().closeSubview();
    setActiveLanguage(id);
  };

  return (
    <header ref={navRef} className={open ? "nav is-open" : "nav"} onPointerLeave={leave} onKeyDown={onKeyDown} onClickCapture={closeOnLink}>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <div className="wrap nav__bar">
        <Link href={EXP12_ROOT} className="nav__logo" aria-label="Brücke, home">
          <RingMark />
          Brücke
        </Link>
        <nav className="nav__links" aria-label="Main">
          <div className={expanded ? "nav__item is-expanded" : "nav__item"} onPointerEnter={enter(true)}>
            <Link href={EXP12_ROOT} className="nav__link" aria-current={isCurrent(pathname, EXP12_ROOT) ? "page" : undefined}>
              Learn
              <Chevron />
            </Link>
            <button
              type="button"
              className="nav__expand"
              aria-expanded={expanded}
              aria-controls="x12-menu-learn"
              aria-label="Show Learn links"
              onClick={() => setExpanded((value) => !value)}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="nav__menu" id="x12-menu-learn">
              <div className="wrap g12">
                <div className="menu-col span-3">
                  <p className="t-label">Course</p>
                  <Link href="#trail">
                    The trail
                    <span>Thirty topics, in order</span>
                  </Link>
                  <Link href="#lesson">
                    Inside a lesson
                    <span>Words, pattern and practice</span>
                  </Link>
                  <Link href="#twins">
                    Word twins
                    <span>Start from English</span>
                  </Link>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Practice</p>
                  <Link href={`${EXP12_ROOT}/review`}>
                    Review
                    <span>{due ? `${due} words due today` : "Words come back in time"}</span>
                  </Link>
                  <Link href={`${EXP12_ROOT}/words`}>
                    Word list
                    <span>All {wordCount.toLocaleString("en-US")} words</span>
                  </Link>
                  <Link href={`${EXP12_ROOT}/settings`}>
                    Settings
                    <span>Voice, sound and reset</span>
                  </Link>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Courses</p>
                  {available.map((language) => (
                    <button
                      key={language.id}
                      type="button"
                      className="x12-menu-course"
                      aria-current={language.id === activeLanguageId ? "true" : undefined}
                      onClick={() => switchCourse(language.id)}
                    >
                      {language.name}
                      <span>
                        {COURSE_COUNTS[language.id]?.lessons ?? 0} lessons · {language.id.toUpperCase()}
                      </span>
                    </button>
                  ))}
                </div>
                {action.next && (
                  <Link href={action.href} onClick={action.onActivate} className="menu-card span-3 k-10">
                    <p className="t-label muted">Next lesson</p>
                    <b className="x12-menu-card-title">{action.next.title}</b>
                    <span className="x12-menu-card-line">Lesson {String(action.next.id).padStart(2, "0")}</span>
                    <span className="panel">
                      <span className="stage stage--fade-br">
                        <span className="ui ui-panel x12-frag at-corner" aria-hidden="true">
                          <span className="x12-frag-pair">
                            <span lang={activeLanguageId}>{twin?.target ?? "Wasser"}</span>
                            {twin?.gender && <span className="ui-chip ui-chip--plain">{twin.gender}</span>}
                          </span>
                          <span className="x12-frag-en">
                            {twin?.english ?? "water"} · {twin?.rule ?? "direct twin"}
                          </span>
                        </span>
                      </span>
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
          {NAV.slice(1).map((item) => (
            <div key={item.href} className="nav__item" onPointerEnter={enter(false)}>
              <Link href={item.href} className="nav__link" aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
                {item.label}
                {item.label === "Review" && due > 0 && (
                  <span className="x12-nav-count" aria-label={`${due} due`}>
                    {due}
                  </span>
                )}
              </Link>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <Link href={action.href} onClick={action.onActivate} className="btn btn--primary" onPointerEnter={() => action.next && prefetchLesson(activeLanguageId, action.next.id)}>
            {action.label}
          </Link>
        </div>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

/** The phone bar: the one main action, up once the hero's own has scrolled away. A lesson has
 * its own next control, so the bar steps aside while one is open. */
export function E12ActionBar() {
  const barRef = useRef<HTMLElement>(null);
  const action = useMainAction();
  const inLesson = useViewStore((s) => s.subView?.kind === "lesson");
  useActionBar(barRef, [action.href, action.label, inLesson]);
  if (inLesson) return null;
  return (
    <nav className="actionbar" aria-label="Main action" ref={barRef} data-bar="hidden" inert>
      <Link href={action.href} onClick={action.onActivate} className="btn btn--primary">
        {action.label}
      </Link>
    </nav>
  );
}

const THIS = [
  { href: EXP12_ROOT, label: "Learn" },
  { href: `${EXP12_ROOT}/review`, label: "Review" },
  { href: `${EXP12_ROOT}/words`, label: "Words" },
  { href: `${EXP12_ROOT}/settings`, label: "Settings" },
] as const;

/** exp-ui12 "Oliv": the dark footer directory (footer-dark), shared by every page of the interface. */
export function E12FooterLinks() {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const setActiveLanguage = useAppStore((s) => s.setActiveLanguage);
  const available = LANGUAGES.filter((language) => language.status === "available");
  return (
    <div className="closing__links">
      <div className="g12">
        <div className="span-4">
          <p className="footer__mark">
            <RingMark />
            Brücke
          </p>
          <p className="footer__lede">German for English speakers. Free, offline, no account.</p>
        </div>
        <nav className="footer__col span-2" aria-label="This interface">
          <h3>This interface</h3>
          <ul>
            {THIS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer__col span-2" aria-label="More of Brücke">
          <h3>More of Brücke</h3>
          <ul>
            {BRUCKE.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer__col span-2" aria-label="Courses">
          <h3>Courses</h3>
          <ul>
            {available.map((language) => (
              <li key={language.id}>
                <button type="button" className="x12-footer-course" aria-current={language.id === activeLanguageId ? "true" : undefined} onClick={() => setActiveLanguage(language.id)}>
                  {language.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer__col span-2" aria-label="Other interfaces">
          <h3>Other interfaces</h3>
          <ul>
            {MORE.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="footer__legal g12">
        <span className="x12-legal-brand">Brücke · {new Date().getFullYear()}</span>
        <span className="x12-legal-note">Progress stays in this browser.</span>
        <span className="mono x12-legal-id">Interface 12, Oliv · Urbanist and DM Mono</span>
      </div>
    </div>
  );
}

/** The home's last screen: the dealt close-word (the heading, the main action, then the name set wide). */
export function E12Closing() {
  const action = useMainAction();
  return (
    <footer className="footer closing x12-hm2 footer--dark ground-inverse" aria-labelledby="x12-close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head">
            <h2 id="x12-close-h">The first lesson needs no German.</h2>
            <a href={action.href} onClick={action.onActivate} className="btn btn--primary">
              {action.label}
              <ArrowRight />
            </a>
          </div>
          <p className="close__word" aria-hidden="true">
            Brücke
          </p>
        </div>
        <E12FooterLinks />
      </div>
    </footer>
  );
}

/** The inner pages' footer: the same dark directory, without the closing call. */
export function E12Footer() {
  return (
    <footer className="footer footer--dark ground-inverse x12-footer--plain" aria-label="Brücke">
      <div className="wrap">
        <E12FooterLinks />
      </div>
    </footer>
  );
}
