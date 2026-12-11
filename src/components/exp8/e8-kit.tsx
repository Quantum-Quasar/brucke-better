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
          <span key={index} className="t8-shifted">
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="t8-arrow" {...props}>
      <path d="M4 12h15M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The mark: the name set in six italic letters on a lime tile, two rows of
 * three, the way a type specimen sets a word out to be looked at.
 */
export function TileMark({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <span className={`t8-mark t8-mark--${size}`} aria-hidden="true">
      {Array.from("Brücke").map((char, index) => (
        <i key={index}>{char}</i>
      ))}
    </span>
  );
}

/** A slash chip: the slash in its own square, the label beside it. */
export function Slash({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <span className="t8-slash-mark" aria-hidden="true">
        /
      </span>
      {children !== undefined && <span className="t8-slash-label">{children}</span>}
    </>
  );
}

/** A specimen frame: hairline box with a radio-dot caption, holding one live panel. */
export function Frame({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`t8-frame${className ? ` ${className}` : ""}`}>
      <p className="t8-frame-label">
        <i aria-hidden="true" />
        {label}
      </p>
      <div className="t8-frame-body">{children}</div>
    </div>
  );
}
