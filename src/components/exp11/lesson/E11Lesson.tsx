"use client";

import dynamic from "next/dynamic";
import { X } from "lucide-react";
import { useAppNavigation } from "@/lib/app-navigation";
import { PressMark } from "../e11-kit";

const LessonView = dynamic(() => import("@/components/lesson/LessonView").then((m) => m.LessonView), {
  ssr: false,
  loading: () => (
    <p className="x11-wrap x11-lead" role="status" style={{ paddingBlock: 120 }}>
      Setting the type…
    </p>
  ),
});

/**
 * The lesson fills the home in place. Its exercise engine is the shared one
 * every interface uses; this file owns only the proof header.
 */
export function E11Lesson({ languageId, lessonId }: { languageId: string; lessonId: number }) {
  const { closeLesson } = useAppNavigation();

  return (
    <article lang={languageId} className="x11-lesson-view">
      <header className="x11-lesson-bar">
        <button type="button" className="x11-close-square" onClick={closeLesson}>
          <span className="x11-close-dot" aria-hidden="true">
            <X width={18} height={18} strokeWidth={2.6} />
          </span>
          <span className="x11-close-label">Back to the trail</span>
        </button>
        <p className="x11-lesson-plate" aria-hidden="true">
          <PressMark />
          <span className="x11-lesson-tag">Bogen</span>
          Lesson {String(lessonId).padStart(2, "0")}
        </p>
      </header>
      <div className="x11-wrap x11-lesson-body">
        <LessonView languageId={languageId} lessonId={lessonId} />
      </div>
    </article>
  );
}
