"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useAppStore } from "@/lib/store";
import { useCurriculum } from "@/data/curriculum-client";
import { getLanguageDefinition } from "@/data/languages";
import { useCourseRecommendation } from "@/lib/use-course-recommendation";
import { useAppNavigation, isModifiedClick } from "@/lib/app-navigation";
import { prefetchLesson, useLessonIndex } from "@/lib/content-client";
import { getLessonExerciseCount } from "@/lib/lesson-effort";
import { isChunkLoadError } from "@/lib/chunk-errors";
import { expLessonHref, EXP7_ROOT } from "@/lib/exp-routes";
import { getWordCount } from "@/data/word-counts";
import type { LessonIndexEntry, LessonShell, TopicCluster } from "@/lib/types";
import { ArrowRightIcon } from "./e7-kit";
import { E7Footer, useDueCount } from "./E7Chrome";
import { ClearedSection } from "./ClearedSection";
import { AssembleStatement } from "./AssembleStatement";

const E7Checkpoint = dynamic(() => import("./E7Checkpoint").then((m) => m.E7Checkpoint), { ssr: false });

function minutesLabel(count: number | undefined): string | null {
  if (!count) return null;
  const minutes = Math.ceil((120 + count * 20) / 60);
  return `${minutes} min`;
}

function topicLessons(topic: TopicCluster): LessonShell[] {
  return [topic.core, ...(topic.stories ?? []), ...topic.sprigs];
}

/* ------------------------------------------------------------------ hero */

