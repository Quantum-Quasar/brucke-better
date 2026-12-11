"use client";

import dynamic from "next/dynamic";
import { X } from "lucide-react";
import { useAppNavigation } from "@/lib/app-navigation";

const LessonView = dynamic(() => import("@/components/lesson/LessonView").then((m) => m.LessonView), {
  ssr: false,
  loading: () => (
    <p className="t9-wrap t9-lead" role="status" style={{ paddingBlock: 120 }}>
      Opening the lesson…
    </p>
  ),
});

/**
 * The lesson fills the home in place. Its exercise engine is the shared one
 * every interface uses; this file owns only the bar: the amber close square
 * on the left, the lesson number in mono on the right. The palette reaches the
 * engine through the theme variables `.t9` sets on the body in e9.css.
 */
export function E9Lesson({ languageId, lessonId }: { languageId: string; lessonId: number }) {
  const { closeLesson } = useAppNavigation();

  return (
    <article lang={languageId} className="t9-lesson-view">
      <header className="t9-lesson-bar">
        <button type="button" className="t9-close-square" onClick={closeLesson}>
          <span className="t9-close-dot" aria-hidden="true">
            <X width={18} height={18} strokeWidth={2.6} />
          </span>
          <span className="t9-close-label">Back to the trail</span>
        </button>
        <p className="t9-mono" aria-hidden="true">
          Lesson {String(lessonId).padStart(2, "0")}
        </p>
      </header>
      <div className="t9-wrap t9-lesson-body">
        <LessonView languageId={languageId} lessonId={lessonId} />
      </div>
    </article>
  );
}
