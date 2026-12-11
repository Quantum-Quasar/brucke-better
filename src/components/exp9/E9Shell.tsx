"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { EXP9_ROOT } from "@/lib/exp-routes";
import { E7UrlSync } from "@/components/exp7/E7Shell";
import { E9Dock, E9Nav } from "./E9Chrome";
import { syncT9Theme } from "./theme";

const E9WordSheet = dynamic(() => import("./E9WordSheet").then((m) => m.E9WordSheet), { ssr: false });

/**
 * exp-ui9, "Flieder": exp-ui8's pond look with lavender given a job — lime
 * marks go / done / progress, lavender marks selected / changed / you are here. The lesson, review and word engines are the
 * shared ones; this shell only owns the chrome. `/exp-ui9?lesson=N&lang=xx`
 * deep links go through the same URL sync exp-ui7 uses, pointed at this root.
 */
export function E9Shell({ children }: { children: React.ReactNode }) {
  const subView = useViewStore((s) => s.subView);
  const wordId = useAppStore((s) => s.activeWordDrawerId);
  const inLesson = subView?.kind === "lesson";

  useEffect(() => {
    document.documentElement.classList.add("t9-js");
    return () => document.documentElement.classList.remove("t9-js");
  }, []);

  useEffect(() => syncT9Theme(), []);

  return (
    <div className="t9" data-dock={inLesson ? "off" : "on"}>
      <a href="#t9-main" className="t9-skip">
        Skip to content
      </a>
      {!inLesson && <E9Nav />}
      <main id="t9-main" className="t9-page">
        {children}
      </main>
      {!inLesson && <E9Dock />}
      {wordId && <E9WordSheet wordId={wordId} />}
      <E7UrlSync root={EXP9_ROOT} />
    </div>
  );
}