function HeroWindow({
  rows,
  nextId,
  total,
  done,
}: {
  rows: LessonIndexEntry[];
  nextId: number | null;
  total: number;
  done: number;
}) {
  return (
    <div className="x7-window">
      <div className="x7-window-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <b style={{ marginLeft: 6 }}>Brücke · your course</b>
        <span style={{ marginLeft: "auto" }}>de</span>
      </div>
      <div className="x7-window-body">
        <div className="x7-window-head">
          <p className="x7-strong" style={{ margin: 0, fontSize: 16 }}>
            Next on the trail
          </p>
          <span className="x7-small">
            {done} / {total} done
          </span>
        </div>
        <div className="x7-window-rows">
          {rows.map((row) => (
            <Link
              key={row.id}
              href={expLessonHref("de", row.id, EXP7_ROOT)}
              className={`x7-window-row${row.id === nextId ? " is-next" : ""}`}
              tabIndex={-1}
              aria-hidden="true"
            >
              <span className="x7-row-no">{String(row.id).padStart(2, "0")}</span>
              <span className="x7-row-title">{row.title}</span>
              {row.id === nextId ? <span className="x7-chip">next</span> : <span className="x7-row-meta">{row.word_ids.length} words</span>}
            </Link>
          ))}
        </div>
        <div className="x7-window-foot">
          <span>Progress saved in this browser</span>
          <span>no account</span>
        </div>
      </div>
      <div className="x7-float" aria-hidden="true">
        <div className="x7-float-top">
          <i />
          one pattern, many words
        </div>
        <div className="x7-float-word">
          water <em>→</em>
        </div>
        <div className="x7-float-rule">
          <span>English</span>
          <span>t → ss</span>
          <span>Wasser</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ home */

export function E7Home() {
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

  const indexById = useMemo(() => {
    const map = new Map<number, LessonIndexEntry>();
    for (const entry of lessonIndex.data ?? []) map.set(entry.id, entry);
    return map;
  }, [lessonIndex.data]);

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
    const entries = lessonIndex.data ?? [];
    if (!entries.length) return [];
    const start = nextId ? Math.max(0, entries.findIndex((entry) => entry.id === nextId)) : 0;
    return entries.slice(start, start + 4);
  }, [lessonIndex.data, nextId]);

  const done = completedLessons.length;
  const total = curriculum.lessonCount;
  const selectedGate = gateId !== null ? curriculum.trailGates.find((gate) => gate.id === gateId) ?? null : null;

  if (language.status !== "available" || !ready) {
    return (
      <>
        <section className="x7-wrap" style={{ padding: "96px var(--x7-margin)", minHeight: "60vh" }} role={error ? "alert" : "status"}>
          <h1 className="x7-head">
            {language.status !== "available" ? `The ${language.name} course is still being written.` : error ? "The course didn’t load." : "Loading your trail…"}
          </h1>
          {error && (
            <button type="button" className="x7-btn" style={{ marginTop: 32 }} onClick={() => (isChunkLoadError(error) ? window.location.reload() : retry())}>
              Try again
            </button>
          )}
        </section>
        <E7Footer />
      </>
    );
  }

  const nextShell = nextLesson;
  const nextMinutes = nextShell ? minutesLabel(getLessonExerciseCount(activeLanguageId, nextShell.id)) : null;

  return (
    <>
      {/* ------------------------------------------------ hero: split */}
      <section className="x7-hero" aria-labelledby="x7-hero-h">
        <div className="x7-wrap x7-hero-grid">
          <div className="x7-hero-text">
            <p className="x7-pill" data-enter>
              <i />
              {language.name} · {curriculum.totalTopics} topics · {getWordCount(activeLanguageId)} words
            </p>
            <h1 id="x7-hero-h" className="x7-display" data-enter="2">
              Learn German through English<span className="x7-h1-soft">.</span>
            </h1>
            <p className="x7-lead" data-enter="3">
              Every German word has an English twin hiding in it. Brücke shows the pattern between them once, and you read a whole family of words.
            </p>
            <div className="x7-hero-actions" data-enter="3">
              {nextShell ? (
                <a
                  href={expLessonHref(activeLanguageId, nextShell.id, EXP7_ROOT)}
                  className="x7-btn x7-btn--primary"
                  onPointerEnter={() => prefetchLesson(activeLanguageId, nextShell.id)}
                  onFocus={() => prefetchLesson(activeLanguageId, nextShell.id)}
                  onClick={(event) => {
                    if (isModifiedClick(event)) return;
                    event.preventDefault();
                    openLesson(activeLanguageId, nextShell.id);
                  }}
                >
                  {lessonProgress[nextShell.id] ? "Continue your lesson" : "Start your first lesson"}
                  <ArrowRightIcon />
                </a>
              ) : (
                <a href="#x7-trail" className="x7-btn x7-btn--primary">
                  See the trail
                  <ArrowRightIcon />
                </a>
              )}
              <Link href={`${EXP7_ROOT}/words`} className="x7-btn">
                Open the word list
              </Link>
            </div>
            <p className="x7-proof" data-enter="4">
              <span>{due ? `${due} words due` : "Review on your schedule"}</span>
              <span>works offline</span>
              <span>no account</span>
            </p>
          </div>
          <div className="x7-hero-art" data-enter="2">
            {heroRows.length ? (
              <HeroWindow rows={heroRows} nextId={nextId} total={total} done={done} />
            ) : (
              <div className="x7-window">
                <div className="x7-window-body" style={{ padding: 24 }} role="status">
                  <p className="x7-small">Loading the first lessons…</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ your course */}
      <section className="x7-section" aria-labelledby="x7-course-h">
        <div className="x7-wrap">
          <div className="x7-home-head">
            <div>
              <p className="x7-label">{firstVisit ? "Where to start" : "Your course"}</p>
              <h2 id="x7-course-h" className="x7-head">
                {firstVisit ? `${language.name}, one topic at a time` : `Pick up where you left off`}
              </h2>
              <p className="x7-small">
                {done} of {total} lessons done · {curriculum.totalTopics} topics
              </p>
            </div>
            <Link href={`${EXP7_ROOT}/review`} className="x7-btn x7-btn--small">
              Review{due ? ` · ${due}` : ""}
            </Link>
          </div>

          <div className="x7-cards">
            <div className="x7-card">
              <p className="x7-label">Lessons done</p>
              <p className="x7-card-figure">
                {done}
                <small>/ {total}</small>
              </p>
              <p className="x7-card-note">One square on the trail each</p>
            </div>
            <div className="x7-card">
              <p className="x7-label">Due today</p>
              <p className="x7-card-figure">{due}</p>
              <p className="x7-card-note">Words ripe for review</p>
            </div>
            <div className="x7-card">
              <p className="x7-label">Course words</p>
              <p className="x7-card-figure">{getWordCount(activeLanguageId)}</p>
              <p className="x7-card-note">English twins mapped to {language.name}</p>
            </div>
            <div className="x7-card">
              <p className="x7-label">Checkpoints</p>
              <p className="x7-card-figure">
                {[...state.gates.values()].filter((gate) => gate.open).length}
                <small>/ {curriculum.trailGates.length}</small>
              </p>
              <p className="x7-card-note">Passed on the way up</p>
            </div>
          </div>

          <div className="x7-next">
            <div className="x7-next-card">
              <div>
                <p className="x7-small">Your next step</p>
                <h2 className="x7-card-h" style={{ marginTop: 12 }}>
                  {nextShell ? nextShell.title : "The trail is complete"}
                </h2>
                {nextShell && (
                  <p className="x7-small" style={{ marginTop: 10 }}>
                    Topic {nextShell.id > 99 ? Math.floor(nextShell.id / 100) : nextShell.id} · {nextMinutes ?? "a short lesson"} ·{" "}
                    {indexById.get(nextShell.id)?.word_ids.length ?? 0} words
                  </p>
                )}
              </div>
              <div className="x7-next-actions">
                {nextShell ? (
                  <a
                    href={expLessonHref(activeLanguageId, nextShell.id, EXP7_ROOT)}
                    className="x7-btn x7-btn--primary"
                    onClick={(event) => {
                      if (isModifiedClick(event)) return;
                      event.preventDefault();
                      openLesson(activeLanguageId, nextShell.id);
                    }}
                  >
                    {lessonProgress[nextShell.id] ? "Continue lesson" : "Open lesson"}
                    <ArrowRightIcon />
                  </a>
                ) : (
                  <Link href={`${EXP7_ROOT}/review`} className="x7-btn x7-btn--primary">
                    Keep it fresh in Review
                    <ArrowRightIcon />
                  </Link>
                )}
                <a href="#x7-trail" className="x7-btn">
                  Browse the trail
                </a>
              </div>
            </div>
            <div className="x7-next-side">
              <div className="x7-mini">
                <h3 className="x7-card-h" style={{ fontSize: 15 }}>Cognates first</h3>
                <p>Start with words you already own: Hand, Finger, Wasser. The shifts come after.</p>
                <Link href={`${EXP7_ROOT}/words`} className="x7-btn x7-btn--small">
                  Open the word list
                </Link>
              </div>
              <div className="x7-mini">
                <h3 className="x7-card-h" style={{ fontSize: 15 }}>Review keeps it</h3>
                <p>Words return just before you would forget them, sooner when they were hard.</p>
                <Link href={`${EXP7_ROOT}/review`} className="x7-btn x7-btn--small">
                  See your decks
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ moment 1 */}
      <ClearedSection
        heading="One rule, a whole word family."
        body="t becomes ss, p becomes ff, th becomes d. Learn the rule once and hundreds of German words stop being new."
        action={
          <Link href={`${EXP7_ROOT}/words`} className="x7-btn">
            Try it on a word
            <ArrowRightIcon />
          </Link>
        }
      />

      {/* ------------------------------------------------ the trail */}
      <section id="x7-trail" className="x7-section" aria-labelledby="x7-trail-h">
        <div className="x7-wrap">
          <div className="x7-section-top">
            <h2 id="x7-trail-h" className="x7-head">
              The whole trail, by checkpoint
            </h2>
            <p className="x7-body">
              Every topic in order, grouped where a checkpoint tests you. Open a group to see its lessons.
            </p>
          </div>

          <div aria-label={`${language.name} lessons`}>
            {bands.map((band) => {
              const open = openBands[band.id] ?? false;
              const counts = countIn(band.topics);
              const gatePassed = band.gate ? state.gates.get(band.gate.id)?.passed : false;
              return (
                <div key={band.id} className="x7-band" data-open={open}>
                  <button
                    type="button"
                    className="x7-band-head"
                    aria-expanded={open}
                    aria-controls={`${band.id}-body`}
                    onClick={() => setOpenBands((old) => ({ ...old, [band.id]: !old[band.id] }))}
                  >
                    <span className="x7-band-no">{band.range}</span>
                    <span className="x7-band-title">{band.label}</span>
                    <span className="x7-band-sub">
                      {band.topics.length} topics · {counts.done} of {counts.total} lessons done
                      {band.gate ? ` · checkpoint ${gatePassed ? "passed" : "ahead"}` : ""}
                    </span>
                    <span className="x7-band-meta">
                      {counts.total ? `${Math.round((counts.done / counts.total) * 100)}%` : "0%"}
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="x7-band-bar" aria-hidden="true">
                      <i style={{ width: `${counts.total ? (counts.done / counts.total) * 100 : 0}%` }} />
                    </span>
                  </button>

                  {open && (
                    <div className="x7-band-body" id={`${band.id}-body`}>
                      <div className="x7-topics">
                        {band.topics.map((topic) => (
                          <div key={topic.id} className="x7-topic">
                            <div className="x7-topic-title">
                              <h3>
                                <span className="x7-num" style={{ marginRight: 8, color: "var(--x7-muted)", fontWeight: 400 }}>
                                  {String(topic.id).padStart(2, "0")}
                                </span>
                                {topic.title}
                              </h3>
                              <p>{topic.blurb}</p>
                            </div>
                            <div className="x7-topic-lessons">
                              {topicLessons(topic).map((lesson) => {
                                const view = state.nodes.get(lesson.id);
                                const authored = indexById.has(lesson.id);
                                const status = authored ? view?.status ?? "locked" : "unwritten";
                                const kind = lesson.spineStory ? "story" : lesson.id === topic.core.id ? "core" : lesson.id >= 5000 ? "branch" : "sprig";
                                const enabled = status === "available" || status === "completed";
                                return (
                                  <button
                                    key={lesson.id}
                                    type="button"
                                    className="x7-lesson"
                                    data-status={status}
                                    data-kind={kind}
                                    data-next={lesson.id === nextId || undefined}
                                    disabled={!enabled}
                                    aria-label={`${lesson.title}: ${status === "completed" ? "done" : status === "available" ? "open" : status === "locked" ? "not open yet" : "coming later"}`}
                                    onPointerEnter={() => enabled && prefetchLesson(activeLanguageId, lesson.id)}
                                    onClick={() => openLesson(activeLanguageId, lesson.id)}
                                  >
                                    <span className="x7-lesson-no">{kind === "core" ? String(topic.id).padStart(2, "0") : kind === "story" ? "read" : kind === "branch" ? "side" : "extra"}</span>
                                    <span>{lesson.title}</span>
                                  </button>
                                );
                              })}
                              {band.gate && topic.id === band.gate.afterTopic && (
                                <button
                                  type="button"
                                  className="x7-lesson"
                                  data-status={gatePassed ? "completed" : "available"}
                                  data-kind="gate"
                                  onClick={() => setGateId(band.gate!.id)}
                                >
                                  <span className="x7-lesson-no">gate</span>
                                  <span>{band.gate.title.replace(/^The /, "")}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ moment 2 */}
      <section className="x7-statement" aria-labelledby="x7-statement-h">
        <div className="x7-wrap x7-statement-grid">
          <h2 id="x7-statement-h" className="sr-only">
            Why cognates work
          </h2>
          <AssembleStatement lines={["English is already", "half of German."]} />
          <p className="x7-statement-sub">
            The two languages split from one family, so thousands of words kept the same bones. Brücke teaches the sound rules that connect them, then drills the German that does not match.
          </p>
          <div className="x7-statement-figure" aria-hidden="true">
            <b>9</b>
            <span>sound families in the atlas</span>
            <span>p → ff · t → ss · th → d</span>
          </div>
          <div style={{ gridColumn: "1 / -1", marginTop: 32 }}>
            <Link href={EXP7_ROOT} className="x7-btn">
              Start at the bottom of the trail
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      <E7Footer />

      {selectedGate && state.gates.get(selectedGate.id) && (
        <E7Checkpoint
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

function rangeLabel(topics: TopicCluster[]): string {
  const first = topics[0]?.id ?? 1;
  const last = topics[topics.length - 1]?.id ?? first;
  return first === last ? `${first}` : `${first}–${last}`;
}
