"use client";

// TM-2 direct translation: the German sentence is shown, and the learner picks the
// English rendering that is built the German way. The odd English IS the explanation —
// it is a lens, never a register to produce, so the success reveal always pairs the
// word-for-word rendering with its natural English (guidebook §1.4, both limits).

import React, { useState, useEffect } from "react";
import { Check } from "lucide-react";
import { ErrorFeedbackSheet } from "./ErrorFeedbackSheet";
import { SuccessFeedbackSheet } from "./SuccessFeedbackSheet";
import { arrangeTilesDeterministically } from "./exercise-tiles";
import { gradeExerciseAttempt } from "@/lib/exercise-grading";
import { affirmationFor } from "@/lib/shift-diagnosis";
import { recordMistake } from "@/lib/mistake-notebook";
import { recordPracticeDay } from "@/lib/weekly-practice";
import { useAppStore } from "@/lib/store";
import { soundEngine } from "@/lib/sound";
import { useExerciseShortcuts } from "./use-exercise-shortcuts";
import type { ExerciseItem } from "@/lib/types";

interface LiteralGlossProps {
  exercise: ExerciseItem;
  isRetry?: boolean;
  onSuccess: () => void;
  onError: (errorType: "spelling" | "umlaut" | "capitalization") => void;
  onQueueRetry?: () => void;
  /** TM-6: the learner got it right but did not trust it (§1.8/§1.9) */
  onFlagGuessed?: () => void;
}

const token = (s: string) => s.toLowerCase().replace(/[.,!?;:]+$/, "");

