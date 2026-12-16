"use client";

import React from "react";
import { alignShiftPair } from "@/lib/shift-annotator";

/** The target word with the letters that changed from its English twin inked in red. */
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
          <span key={index} className="x11-shifted">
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="x11-arrow" {...props}>
      <path d="M4 12h15M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The shop mark: a registration target holding the bridge initial. */
export function PressMark({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <span className={`x11-mark x11-mark--${size}`} aria-hidden="true">
      <svg viewBox="0 0 36 36" focusable="false">
        <circle cx="18" cy="18" r="11.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M18 1v7M18 28v7M1 18h7M28 18h7" stroke="currentColor" strokeWidth="1.8" />
        <text x="18" y="22.5" textAnchor="middle">
          B
        </text>
      </svg>
    </span>
  );
}

/** A printer's registration mark, used as a quiet corner ornament. */
export function RegMark({ className = "" }: { className?: string }) {
  return <span className={`x11-reg ${className}`.trim()} aria-hidden="true" />;
}
