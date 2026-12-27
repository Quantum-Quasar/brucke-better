"use client";

import { useLesson } from "@/lib/content-client";
import type { WordEntity } from "@/lib/types";
import { wordWithArticle } from "@/lib/gender";
import { getLessonExerciseCount } from "@/lib/lesson-effort";
import { useAppStore } from "@/lib/store";
import { getLanguageDefinition } from "@/data/languages";

export function PreviousLessonRecall({ languageId, lessonId }: { languageId: string; lessonId: number }) {
  const previous = useAppStore((state) => state.activeLanguageId === languageId
    ? state.completedLessons.findLast((id) => id !== lessonId && getLessonExerciseCount(languageId, id))
    : undefined);
  const { data } = useLesson(languageId, previous ?? 0);
  if (!data) return null;

  const focus = data.lesson.word_ids.length ? data.lesson.word_ids : data.lesson.table_word_ids;
  const words: WordEntity[] = [];
  for (const id of focus) {
    const word = data.compendium.words[id];
    if (!word || words.some((item) => item.english_meaning === word.english_meaning)) continue;
    words.push(word);
    if (words.length === 2) break;
  }
  if (!words.length) return null;

  return (
    <section key={`${languageId}:${previous}`} lang="en" aria-label="Quick recall" className="border-b border-[var(--sub-color)]/20 pb-3 text-sm">
      <p className="font-semibold">From your last lesson: {data.lesson.title}</p>
      <p className="mt-1 text-[var(--sub-color)]">Say each word in {getLanguageDefinition(languageId).name}, then open it to check. This is optional.</p>
      {words.map((word) => (
        <details key={word.id} className="mt-1">
          <summary className="min-h-11 cursor-pointer py-3 text-[var(--main-color)]">{word.english_meaning}</summary>
          <p lang={languageId} className="mb-2 font-semibold">{wordWithArticle(word.gender, word.target_word, languageId)}</p>
        </details>
      ))}
    </section>
  );
}
