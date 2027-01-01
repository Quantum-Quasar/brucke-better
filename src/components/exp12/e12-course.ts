"use client";

/**
 * exp-ui12 "Oliv": what the chrome and the home both read from the course.
 */

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { useCourseRecommendation } from "@/lib/use-course-recommendation";
import { useLessonIndex } from "@/lib/content-client";
import { getLessonExerciseCount } from "@/lib/lesson-effort";
import { isModifiedClick, useAppNavigation } from "@/lib/app-navigation";
import { expLessonHref, EXP12_ROOT } from "@/lib/exp-routes";
import type { LessonIndexEntry, LessonShell, TopicCluster } from "@/lib/types";

export type NodeStatus = "completed" | "available" | "locked" | "unwritten";

export function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function minutesLabel(count: number | undefined): string | null {
  if (!count) return null;
  return `${Math.ceil((120 + count * 20) / 60)} min`;
}

export function lessonMinutes(languageId: string, lessonId: number): string | null {
  return minutesLabel(getLessonExerciseCount(languageId, lessonId));
}

export function topicLessons(topic: TopicCluster): LessonShell[] {
  return [topic.core, ...(topic.stories ?? []), ...topic.sprigs];
}

export function rangeLabel(topics: TopicCluster[]): string {
  const first = topics[0]?.id ?? 1;
  const last = topics[topics.length - 1]?.id ?? first;
  return first === last ? pad(first) : `${pad(first)}–${pad(last)}`;
}

/** A deterministic, never-solved order for a sentence's words: rotate by one. */
export function scramble<T>(items: T[]): T[] {
  if (items.length < 3) return [...items].reverse();
  return [...items.slice(1), items[0]];
}

/** The lesson index of the active course, by id. */
export function useLessonIndexById(languageId: string): Map<number, LessonIndexEntry> {
  const lessonIndex = useLessonIndex(languageId);
  const entries = lessonIndex.data ?? [];
  return useMemo(() => {
    const map = new Map<number, LessonIndexEntry>();
    for (const entry of entries) map.set(entry.id, entry);
    return map;
  }, [entries]);
}

/**
 * The one main action, worded the same in the nav, the hero, the close and the phone bar: the
 * next lesson, or the first one. On the home it opens in place; elsewhere the link navigates.
 */
export function useMainAction() {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const done = useAppStore((s) => s.completedLessons.length);
  const { nextLesson } = useCourseRecommendation(activeLanguageId);
  const started = useAppStore((s) => Boolean(nextLesson && s.lessonProgress[nextLesson.id]));
  const pathname = usePathname() ?? EXP12_ROOT;
  const { openLesson } = useAppNavigation();
  const id = nextLesson?.id ?? 1;
  const label = nextLesson ? (started ? "Continue your lesson" : done ? "Open the next lesson" : "Start the first lesson") : "Start the first lesson";
  const href = expLessonHref(activeLanguageId, id, EXP12_ROOT);
  const onHome = pathname.replace(/\/$/, "") === EXP12_ROOT;
  const onActivate = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onHome || isModifiedClick(event)) return;
    event.preventDefault();
    openLesson(activeLanguageId, id);
  };
  return { href, label, id, next: nextLesson ?? null, onActivate };
}
