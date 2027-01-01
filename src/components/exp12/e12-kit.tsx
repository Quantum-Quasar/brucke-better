"use client";

import React from "react";
import { alignShiftPair } from "@/lib/shift-annotator";

/** The target word with the letters that changed from its English twin inked in the action colour. */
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
          <span key={index} className="x12-shifted">
            {segment.text}
          </span>
        ) : (
          <React.Fragment key={index}>{segment.text}</React.Fragment>
        ),
      )}
    </span>
  );
}

/** The kit's drawn arrow: the last child of a button where the look shows one. */
export function ArrowRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true" {...props}>
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

/** The arrow as the inner pages draw it. */
export function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="x12-arrow" {...props}>
      <path d="M4 12h15M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The dealt mark: a ring, drawn by the kit in the accent colour. */
export function RingMark({ className = "" }: { className?: string }) {
  return <span className={`mark${className ? ` ${className}` : ""}`.trim()} data-mark="ring" aria-hidden="true" />;
}
