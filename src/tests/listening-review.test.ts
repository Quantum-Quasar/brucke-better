import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DECK_CAPABILITIES, resolveCardReviewMode } from "../lib/review-decks";
import { createInitialCard } from "../lib/srs";
import { orderReviewDeck } from "../components/review/review-deck-ordering";
import { DISCRIMINATION_SPRIG_IDS, isDiscriminationSprig } from "../components/lesson/use-classic-exercise";
import { ReviewSessionCard } from "../components/review/ReviewSessionCard";
import { getLanguageDefinition } from "../data/languages";
import { DEFAULT_SETTINGS } from "../data/settings";
import type { WordEntity } from "../lib/types";
import type { ReviewController } from "../components/review/use-review-controller";

const LISTENING_WORD: WordEntity = {
  id: "decke",
  target_word: "Decke",
  english_cognate: "deck",
  english_meaning: "blanket",
  gender: "die",
  ipa: "/ˈdɛkə/",
  sound_shift_ids: [],
  shift_rule: "Direct Cognate",
  context_phrase: "Die Decke ist warm",
  context_translation: "The blanket is warm",
  etymology_derivation: "A familiar connection.",
};

function renderListeningCard(isRevealed: boolean): string {
  const controller: Partial<ReviewController> = {
    currentCard: createInitialCard(LISTENING_WORD.id),
    currentWord: LISTENING_WORD,
    currentIndex: 0,
    sessionCards: [createInitialCard(LISTENING_WORD.id)],
    sessionRef: { current: null },
    supportedModesForCard: ["flashcard"],
    effectiveReviewMode: "flashcard",
    recognitionReason: null,
    settings: DEFAULT_SETTINGS,
    language: getLanguageDefinition("de"),
    wordMastery: {},
    isRevealed,
    currentCloze: null,
    inputGuess: "",
    currentFeedbackNote: null,
    canGoBack: false,
    canGoForward: false,
    setIsRevealed: () => {},
    handleGrade: () => {},
    isListeningDeck: true,
  };
  return renderToStaticMarkup(createElement(ReviewSessionCard, { controller: controller as ReviewController }));
}

describe("Listening Review deck & audio-first discrimination sprigs", () => {
  it("registers listening deck as flashcard-only audio-first mode", () => {
    expect(DECK_CAPABILITIES.listening).toBeDefined();
    expect(DECK_CAPABILITIES.listening.supportedModes).toEqual(["flashcard"]);
    expect(DECK_CAPABILITIES.listening.defaultMode).toBe("flashcard");
    expect(resolveCardReviewMode(undefined, "typing", "listening")).toBe("flashcard");
  });

  it("orders listening deck cards via orderReviewDeck", () => {
    const cards = [createInitialCard("hoffen"), createInitialCard("helfen")];
    const ordered = orderReviewDeck("listening", {
      dueCards: [],
      weakestCards: [],
      learnedCards: [],
      recentWordIds: [],
      scopedCompoundCards: [],
      sentenceCards: [],
      articleCards: [],
      listeningCards: cards,
      starredCards: [],
      shiftIds: () => [],
      domainIds: () => [],
      everythingIds: () => [],
      blankCard: createInitialCard,
      sessionSize: 10,
      shuffleSession: false,
    });
    expect(ordered.map((c) => c.word_id)).toEqual(["hoffen", "helfen"]);
  });

  it("identifies discrimination sprigs 302, 402, 502, 602, 702 by lessonId or exerciseId", () => {
    for (const id of [302, 402, 502, 602, 702]) {
      expect(DISCRIMINATION_SPRIG_IDS.has(id)).toBe(true);
      expect(isDiscriminationSprig(id)).toBe(true);
      expect(isDiscriminationSprig(undefined, `l${id}_e2`)).toBe(true);
    }
    expect(isDiscriminationSprig(1, "l1_e1")).toBe(false);
    expect(isDiscriminationSprig(301, "l301_e1")).toBe(false);
    expect(isDiscriminationSprig(403, "l403_e1")).toBe(false);
  });

  it("shows the audio-first front without leaking the spelling or meaning, then reveals both", () => {
    const front = renderListeningCard(false);
    expect(front).toContain("Listening review · Audio first");
    expect(front).toContain("Replay audio");
    expect(front).toContain("Reveal spelling &amp; meaning");
    expect(front).not.toContain("Decke");
    expect(front).not.toContain("blanket");
    const back = renderListeningCard(true);
    expect(back).toContain("Decke");
    expect(back).toContain("blanket");
  });
});
