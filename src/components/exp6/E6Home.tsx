"use client";

/*
 * Brücke — experimental UI 6 (/exp-ui6), "The Workbench".
 * Taste-skill software pattern adapted to the app: the hero is the first
 * screen alone, and the real next lesson is its app-frame — live product UI
 * you can start from, not a mock. One width (1120px, equal edges) for every
 * section, one accent (spruce) on the next action only, hairline rows,
 * tabular numbers. One dealt moment: the word-highlight section, where a
 * demo pair is set large and choosing it shows how the word changed.
 */

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { BookOpen, Check, GitBranch, Lock, ScrollText, Sprout } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useCurriculum } from "@/data/curriculum-client";
import { getLanguageDefinition } from "@/data/languages";
import { getWordCount } from "@/data/word-counts";
import { useCourseRecommendation } from "@/lib/use-course-recommendation";
import { useAppNavigation, isModifiedClick } from "@/lib/app-navigation";
import { prefetchLesson, useLessonIndex } from "@/lib/content-client";
import { getLessonExerciseCount } from "@/lib/lesson-effort";
import { isChunkLoadError } from "@/lib/chunk-errors";
import { expLessonHref, EXP6_ROOT } from "@/lib/exp-routes";
import type { LessonIndexEntry, LessonShell, TopicCluster, TrailBranch } from "@/lib/types";
import type { NodeView } from "@/lib/trail-map";
import { E6Bar, E6Footer, useDueCount } from "./E6Chrome";
import { ArrowRightIcon, minutesLabel, ShiftedWord, StarMark } from "./e6-kit";

const E6Checkpoint = dynamic(() => import("./E6Checkpoint").then((m) => m.E6Checkpoint), { ssr: false });

type RowKind = "core" | "story" | "sprig" | "branch";

interface ChapterRow {
  shell: LessonShell;
  kind: RowKind;
  required: boolean;
  branchTitle?: string;
}

const KIND_ICON = { core: BookOpen, story: ScrollText, sprig: Sprout, branch: GitBranch } as const;

function kindLabel(row: ChapterRow): string {
  if (row.kind === "core") return "Main lesson";
  if (row.kind === "story") return "Reading story";
  if (row.kind === "sprig") return row.required ? "Required practice" : "Extra practice";
  return row.required ? "Required grammar" : "Side path";
}

function chapterRows(topic: TopicCluster, branches: TrailBranch[]): ChapterRow[] {
  const rows: ChapterRow[] = [{ shell: topic.core, kind: "core", required: true }];
  for (const sprig of topic.sprigs) rows.push({ shell: sprig, kind: "sprig", required: Boolean(sprig.required) });
  const owners = new Set([topic.core.id, ...topic.sprigs.map((s) => s.id)]);
  for (const branch of branches) {
    if (!owners.has(branch.attach)) continue;
    for (const lesson of branch.lessons) {
      rows.push({ shell: lesson, kind: "branch", required: Boolean(branch.required), branchTitle: branch.title });
    }
  }
  for (const story of topic.stories ?? []) rows.push({ shell: story, kind: "story", required: true });
  return rows;
}

