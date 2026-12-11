"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { BookOpen, Layers, Search, SlidersHorizontal, Volume2 } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useCurriculum } from "@/data/curriculum-client";
import { getLanguageDefinition } from "@/data/languages";
import { useCourseRecommendation } from "@/lib/use-course-recommendation";
import { useAppNavigation, isModifiedClick } from "@/lib/app-navigation";
import { prefetchLesson, useCompendium, useLessonIndex } from "@/lib/content-client";
import { getLessonExerciseCount } from "@/lib/lesson-effort";
import { isChunkLoadError } from "@/lib/chunk-errors";
import { playTargetAudio } from "@/lib/audio";
import { expLessonHref, EXP9_ROOT } from "@/lib/exp-routes";
import { getWordCount } from "@/data/word-counts";
import type { LessonIndexEntry, LessonShell, TopicCluster } from "@/lib/types";
import { ArrowRightIcon, Frame, ShiftedWord, Slash, TileMark } from "./e9-kit";
import { E9Footer, useDueCount } from "./E9Chrome";
import { LiquidType } from "./LiquidType";
import { WordMarquee } from "./WordMarquee";

const E9Checkpoint = dynamic(() => import("./E9Checkpoint").then((m) => m.E9Checkpoint), { ssr: false });

type NodeStatus = "completed" | "available" | "locked" | "unwritten";

function minutesLabel(count: number | undefined): string | null {
  if (!count) return null;
  return `${Math.ceil((120 + count * 20) / 60)} min`;
}

