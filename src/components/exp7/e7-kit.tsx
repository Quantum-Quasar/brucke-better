"use client";

import React from "react";
import { alignShiftPair } from "@/lib/shift-annotator";

/** The target word with the letters that changed from its English twin underlined. */
export function ShiftedWord({
  english,
  target,
  rule,
  lang,
}: {
  english: string;
  target: string;
  rule?: string;
  lang?: string;
}) {
  const annotation = alignShiftPair(english, target, rule);
  return (
    <span lang={lang}>
      {annotation.germanSegments.map((segment, index) =>
        segment.isChanged ? (
          <span key={index} className="x7-shifted">
            {segment.text}
          </span>
        ) : (
          <React.Fragment key={index}>{segment.text}</React.Fragment>
        )
      )}
    </span>
  );
}

export function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="x7-arrow" {...props}>
      <path d="M4 12h15M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Split a line into per-letter spans for the assembling statement moment. */
export function letters(text: string, offset = 0): React.ReactNode {
  return Array.from(text).map((char, index) =>
    char === " " ? (
      <span key={`${offset}-${index}`}> </span>
    ) : (
      <span key={`${offset}-${index}`} className="x7-letter" aria-hidden="true">
        {char}
      </span>
    )
  );
}
