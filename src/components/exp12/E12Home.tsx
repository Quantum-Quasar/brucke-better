"use client";

/**
 * exp-ui12, "Oliv" (/exp-ui12): the home, planned as screens with the taste skill (2.5).
 *
 * Kind: software. Deal: palette olive-on-bone (a warm stone ground under deep olive ink: the only
 * green-inked interface in the series, and a two-tone chrome that leaves colour to the course's
 * own gender and shift badges); type Urbanist (display 500) + DM Mono; hero `collage`; moment
 * `letters-assemble`; nav-mega, footer-dark, close-word, rhythm space, buttons tonal, mark ring,
 * lit ground sky. `line-carries-colour` was dealt first and dealt again: it needs a section on a
 * new ground and the rhythm is space. Radius soft.
 *
 * Voice: facts only (copy-registers.md 1), "you" for the learner; a number beside every claim;
 * no humour; house words lesson, topic, trail, twin, pattern, review.
 *
 *   1 hero      the product's lesson window on the sky ground; one small card loops a word twin
 *   2 #lesson   app-frame: the trail's lessons beside the open lesson (1 screen)
 *   3 #how      tabs-tour: the four parts of a lesson (1 screen)
 *   4 #twins    the statement, its letters assembling (1 screen, the moment)
 *   5 #trail    the chapters of the course beside the open chapter's lessons (1 screen)
 *   6 closing   close-word over the dark footer (E12Chrome)
 */

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useAppStore } from "@/lib/store";
import { useCurriculum } from "@/data/curriculum-client";
import { getLanguageDefinition } from "@/data/languages";
import { useCourseRecommendation } from "@/lib/use-course-recommendation";
import { useAppNavigation } from "@/lib/app-navigation";
import { prefetchLesson } from "@/lib/content-client";
import { playTargetAudio } from "@/lib/audio";
import { isChunkLoadError } from "@/lib/chunk-errors";
import { EXP12_ROOT } from "@/lib/exp-routes";
import { getWordCount } from "@/data/word-counts";
import type { LessonIndexEntry, TopicCluster } from "@/lib/types";
import { ArrowRight, RingMark, ShiftedWord } from "./e12-kit";
import { lessonMinutes, pad, rangeLabel, scramble, topicLessons, useLessonIndexById, useMainAction, type NodeStatus } from "./e12-course";
import { useDueCount } from "./E12Chrome";
import { useHeroEnter, useStepLoop, useTabIndicator } from "./e12-motion";

const E12Checkpoint = dynamic(() => import("./E12Checkpoint").then((m) => m.E12Checkpoint), { ssr: false });

type Demo = { english: string; target: string; gender?: string | null; rule: string; note?: string };

interface Band {
  id: string;
  label: string;
  range: string;
  topics: TopicCluster[];
  gate: { id: number; title: string; afterTopic: number } | null;
}

const ICON_PAUSE = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <rect x="4.25" y="3.25" width="2.75" height="9.5" rx="0.9" />
    <rect x="9" y="3.25" width="2.75" height="9.5" rx="0.9" />
  </svg>
);
const ICON_PLAY = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M5.25 3.7v8.6c0 .62.68 1 1.2.66l6.5-4.3c.47-.31.47-1 0-1.32l-6.5-4.3c-.52-.34-1.2.04-1.2.66Z" />
  </svg>
);

function statusChip(status: NodeStatus, next: boolean): { className: string; label: string } {
  if (status === "completed") return { className: "ui-win__st is-done", label: "Done" };
  if (next) return { className: "ui-win__st is-you", label: "Next" };
  if (status === "available") return { className: "ui-win__st is-work", label: "Open" };
  return { className: "ui-win__st", label: "Later" };
}

/* ---------------------------------------------------------------- hero */