function topicLessons(topic: TopicCluster): LessonShell[] {
  return [topic.core, ...(topic.stories ?? []), ...topic.sprigs];
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function rangeLabel(topics: TopicCluster[]): string {
  const first = topics[0]?.id ?? 1;
  const last = topics[topics.length - 1]?.id ?? first;
  return first === last ? pad(first) : `${pad(first)}–${pad(last)}`;
}

/** A deterministic, never-solved order for a sentence's words: rotate by one. */
function scramble(words: string[]): string[] {
  if (words.length < 3) return [...words].reverse();
  return [...words.slice(1), words[0]];
}

/* ------------------------------------------------------------------ hero panels */

function TrailPanel({
  rows,
  nextId,
  done,
  total,
  statusOf,
  onOpen,
}: {
  rows: LessonIndexEntry[];
  nextId: number | null;
  done: number;
  total: number;
  statusOf: (id: number) => NodeStatus;
  onOpen: (id: number) => void;
}) {
  return (
    <div className="t9-panel t9-panel--trail">
      <div className="t9-panel-head">
        <p className="t9-panel-title">Next on the trail</p>
        <span className="t9-switch" aria-label={`${done} of ${total} lessons done`}>
          <i style={{ width: `${total ? Math.max(8, (done / total) * 100) : 8}%` }} />
        </span>
      </div>
      <ul className="t9-panel-rows">
        {rows.map((row) => {
          const status = statusOf(row.id);
          const open = status === "available" || status === "completed";
          return (
            <li key={row.id}>
              <button
                type="button"
                className="t9-panel-row"
                data-next={row.id === nextId || undefined}
                disabled={!open}
                onClick={() => onOpen(row.id)}
                aria-label={`${row.title}${row.id === nextId ? ", next" : status === "completed" ? ", done" : !open ? ", not open yet" : ""}`}
              >
                <BookOpen aria-hidden="true" />
                <span className="t9-panel-row-title">{row.title}</span>
                <span className="t9-panel-row-meta">
                  {row.id === nextId ? "Next" : status === "completed" ? "Done" : `${row.word_ids.length} words`}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function TwinPanel({
  demos,
  languageName,
  ttsLocale,
  languageId,
}: {
  demos: Array<{ english: string; target: string; rule: string; gender?: string | null }>;
  languageName: string;
  ttsLocale: string;
  languageId: string;
}) {
  const [index, setIndex] = useState(1 % Math.max(1, demos.length));
  const demo = demos[index] ?? demos[0];
  if (!demo) return null;
  const spoken = demo.gender ? `${demo.gender} ${demo.target}` : demo.target;
  return (
    <div className="t9-panel t9-panel--twin">
      <div className="t9-panel-ghost" aria-hidden="true" />
      <p className="t9-panel-title">Word twin</p>
      <div className="t9-field">
        <span className="t9-field-label">English</span>
        <span className="t9-field-box">{demo.english}</span>
      </div>
      <div className="t9-field">
        <span className="t9-field-label">Pattern</span>
        <span className="t9-field-box t9-field-box--rule">{demo.rule}</span>
      </div>
      <div className="t9-field">
        <span className="t9-field-label">{languageName}</span>
        <span className="t9-field-box t9-field-box--target" lang={languageId}>
          {demo.gender && <span className="t9-gender">{demo.gender} </span>}
          <ShiftedWord english={demo.english} target={demo.target} rule={demo.rule} lang={languageId} />
        </span>
      </div>
      <div className="t9-panel-actions">
        <button type="button" className="t9-btn t9-btn--on-dark t9-btn--small" onClick={() => playTargetAudio(spoken, ttsLocale)}>
          <Volume2 width={15} height={15} aria-hidden="true" />
          Hear it
        </button>
        {demos.length > 1 && (
          <button type="button" className="t9-btn t9-btn--ghost-dark t9-btn--small" onClick={() => setIndex((i) => (i + 1) % demos.length)}>
            Next twin
          </button>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ how it works */

type Part = { key: string; name: string; hint: string };

function HowItWorks({
  parts,
  render,
}: {
  parts: Part[];
  render: (key: string) => React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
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
    tabs.current[next]?.focus();
  };
  const current = parts[active];
  return (
    <div className="t9-how">
      <div className="t9-abcd" role="tablist" aria-label="Four parts of every lesson" aria-orientation="vertical">
        {parts.map((part, index) => (
          <button
            key={part.key}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`t9-tab-${part.key}`}
            aria-selected={index === active}
            aria-controls="t9-how-panel"
            tabIndex={index === active ? 0 : -1}
            className="t9-abcd-item"
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKey(event, index)}
          >
            <span className="t9-abcd-key" aria-hidden="true">
              {String.fromCharCode(65 + index)}
            </span>
            <span className="t9-abcd-name">{part.name}</span>
            <span className="t9-abcd-hint">{part.hint}</span>
          </button>
        ))}
      </div>
      <div className="t9-iso" id="t9-how-panel" role="tabpanel" aria-labelledby={`t9-tab-${current.key}`}>
        <div className="t9-iso-plane" aria-hidden="true" />
        <p className="t9-callout" aria-hidden="true">
          <span className="t9-callout-key">{String.fromCharCode(65 + active)}</span>
          <span className="t9-callout-name">{current.name}</span>
          <i />
        </p>
        <div className="t9-iso-device" key={current.key}>
          {render(current.key)}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ home */

export function E9Home() {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const completedLessons = useAppStore((s) => s.completedLessons);
  const lessonProgress = useAppStore((s) => s.lessonProgress);
  const storeHydrated = useAppStore((s) => s.storeHydrated);
  const logDailyActivity = useAppStore((s) => s.logDailyActivity);
  const language = getLanguageDefinition(activeLanguageId);
  const { curriculum, ready, error, retry } = useCurriculum(activeLanguageId);
  const { state, nextLesson } = useCourseRecommendation(activeLanguageId);
  const lessonIndex = useLessonIndex(activeLanguageId);
  const compendium = useCompendium(activeLanguageId);
  const due = useDueCount();
  const { openLesson } = useAppNavigation();
  const [openBands, setOpenBands] = useState<Record<string, boolean>>({});
  const [gateId, setGateId] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    logDailyActivity();
  }, [logDailyActivity]);

  const entries = useMemo(() => lessonIndex.data ?? [], [lessonIndex.data]);
  const indexById = useMemo(() => {
    const map = new Map<number, LessonIndexEntry>();
    for (const entry of entries) map.set(entry.id, entry);
    return map;
  }, [entries]);

  const statusOf = (id: number): NodeStatus => (indexById.has(id) ? ((state.nodes.get(id)?.status as NodeStatus | undefined) ?? "locked") : "unwritten");

  const firstVisit = !mounted
    ? true
    : storeHydrated
      ? completedLessons.length === 0 && Object.keys(lessonProgress).length === 0
      : document.documentElement.getAttribute("data-returning") !== "true";

  const bands = useMemo(() => {
    const gates = [...curriculum.trailGates].sort((a, b) => a.afterTopic - b.afterTopic);
    const groups: Array<{ id: string; label: string; range: string; topics: TopicCluster[]; gate: (typeof gates)[number] | null }> = [];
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

  const trailOrder = useMemo(
    () => curriculum.topics.flatMap((topic) => topicLessons(topic)).filter((lesson) => indexById.has(lesson.id)),
    [curriculum.topics, indexById]
  );

  const countIn = (topics: TopicCluster[]) => {
    let total = 0;
    let done = 0;
    for (const topic of topics) {
      for (const lesson of topicLessons(topic)) {
        if (!indexById.has(lesson.id)) continue;
        total += 1;
        if (completedLessons.includes(lesson.id)) done += 1;
      }
    }
    return { total, done };
  };

  const nextId = nextLesson?.id ?? null;
  const heroRows = useMemo(() => {
    if (!entries.length) return [];
    const start = nextId ? Math.max(0, entries.findIndex((entry) => entry.id === nextId)) : 0;
    return entries.slice(start, start + 5);
  }, [entries, nextId]);

  // The marquee: the words of the next three lessons, English twin beside the target word.
  const upcomingWords = useMemo(() => {
    const words = compendium.data?.words;
    if (!words || !heroRows.length) return [];
    const seen = new Set<string>();
    const out: Array<{ id: string; english: string; target: string; rule: string; gender: string | null }> = [];
    for (const row of heroRows.slice(0, 3)) {
      for (const id of row.word_ids) {
        const word = words[id];
        if (!word || seen.has(id) || id.startsWith("article_")) continue;
        seen.add(id);
        out.push({ id, english: word.english_cognate, target: word.target_word, rule: word.shift_rule, gender: word.gender });
        if (out.length >= 14) return out;
      }
    }
    return out;
  }, [compendium.data, heroRows]);

  const done = completedLessons.length;
  const total = curriculum.lessonCount;
  const wordCount = getWordCount(activeLanguageId);
  const gatesOpen = [...state.gates.values()].filter((gate) => gate.open).length;
  const selectedGate = gateId !== null ? curriculum.trailGates.find((gate) => gate.id === gateId) ?? null : null;
  const demos = language.onboarding.philosophy.demos;

  const openFrom = (id: number) => (event: React.MouseEvent) => {
    if (isModifiedClick(event)) return;
    event.preventDefault();
    openLesson(activeLanguageId, id);
  };

  if (language.status !== "available" || !ready) {
    return (
      <>
        <section className="t9-wrap t9-page-hero" style={{ minHeight: "60vh" }} role={error ? "alert" : "status"}>
          <h1 className="t9-title">
            {language.status !== "available" ? `The ${language.name} course is still being written.` : error ? "The course didn’t load." : "Loading your trail…"}
          </h1>
          {error && (
            <button type="button" className="t9-btn t9-btn--primary" style={{ marginTop: 32 }} onClick={() => (isChunkLoadError(error) ? window.location.reload() : retry())}>
              Try again
            </button>
          )}
        </section>
        <E9Footer />
      </>
    );
  }

  const nextShell = nextLesson;
  const nextEntry = nextShell ? indexById.get(nextShell.id) : undefined;
  const nextMinutes = nextShell ? minutesLabel(getLessonExerciseCount(activeLanguageId, nextShell.id)) : null;
  const startLabel = nextShell ? (lessonProgress[nextShell.id] ? "Continue your lesson" : done ? "Open the next lesson" : "Start your first lesson") : "See the trail";
  const example = nextEntry?.summary.use_example ?? entries[0]?.summary.use_example;
  const exampleWords = example ? example.german.replace(/[.!?]$/, "").split(/\s+/) : [];
  const nextTopic = nextShell ? curriculum.topics.find((topic) => topicLessons(topic).some((lesson) => lesson.id === nextShell.id)) : undefined;

  const parts: Part[] = [
    { key: "twins", name: "Twins", hint: "Every lesson starts from words you already know in English." },
    { key: "patterns", name: "Patterns", hint: "One sound pattern helps you remember a few words at once." },
    { key: "practice", name: "Practice", hint: `Build, type and hear real ${language.name} sentences.` },
    { key: "review", name: "Review", hint: "Words come back just before you would forget them." },
  ];

  const renderPart = (key: string) => {
    if (key === "twins") {
      return (
        <div className="t9-dev">
          <p className="t9-dev-time">
            {pad(demos.length)} <small>twins</small>
          </p>
          <ul className="t9-dev-list">
            {demos.slice(0, 4).map((demo, index) => (
              <li key={demo.english} className={index === 1 ? "t9-iso-slot" : undefined}>
                <span>{demo.english}</span>
                <b lang={activeLanguageId}>{demo.target}</b>
                {index === 1 && (
                  <span className="t9-iso-lift" aria-hidden="true">
                    <span>{demo.english}</span>
                    <b>{demo.target}</b>
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="t9-dev-foot">{language.name} · lesson 1</p>
        </div>
      );
    }
    if (key === "patterns") {
      const demo = demos.find((d) => d.rule !== "direct twin") ?? demos[0];
      const siblings = demos.filter((d) => d.rule === demo.rule);
      return (
        <div className="t9-dev">
          <p className="t9-dev-time">{demo.rule}</p>
          <div className="t9-iso-slot t9-dev-rule">
            <span>{demo.english}</span>
            <ArrowRightIcon />
            <b lang={activeLanguageId}>
              <ShiftedWord english={demo.english} target={demo.target} rule={demo.rule} lang={activeLanguageId} />
            </b>
            <span className="t9-iso-lift" aria-hidden="true">
              <b>{demo.rule}</b>
            </span>
          </div>
          <p className="t9-dev-note">{demo.note}</p>
          <p className="t9-dev-foot">
            {siblings.length} {siblings.length === 1 ? "example" : "examples"} in the intro
          </p>
        </div>
      );
    }
    if (key === "practice") {
      return (
        <div className="t9-dev">
          <p className="t9-dev-time">{example ? <>“{example.english}”</> : "Build it"}</p>
          <div className="t9-dev-answer">
            {exampleWords[0] && (
              <span className="t9-dev-placed" lang={activeLanguageId}>
                {exampleWords[0]}
              </span>
            )}
          </div>
          <div className="t9-dev-tiles">
            {scramble(exampleWords).map((word, index, all) => (
              <span key={`${word}-${index}`} className={index === all.length - 1 ? "t9-iso-slot" : undefined} lang={activeLanguageId}>
                {word}
              </span>
            ))}
          </div>
          <p className="t9-dev-foot">Tap the words in order</p>
        </div>
      );
    }
    return (
      <div className="t9-dev">
        <p className="t9-dev-time">
          {pad(due)} <small>due today</small>
        </p>
        <div className="t9-dev-card">
          <span>In {language.name}?</span>
          <b>{demos[0]?.english ?? "hand"}</b>
        </div>
        <div className="t9-dev-grades">
          <span>Again</span>
          <span>Hard</span>
          <span className="t9-iso-slot">
            <span>Good</span>
            <span className="t9-iso-lift" aria-hidden="true">
              Good
            </span>
          </span>
          <span>Easy</span>
        </div>
        <p className="t9-dev-foot">Hard words come back sooner</p>
      </div>
    );
  };

  return (
    <>
      {/* ------------------------------------------------ hero */}
      <section className="t9-hero" aria-labelledby="t9-hero-h">
        <div className="t9-wrap t9-hero-grid">
          <div className="t9-hero-mark" data-enter>
            <TileMark size="lg" />
          </div>
          <div className="t9-hero-tags" data-enter="2">
            <span className="t9-slash-mark" aria-hidden="true">
              /
            </span>
            <p className="t9-tags">
              <span className="t9-tag t9-tag--key" aria-hidden="true">
                A
              </span>
              <span className="t9-tag">{language.name}</span>
              <span className="t9-tag t9-tag--wide">For English speakers</span>
            </p>
          </div>
          <div className="t9-hero-title" data-enter="2">
            <LiquidType id="t9-hero-h" className="t9-display">
              Learn {language.name} through English
            </LiquidType>
          </div>

          <div className="t9-hero-copy" data-enter="3">
            <p className="t9-lead">
              Start from words you already own, like {demos[0]?.target ?? "Hand"} and {demos[1]?.target ?? "Wasser"}. Then build real sentences, hear them, and keep them with review.
            </p>
            <div className="t9-hero-actions">
              {nextShell ? (
                <a
                  href={expLessonHref(activeLanguageId, nextShell.id, EXP9_ROOT)}
                  className="t9-slash t9-slash--primary"
                  onPointerEnter={() => prefetchLesson(activeLanguageId, nextShell.id)}
                  onFocus={() => prefetchLesson(activeLanguageId, nextShell.id)}
                  onClick={openFrom(nextShell.id)}
                >
                  <Slash>{startLabel}</Slash>
                </a>
              ) : (
                <a href="#t9-trail" className="t9-slash t9-slash--primary">
                  <Slash>{startLabel}</Slash>
                </a>
              )}
              <Link href={`${EXP9_ROOT}/words`} className="t9-slash">
                <Slash>Open the word list</Slash>
              </Link>
            </div>
            <p className="t9-proof">
              <span>{curriculum.totalTopics} topics</span>
              <span>{wordCount} words</span>
              <span>works offline</span>
              <span>no account</span>
            </p>
          </div>

          <div className="t9-hero-stage" data-enter="3">
            {heroRows.length ? (
              <TrailPanel rows={heroRows} nextId={nextId} done={done} total={total} statusOf={statusOf} onOpen={(id) => openLesson(activeLanguageId, id)} />
            ) : (
              <div className="t9-panel t9-panel--trail" role="status">
                <p className="t9-panel-title">Loading the first lessons…</p>
              </div>
            )}
            <TwinPanel demos={demos} languageName={language.name} ttsLocale={language.ttsLocale} languageId={activeLanguageId} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ how it works */}
      <section className="t9-section t9-ground-slate" aria-labelledby="t9-how-h">
        <div className="t9-wrap">
          <div className="t9-how-intro">
            <h2 id="t9-how-h" className="t9-title">
              How a lesson works
            </h2>
            <p className="t9-body">
              Each lesson moves through the same four parts. The English link gets you in the door; the practice is all {language.name}.
            </p>
          </div>
          <hr className="t9-rule t9-rule--short" />
          <HowItWorks parts={parts} render={renderPart} />
        </div>
      </section>

      {/* ------------------------------------------------ your course */}
      <section className="t9-section t9-ground-slate t9-section--joined" aria-labelledby="t9-course-h">
        <div className="t9-wrap">
          <hr className="t9-rule" />
          <div className="t9-split-head">
            <h2 id="t9-course-h" className="t9-title">
              {firstVisit ? "Where to start" : "Your course"}
            </h2>
            <div className="t9-body t9-split-copy">
              <p>
                {firstVisit
                  ? `${curriculum.totalTopics} topics, one small lesson at a time. The first one takes a few minutes and needs no ${language.name} at all.`
                  : `${done} of ${total} lessons done. Pick up the next one, or clear the words that are due first.`}
              </p>
              <p>Everything saves in this browser as you go.</p>
            </div>
          </div>

          <div className="t9-frames">
            <Frame label="Next lesson" className="t9-frame--info">
              <div className="t9-panel t9-panel--info">
                <p className="t9-info-title">{nextShell ? nextShell.title : "The trail is complete"}</p>
                <dl className="t9-info">
                  <div>
                    <dt>Topic</dt>
                    <dd>{nextTopic ? `${pad(nextTopic.id)} · ${nextTopic.title}` : "—"}</dd>
                  </div>
                  <div>
                    <dt>Words</dt>
                    <dd>{nextEntry?.word_ids.length ?? 0} new</dd>
                  </div>
                  <div>
                    <dt>Time</dt>
                    <dd>{nextMinutes ?? "A short lesson"}</dd>
                  </div>
                  <div>
                    <dt>Takeaway</dt>
                    <dd>{nextEntry?.summary.takeaway ?? "Keep it fresh in review."}</dd>
                  </div>
                  <div>
                    <dt>Course</dt>
                    <dd>
                      {done} / {total} lessons
                    </dd>
                  </div>
                </dl>
                {nextShell ? (
                  <a href={expLessonHref(activeLanguageId, nextShell.id, EXP9_ROOT)} className="t9-info-action" onClick={openFrom(nextShell.id)}>
                    <BookOpen aria-hidden="true" />
                    {lessonProgress[nextShell.id] ? "Continue the lesson" : "Open the lesson"}
                    <ArrowRightIcon />
                  </a>
                ) : (
                  <Link href={`${EXP9_ROOT}/review`} className="t9-info-action">
                    <Layers aria-hidden="true" />
                    Keep it fresh in review
                    <ArrowRightIcon />
                  </Link>
                )}
                <div className="t9-info-foot" aria-hidden="true">
                  <TileMark />
                  <span className="t9-info-ver">
                    <b>v9</b>
                    Flieder
                  </span>
                  <span className="t9-dots">
                    {Array.from({ length: 24 }, (_, index) => (
                      <i key={index} data-on={total ? index < Math.round((done / total) * 24) || undefined : undefined} />
                    ))}
                  </span>
                  <span className="t9-info-code">{activeLanguageId.toUpperCase()}</span>
                </div>
              </div>
            </Frame>

            <Frame label="Today" className="t9-frame--tiles">
              <div className="t9-tilegrid">
                <Link href={`${EXP9_ROOT}/review`} className="t9-tile-big">
                  <Layers aria-hidden="true" />
                  <span className="t9-tile-meta">{due ? `${due} due` : "All caught up"}</span>
                  <span className="t9-tile-name">Review</span>
                </Link>
                <Link href={`${EXP9_ROOT}/words`} className="t9-tile-big">
                  <Search aria-hidden="true" />
                  <span className="t9-tile-meta">{wordCount} words</span>
                  <span className="t9-tile-name">Words</span>
                </Link>
                <a href="#t9-trail" className="t9-tile-big">
                  <BookOpen aria-hidden="true" />
                  <span className="t9-tile-meta">{curriculum.totalTopics} topics</span>
                  <span className="t9-tile-name">Trail</span>
                </a>
                <Link href={`${EXP9_ROOT}/settings`} className="t9-tile-big">
                  <SlidersHorizontal aria-hidden="true" />
                  <span className="t9-tile-meta">Saved here</span>
                  <span className="t9-tile-name">Settings</span>
                </Link>
                <div className="t9-tile-stats">
                  <p className="t9-tile-stat">
                    <b>{done}</b>
                    <span>done</span>
                  </p>
                  <p className="t9-tile-stat">
                    <b>{due}</b>
                    <span>due</span>
                  </p>
                  <p className="t9-tile-stat">
                    <b>
                      {gatesOpen}/{curriculum.trailGates.length}
                    </b>
                    <span>gates</span>
                  </p>
                  <button
                    type="button"
                    className="t9-tile-stat t9-tile-stat--btn"
                    onClick={() => {
                      const demo = demos[1] ?? demos[0];
                      if (demo) playTargetAudio(demo.gender ? `${demo.gender} ${demo.target}` : demo.target, language.ttsLocale);
                    }}
                    aria-label={`Hear ${demos[1]?.target ?? "a word"}`}
                  >
                    <Volume2 aria-hidden="true" />
                    <span>hear</span>
                  </button>
                </div>
              </div>
            </Frame>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ moment: the marquee */}
      {(upcomingWords.length > 1 || demos.length > 1) && (
        <section className="t9-band" aria-labelledby="t9-band-h">
          <div className="t9-wrap t9-band-head">
            <h2 id="t9-band-h" className="t9-title t9-title--md">
              {upcomingWords.length ? "Words in your next three lessons" : `First ${language.name} words`}
            </h2>
            <p className="t9-mono">{upcomingWords.length ? `${upcomingWords.length} words` : `${demos.length} twins`}</p>
          </div>
          <WordMarquee
            items={(upcomingWords.length > 1 ? upcomingWords : demos.map((d) => ({ id: d.english, english: d.english, target: d.target, rule: d.rule, gender: d.gender ?? null }))).map((word) => (
              <span key={word.id} className="t9-mq-pair">
                <span className="t9-mq-en">{word.english}</span>
                <span className="t9-mq-target" lang={activeLanguageId}>
                  {word.target}
                </span>
              </span>
            ))}
          />
        </section>
      )}

      {/* ------------------------------------------------ the trail */}
      <section id="t9-trail" className="t9-section t9-ground-slate" aria-labelledby="t9-trail-h">
        <div className="t9-wrap">
          <hr className="t9-rule" />
          <div className="t9-split-head">
            <h2 id="t9-trail-h" className="t9-title">
              The trail
            </h2>
            <div className="t9-body t9-split-copy">
              <p>Every topic in order, grouped where a checkpoint tests you. Open a group to see its lessons.</p>
            </div>
          </div>

          <div className="t9-trail-grid">
            <div className="t9-bands" aria-label={`${language.name} lessons`}>
              {bands.map((band, bandIndex) => {
                const open = openBands[band.id] ?? false;
                const counts = countIn(band.topics);
                const gatePassed = band.gate ? state.gates.get(band.gate.id)?.passed : false;
                const pct = counts.total ? Math.round((counts.done / counts.total) * 100) : 0;
                return (
                  <div key={band.id} className="t9-band-frame" data-open={open}>
                    <button
                      type="button"
                      className="t9-band-head-btn"
                      aria-expanded={open}
                      aria-controls={`${band.id}-body`}
                      onClick={() => setOpenBands((old) => ({ ...old, [band.id]: !old[band.id] }))}
                    >
                      <span className="t9-band-key" aria-hidden="true">
                        {String.fromCharCode(65 + (bandIndex % 26))}
                      </span>
                      <span className="t9-band-title">{band.label}</span>
                      <span className="t9-band-sub">
                        Topics {band.range} · {counts.done} of {counts.total} done
                        {band.gate ? ` · checkpoint ${gatePassed ? "passed" : "ahead"}` : ""}
                      </span>
                      <span className="t9-band-pct">{pct}%</span>
                      <svg className="t9-band-chev" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="t9-band-bar" aria-hidden="true">
                        <i style={{ width: `${pct}%` }} />
                      </span>
                    </button>

                    {open && (
                      <div className="t9-band-body" id={`${band.id}-body`}>
                        {band.topics.map((topic) => (
                          <div key={topic.id} className="t9-topic">
                            <div className="t9-topic-title">
                              <h3>
                                <span className="t9-mono">{pad(topic.id)}</span>
                                {topic.title}
                              </h3>
                              <p>{topic.blurb}</p>
                            </div>
                            <div className="t9-topic-lessons">
                              {topicLessons(topic).map((lesson) => {
                                const status = statusOf(lesson.id);
                                const kind = lesson.spineStory ? "story" : lesson.id === topic.core.id ? "core" : lesson.id >= 5000 ? "branch" : "sprig";
                                const enabled = status === "available" || status === "completed";
                                return (
                                  <button
                                    key={lesson.id}
                                    type="button"
                                    className="t9-chip"
                                    data-status={status}
                                    data-kind={kind}
                                    data-next={lesson.id === nextId || undefined}
                                    disabled={!enabled}
                                    aria-label={`${lesson.title}: ${status === "completed" ? "done" : status === "available" ? "open" : status === "locked" ? "not open yet" : "coming later"}`}
                                    onPointerEnter={() => enabled && prefetchLesson(activeLanguageId, lesson.id)}
                                    onClick={() => openLesson(activeLanguageId, lesson.id)}
                                  >
                                    <span className="t9-chip-key" aria-hidden="true">
                                      {kind === "core" ? "/" : kind === "story" ? "R" : kind === "branch" ? "S" : "+"}
                                    </span>
                                    <span className="t9-chip-label">{lesson.title}</span>
                                  </button>
                                );
                              })}
                              {band.gate && topic.id === band.gate.afterTopic && (
                                <button type="button" className="t9-chip" data-status={gatePassed ? "completed" : "available"} data-kind="gate" onClick={() => setGateId(band.gate!.id)}>
                                  <span className="t9-chip-key" aria-hidden="true">
                                    ✓
                                  </span>
                                  <span className="t9-chip-label">Checkpoint: {band.gate.title.replace(/^The /, "")}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <aside className="t9-minimap-wrap">
              <div className="t9-panel t9-minimap" role="img" aria-label={`Trail map: ${done} of ${trailOrder.length} lessons done`}>
                <div className="t9-minimap-grid">
                  {trailOrder.map((lesson) => {
                    const status = statusOf(lesson.id);
                    return <i key={lesson.id} data-status={status} data-next={lesson.id === nextId || undefined} />;
                  })}
                </div>
              </div>
              <ul className="t9-legend" aria-hidden="true">
                <li data-k="completed">done</li>
                <li data-k="next">next</li>
                <li data-k="available">open</li>
                <li data-k="locked">later</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ close */}
      <section className="t9-close" aria-labelledby="t9-close-h">
        <div className="t9-wrap t9-close-grid">
          <h2 id="t9-close-h" className="t9-close-type">
            Start with the words you already know.
          </h2>
          <div className="t9-close-side">
            <p className="t9-body">
              {nextShell ? `${nextShell.title} is next. ${nextMinutes ?? "A few minutes"}, ${nextEntry?.word_ids.length ?? 0} words.` : "Every lesson is done. Review keeps the words fresh."}
            </p>
            {nextShell ? (
              <a href={expLessonHref(activeLanguageId, nextShell.id, EXP9_ROOT)} className="t9-slash t9-slash--primary" onClick={openFrom(nextShell.id)}>
                <Slash>{lessonProgress[nextShell.id] ? "Continue the lesson" : "Open the next lesson"}</Slash>
              </a>
            ) : (
              <Link href={`${EXP9_ROOT}/review`} className="t9-slash t9-slash--primary">
                <Slash>Go to review</Slash>
              </Link>
            )}
          </div>
        </div>
      </section>

      <E9Footer />

      {selectedGate && state.gates.get(selectedGate.id) && (
        <E9Checkpoint
          gate={selectedGate}
          view={state.gates.get(selectedGate.id)!}
          languageId={activeLanguageId}
          topics={curriculum.topics.filter((topic) => topic.id >= state.gates.get(selectedGate.id)!.fromTopic && topic.id <= selectedGate.afterTopic)}
          onClose={() => setGateId(null)}
        />
      )}
    </>
  );
}
