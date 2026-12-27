// Pure helpers for building review decks: what counts as "learned", which words
// came from the lessons you actually finished, how to scope/size a session, and
// the declarative DECK_CAPABILITIES registry where each deck declares which
// ReviewModes it supports.

import type { CompendiumData, MasteryState, ReviewMode, SRSCard, WordEntity } from "./types";
import { shuffleArray } from "./review-modes";
import { getAtlasFamilies, getAtlasFamily } from "./atlas-families";
import { compareFrequencyRanks } from "./frequency";
import { createInitialCard, isReviewable, localDateKey } from "./srs";
import { ARTICLES_BY_LANGUAGE, type MistakeEntry, type MistakeLanguageId } from "./mistake-notebook";

/** Sentinel select value meaning "every atlas family". */
export const ALL_FAMILIES_ID = "all";

/**
 * Word ids behind a shift-family deck. The atlas — not `data.shifts` — is the
 * source of truth, because it also carries the virtual `unshifted` family that
 * wraps every dictionary word outside the authored families. Reading
 * `data.shifts[shiftId]` made that family's deck permanently empty.
 */
export function getAtlasFamilyWordIds(data: CompendiumData, familyId: string): string[] {
  if (familyId === ALL_FAMILIES_ID) {
    return Array.from(new Set(getAtlasFamilies(data).flatMap((f) => f.word_ids)));
  }
  return Array.from(new Set(getAtlasFamily(data, familyId)?.word_ids ?? []));
}

/** Which words a scoped deck (shift family / domain) should include. */
export type LearnedFilter = "all" | "learned" | "new";

/** Session size choices; 0 = the whole deck. */
export const SESSION_SIZES = [5, 10, 20, 0] as const;
export type SessionSize = (typeof SESSION_SIZES)[number];

export type ReviewDeckType =
  | "due"
  | "learned"
  | "shift"
  | "weakest"
  | "recent"
  | "compounds"
  | "sentences"
  | "articles"
  | "listening"
  | "starred"
  | "domain"
  | "everything";

interface DeckCapabilitySpec {
  id: ReviewDeckType;
  label: string;
  /** Which review modes this deck supports. Single-mode decks skip the style picker modal. */
  supportedModes: ReviewMode[];
  defaultMode: ReviewMode;
}

const ALL_REVIEW_MODES: ReviewMode[] = ["flashcard", "mcq", "tiles", "typing"];

export const DECK_CAPABILITIES: Record<ReviewDeckType, DeckCapabilitySpec> = {
  due: {
    id: "due",
    label: "due cards",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "flashcard",
  },
  learned: {
    id: "learned",
    label: "learned words",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "flashcard",
  },
  shift: {
    id: "shift",
    label: "shift family",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "flashcard",
  },
  domain: {
    id: "domain",
    label: "domain",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "flashcard",
  },
  weakest: {
    id: "weakest",
    label: "weakest words",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "flashcard",
  },
  recent: {
    id: "recent",
    label: "recent lessons",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "flashcard",
  },
  compounds: {
    id: "compounds",
    label: "compounds & traps",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "flashcard",
  },
  sentences: {
    id: "sentences",
    label: "sentence patterns",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "tiles",
  },
  articles: {
    id: "articles",
    label: "article & gender drill",
    supportedModes: ["mcq"],
    defaultMode: "mcq",
  },
  listening: {
    id: "listening",
    label: "listening review",
    supportedModes: ["flashcard"],
    defaultMode: "flashcard",
  },
  starred: {
    id: "starred",
    label: "my words (starred)",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "flashcard",
  },
  everything: {
    id: "everything",
    label: "everything",
    supportedModes: ALL_REVIEW_MODES,
    defaultMode: "flashcard",
  },
};

/**
 * Resolves the effective ReviewMode for a given card entity inside a deck.
 * If the card entity declares its own `supportedModes` (e.g. an Article card
 * which only supports `["mcq"]`), it automatically enforces a supported mode
 * even inside mixed decks like "Everything" or "Due Today".
 */
export function resolveCardReviewMode(
  entity: WordEntity | undefined,
  preferredMode: ReviewMode,
  deckId?: ReviewDeckType | null,
  recognitionFirst = false,
): ReviewMode {
  if (recognitionFirst) return "flashcard";
  const deckModes = deckId ? DECK_CAPABILITIES[deckId]?.supportedModes ?? ALL_REVIEW_MODES : ALL_REVIEW_MODES;
  const entityModes = entity?.supportedModes && entity.supportedModes.length > 0 ? entity.supportedModes : deckModes;
  const allowed = entityModes.filter((m) => deckModes.includes(m));
  const pool = allowed.length > 0 ? allowed : entityModes;
  if (pool.includes(preferredMode)) return preferredMode;
  return pool[0] ?? "mcq";
}

/**
 * A word is "learned" once a lesson showed it or you reviewed it.
 * `explored` (e.g. peeked at in the atlas) does not count as learned.
 */
export function isWordLearned(
  wordId: string,
  wordMastery: Record<string, MasteryState>,
  srsCards: Record<string, SRSCard>
): boolean {
  const m = wordMastery[wordId];
  return m === "encountered" || m === "mastered" || Boolean(srsCards[wordId]?.last_reviewed);
}

export function filterByLearned<T extends { id: string }>(
  words: T[],
  filter: LearnedFilter,
  wordMastery: Record<string, MasteryState>,
  srsCards: Record<string, SRSCard>,
  today = localDateKey()
): T[] {
  return words.filter((w) => isReviewable(srsCards[w.id], today) && (filter === "all" || isWordLearned(w.id, wordMastery, srsCards) === (filter === "learned")));
}

/**
 * Word ids taught by the most recently completed lessons (newest first).
 * `completedLessons` is in completion order, so the tail is the most recent.
 */
