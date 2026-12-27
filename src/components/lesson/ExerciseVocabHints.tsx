import { Sparkles } from "lucide-react";
import type { VocabHint } from "@/lib/types";

export function ExerciseVocabHints({ hints, languageId, id }: { hints?: VocabHint[]; languageId: string; id?: string }) {
  if (!hints?.length) return null;
  return (
    <div id={id} className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-[var(--bg-color)] border border-[var(--sub-color)]/20 text-xs">
      <span className="text-[var(--main-color)] font-bold uppercase tracking-wider flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5" /> clue:
      </span>
      {hints.map((hint) => (
        <span key={hint.word} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[var(--sub-alt-color)] border border-[var(--sub-color)]/20 text-[var(--text-color)]">
          <strong className="text-[var(--main-color)] font-bold" lang={languageId}>{hint.word}</strong>
          <span className="text-[var(--sub-color)]">=</span>
          <span className="text-[var(--text-color)]">{hint.translation}</span>
          {hint.note && <span className="text-[var(--sub-color)] text-[11px] italic">({hint.note})</span>}
        </span>
      ))}
    </div>
  );
}
