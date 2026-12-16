"use client";

import dynamic from "next/dynamic";
import { X } from "lucide-react";
import { useAppNavigation } from "@/lib/app-navigation";

const LessonView = dynamic(() => import("@/components/lesson/LessonView").then((m) => m.LessonView), {
  ssr: false,
  loading: () => (
    <p className="x10-wrap x10-lead" role="status" style={{ paddingBlock: 120 }}>
      Opening the lesson…
    </p>
  ),
});

/**
 * The lesson fills the home in place. Its exercise engine is the shared one
 * every interface uses; this file owns only the bar: the close control on the
 * left and the line/lesson plate on the right. The palette reaches the engine
 * through the theme variables `.x10` sets on the body in e10.css.
 */
export function E10Lesson({ languageId, lessonId }: { languageId: string; lessonId: number }) {
  const { closeLesson } = useAppNavigation();

  return (
    <article lang={languageId} className="x10-lesson-view">
      <header className="x10-lesson-bar">
        <button type="button" className="x10-close-square" onClick={closeLesson}>
          <span className="x10-close-dot" aria-hidden="true">
            <X width={18} height={18} strokeWidth={2.6} />
          </span>
          <span className="x10-close-label">Back to the trail</span>
        </button>
        <p className="x10-lesson-plate" aria-hidden="true">
          <span className="x10-lesson-line">U10</span>
          Lesson {String(lessonId).padStart(2, "0")}
        </p>
      </header>
      <div className="x10-wrap x10-lesson-body">
        <LessonView languageId={languageId} lessonId={lessonId} />
      </div>
    </article>
  );
}
