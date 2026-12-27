"use client";

import React, { useState, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Check,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useAppNavigation } from "@/lib/app-navigation";
import { stripUiVariantPrefix } from "@/lib/routes";
import { LANGUAGES, getLanguageDefinition, isValidLanguageId } from "@/data/languages";
import { getCourseCounts } from "@/data/word-counts";
import { ShiftPair } from "@/components/common/ShiftPair";
import { useBackDismiss } from "@/lib/use-back-dismiss";
import { ModalDialog } from "@/components/common/ModalDialog";
import { LearningPreferences } from "@/components/common/LearningPreferences";

const TOTAL_STEPS = 3;
const availableLanguages = LANGUAGES.filter((language) => language.status === "available");
const firstStep = availableLanguages.length === 1 ? 1 : 0;

export const OnboardingModal: React.FC = () => {
  const isOpen = useAppStore((s) => s.isOnboardingOpen);
  const hasCompletedOnboarding = useAppStore((s) => s.hasCompletedOnboarding);
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);
  const closeOnboarding = useAppStore((s) => s.closeOnboarding);
  const setActiveLanguage = useAppStore((s) => s.setActiveLanguage);
  const onboardingIntroLanguage = useAppStore((s) => s.onboardingIntroLanguage);
  const storeLanguageId = useAppStore((s) => s.activeLanguageId);
  const placedAtTopic = useAppStore((s) => s.placedAtTopic);
  const pathname = usePathname();
  const onHome = stripUiVariantPrefix(pathname) === "/";
  const { openLesson } = useAppNavigation();

  // The shells mount a fresh guide each time. Start at the right step before
  // the dialog opens, so focus never lands on an intermediate step.
  const [introLanguageId, setIntroLanguageId] = useState<string | null>(() => {
    if (isValidLanguageId(onboardingIntroLanguage)) return onboardingIntroLanguage;
    if (hasCompletedOnboarding) return storeLanguageId;
    return firstStep === 1 ? availableLanguages[0].id : null;
  });
  const [step, setStep] = useState(introLanguageId ? 1 : 0);
  const [activeShiftDemo, setActiveShiftDemo] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const effectiveLanguageId = introLanguageId || storeLanguageId;
  const language = getLanguageDefinition(effectiveLanguageId);
  const intro = language.onboarding;
  const counts = getCourseCounts(effectiveLanguageId);
  const lessonCount = counts.lessons;
  const topicCount = counts.topics;
  const wordCount = counts.words;
  const familyCount = counts.families;
  const familyWord =
    effectiveLanguageId === "fr"
      ? "conversion families"
      : effectiveLanguageId === "nl"
        ? "correspondence families"
        : "sound-shift families";

  useBackDismiss(isOpen, closeOnboarding);

  useLayoutEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const selectLanguage = (id: string) => {
    setIntroLanguageId(id);
    setActiveShiftDemo(0);
    setActiveLanguage(id);
    // Switching to an already-seen course closes its auto-intro in the store;
    // keep the open guide (or first-run picker) in place while previewing it.
    if (!useAppStore.getState().isOnboardingOpen) useAppStore.getState().openOnboarding();
  };

  const finishOnboarding = () => {
    const wasFirstRun = !hasCompletedOnboarding;
    completeOnboarding();
    // Starting the course is only the right move when the visitor is already
    // on the homepage. A shared /trail/5 link keeps them on the shared lesson.
    if (wasFirstRun && onHome && language.status === "available") {
      openLesson(effectiveLanguageId, placedAtTopic > 1 ? placedAtTopic : 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.defaultPrevented || e.nativeEvent.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target as HTMLElement;
    if (target.closest("[data-onboarding-local-keys], input, select, textarea")) return;
    if (e.key === "ArrowRight" || (e.key === "Enter" && !e.shiftKey)) {
      if (e.key === "Enter" && target.closest("button, a")) return;
      e.preventDefault();
      if (e.repeat) return;
      if (step < TOTAL_STEPS - 1) setStep(step + 1);
      else finishOnboarding();
    } else if (e.key === "ArrowLeft" && step > firstStep) {
      e.preventDefault();
      setStep(step - 1);
    }
  };

  if (!isOpen) return null;

  const isAvailable = language.status === "available";
  const isGuide = hasCompletedOnboarding;

  return (
    <ModalDialog
      onClose={closeOnboarding}
      onKeyDown={handleKeyDown}
      initialFocusRef={headingRef}
      aria-label="Brücke introduction"
      className="open:flex items-center justify-center p-4 bg-black/80 animate-in fade-in duration-200"
    >
      <div
        aria-label="Brücke introduction"
        className="w-full max-w-2xl rounded-lg bg-[var(--bg-color)] border border-[var(--sub-color)]/30 shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]"
      >
        <div className="px-6 py-4 flex items-center justify-between border-b border-[var(--sub-color)]/20 bg-[var(--sub-alt-color)]">
          <span role="status" aria-atomic="true" className="text-xs font-mono uppercase tracking-widest text-[var(--main-color)] font-semibold">
            brücke • {isGuide ? "quick guide" : `step ${step + 1} / ${TOTAL_STEPS}`}
            {step > 0 && (
              <span className="text-[var(--sub-color)]">
                {" "}
                • {language.flag} <span lang={language.id}>{language.nativeName}</span>
              </span>
            )}
          </span>

          <button
            type="button"
            onClick={closeOnboarding}
            className="inline-flex min-h-11 min-w-11 items-center justify-end gap-1.5 text-xs font-mono text-[var(--sub-color)] hover:text-[var(--text-color)] transition cursor-pointer"
            title={isGuide ? "Close guide (Esc)" : "Skip introduction (Esc)"}
          >
            <span>{isGuide ? "close" : "skip"}</span>
            <span className="keycap text-[10px] hidden sm:inline">esc</span>
          </button>
        </div>

        <div ref={contentRef} className="px-6 sm:px-8 py-6 overflow-y-auto space-y-6 flex-1">
          {/* STEP 0 — LANGUAGE */}
          {step === 0 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[var(--main-color)] uppercase tracking-wider font-semibold">
                  welcome to brücke
                </span>
                <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold font-mono text-[var(--text-color)] tracking-tight">
                  learn german through the words you already know
                </h2>
                <p className="text-sm font-mono text-[var(--sub-color)] leading-relaxed">
                  german is brücke&apos;s flagship course (30 topics, dialogues, gender lab, and spaced review).
                  you can also switch to another language anytime — each keeps its own progress.
                </p>
              </div>

              {availableLanguages
                .filter((lang) => lang.id === "de")
                .map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => selectLanguage(lang.id)}
                    aria-pressed={effectiveLanguageId === lang.id}
                    className={`w-full p-4 rounded-lg border text-left space-y-2 transition cursor-pointer group ${
                      effectiveLanguageId === lang.id
                        ? "bg-[var(--main-color)]/10 border-[var(--main-color)]/60"
                        : "bg-[var(--sub-alt-color)] border-[var(--sub-color)]/20 hover:border-[var(--main-color)]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl" aria-hidden>{lang.flag}</span>
                        <div>
                          <div className="text-base font-bold font-mono text-[var(--text-color)] group-hover:text-[var(--main-color)] transition">
                            {lang.name} <span lang={lang.id} className="text-xs font-normal text-[var(--sub-color)]">({lang.nativeName})</span>
                          </div>
                          <div className="text-[10px] font-mono text-[var(--main-color)] uppercase tracking-wider font-semibold">
                            flagship course · {lang.courseTier}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--main-color)]/15 text-[var(--main-color)] font-bold uppercase tracking-wider">
                        <Check className="w-3 h-3" /> recommended
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[var(--sub-color)] leading-relaxed">
                      {lang.blurb}
                    </p>
                  </button>
                ))}

              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--sub-color)]">
                  or switch to another language
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {availableLanguages
                    .filter((lang) => lang.id !== "de")
                    .map((lang) => (
                      <button
                        key={lang.id}
                        type="button"
                        onClick={() => selectLanguage(lang.id)}
                        aria-pressed={effectiveLanguageId === lang.id}
                        className={`p-3 rounded-lg border text-left space-y-1 transition cursor-pointer group ${
                          effectiveLanguageId === lang.id
                            ? "bg-[var(--main-color)]/10 border-[var(--main-color)]/60"
                            : "bg-[var(--sub-alt-color)] border-[var(--sub-color)]/20 hover:border-[var(--main-color)]/40"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg" aria-hidden>{lang.flag}</span>
                          <span className="text-xs font-bold font-mono text-[var(--text-color)] group-hover:text-[var(--main-color)] transition">
                            {lang.name}
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-[var(--sub-color)]">
                          <span lang={lang.id}>{lang.nativeName}</span> · {lang.courseTier}
                        </div>
                      </button>
                    ))}
                </div>
              </div>

            </div>
          )}

          {/* STEP 1 — CORE IDEA + DEMO */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[var(--main-color)] uppercase tracking-wider font-semibold">
                  {language.flag} {language.name} • core principle
                </span>
                <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold font-mono text-[var(--text-color)] tracking-tight">
                  {intro.philosophy.heading}
                </h2>
                <p className="text-sm font-mono text-[var(--sub-color)] leading-relaxed">
                  {intro.philosophy.body}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[var(--sub-alt-color)] border border-[var(--sub-color)]/20 space-y-3">
                <div className="text-xs font-mono text-[var(--sub-color)] uppercase tracking-wider">
                  {intro.philosophy.demoTitle}
                </div>

                <div className="flex flex-wrap gap-2">
                  {intro.philosophy.demos.map((demo, idx) => (
                    <button
                      key={demo.english}
                      type="button"
                      onClick={() => setActiveShiftDemo(idx)}
                      aria-pressed={activeShiftDemo === idx}
                      className={`min-h-11 px-3 py-1.5 rounded text-xs font-mono transition cursor-pointer ${
                        activeShiftDemo === idx
                          ? "bg-[var(--main-color)] text-[var(--bg-color)] font-bold"
                          : "bg-[var(--bg-color)] text-[var(--sub-color)] hover:text-[var(--text-color)] border border-[var(--sub-color)]/20"
                      }`}
                    >
                      {demo.english} → <span lang={language.id}>{demo.target}</span>
                    </button>
                  ))}
                </div>

                <div className="p-4 rounded-lg bg-[var(--bg-color)] border border-[var(--sub-color)]/20 text-center space-y-2">
                  <ShiftPair
                    english={intro.philosophy.demos[activeShiftDemo].english}
                    german={intro.philosophy.demos[activeShiftDemo].target}
                    gender={intro.philosophy.demos[activeShiftDemo].gender}
                    rule={intro.philosophy.demos[activeShiftDemo].rule}
                    wordId={intro.philosophy.demos[activeShiftDemo].wordId}
                    showDetailsOnClick={Boolean(intro.philosophy.demos[activeShiftDemo].wordId)}
                    className="text-lg px-3 py-1.5"
                  />
                  <p className="text-xs font-mono text-[var(--sub-color)] max-w-md mx-auto italic">
                    &quot;{intro.philosophy.demos[activeShiftDemo].note}&quot;
                  </p>
                </div>
              </div>

              <p className="text-xs font-mono text-[var(--sub-color)] leading-relaxed">
                That&apos;s the whole premise. The trail turns this into {topicCount} topics of
                pattern practice, each with short exercises and a review queue.
              </p>
            </div>
          )}

          {/* STEP 2 — READY */}
          {step === 2 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="space-y-2 max-w-lg font-mono">
                <div className="text-3xl" aria-hidden>{language.flag}</div>
                <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-[var(--text-color)] tracking-tight">
                  ready to begin {language.flag} {language.name}
                </h2>
                <p className="text-sm text-[var(--sub-color)] leading-relaxed">{intro.ready.body}</p>
              </div>
              {isAvailable && <LearningPreferences languageId={effectiveLanguageId} topicCount={topicCount} />}


              <div className="p-4 rounded-lg bg-[var(--sub-alt-color)] border border-[var(--sub-color)]/20 text-sm font-mono text-[var(--sub-color)] space-y-2">
                <div className="flex items-center gap-2 text-[var(--main-color)] font-bold text-xs uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>the short version</span>
                </div>
                <p className="text-[var(--text-color)] leading-relaxed">
                  Pause, say the answer out loud, then type it. Wrong answers become reps in the
                  retry queue — nothing here is graded against you.
                </p>
                <p className="leading-relaxed">
                  Forget a word? Let it go. Review brings it back at the right moment; rewinding a
                  lesson is not the move.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-3.5 rounded-lg bg-[var(--sub-alt-color)] border border-[var(--sub-color)]/20 space-y-1">
                  <div className="flex items-center gap-1.5 text-[var(--main-color)] font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>trail</span>
                  </div>
                  <p className="text-[var(--sub-color)] leading-relaxed">
                    {isAvailable
                      ? `${topicCount} topics · ${lessonCount} lessons — required grammar included, plus optional extra practice.`
                      : "the trail for this language is still being authored."}
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-[var(--sub-alt-color)] border border-[var(--sub-color)]/20 space-y-1">
                  <div className="flex items-center gap-1.5 text-[var(--main-color)] font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>atlas &amp; review</span>
                  </div>
                  <p className="text-[var(--sub-color)] leading-relaxed">
                    {isAvailable
                      ? `${familyCount} ${familyWord}, ${wordCount} indexed words, and a spaced-repetition review queue.`
                      : "atlas and review unlock when the language content lands."}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-[var(--sub-color)]/20 bg-[var(--bg-color)] font-mono text-xs text-[var(--sub-color)] space-y-1.5">
                <div className="text-[var(--main-color)] font-bold">quick guide</div>
                <p className="hidden sm:block">
                  • <strong className="text-[var(--text-color)]">keyboard</strong>: esc, space and 1–4 work
                  inside lessons and review.
                </p>
                <p>
                  • <strong className="text-[var(--text-color)]">themes &amp; settings</strong>: customize themes,
                  fonts, and typing strictness anytime in settings.
                </p>
                <p>
                  • <strong className="text-[var(--text-color)]">progress</strong>: stored in this browser,
                  no account needed. each language keeps its own trail and review queue.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="safe-x px-6 py-4 pb-safe-sm bg-[var(--sub-alt-color)] border-t border-[var(--sub-color)]/20 flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-1 font-mono">
          <div role="group" aria-label="Introduction steps" className="flex items-center">
            {Array.from({ length: TOTAL_STEPS }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setStep(i)}
                disabled={i < firstStep}
                aria-label={`Go to step ${i + 1}`}
                aria-current={step === i ? "step" : undefined}
                className="group grid size-11 place-items-center cursor-pointer disabled:opacity-30 disabled:cursor-default"
              >
                <span className={`h-1.5 rounded transition-all ${
                  step === i ? "w-5 bg-[var(--main-color)]" : "w-1.5 bg-[var(--sub-color)]/30 group-hover:bg-[var(--sub-color)]/60"
                }`} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 [&>button]:min-h-11">
            {step > firstStep && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="px-3 py-1.5 rounded bg-[var(--bg-color)] hover:border-[var(--sub-color)] border border-[var(--sub-color)]/20 text-xs font-mono text-[var(--sub-color)] hover:text-[var(--text-color)] transition flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>back</span>
              </button>
            )}

            {step === 0 && !isGuide && isAvailable && (
              <button
                type="button"
                onClick={() => {
                  closeOnboarding();
                  completeOnboarding();
                  if (onHome) openLesson(language.id, 1);
                }}
                className="px-3.5 py-2 rounded border border-[var(--main-color)]/40 text-[var(--main-color)] hover:bg-[var(--main-color)]/10 text-xs font-mono font-bold transition cursor-pointer"
              >
                start lesson 1 →
              </button>
            )}
            {step === 0 ? (
              <button
                type="button"
                onClick={() => setStep(1)}
                disabled={!effectiveLanguageId}
                className="px-4 py-1.5 rounded bg-[var(--main-color)] hover:opacity-90 disabled:opacity-40 text-[var(--bg-color)] font-bold text-xs font-mono transition flex items-center gap-1.5 cursor-pointer"
              >
                <span>continue with {language.flag} {language.name}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            ) : step < TOTAL_STEPS - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="px-4 py-1.5 rounded bg-[var(--main-color)] hover:opacity-90 text-[var(--bg-color)] font-bold text-xs font-mono transition flex items-center gap-1.5 cursor-pointer"
              >
                <span>next</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            ) : (
              <button
                type="button"
                onClick={finishOnboarding}
                className="px-5 py-1.5 rounded bg-[var(--main-color)] hover:opacity-90 text-[var(--bg-color)] font-bold text-xs font-mono transition flex items-center gap-1.5 cursor-pointer"
              >
                <span>
                  {isGuide
                    ? "close guide"
                    : !onHome
                    ? "keep exploring this page"
                    : isAvailable
                    ? placedAtTopic > 1
                      ? `start topic ${placedAtTopic}`
                      : "start lesson 1"
                    : "explore the app"}
                </span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    </ModalDialog>
  );
};
