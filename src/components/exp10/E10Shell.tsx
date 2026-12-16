"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { EXP10_ROOT } from "@/lib/exp-routes";
import { E7UrlSync } from "@/components/exp7/E7Shell";
import { E10Dock, E10Nav } from "./E10Chrome";

const E10WordSheet = dynamic(() => import("./E10WordSheet").then((m) => m.E10WordSheet), { ssr: false });

/**
 * exp-ui10, "Linie": Brücke drawn as a German transit network. The lesson,
 * review and word engines are the shared ones; this shell owns the chrome.
 * `/exp-ui10?lesson=N&lang=xx` deep links go through the same URL sync
 * exp-ui7 uses, pointed at this root.
 */
export function E10Shell({ children }: { children: React.ReactNode }) {
  const subView = useViewStore((s) => s.subView);
  const wordId = useAppStore((s) => s.activeWordDrawerId);
  const inLesson = subView?.kind === "lesson";

  useEffect(() => {
    document.documentElement.classList.add("x10-js");
    return () => document.documentElement.classList.remove("x10-js");
  }, []);

  return (
    <div className="x10" data-dock={inLesson ? "off" : "on"}>
      <a href="#x10-main" className="x10-skip">
        Skip to content
      </a>
      {!inLesson && <E10Nav />}
      <main id="x10-main" className="x10-page">
        {children}
      </main>
      {!inLesson && <E10Dock />}
      {wordId && <E10WordSheet wordId={wordId} />}
      <E7UrlSync root={EXP10_ROOT} />
    </div>
  );
}