/** The product's main window: the next lessons on the trail, cut by the frame's right and bottom. */
function HeroWindow({
  rows,
  nextId,
  statusOf,
  due,
  languageName,
  wordCount,
  total,
}: {
  rows: LessonIndexEntry[];
  nextId: number | null;
  statusOf: (id: number) => NodeStatus;
  due: number;
  languageName: string;
  wordCount: number;
  total: number;
}) {
  return (
    <div className="ly-piece ly-piece--main ui ui-panel ui-win x12-win" aria-hidden="true">
      <div className="ui-win__bar">
        <span className="ui-win__crumb">
          <RingMark className="ui-brand" />
          <b>Brücke</b>
          <i>·</i>
          <span>{languageName}</span>
        </span>
      </div>
      <div className="ui-win__body">
        <div className="ui-win__side">
          <span className="ui-win__nav is-on">Learn<em>{total}</em></span>
          <span className="ui-win__nav">Review{due > 0 && <em>{due}</em>}</span>
          <span className="ui-win__nav">Words<em>{wordCount.toLocaleString("en-US")}</em></span>
          <span className="ui-win__nav">Settings</span>
        </div>
        <div className="ui-win__main">
          <div className="ui-win__cols">
            <span>№</span>
            <span>Lesson</span>
            <span>Words</span>
            <span>Status</span>
          </div>
          <ul className="ui-win__rows">
            {rows.map((row, index) => {
              const chip = statusChip(statusOf(row.id), row.id === nextId);
              return (
                <li key={row.id} className={index === 0 ? "ui-win__row is-sel" : "ui-win__row"}>
                  <span className="x12-row-no">{pad(index + 1)}</span>
                  <span className="ui-win__who">{row.title}</span>
                  <span className="ui-win__sub">{row.word_ids.length} words</span>
                  <span className={chip.className}>{chip.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

/**
 * The hero's picture: the lesson window on the lit ground, cut by the frame's right and bottom,
 * and one small card over its lower-left corner. The card shows a word twin arriving in three
 * steps and holds; the pause disc beside the picture stops it.
 */
function HeroArt({
  rows,
  nextId,
  statusOf,
  due,
  languageId,
  languageName,
  wordCount,
  total,
  demo,
  label,
}: {
  rows: LessonIndexEntry[];
  nextId: number | null;
  statusOf: (id: number) => NodeStatus;
  due: number;
  languageId: string;
  languageName: string;
  wordCount: number;
  total: number;
  demo: Demo | undefined;
  label: string;
}) {
  const artRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const { paused, toggle } = useStepLoop(noteRef, artRef);
  const arrow = demo?.rule.indexOf("→") ?? -1;
  const shift = demo && arrow >= 0 ? `${demo.rule.slice(0, arrow).trim()} becomes ${demo.rule.slice(arrow + 1).split("/")[0].trim()}` : "the same word in both";
  const pauseLabel = paused ? "Play animation" : "Pause animation";
  return (
    <div className="hero__art span-6 k-7 x12-art" ref={artRef}>
      <div className="x12-scene" role="img" aria-label={label}>
        <HeroWindow rows={rows} nextId={nextId} statusOf={statusOf} due={due} languageName={languageName} wordCount={wordCount} total={total} />
        {demo && (
          <div className="ly-piece ly-piece--note ui ui-panel x12-note" aria-hidden="true" data-ly-steps="700" ref={noteRef}>
            <div className="x12-note-row">
              <span className="x12-note-title">
                Lesson 01 · <span lang={languageId}>{demo.target}</span>
              </span>
              <span className="ui-chip ui-chip--accent" data-step data-step-at="4">
                Learned
              </span>
            </div>
            <div className="x12-note-line" data-step>
              <i>en</i>
              <span>
                <b>{demo.english}</b> in English
              </span>
            </div>
            <div className="x12-note-line" data-step>
              <i>→</i>
              <span>English {shift}</span>
            </div>
            <div className="x12-note-line" data-step>
              <i>{languageId.slice(0, 2)}</i>
              <span>
                <b lang={languageId}>
                  {demo.gender ? `${demo.gender} ` : ""}
                  {demo.target}
                </b>{" "}
                in the lesson
              </span>
            </div>
          </div>
        )}
      </div>
      <button type="button" className="loop-pause x12-art-pause" aria-label={pauseLabel} title={pauseLabel} onClick={toggle}>
        {paused ? ICON_PLAY : ICON_PAUSE}
      </button>
    </div>
  );
}

/* ---------------------------------------------------------------- the open lesson */

function OpenLesson({
  entry,
  topic,
  languageId,
  ttsLocale,
  status,
  onOpen,
}: {
  entry: LessonIndexEntry;
  topic: TopicCluster | undefined;
  languageId: string;
  ttsLocale: string;
  status: NodeStatus;
  onOpen: () => void;
}) {
  const open = status === "available" || status === "completed";
  const words = entry.table_word_ids.length ? entry.table_word_ids : entry.word_ids;
  const shown = words.slice(0, 9).map((word) => word.charAt(0).toUpperCase() + word.slice(1));
  return (
    <div className="ui x12-open">
      <div className="x12-open-head">
        <span className="ui-meta">
          Lesson {pad(entry.id)}
          {topic ? ` · Topic ${pad(topic.id)} · ${topic.title}` : ""}
        </span>
        <span className={statusChip(status, false).className}>{statusChip(status, false).label}</span>
      </div>
      <span className="x12-open-title">{entry.title}</span>
      <span className="x12-open-sub">{entry.subtitle}</span>
      <div className="x12-open-words" aria-label={`Words in this lesson: ${shown.join(", ")}`}>
        {shown.map((word) => (
          <span key={word} className="ui-chip ui-chip--plain" lang={languageId}>
            {word}
          </span>
        ))}
        {words.length > 9 && <span className="ui-chip ui-chip--plain x12-more">+{words.length - 9}</span>}
      </div>
      <div className="x12-open-example">
        <span className="x12-open-de" lang={languageId}>
          {entry.summary.use_example.german}
        </span>
        <span className="x12-open-en">{entry.summary.use_example.english}</span>
        <button type="button" className="ui-btn ui-btn--ghost ui-btn--sm" onClick={() => playTargetAudio(entry.summary.use_example.german, ttsLocale)}>
          Hear it
        </button>
      </div>
      <span className="x12-open-takeaway">{entry.summary.takeaway}</span>
      <div className="x12-open-foot">
        <span className="ui-meta">
          {entry.word_ids.length} words · {entry.exerciseCount} exercises · {lessonMinutes(languageId, entry.id) ?? "a few minutes"}
        </span>
        <button type="button" className="btn btn--primary btn--sm" disabled={!open} onClick={onOpen}>
          Open this lesson
        </button>
      </div>
    </div>
  );
}

function AppFrame({
  rows,
  nextId,
  statusOf,
  languageId,
  ttsLocale,
  topics,
  onOpen,
}: {
  rows: LessonIndexEntry[];
  nextId: number | null;
  statusOf: (id: number) => NodeStatus;
  languageId: string;
  ttsLocale: string;
  topics: TopicCluster[];
  onOpen: (id: number) => void;
}) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  // the list shows whole rows only: as many as the pane has room for, never a row cut by its edge
  const [fitRows, setFitRows] = useState(9);
  useEffect(() => {
    const pane = listRef.current;
    if (!pane) return;
    // a phone's rows wrap a long name onto a second line, so they are counted taller there
    const rowHeight = window.matchMedia("(max-width: 639px)").matches ? 58 : 44;
    const measure = () => setFitRows(Math.max(2, Math.min(rows.length, Math.floor(pane.clientHeight / rowHeight))));
    measure();
    if (!("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(measure);
    observer.observe(pane);
    return () => observer.disconnect();
  }, [rows.length]);
  const shown = rows.find((row) => row.id === selectedId) ?? rows.find((row) => row.id === nextId) ?? rows[0];
  if (!shown) return null;
  const topic = topics.find((item) => topicLessons(item).some((lesson) => lesson.id === shown.id));
  return (
    <section className="section" id="lesson" aria-labelledby="x12-lesson-h">
      <div className="wrap">
        <div className="g12 x12-frame-head">
          <div className="section-head span-5">
            <h2 id="x12-lesson-h">Inside a German lesson</h2>
          </div>
          <p className="span-6 k-7 x12-frame-lede">Pick a lesson to see its words and its example sentence.</p>
        </div>
        <div className="ui app fill app-frame x12-app" role="group" aria-label="The first lessons of the trail" data-ui="app" data-visual>
          <div className="app__pane app__pane--list" ref={listRef}>
            <div className="ui-panel ui-win x12-app-list">
              <ul className="ui-win__rows">
                {rows.slice(0, fitRows).map((row) => {
                  const status = statusOf(row.id);
                  const open = status === "available" || status === "completed";
                  const chip = statusChip(status, row.id === nextId);
                  return (
                    <li key={row.id} className={row.id === shown.id ? "ui-win__row is-sel" : "ui-win__row"}>
                      <button
                        type="button"
                        className="x12-row"
                        aria-pressed={row.id === shown.id}
                        disabled={!open}
                        aria-label={`${row.title}: ${status === "completed" ? "done" : status === "available" ? "open" : "not open yet"}`}
                        onClick={() => setSelectedId(row.id)}
                      >
                        <span className="x12-row-no">{pad(row.id)}</span>
                        <span className="ui-win__who">{row.title}</span>
                        <span className="ui-win__sub">{row.word_ids.length} words</span>
                        <span className={chip.className}>{chip.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="app__pane app__pane--open">
            <OpenLesson key={shown.id} entry={shown} topic={topic} languageId={languageId} ttsLocale={ttsLocale} status={statusOf(shown.id)} onOpen={() => onOpen(shown.id)} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- the tour */

/** The kit's word-order piece: click the tiles to set the next lesson's sentence. */
function SentenceBuilder({ words, hint, lang }: { words: string[]; hint?: string; lang: string }) {
  const pool = useMemo(() => scramble(words).map((text, i) => ({ id: `${i}-${text}`, text })), [words]);
  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  if (!pool.length) return <span className="x12-screen-note">The next lesson’s sentence appears here once the course loads.</span>;
  const complete = picked.length === pool.length;
  const placed = picked.map((i) => pool[i]?.text ?? "");
  const take = (index: number) => {
    if (picked.includes(index)) return;
    setPicked((old) => [...old, index]);
    setResult(null);
  };
  const drop = (slot: number) => {
    setPicked((old) => old.filter((_, s) => s !== slot));
    setResult(null);
  };
  return (
    <div className="ui ui-panel x12-builder">
      <span className="x12-builder-hint">{hint ? `“${hint}”` : "Set the sentence"}</span>
      <div className="x12-builder-line" aria-label="Your sentence" aria-live="polite">
        {placed.length === 0 ? (
          <span className="x12-builder-slot x12-builder-slot--empty">Tap the words in order</span>
        ) : (
          placed.map((word, slot) => (
            <button key={`${word}-${slot}`} type="button" className="x12-builder-slot x12-builder-slot--filled" onClick={() => drop(slot)} aria-label={`Remove ${word} from slot ${slot + 1}`} lang={lang}>
              {word}
            </button>
          ))
        )}
      </div>
      <div className="x12-builder-pool" aria-label="Word tiles">
        {pool.map((tile, index) => (
          <button
            key={tile.id}
            type="button"
            className="x12-builder-tile"
            data-picked={picked.includes(index) || undefined}
            disabled={picked.includes(index)}
            onClick={() => take(index)}
            lang={lang}
          >
            {tile.text}
          </button>
        ))}
      </div>
      <div className="x12-builder-actions">
        <button type="button" className="ui-btn" disabled={!complete} onClick={() => setResult(placed.every((word, i) => word === words[i]) ? "right" : "wrong")}>
          Check the sentence
        </button>
        <button
          type="button"
          className="ui-btn ui-btn--quiet ui-btn--sm"
          disabled={!picked.length}
          onClick={() => {
            setPicked([]);
            setResult(null);
          }}
        >
          Clear
        </button>
        <span className="x12-builder-msg" data-state={result ?? undefined} role="status">
          {result === "right" ? "That is the sentence." : result === "wrong" ? "Not yet. Take a word off and try another order." : ""}
        </span>
      </div>
    </div>
  );
}

function ReviewCard({ due, english, languageName }: { due: number; english: string; languageName: string }) {
  return (
    <div className="ui ui-panel x12-review">
      <div className="x12-review-head">
        <span className="ui-title">Review</span>
        <span className="ui-chip">{due > 0 ? `${due} due today` : "Nothing due"}</span>
      </div>
      <span className="x12-review-q">In {languageName}?</span>
      <span className="x12-review-word" lang="en">
        {english}
      </span>
      <div className="x12-review-grades" role="group" aria-label="How well did you know it?">
        <button type="button" className="ui-btn ui-btn--ghost">Again</button>
        <button type="button" className="ui-btn ui-btn--ghost">Hard</button>
        <button type="button" className="ui-btn" aria-pressed="true">Good</button>
        <button type="button" className="ui-btn ui-btn--ghost">Easy</button>
      </div>
      <span className="x12-review-foot">A word you find hard comes back sooner.</span>
    </div>
  );
}

function Tour({
  demos,
  due,
  languageId,
  languageName,
  example,
  exampleKey,
}: {
  demos: Demo[];
  due: number;
  languageId: string;
  languageName: string;
  example: { german: string; english: string } | undefined;
  exampleKey: string;
}) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);
  useTabIndicator(listRef, indRef, active);
  const exampleWords = useMemo(() => (example ? example.german.replace(/[.!?]$/, "").split(/\s+/) : []), [example]);
  const pattern = demos.find((d) => d.rule !== "direct twin") ?? demos[0];
  const siblings = demos.filter((d) => d.rule === pattern?.rule).length;
  const parts = [
    {
      key: "twins",
      label: "Meet the twins",
      text: "Each lesson opens with English words you know. Their German twins differ by a sound or two.",
      link: { href: `${EXP12_ROOT}/words`, label: "See the word list" },
      screen: (
        <div className="ui ui-panel x12-twins">
          <div className="x12-twins-head">
            <span className="ui-title">Lesson 01 · the intro</span>
            <span className="ui-chip ui-chip--plain">{demos.length} twins</span>
          </div>
          {demos.slice(0, 4).map((demo, index) => (
            <div key={demo.english} className="x12-twins-row">
              <span className="x12-twins-no">{pad(index + 1)}</span>
              <span className="x12-twins-en">{demo.english}</span>
              <ArrowRight />
              <span className="x12-twins-target" lang={languageId}>
                {demo.target}
              </span>
              {demo.gender && <span className="ui-chip ui-chip--plain">{demo.gender}</span>}
              <span className="x12-twins-rule">{demo.rule}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      key: "pattern",
      label: "Spot the pattern",
      text: `One sound pattern runs through the whole set. Learn it once and the group of words sticks together.`,
      link: { href: `${EXP12_ROOT}/words`, label: "See the word list" },
      screen: pattern ? (
        <div className="ui ui-panel x12-pattern">
          <span className="ui-chip ui-chip--plain">{pattern.rule}</span>
          <span className="x12-pattern-pair">
            <span lang="en">{pattern.english}</span>
            <ArrowRight />
            <span className="x12-pattern-target" lang={languageId}>
              <ShiftedWord english={pattern.english} target={pattern.target} rule={pattern.rule} lang={languageId} />
            </span>
          </span>
          {pattern.note && <span className="x12-pattern-note">{pattern.note}</span>}
          <span className="ui-meta">
            {siblings} {siblings === 1 ? "word shares" : "words share"} it
          </span>
        </div>
      ) : null,
    },
    {
      key: "sentence",
      label: "Build a sentence",
      text: "Words go into sentences at once. You set them in order, type them and hear them spoken.",
      link: { href: "#trail", label: "See the trail" },
      screen: <SentenceBuilder key={exampleKey} words={exampleWords} hint={example?.english} lang={languageId} />,
    },
    {
      key: "review",
      label: "Review the words",
      text: "Each word comes back days apart, just before you would forget it. One tap schedules its next return.",
      link: { href: `${EXP12_ROOT}/review`, label: "Go to review" },
      screen: <ReviewCard due={due} english={demos[0]?.english ?? "hand"} languageName={languageName} />,
    },
  ];
  const onKey = (event: React.KeyboardEvent, index: number) => {
    const last = parts.length - 1;
    let next = -1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };
  return (
    <section className="section" id="how" aria-labelledby="x12-how-h">
      <div className="wrap">
        <div className="g12 x12-tour-grid">
          <div className="span-5">
            <div className="section-head">
              <h2 id="x12-how-h">How a German lesson works</h2>
              <p className="muted">Every lesson has the same four parts.</p>
            </div>
            <div className="tabs m-has-ind" role="tablist" aria-label="The four parts of a lesson" ref={listRef}>
              <span className="m-tab-ind" aria-hidden="true" ref={indRef} />
              {parts.map((part, index) => (
                <button
                  key={part.key}
                  type="button"
                  role="tab"
                  id={`x12-tab-${part.key}`}
                  aria-selected={index === active}
                  aria-controls={`x12-tour-panel-${part.key} x12-tour-screen-${part.key}`}
                  tabIndex={index === active ? 0 : -1}
                  className="tab"
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onKey(event, index)}
                >
                  {part.label}
                </button>
              ))}
            </div>
            {parts.map((part, index) => (
              <div key={part.key} role="tabpanel" id={`x12-tour-panel-${part.key}`} aria-labelledby={`x12-tab-${part.key}`} hidden={index !== active} className="x12-tour-panel">
                <p>{part.text}</p>
                {part.link.href.startsWith("#") ? (
                  <a className="link" href={part.link.href}>
                    {part.link.label}
                  </a>
                ) : (
                  <Link className="link" href={part.link.href}>
                    {part.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div className="frame frame--split span-6 k-7 x12-tour-frame">
            <div className="stage stage--fade-br">
              {parts.map((part, index) => (
                <div key={part.key} id={`x12-tour-screen-${part.key}`} className="at-rise fit x12-screen" hidden={index !== active}>
                  {part.screen}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- the statement */

function Statement({ demos, languageId, languageName }: { demos: Demo[]; languageId: string; languageName: string }) {
  // the dealt moment runs from the kit's own loader (public/exp-ui12/moments, the kit's files as
  // they are), so the letters assemble as the kit made them and stay whole without script
  useEffect(() => {
    const load = () => {
      const url = `${EXP12_ROOT}/moments/moments.js`;
      const script = document.createElement("script");
      script.type = "module";
      script.textContent = `import(${JSON.stringify(url)}).then((m) => { window.__x12Moments = m; m.mountAll(document); }).catch(() => {});`;
      document.head.appendChild(script);
    };
    // a module evaluates once, so a return visit mounts again by hand
    const moments = window.__x12Moments;
    if (moments) moments.mountAll(document);
    else load();
    return () => {
      window.__x12Moments?.unmountAll(document);
    };
  }, []);
  const nouns = demos.filter((demo) => demo.gender);
  const words = (nouns.length >= 2 ? nouns : demos).slice(0, 3);
  const statement = words.map((demo) => demo.target).join(". ");
  if (!words.length) return null;
  const english = words.map((demo) => demo.english);
  const list = english.length > 1 ? `${english.slice(0, -1).join(", ")} and ${english[english.length - 1]}` : english[0];
  return (
    <section className="section x12-statement" id="twins" data-statement data-moment="letters-assemble" data-moment-opts='{"spread":0.9}' aria-labelledby="x12-statement-h">
      <div className="wrap">
        <h2 id="x12-statement-h" className="mo-la__type" lang={languageId}>
          {statement}.
        </h2>
        <p className="mo-la__sub">
          {languageName} for {list}. You read {english.length === 1 ? "it" : `all ${english.length}`} before your first lesson.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- the trail */

function Trail({
  bands,
  statusOf,
  gatePassed,
  nextId,
  languageId,
  onOpen,
  onCheckpoint,
  firstVisit,
  topics,
  gates,
}: {
  bands: Band[];
  statusOf: (id: number) => NodeStatus;
  gatePassed: (gateId: number) => boolean;
  nextId: number | null;
  languageId: string;
  onOpen: (id: number) => void;
  onCheckpoint: (gateId: number) => void;
  firstVisit: boolean;
  topics: number;
  gates: number;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pickedTopicId, setPickedTopicId] = useState<number | null>(null);
  const holding = bands.find((band) => band.topics.some((topic) => topicLessons(topic).some((lesson) => lesson.id === nextId)));
  const active = bands.find((band) => band.id === activeId) ?? holding ?? bands[0];
  if (!active) return null;
  const lessonsOf = (band: Band) => band.topics.flatMap(topicLessons).filter((lesson) => statusOf(lesson.id) !== "unwritten");
  const done = lessonsOf(active).filter((lesson) => statusOf(lesson.id) === "completed").length;
  const nextTopic = active.topics.find((topic) => topicLessons(topic).some((lesson) => lesson.id === nextId));
  const topic = active.topics.find((item) => item.id === pickedTopicId) ?? nextTopic ?? active.topics[0];
  // one topic shows at a time, so the pane's height is set by its longest topic and never moves
  const rowsOf = (item: TopicCluster) => topicLessons(item).length + (active.gate && item.id === active.gate.afterTopic ? 1 : 0);
  const tallest = Math.max(...active.topics.map(rowsOf), 1);
  const meta = `Topics ${active.range} · ${done} of ${lessonsOf(active).length} done${active.gate ? ` · checkpoint ${gatePassed(active.gate.id) ? "passed" : "ahead"}` : ""}`;
  const pickBand = (id: string) => {
    setActiveId(id);
    setPickedTopicId(null);
  };
  return (
    <section className="section" id="trail" aria-labelledby="x12-trail-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="x12-trail-h">The German trail, topic by topic</h2>
          <p>
            {topics} topics lead to {gates} checkpoints. {firstVisit ? "Pick a topic to see its lessons." : "Pick a topic to pick up where you are."}
          </p>
        </div>
        <div className="g12 app-frame x12-trail-grid" data-ui="trail">
          <div className="x12-chip-row x12-chapter-chips" role="group" aria-label="Chapters of the trail">
            <span className="x12-chip-label">Chapter</span>
            {bands.map((band, index) => (
              <button key={band.id} type="button" className="x12-chip" aria-pressed={band.id === active.id} onClick={() => pickBand(band.id)}>
                <span className="mono">{pad(index + 1)}</span>
                <span className="x12-chip-name">{band.label}</span>
              </button>
            ))}
          </div>
          <div className="span-5 x12-bands" role="group" aria-label="Chapters of the trail">
            {bands.map((band, index) => {
              const lessons = lessonsOf(band);
              const completed = lessons.filter((lesson) => statusOf(lesson.id) === "completed").length;
              const pct = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;
              return (
                <button key={band.id} type="button" className="x12-band" aria-pressed={band.id === active.id} onClick={() => pickBand(band.id)}>
                  <span className="x12-band-no">{pad(index + 1)}</span>
                  <span className="x12-band-main">
                    <b>{band.label}</b>
                    <span className="x12-band-sub">
                      Topics {band.range} · {completed} of {lessons.length} done
                      {band.gate ? ` · ${gatePassed(band.gate.id) ? "checkpoint passed" : "checkpoint ahead"}` : ""}
                    </span>
                  </span>
                  <span className="x12-band-pct">{pct}%</span>
                  <span className="x12-band-bar" aria-hidden="true">
                    <i style={{ width: `${pct}%` }} />
                  </span>
                </button>
              );
            })}
          </div>
          <div className="span-6 k-7 x12-trail-pane" role="region" aria-label={`Lessons in ${topic.title}`} tabIndex={0}>
            <div className="x12-chip-row x12-topic-chips" role="group" aria-label="Topics in this chapter">
              <span className="x12-chip-label">Topic</span>
              {active.topics.map((item) => (
                <button key={item.id} type="button" className="x12-chip x12-chip--num" aria-pressed={item.id === topic.id} onClick={() => setPickedTopicId(item.id)}>
                  <span className="mono">{pad(item.id)}</span>
                  <span className="sr-only">{item.title}</span>
                </button>
              ))}
            </div>
            <div className="x12-topic">
              <div className="x12-topic-title">
                <h3>
                  <span className="mono">{pad(topic.id)}</span> {topic.title}
                </h3>
                <p className="x12-chapter-meta">{active.label} · {meta}</p>
                <p>{topic.blurb}</p>
              </div>
              <ul className="x12-lessons" style={{ minHeight: `calc(${tallest} * var(--x12-row-h))` }}>
                {topicLessons(topic).map((lesson) => {
                  const status = statusOf(lesson.id);
                  const enabled = status === "available" || status === "completed";
                  const kind = lesson.spineStory ? "Story" : lesson.id === topic.core.id ? "Main" : lesson.id >= 5000 ? "Side path" : "Practice";
                  const state = status === "completed" ? "Done" : status === "available" ? (lesson.id === nextId ? "Next" : "Open") : status === "locked" ? "Later" : "Coming later";
                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        className="x12-lesson"
                        data-status={status}
                        data-next={lesson.id === nextId || undefined}
                        disabled={!enabled}
                        aria-label={`${lesson.title}: ${state === "Later" || state === "Coming later" ? "not open yet" : state.toLowerCase()}`}
                        onPointerEnter={() => enabled && prefetchLesson(languageId, lesson.id)}
                        onClick={() => onOpen(lesson.id)}
                      >
                        <span className="x12-lesson-mark" aria-hidden="true" />
                        <span className="x12-lesson-kind">{kind}</span>
                        <span className="x12-lesson-name">{lesson.title}</span>
                        <span className="x12-lesson-state">{state}</span>
                      </button>
                    </li>
                  );
                })}
                {active.gate && topic.id === active.gate.afterTopic && (
                  <li>
                    <button type="button" className="x12-lesson x12-lesson--gate" onClick={() => onCheckpoint(active.gate!.id)}>
                      <span className="x12-lesson-mark" aria-hidden="true" />
                      <span className="x12-lesson-kind">Checkpoint</span>
                      <span className="x12-lesson-name">{active.gate.title.replace(/^The /, "")}</span>
                      <span className="x12-lesson-state">{gatePassed(active.gate.id) ? "Passed" : "Open"}</span>
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- home */

export function E12Home() {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const completedLessons = useAppStore((s) => s.completedLessons);
  const lessonProgress = useAppStore((s) => s.lessonProgress);
  const storeHydrated = useAppStore((s) => s.storeHydrated);
  const logDailyActivity = useAppStore((s) => s.logDailyActivity);
  const language = getLanguageDefinition(activeLanguageId);
  const { curriculum, ready, error, retry } = useCurriculum(activeLanguageId);
  const { state } = useCourseRecommendation(activeLanguageId);
  const action = useMainAction();
  const indexById = useLessonIndexById(activeLanguageId);
  const due = useDueCount();
  const { openLesson } = useAppNavigation();
  const [gateId, setGateId] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  useHeroEnter(heroRef);

  useEffect(() => {
    setMounted(true);
    logDailyActivity();
  }, [logDailyActivity]);

  const nextId = action.next?.id ?? null;
  const nextLesson = action.next;
  const demos = language.onboarding.philosophy.demos as Demo[];
  const wordCount = getWordCount(activeLanguageId);
  const done = completedLessons.length;
  const total = curriculum.lessonCount;

  const statusOf = (id: number): NodeStatus => (indexById.has(id) ? ((state.nodes.get(id)?.status as NodeStatus | undefined) ?? "locked") : "unwritten");

  const bands = useMemo<Band[]>(() => {
    const gates = [...curriculum.trailGates].sort((a, b) => a.afterTopic - b.afterTopic);
    const groups: Band[] = [];
    let start = 1;
    for (const gate of gates) {
      const topics = curriculum.topics.filter((topic) => topic.id >= start && topic.id <= gate.afterTopic);
      if (topics.length) groups.push({ id: `band-${gate.id}`, label: gate.title.replace(/^The /, ""), range: rangeLabel(topics), topics, gate });
      start = gate.afterTopic + 1;
    }
    const rest = curriculum.topics.filter((topic) => topic.id >= start);
    if (rest.length) groups.push({ id: "band-final", label: curriculum.epilogueTitle || "Mastery stretch", range: rangeLabel(rest), topics: rest, gate: null });
    return groups;
  }, [curriculum]);

  const trailEntries = useMemo(
    () => curriculum.topics.flatMap(topicLessons).filter((lesson) => indexById.has(lesson.id)).map((lesson) => indexById.get(lesson.id) as LessonIndexEntry),
    [curriculum.topics, indexById],
  );
  const heroRows = useMemo(() => {
    const start = nextId ? Math.max(0, trailEntries.findIndex((entry) => entry.id === nextId)) : 0;
    return trailEntries.slice(start, start + 8);
  }, [trailEntries, nextId]);
  const frameRows = useMemo(() => trailEntries.slice(0, 14), [trailEntries]);

  const nextEntry = nextLesson ? indexById.get(nextLesson.id) : undefined;
  const example = nextEntry?.summary.use_example ?? trailEntries[0]?.summary.use_example;
  // before the store hydrates the server's own flag answers (the root layout sets it from a cookie)
  const firstVisit = !mounted ? true : storeHydrated ? done === 0 && Object.keys(lessonProgress).length === 0 : document.documentElement.getAttribute("data-returning") !== "true";
  const selectedGate = gateId !== null ? curriculum.trailGates.find((gate) => gate.id === gateId) ?? null : null;
  const selectedView = selectedGate ? state.gates.get(selectedGate.id) : undefined;

  if (language.status !== "available" || !ready) {
    return (
      <section className="section" role={error ? "alert" : "status"} aria-label={error ? "The course could not load" : "Loading"}>
        <div className="wrap">
          <h1 className="t-h1 measure">
            {language.status !== "available" ? `The ${language.name} course is still being written.` : error ? "The course didn’t load." : "Loading your trail…"}
          </h1>
          {error && (
            <p className="btn-row">
              <button type="button" className="btn btn--primary" onClick={() => (isChunkLoadError(error) ? window.location.reload() : retry())}>
                Try again
              </button>
            </p>
          )}
        </div>
      </section>
    );
  }

  const noteDemo = demos.find((demo) => demo.rule !== "direct twin") ?? demos[0];
  const proof = `${wordCount.toLocaleString("en-US")} words in ${total} lessons across ${curriculum.totalTopics} topics.`;
  const twinA = demos[0]?.target ?? "Hand";
  const twinB = demos[1]?.target ?? "Wasser";
  const artLabel = `Brücke’s ${language.name} lesson list with the next lessons and their word counts, and a small card showing ${noteDemo?.english ?? "water"} becoming ${noteDemo?.target ?? "Wasser"}`;

  return (
    <>
      {/* ------------------------------------------------ 1 hero */}
      <section className="hero hero--collage" data-enter aria-labelledby="x12-hero-h" ref={heroRef}>
        <div className="wrap">
          <div className="hero-text g12 hero__grid">
            <div className="hero__text span-5">
              <h1 id="x12-hero-h">German for English speakers</h1>
              <p className="hero__lead">
                Every lesson starts with words you already know, like <span lang={activeLanguageId}>{twinA}</span> and <span lang={activeLanguageId}>{twinB}</span>, then builds them into sentences you
                can say. Free, offline, no account.
              </p>
              <div className="btn-row">
                <a href={action.href} onClick={action.onActivate} className="btn btn--primary" onPointerEnter={() => action.next && prefetchLesson(activeLanguageId, action.next.id)}>
                  {action.label}
                  <ArrowRight />
                </a>
                <Link href={`${EXP12_ROOT}/words`} className="btn btn--secondary">
                  See the word list
                </Link>
              </div>
              <p className="hero__proof">{proof}</p>
            </div>
            <HeroArt
              rows={heroRows}
              nextId={nextId}
              statusOf={statusOf}
              due={due}
              languageId={activeLanguageId}
              languageName={language.name}
              wordCount={wordCount}
              total={total}
              demo={noteDemo}
              label={artLabel}
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 2 the open lesson */}
      <AppFrame rows={frameRows} nextId={nextId} statusOf={statusOf} languageId={activeLanguageId} ttsLocale={language.ttsLocale} topics={curriculum.topics} onOpen={(id) => openLesson(activeLanguageId, id)} />

      {/* ------------------------------------------------ 3 the tour */}
      <Tour demos={demos} due={due} languageId={activeLanguageId} languageName={language.name} example={example} exampleKey={`${activeLanguageId}-${example?.german ?? "none"}`} />

      {/* ------------------------------------------------ 4 the statement */}
      <Statement demos={demos} languageId={activeLanguageId} languageName={language.name} />

      {/* ------------------------------------------------ 5 the trail */}
      <Trail
        bands={bands}
        statusOf={statusOf}
        gatePassed={(gateId) => Boolean(state.gates.get(gateId)?.passed)}
        nextId={nextId}
        languageId={activeLanguageId}
        onOpen={(id) => openLesson(activeLanguageId, id)}
        onCheckpoint={setGateId}
        firstVisit={firstVisit}
        topics={curriculum.totalTopics}
        gates={curriculum.trailGates.length}
      />

      {selectedGate && selectedView && (
        <E12Checkpoint
          gate={selectedGate}
          view={selectedView}
          languageId={activeLanguageId}
          topics={curriculum.topics.filter((topic) => topic.id >= selectedView.fromTopic && topic.id <= selectedGate.afterTopic)}
          onClose={() => setGateId(null)}
        />
      )}
    </>
  );
}
