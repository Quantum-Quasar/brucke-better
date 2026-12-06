"use client";

import React, { useEffect, useMemo } from "react";
import { X } from "lucide-react";
import { useLesson, useLessonIndex } from "@/lib/content-client";
import { useCurriculum } from "@/data/curriculum-client";
import { useCourseRecommendation } from "@/lib/use-course-recommendation";
import { useAppNavigation } from "@/lib/app-navigation";
import { useLessonSession } from "@/components/lesson/use-lesson-session";
import type { LessonReaderProps } from "@/components/lesson/lesson-session-types";
import { getLessonMetadata } from "@/lib/lesson-metadata";
import { listeningSkipLabel } from "@/lib/listening";
import type { CompendiumData, LessonSegment } from "@/lib/types";
import { ArrowRightIcon, chapterStyle, minutesLabel } from "../e6-kit";
import { E6Hook, E6Pattern, E6Table, E6Summary } from "./E6Segments";
import { E6Practice } from "./E6Practice";

function Frame({ children, role }: { children: React.ReactNode; role?: string }) {
  const { closeLesson } = useAppNavigation();
  return (
    <div className="u6-lesson">
      <header className="u6-bar" data-tone="light">
        <button type="button" className="u6-btn u6-btn--ghost" onClick={closeLesson}>
          Back to the trail
        </button>
      </header>
      <section className="u6-wrap" style={{ paddingBlock: "120px", minHeight: "70vh" }} role={role}>
        {children}
      </section>
    </div>
  );
}

export function E6Lesson({ languageId, lessonId }: { languageId: string; lessonId: number }) {
  const lessonIndex = useLessonIndex(languageId);
  const curriculum = useCurriculum(languageId);
  const payload = useLesson(languageId, lessonId);
  const entry = payload.data?.lesson ?? null;
  const { nextLesson: recommended, state } = useCourseRecommendation(languageId, entry?.id);
  const { closeLesson, openLesson } = useAppNavigation();

  const title = payload.data?.lesson.title;
  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    const next = `${title} — Brücke`;
    document.title = next;
    return () => {
      if (document.title === next) document.title = previous;
    };
  }, [title]);

  const compendium = useMemo<CompendiumData | null>(
    () => (payload.data ? { ...payload.data.compendium, wordList: Object.values(payload.data.compendium.words) } : null),
    [payload.data]
  );

  const error = lessonIndex.error || curriculum.error || payload.error;
  if (error) {
    return (
      <Frame role="alert">
        <h1 className="u6-head">This lesson didn’t load.</h1>
        <button
          type="button"
          className="u6-btn"
          style={{ marginTop: 32 }}
          onClick={() => {
            lessonIndex.retry();
            curriculum.retry();
            payload.retry();
          }}
        >
          Try again
        </button>
      </Frame>
    );
  }
  if (lessonIndex.data && !lessonIndex.data.some((item) => item.id === lessonId)) {
    return (
      <Frame>
        <h1 className="u6-head">Lesson {lessonId} isn’t written yet.</h1>
        <p className="u6-lead" style={{ marginTop: 24 }}>
          The trail has {lessonIndex.data.length} lessons you can take today.
        </p>
        <button type="button" className="u6-btn" style={{ marginTop: 32 }} onClick={closeLesson}>
          Back to the trail
        </button>
      </Frame>
    );
  }
  if (!lessonIndex.data || !curriculum.ready || !payload.data || !compendium) {
    if (!payload.loading && lessonIndex.data && curriculum.ready && !payload.data) {
      return (
        <Frame role="alert">
          <h1 className="u6-head">This lesson isn’t available in this course.</h1>
          <button type="button" className="u6-btn" style={{ marginTop: 32 }} onClick={payload.retry}>
            Try again
          </button>
        </Frame>
      );
    }
    return (
      <Frame role="status">
        <h1 className="u6-head" aria-busy="true">Opening the lesson…</h1>
      </Frame>
    );
  }

  const nextId = recommended?.id ?? null;
  const nextEntry = nextId ? lessonIndex.data.find((item) => item.id === nextId) : undefined;
  const preview = state.nodes.get(lessonId)?.status === "locked";
  const recommendedId = state.recommendedId;

  return (
    <E6LessonReader
      key={`${languageId}-${payload.data.lesson.id}`}
      lesson={payload.data.lesson}
      languageId={languageId}
      compendium={compendium}
      nextLesson={nextEntry ? { id: nextEntry.id, title: nextEntry.title } : undefined}
      nextLessonId={nextId}
      totalTopics={curriculum.curriculum.totalTopics}
      preview={preview}
      onJumpToTrail={recommendedId && preview ? () => openLesson(languageId, recommendedId) : undefined}
    />
  );
}

const STEPS: Array<{ id: LessonSegment; label: string; story: string }> = [
  { id: "hook", label: "Intro", story: "Intro" },
  { id: "pattern", label: "Pattern", story: "Story" },
  { id: "table", label: "Words", story: "Words" },
  { id: "practice", label: "Practice", story: "Questions" },
  { id: "summary", label: "Done", story: "Done" },
];

