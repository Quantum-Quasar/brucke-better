"use client";

import React from "react";
import { alignShiftPair } from "@/lib/shift-annotator";

/** The target word with the letters that changed from its English twin marked. */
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
          <span key={index} className="x10-shifted">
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="x10-arrow" {...props}>
      <path d="M4 12h15M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The roundel: a signal disc with the bridge initial, like a station logo. */
export function LineMark({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <span className={`x10-mark x10-mark--${size}`} aria-hidden="true">
      <span>B</span>
    </span>
  );
}

/** A route bullet: the coloured circle a transit line carries. */
export function RouteBullet({
  line = 0,
  label,
  size = "md",
}: {
  line?: number;
  label: React.ReactNode;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span className={`x10-bullet x10-bullet--${size}`} data-line={String(line % 5)} aria-hidden="true">
      {label}
    </span>
  );
}
