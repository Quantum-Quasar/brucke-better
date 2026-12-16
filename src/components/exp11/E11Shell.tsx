"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { EXP11_ROOT } from "@/lib/exp-routes";
import { E7UrlSync } from "@/components/exp7/E7Shell";
import { E11Dock, E11Nav } from "./E11Chrome";

const E11WordSheet = dynamic(() => import("./E11WordSheet").then((m) => m.E11WordSheet), { ssr: false });

/**
 * exp-ui11, "Satz": Brücke set as a letterpress proof sheet — warm paper,
 * black ink, and red/blue overprint. The lesson, review and word engines are
 * the shared ones; this shell owns only the chrome.
 * `/exp-ui11?lesson=N&lang=xx` deep links go through the same URL sync
 * exp-ui7 uses, pointed at this root.
 */
export function E11Shell({ children }: { children: React.ReactNode }) {
  const subView = useViewStore((s) => s.subView);
  const wordId = useAppStore((s) => s.activeWordDrawerId);
  const inLesson = subView?.kind === "lesson";

  useEffect(() => {
    document.documentElement.classList.add("x11-js");
    return () => document.documentElement.classList.remove("x11-js");
  }, []);

  return (
    <div className="x11" data-dock={inLesson ? "off" : "on"}>
      <a href="#x11-main" className="x11-skip">
        Skip to content
      </a>
      {!inLesson && <E11Nav />}
      <main id="x11-main" className="x11-page">
        {children}
      </main>
      {!inLesson && <E11Dock />}
      {wordId && <E11WordSheet wordId={wordId} />}
      <E7UrlSync root={EXP11_ROOT} />
    </div>
  );
}