export function getRecentLessonWordIds(
  lessons: ReadonlyArray<{ id: number; word_ids: string[] }>,
  completedLessons: number[],
  lessonCount = 3,
  validIds?: Set<string>
): string[] {
  const byId = new Map(lessons.map((l) => [l.id, l]));
  const ids: string[] = [];
  const seen = new Set<string>();
  for (const lessonId of completedLessons.slice(-lessonCount).reverse()) {
    for (const wid of byId.get(lessonId)?.word_ids ?? []) {
      if (seen.has(wid) || (validIds && !validIds.has(wid))) continue;
      seen.add(wid);
      ids.push(wid);
    }
  }
  return ids;
}

/** Most overdue first, then hardest; frequency only breaks equal urgency ties. */
export function sortDueCards(cards: SRSCard[], words: Readonly<Record<string, Pick<WordEntity, "frequencyRank">>> = {}): SRSCard[] {
  return [...cards].sort(
    (a, b) => a.due_date.localeCompare(b.due_date) || a.ease_factor - b.ease_factor ||
      compareFrequencyRanks(words[a.word_id] ?? {}, words[b.word_id] ?? {})
  );
}

/** Match complete expected answers, never guesses or individual tokens of failed sentences. */
export function mistakeWordIds(
  mistakes: readonly Pick<MistakeEntry, "languageId" | "expected">[],
  languageId: string,
  words: readonly Pick<WordEntity, "id" | "target_word">[],
): Set<string> {
  const articles = ARTICLES_BY_LANGUAGE[languageId as MistakeLanguageId];
  const wanted = new Map<string, Set<string>>();
  for (const mistake of mistakes) {
    if (mistake.languageId !== languageId) continue;
    let term = mistake.expected.trim().normalize().replace(/^[¿¡]+|[.,!?;:]+$/g, "").trim();
    const space = term.indexOf(" ");
    if (space > 0 && articles?.has(term.slice(0, space).toLowerCase())) {
      term = term.slice(space + 1).trimStart();
    } else if (languageId === "fr") {
      term = term.replace(/^l['’]\s*/i, "");
    }
    const key = term.toLowerCase();
    const forms = wanted.get(key);
    if (forms) forms.add(term);
    else wanted.set(key, new Set([term]));
  }

  const matches = new Map<string, string>();
  if (wanted.size) {
    for (const word of words) {
      const forms = wanted.get(word.target_word.toLowerCase());
      if (!forms) continue;
      // Prefer the exact case for homographs such as German essen and Essen.
      for (const form of forms) {
        if (form === word.target_word || !matches.has(form)) matches.set(form, word.id);
      }
    }
  }
  return new Set(matches.values());
}

/** Keep lapse/guess priority. A notebook match with no schedule is a practice
 * candidate only: do not seed the learner's queue until they actually grade it. */
export function rankWeakestCards(
  cards: Record<string, SRSCard>,
  limit = Infinity,
  today = localDateKey(),
  mistakeIds?: ReadonlySet<string>,
): SRSCard[] {
  const candidates = Object.values(cards).filter((c) =>
    isReviewable(c, today) && (c.lapses > 0 || (c.guessed ?? 0) > 0 || mistakeIds?.has(c.word_id))
  );
  if (mistakeIds) {
    for (const id of mistakeIds) {
      if (!Object.hasOwn(cards, id)) candidates.push(createInitialCard(id));
    }
  }
  candidates.sort((a, b) =>
    b.lapses - a.lapses ||
    (b.guessed ?? 0) - (a.guessed ?? 0) ||
    a.ease_factor - b.ease_factor
  );
  return candidates.length > limit ? candidates.slice(0, limit) : candidates;
}

/** Shuffle (optional) and cap a deck to the chosen session size. */
export function prepareSession<T>(cards: T[], size: SessionSize, shuffle: boolean): T[] {
  const ordered = shuffle ? shuffleArray(cards) : cards;
  return size > 0 ? ordered.slice(0, size) : ordered;
}

export interface DailyReviewBudget {
  dailyMinutes: number;
  dailyCap: number;
  newCardBudget: number;
  reviewedToday: number;
  remainingToday: number;
  capReached: boolean;
}

/** Daily review cap and new-card budget derived from the user's dailyMinutes goal. */
export function dailyReviewCapForMinutes(dailyMinutes: number): { dailyCap: number; newCardBudget: number } {
  if (dailyMinutes <= 5) return { dailyCap: 15, newCardBudget: 5 };
  if (dailyMinutes <= 10) return { dailyCap: 30, newCardBudget: 10 };
  if (dailyMinutes <= 15) return { dailyCap: 45, newCardBudget: 15 };
  return { dailyCap: 60, newCardBudget: 20 };
}

export function countReviewedToday(
  cards: Readonly<Record<string, SRSCard>>,
  today = localDateKey(),
): number {
  let count = 0;
  for (const card of Object.values(cards)) {
    if (!card?.last_reviewed) continue;
    const parsed = Date.parse(card.last_reviewed);
    if (!Number.isFinite(parsed)) continue;
    if (localDateKey(new Date(parsed)) === today) count += 1;
  }
  return count;
}

export function getDailyReviewBudget(
  dailyMinutes: number,
  cards: Readonly<Record<string, SRSCard>>,
  today = localDateKey(),
): DailyReviewBudget {
  const { dailyCap, newCardBudget } = dailyReviewCapForMinutes(dailyMinutes);
  const reviewedToday = countReviewedToday(cards, today);
  const remainingToday = Math.max(0, dailyCap - reviewedToday);
  return {
    dailyMinutes,
    dailyCap,
    newCardBudget,
    reviewedToday,
    remainingToday,
    capReached: reviewedToday >= dailyCap,
  };
}
