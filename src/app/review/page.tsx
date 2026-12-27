"use client";

import { useEffect, useRef } from "react";
import { hasBlockingKeyboardDialog } from "@/components/common/ModalDialog";
import { CheckCircle2, Clock, Download, RefreshCw, RotateCcw } from "lucide-react";
import { GenderGuideBanner } from "@/components/common/GenderGuideBanner";
import { useAppStore } from "@/lib/store";
import { useCompendium, useLessonIndex } from "@/lib/content-client";
import type { ReviewMode } from "@/lib/types";
import { useReviewController, type ReviewHubProps } from "@/components/review/use-review-controller";
import { ReviewSessionCard } from "@/components/review/ReviewSessionCard";
import { ReviewDeckSelector } from "@/components/review/ReviewDeckSelector";
import { ReviewStyleDialog } from "@/components/review/ReviewStyleDialog";
import { SentenceReviewDeck } from "@/components/review/SentenceReviewDeck";
import { downloadReviewExport } from "@/lib/review-export";


export default function ReviewPage() {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const progressResetAt = useAppStore((s) => s.progressResetAt);
  const progressResetActor = useAppStore((s) => s.progressResetActor);
  const storeHydrated = useAppStore((s) => s.storeHydrated);
  const compendium = useCompendium(activeLanguageId);
  const lessonIndex = useLessonIndex(activeLanguageId);

  if (compendium.error || lessonIndex.error) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4 font-mono" role="alert">
        <p className="text-sm text-[var(--sub-color)]">
          review data could not be loaded. check your connection and try again.
        </p>
        <button
          type="button"
          onClick={() => {
            compendium.retry();
            lessonIndex.retry();
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[var(--main-color)] text-[var(--bg-color)] font-bold text-xs"
        >
          <RefreshCw className="w-3.5 h-3.5" /> retry
        </button>
      </div>
    );
  }

  if (!storeHydrated || !compendium.data || !lessonIndex.data) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center font-mono" role="status">
        <p className="text-sm text-[var(--sub-color)]">loading review data…</p>
      </div>
    );
  }

  return (
    <ReviewHub
      key={`${activeLanguageId}:${progressResetAt}:${progressResetActor}`}
      activeLanguageId={activeLanguageId}
      progressResetAt={progressResetAt}
      progressResetActor={progressResetActor}
      data={compendium.data}
      lessons={lessonIndex.data}
    />
  );
}