function E6LessonReader(props: LessonReaderProps & { onJumpToTrail?: () => void }) {
  const session = useLessonSession(props);
  const { lesson, activeLanguageId, totalTopics, currentSegment, setCurrentSegment, completedSegments, twistPhase, currentExercise, stickyAction, closeLesson, isReading, listeningOff, listeningSkippedUntil, preview } = session;
  const meta = getLessonMetadata(lesson);
  const topicId = meta.topicId ?? (lesson.id >= 5000 ? null : lesson.id);
  const currentIndex = STEPS.findIndex((step) => step.id === currentSegment);
  const minutes = minutesLabel(lesson.exercises.length);

  const kind =
    lesson.spineStory || meta.kind === "story"
      ? "Reading story"
      : meta.kind === "core"
        ? `Topic ${topicId} of ${totalTopics}`
        : meta.kind === "branch"
          ? "Side path"
          : `Topic ${topicId} · extra practice`;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentSegment]);

  return (
    <article lang={activeLanguageId} className="u6-lesson" style={chapterStyle(topicId)} data-segment={currentSegment}>
      <header className="u6-bar u6-lesson-bar" data-tone="field">
        <button type="button" className="u6-icon-btn" onClick={closeLesson} aria-label="Close the lesson and go back to the trail">
          <X />
        </button>
        <p className="u6-lesson-kind u6-small u6-strong">
          {kind}
          <span className="u6-lesson-bar-title"> · {lesson.title}</span>
        </p>
        <nav className="u6-steps u6-lesson-steps" aria-label="Lesson steps">
          {STEPS.map((step, index) => {
            const done = completedSegments.includes(step.id);
            const current = step.id === currentSegment;
            return (
              <button
                key={step.id}
                type="button"
                className="u6-step"
                style={{ ["--fill" as string]: done || index < currentIndex ? 1 : current ? 0.5 : 0 }}
                aria-current={current ? "step" : undefined}
                disabled={!done || current}
                onClick={() => setCurrentSegment(step.id)}
              >
                <span>{isReading ? step.story : step.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {currentSegment !== "practice" && currentSegment !== "summary" && (
        <section className="u6-lesson-title u6-field">
          <div className="u6-wrap u6-grid">
            <div className="u6-lesson-title-main">
              <h1 className="u6-head">{lesson.title}</h1>
              <p className="u6-lead" style={{ marginTop: 16 }}>
                {lesson.subtitle}
              </p>
            </div>
            <p className="u6-small u6-strong u6-lesson-title-meta">
              {[minutes, `${lesson.exercises.length} ${isReading ? "questions" : "exercises"}`].filter(Boolean).join(" · ")}
              {lesson.word_ids.length === 0 ? " · revision" : ""}
            </p>
          </div>
          {preview && (
            <div className="u6-wrap" style={{ marginTop: 24 }}>
              <div className="u6-note" style={{ background: "rgba(255,255,255,.6)" }}>
                <p className="u6-note-title">You’re looking ahead</p>
                <p className="u6-body">Finishing this lesson here won’t count yet — it builds on the topics before it.</p>
                {props.onJumpToTrail && (
                  <button type="button" className="u6-btn u6-btn--small" style={{ marginTop: 12 }} onClick={props.onJumpToTrail}>
                    Go to my next lesson
                  </button>
                )}
              </div>
            </div>
          )}
          {listeningOff && (
            <div className="u6-wrap" style={{ marginTop: 16 }}>
              <p className="u6-small u6-strong">
                {listeningSkipLabel((listeningSkippedUntil ?? 0) - Date.now())} — listening exercises are shown as text.
              </p>
            </div>
          )}
        </section>
      )}
      {currentSegment === "practice" && <h1 className="sr-only">{lesson.title}</h1>}

      <div className="u6-lesson-body">
        {currentSegment === "hook" && <E6Hook session={session} />}
        {currentSegment === "pattern" && <E6Pattern session={session} />}
        {currentSegment === "table" && <E6Table session={session} />}
        {currentSegment === "practice" && (twistPhase ? lesson.twist : currentExercise) && <E6Practice session={session} />}
        {currentSegment === "summary" && <E6Summary session={session} />}
      </div>

      {stickyAction && currentSegment !== "summary" && (
        <div className="u6-sticky-action">
          <button type="button" className="u6-btn u6-btn--go u6-btn--wide" onClick={stickyAction.run}>
            {currentSegment === "hook"
              ? isReading ? "Read the story" : "See the pattern"
              : currentSegment === "pattern"
                ? isReading ? "Words for the story" : "Meet the words"
                : session.resumingPractice
                  ? "Back to the exercises"
                  : `Start the ${lesson.exercises.length} ${isReading ? "questions" : "exercises"}`}
            <ArrowRightIcon />
          </button>
        </div>
      )}
    </article>
  );
}
