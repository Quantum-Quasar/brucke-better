"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { EXP8_ROOT } from "@/lib/exp-routes";
import { E7UrlSync } from "@/components/exp7/E7Shell";
import { E8Dock, E8Nav } from "./E8Chrome";

const E8WordSheet = dynamic(() => import("./E8WordSheet").then((m) => m.E8WordSheet), { ssr: false });

/**
 * exp-ui8, "Teich": pale water-blue grounds, near-black floating panels, a
 * lime tile and a book serif. The lesson, review and word engines are the
 * shared ones; this shell only owns the chrome. `/exp-ui8?lesson=N&lang=xx`
 * deep links go through the same URL sync exp-ui7 uses, pointed at this root.
 */
export function E8Shell({ children }: { children: React.ReactNode }) {
  const subView = useViewStore((s) => s.subView);
  const wordId = useAppStore((s) => s.activeWordDrawerId);
  const inLesson = subView?.kind === "lesson";

  useEffect(() => {
    document.documentElement.classList.add("t8-js");
    return () => document.documentElement.classList.remove("t8-js");
  }, []);

  return (
    <div className="t8" data-dock={inLesson ? "off" : "on"}>
      <a href="#t8-main" className="t8-skip">
        Skip to content
      </a>
      {!inLesson && <E8Nav />}
      <main id="t8-main" className="t8-page">
        {children}
      </main>
      {!inLesson && <E8Dock />}
      {wordId && <E8WordSheet wordId={wordId} />}
      <E7UrlSync root={EXP8_ROOT} />
    </div>
  );
}
