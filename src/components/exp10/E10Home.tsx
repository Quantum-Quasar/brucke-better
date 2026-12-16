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
import { expLessonHref, EXP10_ROOT } from "@/lib/exp-routes";
import { getWordCount } from "@/data/word-counts";
import type { LessonIndexEntry, LessonShell, TopicCluster } from "@/lib/types";
import { ArrowRightIcon, LineMark, RouteBullet, ShiftedWord } from "./e10-kit";
import { E10Footer, useDueCount } from "./E10Chrome";
import { WordLine } from "./WordLine";

const E10Checkpoint = dynamic(() => import("./E10Checkpoint").then((m) => m.E10Checkpoint), { ssr: false });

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

function DepartureBoard({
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
    <div className="x10-board">
      <div className="x10-board-head">
        <div>
          <p className="x10-board-kicker">
            <i aria-hidden="true" />
            Next departures
          </p>
          <p className="x10-board-title">Your next lessons</p>
        </div>
        <span className="x10-board-total x10-num" aria-label={`${done} of ${total} lessons done`}>
          {done}/{total}
        </span>
      </div>
      <div className="x10-board-progress" aria-hidden="true">
        <i style={{ width: `${total ? Math.max(6, (done / total) * 100) : 6}%` }} />
      </div>
      <ul className="x10-board-rows">
        {rows.map((row) => {
          const status = statusOf(row.id);
          const open = status === "available" || status === "completed";
          return (
            <li key={row.id}>
              <button
                type="button"
                className="x10-board-row"
                data-status={status}
                data-next={row.id === nextId || undefined}
                disabled={!open}
                onClick={() => onOpen(row.id)}
                aria-label={`${row.title}${row.id === nextId ? ", next" : status === "completed" ? ", done" : !open ? ", not open yet" : ""}`}
              >
                <span className="x10-board-dot" aria-hidden="true" />
                <span className="x10-board-name">{row.title}</span>
                <span className="x10-board-meta">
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

function TwinTicket({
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
    <div className="x10-twin">
      <div className="x10-twin-head">
        <p className="x10-twin-title">
          <LineMark />
          Word twin
        </p>
        <span className="x10-mono">
          {pad(index + 1)}/{pad(demos.length)}
        </span>
      </div>
      <div className="x10-twin-pair">
        <div>
          <span className="x10-field-label">English</span>
          <p className="x10-twin-en">{demo.english}</p>
        </div>
        <ArrowRightIcon />
        <div>
          <span className="x10-field-label">{languageName}</span>
          <p className="x10-twin-target" lang={languageId}>
            {demo.gender && <span className="x10-gender">{demo.gender} </span>}
            <ShiftedWord english={demo.english} target={demo.target} rule={demo.rule} lang={languageId} />
          </p>
        </div>
      </div>
      <div className="x10-twin-foot">
        <p className="x10-twin-rule">{demo.rule}</p>
        <div className="x10-twin-actions">
          <button type="button" className="x10-btn x10-btn--primary x10-btn--small" onClick={() => playTargetAudio(spoken, ttsLocale)}>
            <Volume2 width={15} height={15} aria-hidden="true" />
            Hear it
          </button>
          {demos.length > 1 && (
            <button type="button" className="x10-btn x10-btn--small" onClick={() => setIndex((i) => (i + 1) % demos.length)}>
              Next twin
            </button>
          )}
        </div>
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
    <div className="x10-how" style={{ ["--x10-at" as string]: `${active / Math.max(1, parts.length - 1)}` }}>
      <div className="x10-line-tabs" role="tablist" aria-label="Four parts of every lesson">
        {parts.map((part, index) => (
          <button
            key={part.key}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`x10-tab-${part.key}`}
            aria-selected={index === active}
            aria-controls="x10-how-panel"
            tabIndex={index === active ? 0 : -1}
            className="x10-stop-tab"
            data-active={index === active || undefined}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKey(event, index)}
          >
            <span className="x10-stop-tab-dot" aria-hidden="true">
              {index + 1}
            </span>
            <span className="x10-stop-tab-name">{part.name}</span>
            <span className="x10-stop-tab-hint">{part.hint}</span>
          </button>
        ))}
      </div>
      <div className="x10-demo" id="x10-how-panel" role="tabpanel" aria-labelledby={`x10-tab-${current.key}`}>
        <div className="x10-demo-in" key={current.key}>
          {render(current.key)}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ transit map */

interface Band {
  id: string;
  label: string;
  range: string;
  topics: TopicCluster[];
  gate: { id: number; title: string; afterTopic: number } | null;
}

function NetworkMap({
  bands,
  statusOf,
  nextId,
  done,
  total,
}: {
  bands: Band[];
  statusOf: (id: number) => NodeStatus;
  nextId: number | null;
  done: number;
  total: number;
}) {
  const width = 340;
  const rowHeight = 38;
  const startY = 20;
  const rows = bands.map((band, bandIndex) => ({
    band,
    bandIndex,
    lessons: band.topics.flatMap(topicLessons).map((lesson) => ({ id: lesson.id, status: statusOf(lesson.id) })),
  }));
  const height = startY + rows.length * rowHeight + 4;
  const x0 = 44;
  const x1 = width - 16;

  return (
    <div className="x10-map-plate">
      <div className="x10-map-head">
        <span className="x10-plate-tag">Network map</span>
        <span className="x10-mono x10-num">
          {done}/{total} stops
        </span>
      </div>
      <svg className="x10-map" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Course network: ${done} of ${total} stops done`}>
        {rows.map((row, i) => {
          const y = startY + i * rowHeight;
          const count = row.lessons.length;
          const xs = count <= 1 ? [(x0 + x1) / 2] : row.lessons.map((_, k) => x0 + (k * (x1 - x0)) / (count - 1));
          return (
            <g key={row.band.id}>
              <circle cx={17} cy={y} r={11} className="x10-map-bullet" data-line={String(row.bandIndex % 5)} />
              <text x={17} y={y + 3.5} textAnchor="middle" className="x10-map-key">
                {String.fromCharCode(65 + (row.bandIndex % 26))}
              </text>
              <line
                x1={x0}
                y1={y}
                x2={x1}
                y2={y}
                className="x10-map-line"
                data-line={String(row.bandIndex % 5)}
                strokeWidth={6}
                strokeLinecap="round"
              />
              {row.lessons.map((lesson, k) => (
                <circle
                  key={lesson.id}
                  cx={xs[k]}
                  cy={y}
                  r={lesson.id === nextId ? 6 : 4.5}
                  className="x10-map-dot"
                  data-status={lesson.status}
                  data-next={lesson.id === nextId || undefined}
                />
              ))}
            </g>
          );
        })}
      </svg>
      <ul className="x10-legend" aria-hidden="true">
        <li data-k="completed">done</li>
        <li data-k="next">next</li>
        <li data-k="available">open</li>
        <li data-k="locked">later</li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ home */

export function E10Home() {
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

  const statusOf = (id: number): NodeStatus =>
    indexById.has(id) ? ((state.nodes.get(id)?.status as NodeStatus | undefined) ?? "locked") : "unwritten";

  const firstVisit = !mounted
    ? true
    : storeHydrated
      ? completedLessons.length === 0 && Object.keys(lessonProgress).length === 0
      : document.documentElement.getAttribute("data-returning") !== "true";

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

  // The word line: the words of the next three lessons, English twin beside the target word.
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
        <section className="x10-wrap x10-page-hero" style={{ minHeight: "60vh" }} role={error ? "alert" : "status"}>
          <h1 className="x10-title">
            {language.status !== "available"
              ? `The ${language.name} course is still being written.`
              : error
                ? "The course didn’t load."
                : "Loading your trail…"}
          </h1>
          {error && (
            <button type="button" className="x10-btn x10-btn--primary" style={{ marginTop: 32 }} onClick={() => (isChunkLoadError(error) ? window.location.reload() : retry())}>
              Try again
            </button>
          )}
        </section>
        <E10Footer />
      </>
    );
  }

  const nextShell = nextLesson;
  const nextEntry = nextShell ? indexById.get(nextShell.id) : undefined;
  const nextMinutes = nextShell ? minutesLabel(getLessonExerciseCount(activeLanguageId, nextShell.id)) : null;
  const startLabel = nextShell
    ? lessonProgress[nextShell.id]
      ? "Continue your lesson"
      : done
        ? "Open the next lesson"
        : "Start your first lesson"
    : "See the trail";
  const example = nextEntry?.summary.use_example ?? entries[0]?.summary.use_example;
  const exampleWords = example ? example.german.replace(/[.!?]$/, "").split(/\s+/) : [];
  const nextTopic = nextShell
    ? curriculum.topics.find((topic) => topicLessons(topic).some((lesson) => lesson.id === nextShell.id))
    : undefined;

  const parts: Part[] = [
    { key: "twins", name: "Twins", hint: "Every lesson starts from words you already know in English." },
    { key: "patterns", name: "Patterns", hint: "One sound pattern helps you remember a few words at once." },
    { key: "practice", name: "Practice", hint: `Build, type and hear real ${language.name} sentences.` },
    { key: "review", name: "Review", hint: "Words come back just before you would forget them." },
  ];

  const renderPart = (key: string) => {
    if (key === "twins") {
      return (
        <>
          <p className="x10-demo-kicker">
            <b>{pad(demos.length)}</b> twins in the intro
          </p>
          <ul className="x10-demo-twinlist">
            {demos.slice(0, 4).map((demo, index) => (
              <li key={demo.english}>
                <span className="x10-demo-idx" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <span className="x10-demo-en">{demo.english}</span>
                <ArrowRightIcon />
                <span className="x10-demo-target-demo" lang={activeLanguageId}>
                  {demo.gender && <span className="x10-gender">{demo.gender} </span>}
                  {demo.target}
                </span>
              </li>
            ))}
          </ul>
          <p className="x10-demo-foot">{language.name} · lesson 1</p>
        </>
      );
    }
    if (key === "patterns") {
      const demo = demos.find((d) => d.rule !== "direct twin") ?? demos[0];
      const siblings = demos.filter((d) => d.rule === demo.rule);
      return (
        <>
          <p className="x10-demo-kicker">{demo.rule}</p>
          <div className="x10-demo-pattern">
            <span className="x10-demo-en">{demo.english}</span>
            <ArrowRightIcon />
            <span className="x10-demo-target-demo x10-demo-target-demo--big" lang={activeLanguageId}>
              <ShiftedWord english={demo.english} target={demo.target} rule={demo.rule} lang={activeLanguageId} />
            </span>
          </div>
          <p className="x10-demo-note">{demo.note}</p>
          <p className="x10-demo-foot">
            {siblings.length} {siblings.length === 1 ? "example" : "examples"} in the intro
          </p>
        </>
      );
    }
    if (key === "practice") {
      return (
        <>
          <p className="x10-demo-kicker">{example ? <>“{example.english}”</> : "Build it"}</p>
          <div className="x10-demo-answer">
            {exampleWords[0] && (
              <span className="x10-demo-placed" lang={activeLanguageId}>
                {exampleWords[0]}
              </span>
            )}
          </div>
          <div className="x10-demo-tiles">
            {scramble(exampleWords).map((word, index) => (
              <span key={`${word}-${index}`} lang={activeLanguageId}>
                {word}
              </span>
            ))}
          </div>
          <p className="x10-demo-foot">Tap the words in order</p>
        </>
      );
    }
    return (
      <>
        <p className="x10-demo-kicker">
          <b>{pad(due)}</b> due today
        </p>
        <div className="x10-demo-prompt">
          <span>In {language.name}?</span>
          <b>{demos[0]?.english ?? "hand"}</b>
        </div>
        <div className="x10-demo-grades">
          <span>Again</span>
          <span>Hard</span>
          <span data-on="true">Good</span>
          <span>Easy</span>
        </div>
        <p className="x10-demo-foot">Hard words come back sooner</p>
      </>
    );
  };

  return (
    <>
      {/* ------------------------------------------------ hero */}
      <section className="x10-hero" aria-labelledby="x10-hero-h">
        <div className="x10-wrap x10-hero-grid">
          <div className="x10-hero-copy" data-enter>
            <p className="x10-hero-kicker">
              <span className="x10-bullet x10-bullet--lg" data-line="1" aria-hidden="true">
                U10
              </span>
              <span>{language.name} for English speakers</span>
            </p>
            <h1 id="x10-hero-h" className="x10-display">
              Learn {language.name} through English
            </h1>
            <p className="x10-lead x10-hero-lead">
              Start from words you already own, like {demos[0]?.target ?? "Hand"} and {demos[1]?.target ?? "Wasser"}. Then build real sentences, hear them, and keep them with review.
            </p>
            <div className="x10-hero-actions">
              {nextShell ? (
                <a
                  href={expLessonHref(activeLanguageId, nextShell.id, EXP10_ROOT)}
                  className="x10-btn x10-btn--primary x10-btn--lg"
                  onPointerEnter={() => prefetchLesson(activeLanguageId, nextShell.id)}
                  onFocus={() => prefetchLesson(activeLanguageId, nextShell.id)}
                  onClick={openFrom(nextShell.id)}
                >
                  {startLabel}
                  <ArrowRightIcon />
                </a>
              ) : (
                <a href="#x10-trail" className="x10-btn x10-btn--primary x10-btn--lg">
                  {startLabel}
                  <ArrowRightIcon />
                </a>
              )}
              <Link href={`${EXP10_ROOT}/words`} className="x10-btn x10-btn--lg">
                Open the word list
              </Link>
            </div>
            <p className="x10-proof">
              <span>
                <b>{curriculum.totalTopics}</b> topics
              </span>
              <span>
                <b>{wordCount}</b> words
              </span>
              <span>works offline</span>
              <span>no account</span>
            </p>
          </div>

          <div className="x10-hero-stage" data-enter="2">
            {heroRows.length ? (
              <DepartureBoard
                rows={heroRows}
                nextId={nextId}
                done={done}
                total={total}
                statusOf={statusOf}
                onOpen={(id) => openLesson(activeLanguageId, id)}
              />
            ) : (
              <div className="x10-board" role="status">
                <p className="x10-board-title">Loading the first lessons…</p>
              </div>
            )}
            <TwinTicket demos={demos} languageName={language.name} ttsLocale={language.ttsLocale} languageId={activeLanguageId} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ how it works */}
      <section className="x10-section x10-section--how" aria-labelledby="x10-how-h">
        <div className="x10-wrap">
          <div className="x10-section-head">
            <h2 id="x10-how-h" className="x10-title">
              How a lesson works
            </h2>
            <p className="x10-body x10-section-copy">
              Each lesson moves through the same four parts. The English link gets you in the door; the practice is all {language.name}.
            </p>
          </div>
          <HowItWorks parts={parts} render={renderPart} />
        </div>
      </section>

      {/* ------------------------------------------------ your course */}
      <section className="x10-section x10-section--course" aria-labelledby="x10-course-h">
        <div className="x10-wrap">
          <div className="x10-section-head">
            <h2 id="x10-course-h" className="x10-title">
              {firstVisit ? "Where to start" : "Your course"}
            </h2>
            <p className="x10-body x10-section-copy">
              {firstVisit
                ? `${curriculum.totalTopics} topics, one small lesson at a time. The first one takes a few minutes and needs no ${language.name} at all.`
                : `${done} of ${total} lessons done. Pick up the next one, or clear the words that are due first.`}
            </p>
          </div>

          <div className="x10-course-grid">
            <article className="x10-next-plate">
              <div className="x10-plate-head">
                <span className="x10-plate-tag">Next lesson</span>
                <span className="x10-mono">{activeLanguageId.toUpperCase()}</span>
              </div>
              <p className="x10-next-title">{nextShell ? nextShell.title : "The trail is complete"}</p>
              <dl className="x10-info">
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
              </dl>
              {nextShell ? (
                <a href={expLessonHref(activeLanguageId, nextShell.id, EXP10_ROOT)} className="x10-btn x10-btn--primary" onClick={openFrom(nextShell.id)}>
                  <BookOpen aria-hidden="true" />
                  {lessonProgress[nextShell.id] ? "Continue the lesson" : "Open the lesson"}
                  <ArrowRightIcon />
                </a>
              ) : (
                <Link href={`${EXP10_ROOT}/review`} className="x10-btn x10-btn--primary">
                  <Layers aria-hidden="true" />
                  Keep it fresh in review
                  <ArrowRightIcon />
                </Link>
              )}
              <div className="x10-next-foot">
                <span className="x10-progress-dots" aria-hidden="true">
                  {Array.from({ length: 24 }, (_, index) => (
                    <i key={index} data-on={total ? index < Math.round((done / total) * 24) || undefined : undefined} />
                  ))}
                </span>
                <span className="x10-mono x10-num">
                  {done} / {total} lessons
                </span>
              </div>
            </article>

            <div className="x10-tilegrid">
              <Link href={`${EXP10_ROOT}/review`} className="x10-tile-big" data-line="1">
                <span className="x10-tile-bar" aria-hidden="true" />
                <Layers aria-hidden="true" />
                <span className="x10-tile-meta">{due ? `${due} due` : "All caught up"}</span>
                <span className="x10-tile-name">Review</span>
              </Link>
              <Link href={`${EXP10_ROOT}/words`} className="x10-tile-big" data-line="0">
                <span className="x10-tile-bar" aria-hidden="true" />
                <Search aria-hidden="true" />
                <span className="x10-tile-meta">{wordCount} words</span>
                <span className="x10-tile-name">Words</span>
              </Link>
              <a href="#x10-trail" className="x10-tile-big" data-line="2">
                <span className="x10-tile-bar" aria-hidden="true" />
                <BookOpen aria-hidden="true" />
                <span className="x10-tile-meta">{curriculum.totalTopics} topics</span>
                <span className="x10-tile-name">Trail</span>
              </a>
              <Link href={`${EXP10_ROOT}/settings`} className="x10-tile-big" data-line="3">
                <span className="x10-tile-bar" aria-hidden="true" />
                <SlidersHorizontal aria-hidden="true" />
                <span className="x10-tile-meta">Saved here</span>
                <span className="x10-tile-name">Settings</span>
              </Link>
              <div className="x10-tile-stats">
                <p className="x10-tile-stat">
                  <b>{done}</b>
                  <span>done</span>
                </p>
                <p className="x10-tile-stat">
                  <b>{due}</b>
                  <span>due</span>
                </p>
                <p className="x10-tile-stat">
                  <b>
                    {gatesOpen}/{curriculum.trailGates.length}
                  </b>
                  <span>gates</span>
                </p>
                <button
                  type="button"
                  className="x10-tile-stat x10-tile-stat--btn"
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
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ moment: the word line */}
      {(upcomingWords.length > 1 || demos.length > 1) && (
        <section className="x10-band" aria-labelledby="x10-band-h">
          <div className="x10-wrap x10-band-head">
            <h2 id="x10-band-h" className="x10-title x10-title--md">
              {upcomingWords.length ? "Words in your next three lessons" : `First ${language.name} words`}
            </h2>
            <p className="x10-mono">{upcomingWords.length ? `${upcomingWords.length} words` : `${demos.length} twins`}</p>
          </div>
          <WordLine
            items={(upcomingWords.length > 1
              ? upcomingWords
              : demos.map((d) => ({ id: d.english, english: d.english, target: d.target, rule: d.rule, gender: d.gender ?? null }))
            ).map((word, index) => (
              <span key={word.id} className="x10-mq-pair">
                <span className="x10-mq-dot" data-line={String(index % 5)} aria-hidden="true" />
                <span className="x10-mq-en">{word.english}</span>
                <span className="x10-mq-target" lang={activeLanguageId}>
                  {word.gender && <span className="x10-gender">{word.gender} </span>}
                  {word.target}
                </span>
              </span>
            ))}
          />
        </section>
      )}

      {/* ------------------------------------------------ the trail */}
      <section id="x10-trail" className="x10-section x10-section--trail" aria-labelledby="x10-trail-h">
        <div className="x10-wrap">
          <div className="x10-section-head">
            <h2 id="x10-trail-h" className="x10-title">
              The trail
            </h2>
            <p className="x10-body x10-section-copy">
              Every topic in order, grouped where a checkpoint tests you. Open a route line to see its stations.
            </p>
          </div>

          <div className="x10-trail-grid">
            <div className="x10-lines" aria-label={`${language.name} lessons`}>
              {bands.map((band, bandIndex) => {
                const open = openBands[band.id] ?? false;
                const counts = countIn(band.topics);
                const gatePassed = band.gate ? state.gates.get(band.gate.id)?.passed : false;
                const pct = counts.total ? Math.round((counts.done / counts.total) * 100) : 0;
                return (
                  <div key={band.id} className="x10-line" data-open={open || undefined}>
                    <button
                      type="button"
                      className="x10-line-head"
                      aria-expanded={open}
                      aria-controls={`${band.id}-body`}
                      onClick={() => setOpenBands((old) => ({ ...old, [band.id]: !old[band.id] }))}
                    >
                      <RouteBullet line={bandIndex} label={String.fromCharCode(65 + (bandIndex % 26))} />
                      <span className="x10-line-main">
                        <span className="x10-line-title">{band.label}</span>
                        <span className="x10-line-sub">
                          Topics {band.range} · {counts.done} of {counts.total} done
                          {band.gate ? ` · checkpoint ${gatePassed ? "passed" : "ahead"}` : ""}
                        </span>
                      </span>
                      <span className="x10-line-pct x10-num">{pct}%</span>
                      <svg className="x10-chev" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="x10-line-bar" aria-hidden="true" data-line={String(bandIndex % 5)}>
                        <i style={{ width: `${pct}%` }} />
                      </span>
                    </button>

                    {open && (
                      <div className="x10-line-body" id={`${band.id}-body`}>
                        {band.topics.map((topic) => (
                          <div key={topic.id} className="x10-topic">
                            <div className="x10-topic-title">
                              <h3>
                                <span className="x10-topic-num">{pad(topic.id)}</span>
                                {topic.title}
                              </h3>
                              <p>{topic.blurb}</p>
                            </div>
                            <div className="x10-topic-lessons">
                              {topicLessons(topic).map((lesson) => {
                                const status = statusOf(lesson.id);
                                const kind = lesson.spineStory ? "story" : lesson.id === topic.core.id ? "core" : lesson.id >= 5000 ? "branch" : "sprig";
                                const enabled = status === "available" || status === "completed";
                                const kindLabel = kind === "core" ? "Main" : kind === "story" ? "Story" : kind === "branch" ? "Side path" : "Practice";
                                return (
                                  <button
                                    key={lesson.id}
                                    type="button"
                                    className="x10-stop"
                                    data-status={status}
                                    data-kind={kind}
                                    data-next={lesson.id === nextId || undefined}
                                    disabled={!enabled}
                                    aria-label={`${lesson.title}: ${status === "completed" ? "done" : status === "available" ? "open" : status === "locked" ? "not open yet" : "coming later"}`}
                                    onPointerEnter={() => enabled && prefetchLesson(activeLanguageId, lesson.id)}
                                    onClick={() => openLesson(activeLanguageId, lesson.id)}
                                  >
                                    <span className="x10-stop-dot" aria-hidden="true" />
                                    <span className="x10-stop-kind">{kindLabel}</span>
                                    <span className="x10-stop-name">{lesson.title}</span>
                                    <span className="x10-stop-state">
                                      {status === "completed" ? "Done" : status === "available" ? (lesson.id === nextId ? "Next" : "Open") : status === "locked" ? "Later" : "Coming later"}
                                    </span>
                                  </button>
                                );
                              })}
                              {band.gate && topic.id === band.gate.afterTopic && (
                                <button
                                  type="button"
                                  className="x10-stop x10-stop--gate"
                                  data-status={gatePassed ? "completed" : "available"}
                                  onClick={() => setGateId(band.gate!.id)}
                                >
                                  <span className="x10-stop-dot" aria-hidden="true" />
                                  <span className="x10-stop-kind">Checkpoint</span>
                                  <span className="x10-stop-name">{band.gate.title.replace(/^The /, "")}</span>
                                  <span className="x10-stop-state">{gatePassed ? "Passed" : "Open"}</span>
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

            <aside className="x10-trail-guide">
              <NetworkMap
                bands={bands}
                statusOf={statusOf}
                nextId={nextId}
                done={trailOrder.filter((lesson) => completedLessons.includes(lesson.id)).length}
                total={trailOrder.length}
              />
            </aside>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ close */}
      <section className="x10-close" aria-labelledby="x10-close-h">
        <div className="x10-wrap x10-close-grid">
          <div className="x10-close-lead">
            <p className="x10-kicker">
              <span className="x10-bullet x10-bullet--lg" data-line="1" aria-hidden="true">
                U10
              </span>
              Next departure
            </p>
            <h2 id="x10-close-h" className="x10-close-type">
              Start with the words you already know.
            </h2>
          </div>
          <div className="x10-close-side">
            <p className="x10-body">
              {nextShell
                ? `${nextShell.title} is next. ${nextMinutes ?? "A few minutes"}, ${nextEntry?.word_ids.length ?? 0} words.`
                : "Every lesson is done. Review keeps the words fresh."}
            </p>
            {nextShell ? (
              <a href={expLessonHref(activeLanguageId, nextShell.id, EXP10_ROOT)} className="x10-btn x10-btn--primary x10-btn--lg" onClick={openFrom(nextShell.id)}>
                {lessonProgress[nextShell.id] ? "Continue the lesson" : "Open the next lesson"}
                <ArrowRightIcon />
              </a>
            ) : (
              <Link href={`${EXP10_ROOT}/review`} className="x10-btn x10-btn--primary x10-btn--lg">
                Go to review
                <ArrowRightIcon />
              </Link>
            )}
          </div>
        </div>
      </section>

      <E10Footer />

      {selectedGate && state.gates.get(selectedGate.id) && (
        <E10Checkpoint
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
