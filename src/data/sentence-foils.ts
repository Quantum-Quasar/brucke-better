import type { Lesson } from "@/lib/types";

/** Join each course's hand-written review choices before exporting its lessons. */
export function withSentenceFoils(
  lessons: Lesson[],
  foils: Record<number, readonly [string, string, string]>,
): Lesson[] {
  return lessons.map((lesson) => {
    const { summary } = lesson;
    const example = summary.use_example;
    if (example.mcq_distractors) return lesson;
    const choices = foils[lesson.id];
    if (!choices) throw new Error(`Missing sentence choices for ${lesson.slug}`);
    return {
      ...lesson,
      summary: { ...summary, use_example: { ...example, mcq_distractors: [...choices] } },
    };
  });
}
