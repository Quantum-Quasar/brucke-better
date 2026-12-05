"use client";

import { Star, Volume2 } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useCompendium, useLessonIndex } from "@/lib/content-client";
import { useReviewController, type ReviewController, type ReviewHubProps } from "@/components/review/use-review-controller";
import { SentenceReviewDeck } from "@/components/review/SentenceReviewDeck";
import { ReviewCardManagement } from "@/components/review/ReviewCardManagement";
import { SESSION_SIZES, ALL_FAMILIES_ID } from "@/lib/review-decks";
import { computeLetterDiff } from "@/lib/letter-diff";
import { playTargetAudio } from "@/lib/audio";
import { spokenWordEntity } from "@/lib/gender";
import type { ReviewMode } from "@/lib/types";
import { E7Footer } from "./E7Chrome";
import { E7CharBar } from "./E7CharBar";
import { ArrowRightIcon, ShiftedWord } from "./e7-kit";

const MODE_LABEL: Record<ReviewMode, string> = { flashcard: "Recall", mcq: "Choose", tiles: "Tiles", typing: "Type" };

function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <div className="x7-seg">
      <span className="x7-label">{label}</span>
      <div role="radiogroup" aria-label={label}>
        {options.map((option) => (
          <button
            key={String(option.value)}
            type="button"
            role="radio"
            aria-checked={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function E7Review() {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const resetAt = useAppStore((s) => s.progressResetAt);
  const resetActor = useAppStore((s) => s.progressResetActor);
  const hydrated = useAppStore((s) => s.storeHydrated);
  const compendium = useCompendium(activeLanguageId);
  const lessons = useLessonIndex(activeLanguageId);

  if (compendium.error || lessons.error) {
    return (
      <section className="x7-wrap" style={{ paddingBlock: 120 }} role="alert">
        <h1 className="x7-head">Review didn’t load.</h1>
        <button
          type="button"
          className="x7-btn"
          style={{ marginTop: 32 }}
          onClick={() => {
            compendium.retry();
            lessons.retry();
          }}
        >
          Try again
        </button>
      </section>
    );
  }
  if (!hydrated || !compendium.data || !lessons.data) {
    return (
      <section className="x7-wrap x7-page-hero" role="status">
        <h1 className="x7-display" style={{ fontSize: "clamp(2.75rem, 1.2rem + 5vw, 5rem)" }}>
          Review
        </h1>
        <p className="x7-lead" style={{ marginTop: 24 }}>
          Loading your cards…
        </p>
      </section>
    );
  }
  return (
    <E7ReviewHub
      key={`${activeLanguageId}:${resetAt}:${resetActor}`}
      activeLanguageId={activeLanguageId}
      progressResetAt={resetAt}
      progressResetActor={resetActor}
      data={compendium.data}
      lessons={lessons.data}
    />
  );
}

function E7ReviewHub(props: ReviewHubProps) {
  const c = useReviewController(props);
  if (c.language.status !== "available") {
    return (
      <section className="x7-wrap x7-page-hero">
        <h1 className="x7-head">Review opens with the {c.language.name} course.</h1>
      </section>
    );
  }
  if (c.activeDeck && c.currentCard && c.currentWord) {
    return <E7ReviewSession c={c} />;
  }
  return <E7DeckList c={c} {...props} />;
}

function E7DeckList({ c, ...props }: { c: ReviewController } & ReviewHubProps) {
  const capBlocking = c.dailyBudget.capReached && !c.dailyCapOverridden;
  const due = c.mounted ? c.dueCount : 0;

  type Row = { deck: Parameters<ReviewController["requestDeckStart"]>[0]; name: string; count: number; note: string; extra?: React.ReactNode };
  const rows: Row[] = [
    { deck: "weakest", name: "Weak words", count: c.weakestCount, note: "Missed or guessed, hardest first" },
    { deck: "recent", name: "Recent lessons", count: c.recentCount, note: "Words from your last few lessons" },
    { deck: "learned", name: "Learned", count: c.learnedCount, note: "Everything you’ve met in lessons" },
    { deck: "starred", name: "My words", count: c.starredCount, note: "The words you starred" },
    { deck: "listening", name: "Listening", count: c.listeningCount, note: "Hear it first, then recall it" },
    { deck: "sentences", name: "Sentences", count: c.sentenceCount, note: "Whole example sentences from lessons" },
    ...(c.language.genderSystem ? [{ deck: "articles" as const, name: "Articles", count: c.articleCount, note: "der, die or das — in context" }] : []),
    { deck: "compounds", name: "Compounds & traps", count: c.compoundCount, note: c.compoundExamples || c.trapExamples || "Word-building and false friends" },
    {
      deck: "shift",
      name: "One sound family",
      count: c.shiftCount,
      note: "Words that change the same way",
      extra: (
        <select className="x7-select" aria-label="Sound family" value={c.selectedShiftId} onChange={(event) => c.setSelectedShiftId(event.target.value)}>
          <option value={ALL_FAMILIES_ID}>All families</option>
          {c.atlasFamilies.map((family) => (
            <option key={family.id} value={family.id}>
              {family.symbol} — {family.name}
            </option>
          ))}
        </select>
      ),
    },
    {
      deck: "domain",
      name: "One topic",
      count: c.domainCount,
      note: "Food, family, time…",
      extra: (
        <select className="x7-select" aria-label="Topic" value={c.selectedDomainId} onChange={(event) => c.setSelectedDomainId(event.target.value)}>
          {c.domainGroups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.label}
            </option>
          ))}
        </select>
      ),
    },
    { deck: "everything", name: "Everything", count: c.everythingTotal, note: "The whole course vocabulary" },
  ];

  return (
    <>
      <section className="x7-wrap x7-page-hero" aria-labelledby="x7-review-title">
        <p className="x7-label">Spaced repetition</p>
        <h1 id="x7-review-title" className="x7-head">
          Review
        </h1>
        <p className="x7-lead">
          {!c.hasAnyCards
            ? "Nothing to review yet. Finish a lesson and its words join your deck tomorrow."
            : due === 0
              ? "All caught up. Words come back just before you’d forget them."
              : `${due} ${due === 1 ? "card" : "cards"} due today. Words come back just before you’d forget them — sooner when they’re hard, later when they’re easy.`}
        </p>
        <div className="x7-hero-actions">
          <button type="button" className="x7-btn x7-btn--primary" disabled={due === 0 || capBlocking} onClick={() => c.requestDeckStart("due")}>
            {capBlocking ? "Today’s limit reached" : due ? "Start review" : "Nothing due"}
            {due > 0 && !capBlocking && <ArrowRightIcon />}
          </button>
          {capBlocking && (
            <button type="button" className="x7-btn" onClick={c.overrideDailyCap}>
              Keep going anyway
            </button>
          )}
        </div>
      </section>

      <div className="x7-wrap x7-review-grid">
        <div className="x7-review-main">
          {c.sessionComplete && (
            <section className="x7-card-stage" role="status" style={{ marginBottom: 24 }}>
              <h2 className="x7-card-h">
                Session done.
              </h2>
              <p className="x7-body">
                {c.sessionStats.reviewed} cards: {c.sessionStats.correct} remembered, {c.sessionStats.again} to see again soon. Your next dates are saved.
              </p>
              {c.completedDeck && !(c.completedDeck === "due" && c.dueCount === 0) && (
                <button type="button" className="x7-btn" style={{ justifySelf: "start" }} onClick={() => c.startDeck(c.completedDeck!)}>
                  Go again
                </button>
              )}
            </section>
          )}

          <h2 className="x7-card-h">
            Other decks
          </h2>
          <ul className="x7-decks">
            {rows.map((row) => (
              <li key={row.deck}>
                <button type="button" className="x7-deck" disabled={row.count === 0 || capBlocking} onClick={() => c.requestDeckStart(row.deck)}>
                  <span className="x7-deck-name">{row.name}</span>
                  <span className="x7-deck-count">{row.count}</span>
                  <span className="x7-deck-note">{row.note}</span>
                </button>
                {row.extra && <div style={{ padding: "0 8px 12px" }}>{row.extra}</div>}
              </li>
            ))}
          </ul>
        </div>

        <aside className="x7-review-side">
          <div className="x7-side-block">
            <p className="x7-label">Today</p>
            <p className="x7-body x7-num">
              {c.mounted ? c.masteredCount : 0} mastered · {c.mounted ? c.activeCount : 0} in your deck
            </p>
            <p className="x7-small">
              {c.dailyBudget.reviewedToday} of {c.dailyBudget.dailyCap} cards today ({c.dailyBudget.dailyMinutes} min a day)
            </p>
            <Segmented
              label="Cards per session"
              value={c.sessionSize}
              options={SESSION_SIZES.map((size) => ({ value: size, label: size === 0 ? "All" : String(size) }))}
              onChange={c.setSessionSize}
            />
            <Segmented
              label="How to answer"
              value={c.reviewMode}
              options={(Object.keys(MODE_LABEL) as ReviewMode[]).map((mode) => ({ value: mode, label: MODE_LABEL[mode] }))}
              onChange={(mode) => {
                c.setReviewMode(mode);
                c.setPreferredReviewMode(mode);
              }}
            />
            <label className="x7-check">
              <input type="checkbox" checked={c.shuffleSession} onChange={(event) => c.setShuffleSession(event.target.checked)} />
              Shuffle the order
            </label>
            <Segmented
              label="Which cards"
              value={c.learnedFilter}
              options={[
                { value: "all", label: "All" },
                { value: "learned", label: "Learned" },
                { value: "new", label: "New" },
              ]}
              onChange={c.setLearnedFilter}
            />
          </div>
        </aside>
      </div>

      <section className="x7-wrap x7-legacy" aria-label="More review tools">
        <SentenceReviewDeck languageId={props.activeLanguageId} resetAt={props.progressResetAt} resetActor={props.progressResetActor} data={props.data} />
        <ReviewCardManagement controller={c} />
      </section>
      <E7Footer />
    </>
  );
}

function E7ReviewSession({ c }: { c: ReviewController }) {
  const word = c.currentWord!;
  const card = c.currentCard!;
  const lang = c.language;
  const spoken = spokenWordEntity(word, lang.id);
  const isArticle = word.id.startsWith("article_");
  const recognition = Boolean(c.recognitionReason);
  const mode = c.effectiveReviewMode;
  const englishAnswer = isArticle && word.english_cognate.startsWith("- ");
  const progress = (c.currentIndex + (c.isRevealed ? 1 : 0)) / Math.max(1, c.sessionCards.length);

  return (
    <div ref={c.sessionRef} tabIndex={-1} style={{ paddingBottom: 64 }}>
      <section className="x7-wrap x7-page-hero" aria-label="Reviewing">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <button type="button" className="x7-btn x7-btn--small" onClick={c.exitDeck}>
            End session
          </button>
          <p className="x7-small x7-num" aria-live="polite">
            Card {c.currentIndex + 1} of {c.sessionCards.length}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {c.supportedModesForCard.length > 1 && (
              <select
                className="x7-select"
                aria-label="How to answer"
                value={mode}
                onChange={(event) => {
                  const next = event.target.value as ReviewMode;
                  c.setReviewMode(next);
                  c.setPreferredReviewMode(next);
                }}
              >
                {c.supportedModesForCard.map((m) => (
                  <option key={m} value={m}>
                    {MODE_LABEL[m]}
                  </option>
                ))}
              </select>
            )}
            <button type="button" className="x7-btn x7-btn--small" aria-pressed={c.isCurrentStarred} onClick={c.toggleStarCurrent} aria-label={c.isCurrentStarred ? "Remove from My words" : "Add to My words"}>
              <Star width={16} height={16} fill={c.isCurrentStarred ? "currentColor" : "none"} aria-hidden="true" />
              {c.isCurrentStarred ? "Starred" : "Star"}
            </button>
            <button type="button" className="x7-btn x7-btn--small" onClick={c.buryCurrent} title="Hide until tomorrow">
              Skip today
            </button>
            <button type="button" className="x7-btn x7-btn--small" onClick={c.suspendCurrent} title="Hide until you bring it back">
              Pause card
            </button>
          </div>
        </div>
        <div className="x7-progress" style={{ marginTop: 20 }} aria-hidden="true">
          <i style={{ width: `${progress * 100}%` }} />
        </div>
      </section>

      <div className="x7-wrap" style={{ paddingBlock: "8px 40px" }}>
        <div className="x7-card-stage" key={card.word_id}>
          {recognition ? (
            <>
              <p className="x7-label">{lang.name} → English. What does it mean?</p>
              <h2 className="x7-head" lang={lang.ttsLocale}>
                {spoken}
              </h2>
              <button type="button" className="x7-btn" style={{ justifySelf: "start" }} onClick={() => playTargetAudio(spoken, lang.ttsLocale)}>
                <Volume2 width={16} height={16} aria-hidden="true" /> Listen
              </button>
            </>
          ) : c.isListeningDeck && !c.isRevealed ? (
            <>
              <p className="x7-label">Listen, then recall the spelling and the meaning.</p>
              <button type="button" className="x7-btn" style={{ justifySelf: "start" }} onClick={() => playTargetAudio(spoken, lang.ttsLocale)}>
                <Volume2 width={16} height={16} aria-hidden="true" /> Play the word
              </button>
            </>
          ) : (
            <>
              <p className="x7-label">
                {word.promptLabel ?? (isArticle ? "Pick the article" : `In ${lang.name}?`)}
                {word.gender && lang.genderSystem && !isArticle ? ` · ${lang.genderSystem.articles.join(" / ")}?` : ""}
                {!c.wordMastery[card.word_id] ? " · new" : ""}
              </p>
              <h2 className="x7-head">
                {isArticle ? (word.articleCloze ?? `___ ${word.english_cognate.replace(/^_\s*/, "")}`).replace("___", "____") : word.english_cognate}
              </h2>
              {(isArticle || word.english_meaning.toLowerCase() !== word.english_cognate.toLowerCase()) && (
                <p className="x7-lead">{isArticle ? word.context_translation || word.english_meaning : `“${word.english_meaning}”`}</p>
              )}
              {!c.isRevealed && c.currentCloze && (
                <p className="x7-body" lang={lang.ttsLocale}>
                  {c.currentCloze}
                </p>
              )}
            </>
          )}

          {!c.isRevealed && !(c.isListeningDeck && !recognition) && <E7AnswerEntry c={c} recognition={recognition} />}
          {!c.isRevealed && c.isListeningDeck && !recognition && (
            <button type="button" className="x7-btn x7-btn--primary" style={{ justifySelf: "start" }} onClick={() => c.setIsRevealed(true)}>
              Show it
            </button>
          )}

          {c.isRevealed && (
            <div className="x7-feedback" aria-label="Answer">
              <div style={{ display: "grid", gap: 12 }}>
                {c.currentFeedbackNote && (
                  <p className="x7-body x7-strong" role="status">
                    {c.currentFeedbackNote}
                  </p>
                )}
                {recognition ? (
                  <p className="x7-head">
                    {word.english_meaning}
                  </p>
                ) : (
                  <p className="x7-head">
                    {word.gender && !englishAnswer && <span style={{ fontWeight: 500 }}>{word.gender} </span>}
                    {englishAnswer ? (
                      word.english_cognate.replace(/^-\s*/, "")
                    ) : (
                      <ShiftedWord english={word.english_cognate} target={word.target_word} rule={word.shift_rule} lang={lang.id} />
                    )}
                  </p>
                )}
                {mode === "typing" && c.inputGuess.trim() && !recognition && (
                  <p className="x7-body">
                    <span className="x7-strong">You wrote </span>
                    {computeLetterDiff(c.inputGuess.trim(), word.target_word).userChars.map((ch, i) =>
                      ch.status === "correct" ? (
                        <span key={i}>{ch.char}</span>
                      ) : (
                        <span key={i} style={{ color: "var(--x7-bad)", textDecoration: "line-through" }}>
                          {ch.char}
                        </span>
                      )
                    )}
                  </p>
                )}
                {word.context_phrase && (
                  <p className="x7-body">
                    <span lang={lang.ttsLocale} className="x7-strong">
                      {word.context_phrase}
                    </span>{" "}
                    — {word.context_translation}
                  </p>
                )}
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="button" className="x7-btn x7-btn--small" onClick={() => playTargetAudio(spoken, lang.ttsLocale)}>
                    <Volume2 width={14} height={14} aria-hidden="true" /> Word
                  </button>
                  {word.context_phrase && (
                    <button type="button" className="x7-btn x7-btn--small" onClick={() => playTargetAudio(word.context_phrase, lang.ttsLocale)}>
                      <Volume2 width={14} height={14} aria-hidden="true" /> Sentence
                    </button>
                  )}
                </div>
              </div>
              <div className="x7-grades" role="group" aria-label="How well did you remember it?">
                <button type="button" className="x7-btn" onClick={() => c.handleGrade(1)}>
                  Again {c.settings.showKeyTips && <span className="x7-small">1</span>}
                </button>
                {!recognition && (
                  <button type="button" className="x7-btn" onClick={() => c.handleGrade(3)}>
                    Hard {c.settings.showKeyTips && <span className="x7-small">2</span>}
                  </button>
                )}
                <button type="button" className="x7-btn x7-btn--primary" onClick={() => c.handleGrade(4)} autoFocus>
                  Good {c.settings.showKeyTips && <span className="x7-small">3</span>}
                </button>
                <button type="button" className="x7-btn" onClick={() => c.handleGrade(5)}>
                  Easy {c.settings.showKeyTips && <span className="x7-small">4</span>}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function E7AnswerEntry({ c, recognition }: { c: ReviewController; recognition: boolean }) {
  const word = c.currentWord!;
  const mode = c.effectiveReviewMode;

  if (recognition || mode === "flashcard") {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
        <button type="button" className="x7-btn x7-btn--primary" onClick={() => c.setIsRevealed(true)}>
          {recognition ? "Show the meaning" : "Show the answer"}
          {c.settings.showKeyTips && <span className="x7-small">Space</span>}
        </button>
        <span className="x7-body" style={{ color: "var(--x7-muted)" }}>
          Say it in your head first.
        </span>
      </div>
    );
  }
  if (mode === "mcq") {
    return (
      <div className="x7-choice-list" style={{ maxWidth: 720 }}>
        {c.mcqOptions.map((option, index) => (
          <button key={option} type="button" className="x7-choice" onClick={() => c.handleSelectMCQ(option)} lang={c.language.ttsLocale}>
            <span>{option}</span>
            {c.settings.showKeyTips && <span className="x7-small">{index + 1}</span>}
          </button>
        ))}
      </div>
    );
  }
  if (mode === "tiles") {
    return (
      <div style={{ maxWidth: 840, display: "grid", gap: 16 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, minHeight: 52, padding: 10, border: "1px dashed var(--x7-border-strong)", borderRadius: "var(--x7-r)" }}>
          {c.selectedTiles.length === 0 ? (
            <span className="x7-small" style={{ alignSelf: "center" }}>
              {word.id.startsWith("sentence_") ? "Tap the words in order" : "Tap the pieces in order"}
            </span>
          ) : (
            c.selectedTiles.map((tile, index) => (
              <button key={`${tile}-${index}`} type="button" className="x7-tile" data-picked="true" onClick={() => c.handleUnpickTile(tile, index)} lang={c.language.ttsLocale}>
                {tile}
              </button>
            ))
          )}
        </div>
        <div className="x7-tiles">
          {c.availableTiles.map((tile, index) => (
            <button key={`${tile}-${index}`} type="button" className="x7-tile" onClick={() => c.handlePickTile(tile, index)} lang={c.language.ttsLocale}>
              {tile}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className="x7-btn x7-btn--primary" disabled={!c.selectedTiles.length} onClick={c.handleCheckTiles}>
            Check
          </button>
          <button type="button" className="x7-btn" disabled={!c.selectedTiles.length} onClick={c.handleResetTiles}>
            Clear
          </button>
          <button type="button" className="x7-btn" onClick={() => c.setIsRevealed(true)}>
            Show the answer
          </button>
        </div>
      </div>
    );
  }
  return (
    <div style={{ maxWidth: 720, display: "grid", gap: 16 }}>
      {c.settings.capsLockWarning && c.isCapsLock && <p className="x7-small x7-strong">Caps Lock is on</p>}
      <input
        ref={c.inputRef}
        className="x7-input"
        value={c.inputGuess}
        onChange={(event) => c.handleTypingInputChange(event.target.value)}
        lang={c.language.ttsLocale}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        aria-label={`Type the ${c.language.name} word`}
        placeholder={`Type it in ${c.language.name}`}
        onKeyDown={(event) => {
          c.setIsCapsLock(event.getModifierState?.("CapsLock") ?? false);
          if (c.settings.confidenceMode === "on" && event.key === "Backspace") {
            event.preventDefault();
            return;
          }
          if (c.settings.quickRestart === "esc" && event.key === "Escape") {
            event.preventDefault();
            c.setInputGuess("");
            return;
          }
          if (event.key === "Enter") {
            event.preventDefault();
            event.stopPropagation();
            c.handleCheckTyping();
          }
        }}
      />
      {c.settings.showCharBar !== "off" && <E7CharBar inputRef={c.inputRef} value={c.inputGuess} onChange={c.handleTypingInputChange} />}
      {c.currentFeedbackNote && (
        <p role="alert" className="x7-body x7-strong">
          {c.currentFeedbackNote}
        </p>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button type="button" className="x7-btn x7-btn--primary" onClick={c.handleCheckTyping}>
          Check
        </button>
        <button type="button" className="x7-btn" onClick={() => c.setIsRevealed(true)}>
          Show the answer
        </button>
      </div>
    </div>
  );
}
