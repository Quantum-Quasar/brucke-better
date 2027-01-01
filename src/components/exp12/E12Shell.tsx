"use client";

import React, { useLayoutEffect } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { EXP12_ROOT } from "@/lib/exp-routes";
import { E7UrlSync } from "@/components/exp7/E7Shell";
import { E12ActionBar, E12Closing, E12Nav } from "./E12Chrome";
import { useEnterFlag } from "./e12-motion";

/** The deal, as the kit's rules read it: page kind, radius, button look, the lit ground, motion on. */
const SCOPE = { "data-type": "software", "data-radius": "soft", "data-buttons": "tonal", "data-ground": "sky", "data-motion": "" } as const;

const E12WordSheet = dynamic(() => import("./E12WordSheet").then((m) => m.E12WordSheet), { ssr: false });

/**
 * exp-ui12, "Oliv": Brücke on warm stone under deep olive ink (the taste skill's olive-on-bone),
 * set in Urbanist with DM Mono for numbers. The lesson, review and word engines are the shared
 * ones; this shell owns the scope the kit's rules live under (html.x12), the header and the phone bar.
 * The home brings its own closing footer; the inner pages their own directory.
 * `/exp-ui12?lesson=N&lang=xx` deep links go through the same URL sync exp-ui7 uses.
 */
export function E12Shell({ children }: { children: React.ReactNode }) {
  const subView = useViewStore((s) => s.subView);
  const wordId = useAppStore((s) => s.activeWordDrawerId);
  const pathname = usePathname() ?? EXP12_ROOT;
  const inLesson = subView?.kind === "lesson";
  const onHome = pathname.replace(/\/$/, "") === EXP12_ROOT;

  useEnterFlag();

  // the kit's rules are scoped under html.x12 (the layout's head line sets the same before the
  // first paint); the data attributes are the deal the kit's rules read
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.classList.add("x12");
    for (const [name, value] of Object.entries(SCOPE)) html.setAttribute(name, value);
    return () => {
      html.classList.remove("x12");
      for (const name of Object.keys(SCOPE)) html.removeAttribute(name);
    };
  }, []);

  return (
    <>
      {!inLesson && <E12Nav />}
      <main id="top">{children}</main>
      {onHome && !inLesson && <E12Closing />}
      {!inLesson && <E12ActionBar />}
      {wordId && <E12WordSheet wordId={wordId} />}
      <E7UrlSync root={EXP12_ROOT} />
    </>
  );
}