export const LiteralGloss: React.FC<LiteralGlossProps> = ({
  exercise,
  isRetry = false,
  onSuccess,
  onError,
  onQueueRetry,
  onFlagGuessed,
}) => {
  const [attempt, setAttempt] = useState<ReturnType<typeof gradeExerciseAttempt> | null>(null);
  const selectedOption = attempt?.answer;
  const showSuccessSheet = attempt?.result.accuracy === "exact";
  const literal = attempt?.target ?? exercise.target_answer;

  const settings = useAppStore((s) => s.settings);
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);

  const options = React.useMemo(() => arrangeTilesDeterministically(exercise.options ?? [], `${exercise.id}#lg`, exercise.target_answer), [exercise.options, exercise.id, exercise.target_answer]);
  const german = exercise.german ?? "";
  const natural = exercise.natural ?? "";

  // load-bearing words: present in the literal rendering but not the natural one;
  // when the two share a word set (pure re-ordering), the first word whose
  // position differs is the moved one and gets the highlight
  const literalPair = React.useMemo(() => {
    const literalTokens = literal.split(/\s+/);
    const naturalTokens = natural.split(/\s+/);
    const naturalTokenSet = new Set(naturalTokens.map(token));
    let highlights = literalTokens
      .map(token)
      .filter((t) => t && !naturalTokenSet.has(t));
    if (highlights.length === 0) {
      const strip = (s: string) => token(s);
      for (let i = 0; i < Math.min(literalTokens.length, naturalTokens.length); i++) {
        if (strip(literalTokens[i]) !== strip(naturalTokens[i])) {
          const moved = strip(literalTokens[i]);
          if (moved) highlights = [moved];
          break;
        }
      }
    }
    return { literal, natural, highlights: [...new Set(highlights)] };
  }, [literal, natural]);

  useEffect(() => {
    setAttempt(null);
  }, [exercise.id]);

  const handleOptionSelect = (option: string) => {
    if (attempt) return;
    void soundEngine.playClick(settings.playSoundOnClick, settings.soundVolume);
    const graded = gradeExerciseAttempt(exercise, [option], { languageId: activeLanguageId }, isRetry);
    setAttempt(graded);
    if (graded.result.accuracy === "exact") {
      recordPracticeDay();
      return;
    }
    void soundEngine.playError(settings.playSoundOnError, settings.soundVolume);
    onError(graded.errorType);
    recordMistake({
      languageId: activeLanguageId,
      exerciseId: exercise.id,
      prompt: german || exercise.prompt,
      expected: graded.target,
      attempt: option,
      baseErrorType: graded.errorType,
      diagnosisTitle: graded.diagnosis?.slip,
      diagnosisBody: graded.diagnosis?.cue,
      note: graded.diagnosis?.cue,
    });
    onQueueRetry?.();
  };

  useExerciseShortcuts((e) => {
    if (settings.quickRestart === "esc" && e.key === "Escape") {
      e.preventDefault();
      setAttempt(null);
    } else if (!attempt && /^[1-9]$/.test(e.key) && Number(e.key) <= options.length) {
      e.preventDefault();
      handleOptionSelect(options[Number(e.key) - 1]);
    }
  });

  return (
    <div className="p-6 rounded-lg bg-[var(--sub-alt-color)] border border-[var(--sub-color)]/20 space-y-5 shadow-lg font-mono">
      {/* Exercise Header */}
      <div className="flex items-center justify-between border-b border-[var(--sub-color)]/15 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--main-color)]" />
          <span className="text-xs uppercase tracking-wider text-[var(--main-color)] font-semibold">
            {isRetry ? "retry exercise" : "direct translation"}
          </span>
        </div>
        {exercise.shift_hint && (
          <span className="text-xs px-2.5 py-0.5 rounded bg-[var(--bg-color)] text-[var(--main-color)] border border-[var(--sub-color)]/20 font-bold">
            {exercise.shift_hint}
          </span>
        )}
      </div>

      <p className="text-base text-[var(--text-color)] font-bold leading-snug">{exercise.prompt}</p>

      {/* The German sentence — the thing being read the German way */}
      <div className="p-4 rounded-lg bg-[var(--bg-color)] border border-[var(--sub-color)]/20 text-center">
        <div className="text-xl font-bold text-[var(--main-color)] font-mono">{german}</div>
      </div>

      {/* English renderings — exactly one is built the German way */}
      <div className="grid grid-cols-1 gap-2.5 pt-1">
        {options.map((opt, i) => (
          <button
            key={opt}
            type="button"
            onClick={() => handleOptionSelect(opt)}
            disabled={Boolean(attempt)}
            aria-pressed={selectedOption === opt}
            className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-color)] hover:border-[var(--main-color)] border border-[var(--sub-color)]/20 text-xs font-mono text-[var(--text-color)] transition text-left group cursor-pointer disabled:opacity-60"
          >
            <span className={`group-hover:text-[var(--main-color)] font-bold ${selectedOption === opt ? "text-[var(--main-color)]" : ""}`}>
              {opt}
            </span>
            {settings.showKeyTips && (
              <span className="keycap text-[10px]">{i + 1}</span>
            )}
          </button>
        ))}
      </div>

      {showSuccessSheet && (
        <div role="status" aria-live="polite" className="pt-3 border-t border-[var(--sub-color)]/15">
          <p className="text-xs font-mono flex items-center gap-1.5 text-[var(--main-color)]">
            <Check className="w-4 h-4" /> Spot On! Perfect.
          </p>
        </div>
      )}

      {attempt && !showSuccessSheet && (
        <ErrorFeedbackSheet
          userInput={attempt.answer}
          answerLabel="word-for-word English:"
          audioText={german}
          expectedAnswer={literal}
          englishPrompt={exercise.prompt}
          shiftRule={exercise.shift_hint}
          explanation={exercise.explanation}
          diagnosis={attempt.diagnosis}
          onContinue={() => {
            setAttempt(null);
            if (!isRetry) onSuccess();
          }}
        />
      )}

      {showSuccessSheet && (
        <SuccessFeedbackSheet
          onFlagGuessed={!isRetry ? onFlagGuessed : undefined}
          targetAnswer={literal}
          meaning={exercise.meaning}
          explanation={exercise.explanation}
          vocabHints={exercise.vocab_hints}
          shiftRule={exercise.shift_hint}
          audioText={german}
          affirmation={affirmationFor(exercise.affirmation, exercise.shift_hint)}
          literalPair={literalPair}
          onContinue={() => {
            setAttempt(null);
            onSuccess();
          }}
        />
      )}
    </div>
  );
};