function ReviewHub(props: ReviewHubProps) {
  const controller = useReviewController(props);
  const {
    recallSource, mounted, language, activeDeck, hasAnyCards, masteredCount, activeCount, dueProcessCount,
    hasSeenGenderIntro, reviewMode, setReviewMode, setPreferredReviewMode, setIsModeSelectorOpen,
    currentCard, currentWord, sessionComplete, sessionStats, completedDeck, dueCount, weakestCount, startDeck,
    srsCards, starredWordIds, allWordsMap, dailyBudget, dailyCapOverridden,
  } = controller;

  const canStartAnotherDeck = !dailyBudget.capReached || dailyCapOverridden;

  const headingRef = useRef<HTMLHeadingElement>(null);
  const completeRef = useRef<HTMLHeadingElement>(null);
  const wasReviewing = useRef(Boolean(activeDeck));
  useEffect(() => {
    if (wasReviewing.current && !activeDeck && !hasBlockingKeyboardDialog()) {
      (sessionComplete ? completeRef : headingRef).current?.focus();
    }
    wasReviewing.current = Boolean(activeDeck);
  }, [activeDeck, sessionComplete]);

  const handleExport = (format: "csv" | "tsv") => {
    const queueIds = Array.from(new Set([...Object.keys(srsCards), ...starredWordIds]))
      .filter((id) => Object.hasOwn(allWordsMap, id));
    const wordsToExport =
      queueIds.length > 0
        ? queueIds.map((id) => allWordsMap[id])
        : props.data.wordList;
    downloadReviewExport(props.activeLanguageId, wordsToExport, srsCards, format, queueIds.length > 0 ? "my-queue" : "vocabulary");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--main-color)] font-semibold">
          <RotateCcw className="w-3.5 h-3.5" />
          <span>spaced repetition</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-bold font-mono text-[var(--text-color)] tracking-tight">review</h1>
            {mounted && !activeDeck && (hasAnyCards || dueProcessCount > 0) && (
              <p role="status" className="text-sm font-mono text-[var(--text-color)]">
                <strong>{dueCount + dueProcessCount} due today</strong>
                {" · "}{dueCount} vocabulary {dueCount === 1 ? "card" : "cards"}
                {" · "}{dueProcessCount} sentence {dueProcessCount === 1 ? "replay" : "replays"}
              </p>
            )}
            <p className="text-[var(--sub-color)] text-sm font-mono">
              recall practice powered by {recallSource} — hard words come back sooner, easy ones later.
            </p>
          </div>
          {language.status === "available" && !activeDeck && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleExport("csv")}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--sub-color)]/25 bg-[var(--sub-alt-color)] px-3 py-1.5 text-xs font-mono font-semibold text-[var(--text-color)] hover:border-[var(--main-color)] hover:text-[var(--main-color)] transition cursor-pointer"
                title="Download vocabulary and SRS schedule as CSV"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={() => handleExport("tsv")}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--sub-color)]/25 bg-[var(--sub-alt-color)] px-3 py-1.5 text-xs font-mono font-semibold text-[var(--text-color)] hover:border-[var(--main-color)] hover:text-[var(--main-color)] transition cursor-pointer"
                title="Download Anki-ready tab-separated deck (.tsv)"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Anki</span>
              </button>
            </div>
          )}
        </div>
      </div>


      {language.status !== "available" && (
        <div className="p-8 rounded-lg bg-[var(--sub-alt-color)] border border-[var(--sub-color)]/20 text-center space-y-3">
          <Clock className="w-8 h-8 text-[var(--main-color)] mx-auto" />
          <h2 className="text-base font-bold font-mono text-[var(--text-color)]">
            review comes with the {language.name.toLowerCase()} trail
          </h2>
          <p className="text-sm font-mono text-[var(--sub-color)] max-w-md mx-auto leading-relaxed">
            spaced repetition unlocks as soon as {language.name} content is authored. switch languages
            from settings — each language keeps its own review queue.
          </p>
        </div>
      )}

      {language.status === "available" && (
      <>
      {!activeDeck && <SentenceReviewDeck languageId={props.activeLanguageId} resetAt={props.progressResetAt} resetActor={props.progressResetActor} data={props.data} dueCount={dueProcessCount} />}
      {/* Stats Bar — day zero has its own empty state instead of three zeros */}
      {!activeDeck && hasAnyCards && (
      <div className="p-3 rounded-lg bg-[var(--sub-alt-color)] border border-[var(--sub-color)]/20 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center gap-6">
          <span className="text-[var(--main-color)] font-bold">{mounted ? masteredCount : 0} mastered</span>
          <span className="text-[var(--sub-color)] font-bold">{mounted ? activeCount : 0} in queue</span>
        </div>
        <div className="flex items-center gap-4">
          {hasSeenGenderIntro && <GenderGuideBanner compact />}
          <div className="flex items-center gap-2 text-[var(--sub-color)]">
            <span>style:</span>
            <select
              value={reviewMode}
              onChange={(e) => {
                const mode = e.target.value as ReviewMode;
                setReviewMode(mode);
                setPreferredReviewMode(mode);
              }}
              className="min-h-11 bg-[var(--bg-color)] border border-[var(--sub-color)]/25 hover:border-[var(--main-color)] rounded px-2 py-1 font-mono text-[var(--main-color)] outline-none cursor-pointer transition"
              title="Set default review style"
            >
              <option value="flashcard" className="bg-[var(--bg-color)] text-[var(--text-color)]">recall</option>
              <option value="mcq" className="bg-[var(--bg-color)] text-[var(--text-color)]">mcq</option>
              <option value="tiles" className="bg-[var(--bg-color)] text-[var(--text-color)]">tiles</option>
              <option value="typing" className="bg-[var(--bg-color)] text-[var(--text-color)]">typing</option>
            </select>
            <button
              type="button"
              onClick={() => setIsModeSelectorOpen(true)}
              className="ml-1 inline-flex min-h-11 items-center text-[11px] font-mono text-[var(--sub-color)] underline underline-offset-2 hover:text-[var(--main-color)] cursor-pointer"
              title="Select review style"
            >
              change style
            </button>
          </div>
        </div>
      </div>
      )}

      {/* ACTIVE REVIEW SESSION MODAL / CARD */}
      {activeDeck && currentCard && currentWord ? (
        <ReviewSessionCard controller={controller} />

      ) : (
        <>
          {sessionComplete && (
            <section className="p-6 rounded-lg bg-[var(--sub-alt-color)] border border-[var(--main-color)]/40 space-y-4" role="status">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--main-color)] font-semibold">
                <CheckCircle2 className="w-4 h-4" /> review complete
              </div>
              <div>
                <h2 ref={completeRef} tabIndex={-1} className="text-lg font-bold text-[var(--text-color)]">Nice work — session logged</h2>
                <p className="text-xs text-[var(--sub-color)] mt-1">
                  You completed {sessionStats.reviewed} {sessionStats.reviewed === 1 ? "card" : "cards"} in this session.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-3 rounded bg-[var(--bg-color)] border border-[var(--sub-color)]/20">
                  <div className="text-lg font-bold text-[var(--main-color)] font-mono">{sessionStats.correct}</div>
                  <div className="text-[10px] font-mono text-[var(--sub-color)]">successful</div>
                </div>
                <div className="p-3 rounded bg-[var(--bg-color)] border border-[var(--sub-color)]/20">
                  <div className="text-lg font-bold text-[var(--text-color)] font-mono">{sessionStats.again}</div>
                  <div className="text-[10px] font-mono text-[var(--sub-color)]">again</div>
                </div>
                <div className="p-3 rounded bg-[var(--bg-color)] border border-[var(--sub-color)]/20">
                  <div className="text-lg font-bold text-[var(--text-color)] font-mono">{sessionStats.hard + sessionStats.easy}</div>
                  <div className="text-[10px] font-mono text-[var(--sub-color)]">easy/hard</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {completedDeck === "due" && dueCount === 0 ? (
                  <>
                    <span className="text-xs font-mono text-[var(--sub-color)]">
                      All due vocabulary cards are scheduled. Your next intervals are saved.
                    </span>
                    {weakestCount > 0 && (
                      <button
                        type="button"
                        disabled={!canStartAnotherDeck}
                        onClick={() => startDeck("weakest")}
                        className="px-4 py-2 rounded bg-[var(--main-color)] text-[var(--bg-color)] font-bold text-xs font-mono hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        review weakest instead
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={!completedDeck || !canStartAnotherDeck}
                      onClick={() => {
                        if (completedDeck && canStartAnotherDeck) startDeck(completedDeck);
                      }}
                      className="px-4 py-2 rounded bg-[var(--main-color)] text-[var(--bg-color)] font-bold text-xs font-mono hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      review again
                    </button>
                    <span className="text-[11px] font-mono text-[var(--sub-color)]">
                      {canStartAnotherDeck
                        ? "Your next intervals are saved automatically."
                        : "Daily review cap reached — use “Keep going anyway” below to continue."}
                    </span>
                  </>
                )}
              </div>
            </section>
          )}

          {/* DECK SELECTOR */}
          <ReviewDeckSelector controller={controller} />
        </>
      )}
      </>
      )}

      {/* REVIEW STYLE SELECTION MODAL */}
      <ReviewStyleDialog controller={controller} />
    </div>
  );
}
