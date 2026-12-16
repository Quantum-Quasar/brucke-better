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
import { prefetchLesson, useLessonIndex } from "@/lib/content-client";
import { getLessonExerciseCount } from "@/lib/lesson-effort";
import { isChunkLoadError } from "@/lib/chunk-errors";
import { playTargetAudio } from "@/lib/audio";
import { expLessonHref, EXP11_ROOT } from "@/lib/exp-routes";
import { getWordCount } from "@/data/word-counts";
import type { LessonIndexEntry, LessonShell, TopicCluster } from "@/lib/types";
import { ArrowRightIcon, PressMark, ShiftedWord } from "./e11-kit";
import { E11Footer, useDueCount } from "./E11Chrome";

const E11Checkpoint = dynamic(() => import("./E11Checkpoint").then((m) => m.E11Checkpoint), { ssr: false });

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
function scramble<T>(items: T[]): T[] {
  if (items.length < 3) return [...items].reverse();
  return [...items.slice(1), items[0]];
}

/* ------------------------------------------------------------------ hero panels */

function JobList({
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
    <div className="x11-jobs">
      <div className="x11-jobs-head">
        <div>
          <p className="x11-jobs-kicker">Nächste Bögen · Next lessons</p>
          <p className="x11-jobs-title">On the press</p>
        </div>
        <span className="x11-jobs-total x11-num" aria-label={`${done} of ${total} lessons done`}>
          {done}/{total}
        </span>
      </div>
      <div className="x11-jobs-bar" aria-hidden="true">
        <i style={{ width: `${total ? Math.max(5, (done / total) * 100) : 5}%` }} />
      </div>
      <ul className="x11-jobs-rows">
        {rows.map((row) => {
          const status = statusOf(row.id);
          const open = status === "available" || status === "completed";
          return (
            <li key={row.id}>
              <button
                type="button"
                className="x11-jobrow"
                data-status={status}
                data-next={row.id === nextId || undefined}
                disabled={!open}
                onClick={() => onOpen(row.id)}
                aria-label={`${row.title}${row.id === nextId ? ", next" : status === "completed" ? ", done" : !open ? ", not open yet" : ""}`}
              >
                <span className="x11-jobrow-mark" aria-hidden="true" />
                <span className="x11-jobrow-name">{row.title}</span>
                <span className="x11-jobrow-meta">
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

function PressProof({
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
    <div className="x11-proof-card">
      <div className="x11-proof-head">
        <p className="x11-proof-tag">
          <PressMark />
          Probe · Word twin
        </p>
        <span className="x11-mono">
          {pad(index + 1)}/{pad(demos.length)}
        </span>
      </div>
      <div className="x11-proof-pair">
        <div>
          <span className="x11-field-label">English</span>
          <p className="x11-proof-en">{demo.english}</p>
        </div>
        <ArrowRightIcon />
        <div>
          <span className="x11-field-label">{languageName}</span>
          <p className="x11-proof-target" lang={languageId}>
            {demo.gender && <span className="x11-gender">{demo.gender} </span>}
            <ShiftedWord english={demo.english} target={demo.target} rule={demo.rule} lang={languageId} />
          </p>
        </div>
      </div>
      <div className="x11-proof-rule">
        <span aria-hidden="true">↳</span> {demo.rule}
      </div>
      <div className="x11-proof-foot">
        <span className="x11-mono">1:1 twin · hear it in {languageName}</span>
        <div className="x11-proof-actions">
          {demos.length > 1 && (
            <button type="button" className="x11-btn x11-btn--small" onClick={() => setIndex((i) => (i + 1) % demos.length)}>
              Next proof
            </button>
          )}
          <button type="button" className="x11-btn x11-btn--primary x11-btn--small" onClick={() => playTargetAudio(spoken, ttsLocale)}>
            <Volume2 width={15} height={15} aria-hidden="true" />
            Hear it
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ how it works */

type Part = { key: string; name: string; hint: string };

/** The composing stick: click movable word types to set the example sentence. */
function SentenceStamp({ words, hint, lang }: { words: string[]; hint?: string; lang: string }) {
  const pool = useMemo(() => scramble(words).map((text, i) => ({ id: `${i}-${text}`, text })), [words]);
  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);

  const complete = picked.length === pool.length && pool.length > 0;
  const placed = picked.map((i) => pool[i]?.text ?? "");

  const pick = (index: number) => {
    if (picked.includes(index)) return;
    setPicked((old) => [...old, index]);
    setResult(null);
  };
  const unpick = (slot: number) => {
    setPicked((old) => old.filter((_, s) => s !== slot));
    setResult(null);
  };
  const reset = () => {
    setPicked([]);
    setResult(null);
  };
  const check = () => {
    if (!complete) return;
    setResult(placed.every((word, i) => word === words[i]) ? "right" : "wrong");
  };

  if (!pool.length) {
    return <p className="x11-demo-note">The next lesson’s sentence appears here as soon as the course loads.</p>;
  }

  return (
    <div className="x11-setbox">
      <p className="x11-demo-kicker">
        {hint ? <>“{hint}”</> : "Set the sentence"}
      </p>
      <div className="x11-setbox-line" aria-label="Your sentence" aria-live="polite">
        {placed.length === 0 ? (
          <span className="x11-setbox-slot x11-setbox-slot--empty">Tap the words in order</span>
        ) : (
          placed.map((word, slot) => (
            <button
              key={`${word}-${slot}`}
              type="button"
              className="x11-setbox-slot x11-setbox-slot--filled"
              onClick={() => unpick(slot)}
              aria-label={`Remove ${word} from slot ${slot + 1}`}
              lang={lang}
            >
              {word}
            </button>
          ))
        )}
      </div>
      <div className="x11-setbox-pool" aria-label="Word types">
        {pool.map((tile, index) => (
          <button
            key={tile.id}
            type="button"
            className="x11-sort"
            data-picked={picked.includes(index) || undefined}
            disabled={picked.includes(index)}
            onClick={() => pick(index)}
            lang={lang}
          >
            {tile.text}
          </button>
        ))}
      </div>
      <div className="x11-setbox-actions">
        <button type="button" className="x11-btn x11-btn--primary x11-btn--small" disabled={!complete} onClick={check}>
          Check the sentence
        </button>
        <button type="button" className="x11-btn x11-btn--small" disabled={!picked.length} onClick={reset}>
          Clear the stick
        </button>
        <span className="x11-setbox-msg" data-state={result ?? undefined} role="status">
          {result === "right"
            ? "Satz steht! That is the sentence."
            : result === "wrong"
              ? "Not yet — pull a word off and try another order."
              : ""}
        </span>
      </div>
    </div>
  );
}

function ProcessTabs({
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
    <div className="x11-process">
      <div className="x11-process-tabs" role="tablist" aria-label="Four parts of every lesson">
        {parts.map((part, index) => (
          <button
            key={part.key}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`x11-tab-${part.key}`}
            aria-selected={index === active}
            aria-controls="x11-process-panel"
            tabIndex={index === active ? 0 : -1}
            className="x11-process-tab"
            data-active={index === active || undefined}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKey(event, index)}
          >
            <span className="x11-process-num" aria-hidden="true">
              {pad(index + 1)}
            </span>
            <span className="x11-process-name">{part.name}</span>
            <span className="x11-process-hint">{part.hint}</span>
          </button>
        ))}
      </div>
      <div className="x11-process-panel" id="x11-process-panel" role="tabpanel" aria-labelledby={`x11-tab-${current.key}`}>
        <div className="x11-process-in" key={current.key}>
          {render(current.key)}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ sheet map */

interface Band {
  id: string;
  label: string;
  range: string;
  topics: TopicCluster[];
  gate: { id: number; title: string; afterTopic: number } | null;
}

function SheetMap({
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
  return (
    <div className="x11-map-plate">
      <div className="x11-map-head">
        <span className="x11-plate-tag">Druckbogen · Press sheet</span>
        <span className="x11-mono x11-num">
          {done}/{total} set
        </span>
      </div>
      <div className="x11-map-rows" role="img" aria-label={`Course press sheet: ${done} of ${total} lessons done`}>
        {bands.map((band, bandIndex) => {
          const lessons = band.topics.flatMap(topicLessons).filter((lesson) => statusOf(lesson.id) !== "unwritten");
          const bandDone = lessons.filter((lesson) => statusOf(lesson.id) === "completed").length;
          return (
            <div key={band.id} className="x11-map-row">
              <div className="x11-map-rowhead">
                <span className="x11-map-letter">{String.fromCharCode(65 + (bandIndex % 26))}</span>
                <span className="x11-map-range">{band.range}</span>
              </div>
              <div className="x11-map-cells" aria-hidden="true">
                {lessons.map((lesson) => {
                  const status = statusOf(lesson.id);
                  return (
                    <i
                      key={lesson.id}
                      className="x11-map-cell"
                      data-status={status}
                      data-next={lesson.id === nextId || undefined}
                    />
                  );
                })}
              </div>
              <span className="x11-map-rowpct x11-mono x11-num">
                {lessons.length ? `${bandDone}/${lessons.length}` : "0/0"}
              </span>
            </div>
          );
        })}
      </div>
      <ul className="x11-legend" aria-hidden="true">
        <li data-k="completed">set</li>
        <li data-k="next">next</li>
        <li data-k="available">open</li>
        <li data-k="locked">later</li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ home */

export function E11Home() {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const completedLessons = useAppStore((s) => s.completedLessons);
  const lessonProgress = useAppStore((s) => s.lessonProgress);
  const storeHydrated = useAppStore((s) => s.storeHydrated);
  const logDailyActivity = useAppStore((s) => s.logDailyActivity);
  const language = getLanguageDefinition(activeLanguageId);
  const { curriculum, ready, error, retry } = useCurriculum(activeLanguageId);
  const { state, nextLesson } = useCourseRecommendation(activeLanguageId);
  const lessonIndex = useLessonIndex(activeLanguageId);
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
        <section className="x11-wrap x11-page-hero" style={{ minHeight: "60vh" }} role={error ? "alert" : "status"}>
          <h1 className="x11-title">
            {language.status !== "available"
              ? `The ${language.name} course is still being written.`
              : error
                ? "The course didn’t load."
                : "Loading your trail…"}
          </h1>
          {error && (
            <button type="button" className="x11-btn x11-btn--primary" style={{ marginTop: 32 }} onClick={() => (isChunkLoadError(error) ? window.location.reload() : retry())}>
              Try again
            </button>
          )}
        </section>
        <E11Footer />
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
          <p className="x11-demo-kicker">
            <b>{pad(demos.length)}</b> twins in the intro
          </p>
          <ul className="x11-demo-twinlist">
            {demos.slice(0, 4).map((demo, index) => (
              <li key={demo.english}>
                <span className="x11-demo-idx" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <span className="x11-demo-en">{demo.english}</span>
                <ArrowRightIcon />
                <span className="x11-demo-target" lang={activeLanguageId}>
                  {demo.gender && <span className="x11-gender">{demo.gender} </span>}
                  {demo.target}
                </span>
              </li>
            ))}
          </ul>
          <p className="x11-demo-foot">{language.name} · lesson 1</p>
        </>
      );
    }
    if (key === "patterns") {
      const demo = demos.find((d) => d.rule !== "direct twin") ?? demos[0];
      const siblings = demos.filter((d) => d.rule === demo.rule);
      return (
        <>
          <p className="x11-demo-kicker">{demo.rule}</p>
          <div className="x11-demo-pattern">
            <span className="x11-demo-en">{demo.english}</span>
            <ArrowRightIcon />
            <span className="x11-demo-target x11-demo-target--big" lang={activeLanguageId}>
              <ShiftedWord english={demo.english} target={demo.target} rule={demo.rule} lang={activeLanguageId} />
            </span>
          </div>
          <p className="x11-demo-note">{demo.note}</p>
          <p className="x11-demo-foot">
            {siblings.length} {siblings.length === 1 ? "example" : "examples"} in the intro
          </p>
        </>
      );
    }
    if (key === "practice") {
      return (
        <SentenceStamp
          key={`${activeLanguageId}-${example?.german ?? "none"}`}
          words={exampleWords}
          hint={example?.english}
          lang={activeLanguageId}
        />
      );
    }
    return (
      <div className="x11-demo-review">
        <p className="x11-demo-kicker">
          <b>{pad(due)}</b> due today
        </p>
        <div className="x11-demo-card">
          <span>In {language.name}?</span>
          <b>{demos[0]?.english ?? "hand"}</b>
        </div>
        <div className="x11-demo-grades">
          <span>Again</span>
          <span>Hard</span>
          <span data-on="true">Good</span>
          <span>Easy</span>
        </div>
        <p className="x11-demo-foot">Hard words come back sooner</p>
      </div>
    );
  };

  return (
    <>
      {/* ------------------------------------------------ hero */}
      <section className="x11-hero" aria-labelledby="x11-hero-h">
        <div className="x11-wrap x11-hero-grid">
          <div className="x11-hero-copy" data-enter>
            <p className="x11-hero-kicker">
              <span className="x11-kicker-tag">Ausgabe 11</span>
              <span>{language.name} for English speakers</span>
            </p>
            <h1 id="x11-hero-h" className="x11-display">
              Learn {language.name} <em className="x11-display-em">through English</em>
            </h1>
            <p className="x11-lead x11-hero-lead">
              Start from words you already own, like {demos[0]?.target ?? "Hand"} and {demos[1]?.target ?? "Wasser"}. Then build real sentences, hear them, and keep them with review.
            </p>
            <div className="x11-hero-actions">
              {nextShell ? (
                <a
                  href={expLessonHref(activeLanguageId, nextShell.id, EXP11_ROOT)}
                  className="x11-btn x11-btn--primary x11-btn--lg"
                  onPointerEnter={() => prefetchLesson(activeLanguageId, nextShell.id)}
                  onFocus={() => prefetchLesson(activeLanguageId, nextShell.id)}
                  onClick={openFrom(nextShell.id)}
                >
                  {startLabel}
                  <ArrowRightIcon />
                </a>
              ) : (
                <a href="#x11-trail" className="x11-btn x11-btn--primary x11-btn--lg">
                  {startLabel}
                  <ArrowRightIcon />
                </a>
              )}
              <Link href={`${EXP11_ROOT}/words`} className="x11-btn x11-btn--lg">
                Open the word list
              </Link>
            </div>
            <p className="x11-proof">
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

          <div className="x11-hero-stage" data-enter="2">
            {heroRows.length ? (
              <JobList
                rows={heroRows}
                nextId={nextId}
                done={done}
                total={total}
                statusOf={statusOf}
                onOpen={(id) => openLesson(activeLanguageId, id)}
              />
            ) : (
              <div className="x11-jobs" role="status">
                <p className="x11-jobs-title">Loading the first lessons…</p>
              </div>
            )}
            <PressProof demos={demos} languageName={language.name} ttsLocale={language.ttsLocale} languageId={activeLanguageId} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ how it works */}
      <section className="x11-section x11-section--how" aria-labelledby="x11-how-h">
        <div className="x11-wrap">
          <div className="x11-section-head">
            <h2 id="x11-how-h" className="x11-title">
              How a lesson works
            </h2>
            <p className="x11-body x11-section-copy">
              Each lesson moves through the same four parts. The English link gets you in the door; the practice is all {language.name}.
            </p>
          </div>
          <ProcessTabs parts={parts} render={renderPart} />
        </div>
      </section>

      {/* ------------------------------------------------ your course */}
      <section className="x11-section x11-section--course" aria-labelledby="x11-course-h">
        <div className="x11-wrap">
          <div className="x11-section-head">
            <h2 id="x11-course-h" className="x11-title">
              {firstVisit ? "Where to start" : "Your course"}
            </h2>
            <p className="x11-body x11-section-copy">
              {firstVisit
                ? `${curriculum.totalTopics} topics, one small lesson at a time. The first one takes a few minutes and needs no ${language.name} at all.`
                : `${done} of ${total} lessons done. Pick up the next one, or clear the words that are due first.`}
            </p>
          </div>

          <div className="x11-course-grid">
            <article className="x11-ticket">
              <div className="x11-ticket-head">
                <span className="x11-plate-tag">Auftrag · Next lesson</span>
                <span className="x11-ticket-no x11-mono">№ {activeLanguageId.toUpperCase()}-{nextShell ? pad(nextShell.id) : "00"}</span>
              </div>
              <p className="x11-ticket-title">{nextShell ? nextShell.title : "The trail is complete"}</p>
              <dl className="x11-info">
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
                <a href={expLessonHref(activeLanguageId, nextShell.id, EXP11_ROOT)} className="x11-btn x11-btn--primary" onClick={openFrom(nextShell.id)}>
                  <BookOpen aria-hidden="true" />
                  {lessonProgress[nextShell.id] ? "Continue the lesson" : "Open the lesson"}
                  <ArrowRightIcon />
                </a>
              ) : (
                <Link href={`${EXP11_ROOT}/review`} className="x11-btn x11-btn--primary">
                  <Layers aria-hidden="true" />
                  Keep it fresh in review
                  <ArrowRightIcon />
                </Link>
              )}
              <div className="x11-ticket-foot">
                <span className="x11-progress-dots" aria-hidden="true">
                  {Array.from({ length: 24 }, (_, index) => (
                    <i key={index} data-on={total ? index < Math.round((done / total) * 24) || undefined : undefined} />
                  ))}
                </span>
                <span className="x11-mono x11-num">
                  {done} / {total} lessons
                </span>
              </div>
            </article>

            <div className="x11-inks">
              <Link href={`${EXP11_ROOT}/review`} className="x11-ink-card" data-tone="red">
                <span className="x11-ink-bar" aria-hidden="true" />
                <Layers aria-hidden="true" />
                <span className="x11-ink-meta">{due ? `${due} due` : "All caught up"}</span>
                <span className="x11-ink-name">Review</span>
              </Link>
              <Link href={`${EXP11_ROOT}/words`} className="x11-ink-card" data-tone="blue">
                <span className="x11-ink-bar" aria-hidden="true" />
                <Search aria-hidden="true" />
                <span className="x11-ink-meta">{wordCount} words</span>
                <span className="x11-ink-name">Words</span>
              </Link>
              <a href="#x11-trail" className="x11-ink-card" data-tone="gold">
                <span className="x11-ink-bar" aria-hidden="true" />
                <BookOpen aria-hidden="true" />
                <span className="x11-ink-meta">{curriculum.totalTopics} topics</span>
                <span className="x11-ink-name">Trail</span>
              </a>
              <Link href={`${EXP11_ROOT}/settings`} className="x11-ink-card" data-tone="ink">
                <span className="x11-ink-bar" aria-hidden="true" />
                <SlidersHorizontal aria-hidden="true" />
                <span className="x11-ink-meta">Saved here</span>
                <span className="x11-ink-name">Settings</span>
              </Link>
              <div className="x11-stats">
                <p className="x11-stat">
                  <b>{done}</b>
                  <span>done</span>
                </p>
                <p className="x11-stat">
                  <b>{due}</b>
                  <span>due</span>
                </p>
                <p className="x11-stat">
                  <b>
                    {gatesOpen}/{curriculum.trailGates.length}
                  </b>
                  <span>gates</span>
                </p>
                <button
                  type="button"
                  className="x11-stat x11-stat--btn"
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

      {/* ------------------------------------------------ specimen band */}
      {demos.length > 0 && (
        <section className="x11-specimen" aria-labelledby="x11-specimen-h">
          <div className="x11-wrap x11-specimen-in">
            <div className="x11-specimen-grid">
              <div>
                <p className="x11-specimen-meta">Schriftprobe · Type specimen</p>
                <h2 id="x11-specimen-h" className="x11-specimen-line" lang={activeLanguageId}>
                  {demos.slice(0, 4).map((d) => d.target).join(" · ")}
                </h2>
                <p className="x11-specimen-sub">Set in {language.name}, read with words you already know in English.</p>
              </div>
              <ul className="x11-specimen-words">
                {demos.slice(0, 4).map((demo, index) => (
                  <li key={demo.english} className="x11-specimen-word">
                    <span className="x11-mono" aria-hidden="true">
                      {pad(index + 1)}
                    </span>
                    <b lang={activeLanguageId}>{demo.target}</b>
                    <span>{demo.english}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------ the trail */}
      <section id="x11-trail" className="x11-section x11-section--trail" aria-labelledby="x11-trail-h">
        <div className="x11-wrap">
          <div className="x11-section-head">
            <h2 id="x11-trail-h" className="x11-title">
              The trail
            </h2>
            <p className="x11-body x11-section-copy">
              Every topic in order, gathered into <em>bögen</em> — press sheets — where a checkpoint tests you. Open a sheet to see its lessons.
            </p>
          </div>

          <div className="x11-trail-grid">
            <div className="x11-sheets" aria-label={`${language.name} lessons`}>
              {bands.map((band, bandIndex) => {
                const open = openBands[band.id] ?? false;
                const counts = countIn(band.topics);
                const gatePassed = band.gate ? state.gates.get(band.gate.id)?.passed : false;
                const pct = counts.total ? Math.round((counts.done / counts.total) * 100) : 0;
                return (
                  <div key={band.id} className="x11-sheet" data-open={open || undefined}>
                    <button
                      type="button"
                      className="x11-sheet-head"
                      aria-expanded={open}
                      aria-controls={`${band.id}-body`}
                      onClick={() => setOpenBands((old) => ({ ...old, [band.id]: !old[band.id] }))}
                    >
                      <span className="x11-sheet-num" aria-hidden="true">
                        {pad(bandIndex + 1)}
                      </span>
                      <span className="x11-sheet-main">
                        <span className="x11-sheet-title">{band.label}</span>
                        <span className="x11-sheet-sub">
                          Topics {band.range} · {counts.done} of {counts.total} done
                          {band.gate ? ` · checkpoint ${gatePassed ? "passed" : "ahead"}` : ""}
                        </span>
                      </span>
                      <span className="x11-sheet-pct x11-num">{pct}%</span>
                      <svg className="x11-chev" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="x11-sheet-bar" aria-hidden="true">
                        <i style={{ width: `${pct}%` }} />
                      </span>
                    </button>

                    {open && (
                      <div className="x11-sheet-body" id={`${band.id}-body`}>
                        {band.topics.map((topic) => (
                          <div key={topic.id} className="x11-topic">
                            <div className="x11-topic-title">
                              <h3>
                                <span className="x11-topic-num">{pad(topic.id)}</span>
                                {topic.title}
                              </h3>
                              <p>{topic.blurb}</p>
                            </div>
                            <div className="x11-topic-lessons">
                              {topicLessons(topic).map((lesson) => {
                                const status = statusOf(lesson.id);
                                const kind = lesson.spineStory ? "story" : lesson.id === topic.core.id ? "core" : lesson.id >= 5000 ? "branch" : "sprig";
                                const enabled = status === "available" || status === "completed";
                                const kindLabel = kind === "core" ? "Main" : kind === "story" ? "Story" : kind === "branch" ? "Side path" : "Practice";
                                return (
                                  <button
                                    key={lesson.id}
                                    type="button"
                                    className="x11-lesson-row"
                                    data-status={status}
                                    data-kind={kind}
                                    data-next={lesson.id === nextId || undefined}
                                    disabled={!enabled}
                                    aria-label={`${lesson.title}: ${status === "completed" ? "done" : status === "available" ? "open" : status === "locked" ? "not open yet" : "coming later"}`}
                                    onPointerEnter={() => enabled && prefetchLesson(activeLanguageId, lesson.id)}
                                    onClick={() => openLesson(activeLanguageId, lesson.id)}
                                  >
                                    <span className="x11-lesson-mark" aria-hidden="true" />
                                    <span className="x11-lesson-kind">{kindLabel}</span>
                                    <span className="x11-lesson-name">{lesson.title}</span>
                                    <span className="x11-lesson-state">
                                      {status === "completed" ? "Done" : status === "available" ? (lesson.id === nextId ? "Next" : "Open") : status === "locked" ? "Later" : "Coming later"}
                                    </span>
                                  </button>
                                );
                              })}
                              {band.gate && topic.id === band.gate.afterTopic && (
                                <button
                                  type="button"
                                  className="x11-lesson-row x11-lesson-row--gate"
                                  data-status={gatePassed ? "completed" : "available"}
                                  onClick={() => setGateId(band.gate!.id)}
                                >
                                  <span className="x11-lesson-mark" aria-hidden="true" />
                                  <span className="x11-lesson-kind">Checkpoint</span>
                                  <span className="x11-lesson-name">{band.gate.title.replace(/^The /, "")}</span>
                                  <span className="x11-lesson-state">{gatePassed ? "Passed" : "Open"}</span>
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

            <aside className="x11-trail-guide">
              <SheetMap bands={bands} statusOf={statusOf} nextId={nextId} done={done} total={trailOrder.length} />
            </aside>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ close */}
      <section className="x11-close" aria-labelledby="x11-close-h">
        <div className="x11-wrap x11-close-grid">
          <div className="x11-close-lead">
            <p className="x11-kicker">
              <span className="x11-kicker-tag">Bogen 01</span>
              Start setting
            </p>
            <h2 id="x11-close-h" className="x11-close-type">
              Start with the words you already know.
            </h2>
          </div>
          <div className="x11-close-side">
            <p className="x11-body">
              {nextShell
                ? `${nextShell.title} is next. ${nextMinutes ?? "A few minutes"}, ${nextEntry?.word_ids.length ?? 0} words.`
                : "Every lesson is done. Review keeps the words fresh."}
            </p>
            {nextShell ? (
              <a href={expLessonHref(activeLanguageId, nextShell.id, EXP11_ROOT)} className="x11-btn x11-btn--primary x11-btn--lg" onClick={openFrom(nextShell.id)}>
                {lessonProgress[nextShell.id] ? "Continue the lesson" : "Open the next lesson"}
                <ArrowRightIcon />
              </a>
            ) : (
              <Link href={`${EXP11_ROOT}/review`} className="x11-btn x11-btn--primary x11-btn--lg">
                Go to review
                <ArrowRightIcon />
              </Link>
            )}
          </div>
        </div>
      </section>

      <E11Footer />

      {selectedGate && state.gates.get(selectedGate.id) && (
        <E11Checkpoint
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
