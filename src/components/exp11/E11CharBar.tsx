"use client";

import React from "react";
import { useAppStore } from "@/lib/store";
import { getLanguageDefinition } from "@/data/languages";

/** Accent keys for the course language, styled as movable type sorts. */
export function E11CharBar({
  inputRef,
  value,
  onChange,
}: {
  inputRef: React.RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (value: string) => void;
}) {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const language = getLanguageDefinition(activeLanguageId);
  const insert = (char: string) => {
    const el = inputRef.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? start;
    onChange(value.slice(0, start) + char + value.slice(end));
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus({ preventScroll: true });
      el.setSelectionRange(start + char.length, start + char.length);
    });
  };
  if (!language.specialChars.length) return null;
  return (
    <div className="x11-tiles" aria-label={language.charBarLabel}>
      {language.specialChars.map(([char, digraph]) => (
        <button
          key={char}
          type="button"
          className="x11-tile"
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => insert(char)}
          aria-label={`Insert ${char}`}
          title={digraph ? `or type “${digraph}”` : undefined}
        >
          {char}
        </button>
      ))}
    </div>
  );
}