export function E6Home() {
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
  const [gateId, setGateId] = useState<number | null>(null);

  useEffect(() => {
    logDailyActivity();
  }, [logDailyActivity]);

  const indexById = useMemo(() => {
    const map = new Map<number, LessonIndexEntry>();
    for (const entry of lessonIndex.data ?? []) map.set(entry.id, entry);
    return map;
  }, [lessonIndex.data]);

  // Server render shows the first-visit copy; after mount, trust the store (or
  // the pre-paint hint from the root layout until the store has hydrated).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const firstVisit = !mounted
    ? true
    : storeHydrated
      ? completedLessons.length === 0 && Object.keys(lessonProgress).length === 0
      : document.documentElement.getAttribute("data-returning") !== "true";

  const nextTopicId = useMemo(() => {
    if (!nextLesson) return 1;
    for (const topic of curriculum.topics) {
      if (chapterRows(topic, curriculum.trailBranches).some((row) => row.shell.id === nextLesson.id)) return topic.id;
    }
    return 1;
  }, [nextLesson, curriculum]);

  if (language.status !== "available" || !ready) {
    return (
      <>
        <E6Bar />
        <section className="u6-wrap" style={{ paddingBlock: 120, minHeight: "70vh" }} role={error ? "alert" : "status"}>
          <h1 className="u6-head">
            {language.status !== "available"
              ? `The ${language.name} course is still being written.`
              : error
                ? "The course didn’t load."
                : "Loading your course…"}
          </h1>
          {language.status !== "available" && (
            <p className="u6-lead" style={{ marginTop: 24 }}>
              Your progress here is kept separately. Switch language in the bar above to keep learning.
            </p>
          )}
          {error && (
            <button
              type="button"
              className="u6-btn"
              style={{ marginTop: 32 }}
              onClick={() => (isChunkLoadError(error) ? window.location.reload() : retry())}
            >
              {isChunkLoadError(error) ? "Reload the page" : "Try loading again"}
            </button>
          )}
        </section>
      </>
    );
  }

  const gatesAfter = new Map<number, (typeof curriculum.trailGates)[number]>();
  for (const gate of curriculum.trailGates) gatesAfter.set(gate.afterTopic, gate);
  const selectedGate = gateId !== null ? curriculum.trailGates.find((gate) => gate.id === gateId) ?? null : null;
  const wordsTotal = getWordCount(activeLanguageId);

  return (
    <>
      <E6Bar />
      <Hero
        languageName={language.name}
        firstVisit={firstVisit}
        nextLesson={nextLesson}
        nextTopic={curriculum.topics.find((t) => t.id === nextTopicId) ?? null}
        nextEntry={nextLesson ? indexById.get(nextLesson.id) : undefined}
        completed={completedLessons.length}
        lessonCount={curriculum.lessonCount}
        totalTopics={curriculum.totalTopics}
        wordsTotal={wordsTotal}
        due={due}
      />

      <WordMoment languageName={language.name} languageId={activeLanguageId} />

      <div className="u6-wrap u6-trail" id="trail">
        <div className="u6-trail-head">
          <h2 className="u6-head">The {language.name} trail</h2>
          <p className="u6-body u6-num">
            {completedLessons.length} of {curriculum.lessonCount} lessons done · {curriculum.totalTopics} topics
          </p>
        </div>
        {curriculum.topics.map((topic) => (
          <React.Fragment key={topic.id}>
            <TopicSection
              topic={topic}
              rows={chapterRows(topic, curriculum.trailBranches)}
              nodes={state.nodes}
              indexById={indexById}
              current={topic.id === nextTopicId}
            />
            {gatesAfter.has(topic.id) && (
              <GateBand
                title={gatesAfter.get(topic.id)!.title}
                passed={Boolean(state.gates.get(gatesAfter.get(topic.id)!.id)?.passed)}
                fromTopic={state.gates.get(gatesAfter.get(topic.id)!.id)?.fromTopic}
                toTopic={gatesAfter.get(topic.id)!.afterTopic}
                onOpen={() => setGateId(gatesAfter.get(topic.id)!.id)}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      <E6Footer />

      {selectedGate && state.gates.get(selectedGate.id) && (
        <E6Checkpoint
          gate={selectedGate}
          view={state.gates.get(selectedGate.id)!}
          languageId={activeLanguageId}
          topics={curriculum.topics.filter(
            (t) => t.id >= state.gates.get(selectedGate.id)!.fromTopic && t.id <= selectedGate.afterTopic
          )}
          onClose={() => setGateId(null)}
        />
      )}
    </>
  );
}

/* ------------------------------------------------------------------ hero */

interface HeroProps {
  languageName: string;
  firstVisit: boolean;
  nextLesson: LessonShell | null;
  nextTopic: TopicCluster | null;
  nextEntry?: LessonIndexEntry;
  completed: number;
  lessonCount: number;
  totalTopics: number;
  wordsTotal: number;
  due: number;
}

function Hero({ languageName, firstVisit, nextLesson, nextTopic, nextEntry, completed, lessonCount, totalTopics, wordsTotal, due }: HeroProps) {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const { openLesson } = useAppNavigation();
  const exercises = nextLesson ? getLessonExerciseCount(activeLanguageId, nextLesson.id) : undefined;
  const minutes = minutesLabel(exercises);
  const pct = lessonCount > 0 ? Math.round((completed / lessonCount) * 100) : 0;

  const start = (event: React.MouseEvent) => {
    if (!nextLesson || isModifiedClick(event)) return;
    event.preventDefault();
    openLesson(activeLanguageId, nextLesson.id);
  };

  return (
    <section className="u6-homehero" aria-labelledby="u6-hero-title">
      <div className="u6-wrap u6-homehero-grid">
        <div className="u6-homehero-copy">
          <p className="u6-kicker" data-enter style={{ "--i": 0 } as React.CSSProperties}>
            Brücke · {languageName} course
          </p>
          <h1 id="u6-hero-title" className="u6-display" data-enter style={{ "--i": 1 } as React.CSSProperties}>
            Learn {languageName} through words you already know.
          </h1>
          <p className="u6-homehero-fact u6-num" data-enter style={{ "--i": 2 } as React.CSSProperties}>
            {lessonCount} lessons · {wordsTotal.toLocaleString()} words · {totalTopics} topics
          </p>
          <p className="u6-homehero-lead" data-enter style={{ "--i": 3 } as React.CSSProperties}>
            {firstVisit
              ? "Every lesson starts from an English word you own and shows the one sound change that turns it into its twin."
              : `${completed} of ${lessonCount} lessons done. Your next lesson is ready in the panel.`}
          </p>
          <div className="u6-homehero-actions" data-enter style={{ "--i": 4 } as React.CSSProperties}>
            {due > 0 ? (
              <Link href={`${EXP6_ROOT}/review`} className="u6-btn u6-btn--paper">
                Review {due} {due === 1 ? "word" : "words"}
                <ArrowRightIcon />
              </Link>
            ) : (
              <a href="#trail" className="u6-btn u6-btn--paper">
                Browse the trail
                <ArrowRightIcon />
              </a>
            )}
            <a href="#words-you-own" className="u6-btn u6-btn--ghostlight">
              See three word pairs
            </a>
          </div>
        </div>

        <div className="u6-frame" data-enter style={{ "--i": 3 } as React.CSSProperties} aria-label={nextLesson ? "Your next lesson" : "Course complete"}>
          {nextLesson ? (
            <>
              <div className="u6-frame-top u6-num">
                <span>Up next</span>
                <span>
                  {nextTopic ? `Topic ${nextTopic.id} of ${totalTopics}` : "Your trail"}
                </span>
              </div>
              <p className="u6-frame-title">{nextLesson.title}</p>
              {nextEntry?.subtitle && <p className="u6-body">{nextEntry.subtitle}</p>}
              {nextEntry?.summary.use_example.german && (
                <div className="u6-frame-example">
                  <p className="u6-lead-strong" lang={activeLanguageId}>
                    {nextEntry.summary.use_example.german}
                  </p>
                  <p className="u6-body">By the end you can say this: “{nextEntry.summary.use_example.english}”</p>
                </div>
              )}
              <p className="u6-small u6-num">
                {[minutes, exercises ? `${exercises} exercises` : null].filter(Boolean).join(" · ")}
              </p>
              <div className="u6-frame-progress">
                <div className="u6-track" role="img" aria-label={`${completed} of ${lessonCount} lessons done`}>
                  <span style={{ width: `${pct}%` }} />
                </div>
                <span className="u6-small u6-num">
                  {completed} of {lessonCount} lessons
                </span>
              </div>
              <a
                href={expLessonHref(activeLanguageId, nextLesson.id, EXP6_ROOT)}
                className="u6-btn u6-btn--go u6-btn--block"
                data-next-lesson-start
                onPointerEnter={() => prefetchLesson(activeLanguageId, nextLesson.id)}
                onFocus={() => prefetchLesson(activeLanguageId, nextLesson.id)}
                onClick={start}
              >
                {completed === 0 ? "Start your first lesson" : "Continue your next lesson"}
                <ArrowRightIcon />
              </a>
            </>
          ) : (
            <>
              <p className="u6-frame-title">You’ve walked the whole trail.</p>
              <p className="u6-body" style={{ marginTop: 12 }}>
                Keep it fresh in Review, or replay any lesson below.
              </p>
              <Link href={`${EXP6_ROOT}/review`} className="u6-btn u6-btn--go u6-btn--block" style={{ marginTop: 20 }}>
                Review {due > 0 ? `${due} words` : "your words"}
                <ArrowRightIcon />
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------- the dealt moment */

function WordMoment({ languageName, languageId }: { languageName: string; languageId: string }) {
  const demos = getLanguageDefinition(languageId).onboarding.philosophy.demos.slice(0, 3);
  const [selected, setSelected] = useState(0);
  if (demos.length === 0) return null;
  const demo = demos[Math.min(selected, demos.length - 1)];

  return (
    <section className="u6-moment" id="words-you-own" aria-labelledby="u6-moment-title">
      <div className="u6-wrap">
        <p className="u6-kicker u6-kicker--ink">The method</p>
        <h2 id="u6-moment-title" className="u6-head">
          Words you already own
        </h2>
        <p className="u6-lead u6-moment-lead">
          You know these words in English. In {languageName} they wear a different sound, and the changed letters are
          marked. Choose a pair to see the move, then say the {languageName} word out loud.
        </p>

        <div className="u6-pairs" role="group" aria-label="English words and their twins">
          {demos.map((pair, i) => (
            <button
              key={pair.english}
              type="button"
              className="u6-pair"
              aria-pressed={i === selected}
              data-active={i === selected || undefined}
              onClick={() => setSelected(i)}
            >
              <span className="u6-pair-en">{pair.english}</span>
              <span className="u6-pair-arrow" aria-hidden="true">
                →
              </span>
              <span className="u6-pair-target" lang={languageId}>
                {pair.gender ? `${pair.gender} ` : ""}
                <ShiftedWord english={pair.english} target={pair.target} rule={pair.rule} lang={languageId} />
              </span>
            </button>
          ))}
        </div>

        <div className="u6-pair-note" aria-live="polite" key={demo.english}>
          <p className="u6-pair-note-word" lang={languageId}>
            {demo.gender ? `${demo.gender} ` : ""}
            {demo.target}
          </p>
          <p className="u6-body">{demo.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- trail */

function TopicSection({
  topic,
  rows,
  nodes,
  indexById,
  current,
}: {
  topic: TopicCluster;
  rows: ChapterRow[];
  nodes: Map<number, NodeView>;
  indexById: Map<number, LessonIndexEntry>;
  current: boolean;
}) {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const { openLesson } = useAppNavigation();
  const playable = rows.filter((row) => row.shell.authored !== false && indexById.has(row.shell.id));
  const doneCount = playable.filter((row) => nodes.get(row.shell.id)?.status === "completed").length;

  return (
    <section className="u6-topic" id={`topic-${topic.id}`} aria-labelledby={`topic-${topic.id}-title`} data-current={current || undefined}>
      <header className="u6-topic-head">
        <p className="u6-topic-num u6-num" aria-hidden="true">
          {String(topic.id).padStart(2, "0")}
        </p>
        <div className="u6-topic-meta">
          <h3 id={`topic-${topic.id}-title`} className="u6-topic-title">
            <span className="sr-only">Topic {topic.id}: </span>
            {topic.title}
          </h3>
          {topic.blurb && <p className="u6-body">{topic.blurb}</p>}
          <p className="u6-small u6-strong u6-num">
            {playable.length > 0 && playable.every((row) => nodes.get(row.shell.id)?.status === "locked")
              ? "Opens after the topics before it."
              : `${doneCount} of ${playable.length} done`}
            {current ? " · You are here" : ""}
          </p>
        </div>
      </header>

      <ul className="u6-rows">
        {rows.map((row) => {
          const view = nodes.get(row.shell.id);
          const entry = indexById.get(row.shell.id);
          const authored = row.shell.authored !== false && Boolean(entry);
          const locked = !authored || view?.status === "locked";
          const minutes = minutesLabel(entry ? getLessonExerciseCount(activeLanguageId, row.shell.id) : undefined);
          const Icon = locked ? Lock : view?.status === "completed" ? Check : KIND_ICON[row.kind];

          const inner = (
            <>
              <span className="u6-row-icon" aria-hidden="true">
                <Icon size={18} strokeWidth={2} />
              </span>
              <span className="u6-row-main">
                <span className="u6-row-title">{row.shell.title}</span>
                <span className="u6-row-sub">
                  {kindLabel(row)}
                  {row.branchTitle ? ` · ${row.branchTitle}` : ""}
                  {locked && authored ? " · Opens later" : ""}
                  {!authored ? " · Coming soon" : ""}
                </span>
              </span>
              <span className="u6-row-side u6-num">
                {minutes && <span>{minutes}</span>}
                {view?.star && <StarMark star={view.star} size={18} />}
              </span>
            </>
          );

          return (
            <li key={row.shell.id} className="u6-row-li">
              {locked ? (
                <div className="u6-row" data-locked="true" aria-disabled="true">
                  {inner}
                </div>
              ) : (
                <Link
                  href={expLessonHref(activeLanguageId, row.shell.id, EXP6_ROOT)}
                  className="u6-row"
                  onPointerEnter={() => prefetchLesson(activeLanguageId, row.shell.id)}
                  onFocus={() => prefetchLesson(activeLanguageId, row.shell.id)}
                  onClick={(event: React.MouseEvent) => {
                    if (isModifiedClick(event)) return;
                    event.preventDefault();
                    openLesson(activeLanguageId, row.shell.id);
                  }}
                >
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function GateBand({
  title,
  passed,
  fromTopic,
  toTopic,
  onOpen,
}: {
  title: string;
  passed: boolean;
  fromTopic?: number;
  toTopic?: number;
  onOpen: () => void;
}) {
  return (
    <div className="u6-gateband">
      <div>
        <p className="u6-gateband-title">
          {passed && (
            <span className="u6-gateband-check" aria-hidden="true">
              <Check size={18} strokeWidth={2.5} />
            </span>
          )}
          {title}
        </p>
        <p className="u6-body">
          {passed ? "Passed — the way on is open." : "A checkpoint over these topics."}
          {fromTopic !== undefined && toTopic !== undefined ? ` Topics ${fromTopic}–${toTopic}.` : ""}
        </p>
      </div>
      <button type="button" className="u6-btn u6-btn--outline" onClick={onOpen}>
        Open checkpoint
      </button>
    </div>
  );
}
