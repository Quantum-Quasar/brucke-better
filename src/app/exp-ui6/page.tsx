"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { useViewStore } from "@/lib/view-store";
import { E6Home } from "@/components/exp6/E6Home";

const E6Lesson = dynamic(() => import("@/components/exp6/lesson/E6Lesson").then((m) => m.E6Lesson), {
  ssr: false,
  loading: () => (
    <p className="u6-wrap u6-lead" role="status" style={{ paddingBlock: 120 }}>
      Opening the lesson…
    </p>
  ),
});

export default function E6HomePage() {
  const subView = useViewStore((s) => s.subView);
  const lesson = subView?.kind === "lesson" ? subView : null;
  const homeScroll = useRef(0);
  const wasInLesson = useRef(false);

  // The lesson replaces the trail in place; coming back lands where you were.
  useEffect(() => {
    if (lesson && !wasInLesson.current) {
      homeScroll.current = window.scrollY;
      window.scrollTo(0, 0);
    } else if (!lesson && wasInLesson.current) {
      requestAnimationFrame(() => window.scrollTo(0, homeScroll.current));
    }
    wasInLesson.current = Boolean(lesson);
  }, [lesson]);

  if (lesson) {
    return <E6Lesson key={`${lesson.languageId}:${lesson.lessonId}`} languageId={lesson.languageId} lessonId={lesson.lessonId} />;
  }
  return <E6Home />;
}
