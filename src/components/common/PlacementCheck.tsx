"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAppStore } from "@/lib/store";
import { getPlacementQuestions, PLACEMENT_SECONDS, recommendPlacementTopic } from "@/lib/placement";

export function PlacementCheck({ languageId }: { languageId: string }) {
  const placedAtTopic = useAppStore((s) => s.placedAtTopic);
  const setPlacedAtTopic = useAppStore((s) => s.setPlacedAtTopic);
  const [sessionSeed, setSessionSeed] = useState(0);
  const questions = useMemo(
    () => getPlacementQuestions(languageId, sessionSeed),
    [languageId, sessionSeed]
  );
  const [results, setResults] = useState<boolean[]>([]);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(PLACEMENT_SECONDS);
  const [finished, setFinished] = useState(false);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const question = questions[results.length];
  const running = deadline !== null && !finished;

  const startPlacement = () => {
    setSessionSeed(Math.floor(Math.random() * 0x7fffffff) + 1);
    setResults([]);
    setFinished(false);
    setRemaining(PLACEMENT_SECONDS);
    setDeadline(Date.now() + PLACEMENT_SECONDS * 1000);
  };

  const finish = (answers: boolean[]) => {
    setFinished(true);
    // Read the current store value: `placedAtTopic` in this closure can be stale
    // if the learner changed the topic picker while answering.
    const currentPlaced = useAppStore.getState().placedAtTopic;
    setPlacedAtTopic(Math.max(currentPlaced, recommendPlacementTopic(answers)));
  };

  useEffect(() => {
    if (!running || deadline === null) return;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) {
        setFinished(true);
        const currentPlaced = useAppStore.getState().placedAtTopic;
        setPlacedAtTopic(Math.max(currentPlaced, recommendPlacementTopic(results)));
      }
    };
    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [deadline, running, results, setPlacedAtTopic]);

  // Switching the course resets any in-progress placement so a half-finished
  // attempt can never score the next language's questions.
  useEffect(() => {
    setResults([]);
    setFinished(false);
    setDeadline(null);
    setRemaining(PLACEMENT_SECONDS);
  }, [languageId]);

  useEffect(() => {
    if (finished) resultRef.current?.focus();
    else if (running) questionRef.current?.focus();
  }, [results.length, finished, running]);

  if (!questions.length) return <p>Placement is not available for this language. Start with topic 1.</p>;

  if (finished) {
    const recommended = recommendPlacementTopic(results);
    // The placement may have raised or the learner may already have overridden
    // the starting topic after finishing. Describe what is actually unlocked.
    const startTopic = placedAtTopic;
    return (
      <div className="space-y-2" data-testid="placement-result">
        <h3 ref={resultRef} tabIndex={-1} className="font-bold text-[var(--text-color)]">A starting suggestion, not a grade</h3>
        <p>{results.length} of {questions.length} items tried · {results.filter(Boolean).length} recognized. Suggested starting topic: {recommended}.</p>
        <p>
          {startTopic > 1
            ? `Topics 1–${startTopic - 1} and their checkpoints are now unlocked so you can start right at topic ${startTopic} (earlier lessons stay available to revisit anytime). Use the topic picker below to adjust this anytime.`
            : "You’re set to start at topic 1. Use the topic picker below to override this anytime."}
        </p>
      </div>
    );
  }

  if (!running) return (
    <div className="space-y-2">
      <p>Already know a little—or a lot? Try {questions.length} mixed-pattern items across early, intermediate, and advanced topics in up to {PLACEMENT_SECONDS} seconds. Guess, choose “not sure”, stop early or skip entirely.</p>
      <button type="button" onClick={startPlacement} className="min-h-11 px-3 rounded border border-[var(--main-color)] text-[var(--main-color)] cursor-pointer">Try optional placement ({PLACEMENT_SECONDS}s)</button>
    </div>
  );

  const answer = (value: string | null) => {
    if (deadline !== null && Date.now() >= deadline) {
      finish(results);
      return;
    }
    const next = [...results, value === question.answer];
    setResults(next);
    if (next.length === questions.length) finish(next);
  };

  return (
    <section className="space-y-3" aria-label="Optional placement" data-onboarding-local-keys>
      <p className="flex justify-between gap-2"><span>Item {results.length + 1} / {questions.length} · {question.phase} · {question.pattern}</span><span role="timer" aria-label="Placement time remaining">{remaining}s left</span></p>
      <h3 ref={questionRef} tabIndex={-1} className="font-bold text-[var(--text-color)]">{question.prompt}</h3>
      <div className="grid gap-2">
        {question.options.map((option) => <button type="button" key={option} onClick={() => answer(option)} className="min-h-11 rounded border border-[var(--sub-color)]/30 px-3 py-2 text-left hover:border-[var(--main-color)] cursor-pointer">{option}</button>)}
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => answer(null)} className="min-h-11 underline cursor-pointer">Not sure — next item</button>
        <button type="button" onClick={() => finish(results)} className="min-h-11 underline cursor-pointer">Stop placement now</button>
      </div>
      <p>No pressure to beat the clock. Unanswered items do not mark any course work as done.</p>
    </section>
  );
}
