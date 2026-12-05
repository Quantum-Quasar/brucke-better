"use client";

import dynamic from "next/dynamic";
import { ArrowLeft } from "lucide-react";
import { useAppNavigation } from "@/lib/app-navigation";

const LessonView = dynamic(() => import("@/components/lesson/LessonView").then((m) => m.LessonView), {
  ssr: false,
  loading: () => (
    <p className="x7-wrap x7-lead" role="status" style={{ paddingBlock: 120 }}>
      Opening the lesson…
    </p>
  ),
});

/**
 * The lesson fills the trail in place. Its exercise engine is the shared one
 * every interface uses; the shell here is exp-ui7's own bar, and the palette
 * arrives from `.x7`'s token overrides in e7.css.
 */
export function E7Lesson({ languageId, lessonId }: { languageId: string; lessonId: number }) {
  const { closeLesson } = useAppNavigation();

  return (
    <article lang={languageId} className="x7-lesson">
      <header className="x7-wrap" style={{ display: "flex", alignItems: "center", gap: 16, paddingBlock: 12 }}>
        <button type="button" className="x7-btn x7-btn--small" onClick={closeLesson}>
          <ArrowLeft width={16} height={16} aria-hidden="true" />
          Back to the trail
        </button>
        <p className="x7-small x7-num" aria-hidden="true">
          lesson {lessonId}
        </p>
      </header>
      <div className="x7-wrap" style={{ paddingBlock: "8px 96px" }}>
        <LessonView languageId={languageId} lessonId={lessonId} />
      </div>
    </article>
  );
}
