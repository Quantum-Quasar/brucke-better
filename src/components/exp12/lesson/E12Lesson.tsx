"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useAppNavigation, isModifiedClick } from "@/lib/app-navigation";
import { EXP12_ROOT } from "@/lib/exp-routes";
import { pad } from "../e12-course";
import { RingMark } from "../e12-kit";

const LessonView = dynamic(() => import("@/components/lesson/LessonView").then((m) => m.LessonView), {
  ssr: false,
  loading: () => (
    <p className="wrap t-lead" role="status" style={{ paddingBlock: 120 }}>
      Loading the lesson…
    </p>
  ),
});

/**
 * The lesson fills the home in place. Its exercise engine is the shared one every interface
 * uses, and its own sticky header carries the way back and the progress bar; this file owns
 * only the brand bar above it.
 */
export function E12Lesson({ languageId, lessonId }: { languageId: string; lessonId: number }) {
  const { closeLesson } = useAppNavigation();
  return (
    <article lang={languageId} className="x12-lesson-view">
      <header className="x12-lesson-bar">
        <div className="wrap x12-lesson-bar-in">
          <Link
            href={EXP12_ROOT}
            className="x12-lesson-brand"
            aria-label="Brücke, back to the trail"
            onClick={(event) => {
              if (isModifiedClick(event)) return;
              event.preventDefault();
              closeLesson();
            }}
          >
            <RingMark />
            Brücke
          </Link>
          <p className="x12-lesson-plate">
            <span className="mono">Lesson {pad(lessonId)}</span>
          </p>
        </div>
      </header>
      <div className="wrap x12-lesson-body">
        <LessonView languageId={languageId} lessonId={lessonId} />
      </div>
    </article>
  );
}
