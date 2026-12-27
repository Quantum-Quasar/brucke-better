// Review helpers use authored sentence MCQ choices, word-family distractors,
// fixed article options, and buildable answer tiles.

import type { WordEntity } from "./types";

type LanguageId = "de" | "fr" | "es" | "nl";

/**
 * In-place Fisher-Yates array shuffle returning a new shuffled array copy.
 */
export function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const STRUCTURAL_FOILS: Record<LanguageId, Record<string, string>> = {
  de: {
    den: "der",
    dem: "den",
    der: "den",
    das: "die",
    die: "das",
    ihm: "ihn",
    ihn: "ihm",
    mir: "mich",
    mich: "mir",
    habe: "bin",
    bin: "habe",
    ist: "sind",
  },
  fr: {
    le: "lui",
    la: "le",
    lui: "le",
    leur: "les",
    au: "à la",
    du: "de la",
    ai: "suis",
    suis: "ai",
    est: "a",
  },
  nl: {
    de: "het",
    het: "de",
    heb: "ben",
    ben: "heb",
    hebben: "zijn",
    zijn: "hebben",
    niet: "geen",
    geen: "niet",
  },
  es: {
    lo: "le",
    está: "es",
    es: "está",
    estoy: "soy",
    soy: "estoy",
    he: "estoy",
    se: "le",
  },
};

const FALLBACK_DISTRACTORS: Record<LanguageId, readonly string[]> = {
  de: ["nicht", "heute", "immer"],
  fr: ["pas", "très", "toujours"],
  nl: ["niet", "vandaag", "altijd"],
  es: ["no", "hoy", "muy"],
};

// Match longer endings before shorter ones (e.g. Dutch -elijk before -lijk).
// Both the split and the extra tiles should belong to the language being built.
const WORD_ENDINGS: Record<LanguageId, readonly string[]> = {
  de: ["heit", "keit", "isch", "ung", "en", "el", "er", "ig", "st", "te"],
  fr: ["ment", "tion", "ique", "eur", "eux", "ais", "er", "ir", "re", "ée"],
  es: ["mente", "ción", "dad", "ado", "ido", "ar", "er", "ir", "os", "as"],
  nl: ["elijk", "heid", "lijk", "baar", "tje", "ing", "en", "er", "je"],
};

function resolveLanguageId(languageId?: string): LanguageId {
  if (languageId === "fr" || languageId === "es" || languageId === "nl" || languageId === "de") {
    return languageId;
  }
  return "de";
}

/**
 * Generate 4 multiple-choice options for a given target word, article, or sentence.
 * - For article cards (`customMcqOptions`), returns the language's 3-4 article choices.
 * - Sentence cards require authored choices; unsupported MCQ cards return no options.
 * - For vocabulary words, prioritizes words from the same sound-shift family.
 */
export function generateMCQOptions(
  targetWord: WordEntity,
  allWords: WordEntity[],
  count: number = 4
): string[] {
  const isSentence = targetWord.id.startsWith("sentence_");
  if (targetWord.customMcqOptions && targetWord.customMcqOptions.length > 0) {
    const target = targetWord.target_word;
    const targetLower = target.toLowerCase();
    // The correct option goes first and the slice happens *before* the shuffle,
    // so it can never be truncated away — and never sits at a fixed index
    // (writing it into base[base.length - 1] pinned the answer to the last slot).
    const others = targetWord.customMcqOptions.filter(
      (o) => o.toLowerCase() !== targetLower
    );
    const options = [target, ...others].slice(0, count);
    return isSentence && options.length < 2 ? [] : shuffleArray(options);
  }
  if (isSentence) return [];

  const target = targetWord.target_word;
  const distractors: string[] = [];

  // 1. Same sound shift family words first (best linguistic distractors)
  if (distractors.length < count - 1) {
    const sameShift = allWords.filter(
      (w) =>
        w.target_word.toLowerCase() !== target.toLowerCase() &&
        w.sound_shift_ids &&
        targetWord.sound_shift_ids &&
        w.sound_shift_ids.some((id) => targetWord.sound_shift_ids.includes(id))
    );

    for (const w of shuffleArray(sameShift)) {
      if (!distractors.includes(w.target_word)) {
        distractors.push(w.target_word);
        if (distractors.length >= count - 1) break;
      }
    }
  }

  // 2. Fill with other words if we don't have enough same-shift words
  if (distractors.length < count - 1) {
    const remaining = allWords.filter(
      (w) =>
        w.target_word.toLowerCase() !== target.toLowerCase() &&
        !distractors.includes(w.target_word)
    );
    for (const w of shuffleArray(remaining)) {
      distractors.push(w.target_word);
      if (distractors.length >= count - 1) break;
    }
  }

  return shuffleArray([target, ...distractors.slice(0, count - 1)]);
}

/**
 * Splits a word into 2-3 morpheme/syllable tiles (or splits a sentence into word
 * tiles with structural grammatical foils when reviewing sentence-level SRS cards).
 */
export function generateWordTiles(
  targetWord: WordEntity,
  allWords?: WordEntity[],
  languageId: string = "de"
): {
  tiles: string[];
  targetChunks: string[];
  targetAnswer: string;
} {
  const word = targetWord.target_word;
  const lang = resolveLanguageId(languageId);
  const foils = STRUCTURAL_FOILS[lang];

  // Sentence-level SRS cards: split into word tiles + structural grammatical foils
  if (targetWord.id.startsWith("sentence_") || word.includes(" ")) {
    const cleanSentence = word.replace(/[.!?;:]+$/, "").trim();
    const targetChunks = cleanSentence
      .split(/\s+/)
      .map((t) => t.replace(/[,]+$/, ""))
      .filter(Boolean);
    const distractors: string[] = [];
    const pushDistractor = (candidate: string | undefined) => {
      if (distractors.length >= 2) return;
      const token = candidate?.trim();
      if (!token) return;
      if (
        targetChunks.some((c) => c.toLowerCase() === token.toLowerCase()) ||
        distractors.some((d) => d.toLowerCase() === token.toLowerCase())
      ) return;
      distractors.push(token);
    };

    for (const chunk of targetChunks) {
      const foil = foils[chunk.toLowerCase()];
      if (!foil) continue;
      // Structural foils such as French "à la" must stay word-size tiles.
      for (const token of foil.split(/\s+/)) pushDistractor(token);
      if (distractors.length >= 2) break;
    }

    for (const w of distractors.length < 2 && allWords ? shuffleArray(allWords) : []) {
      if (distractors.length >= 2) break;
      const token = w.target_word.split(/\s+/)[0]?.replace(/[.,!?;:]+$/, "");
      pushDistractor(token);
    }
    for (const d of FALLBACK_DISTRACTORS[lang]) {
      if (distractors.length >= 2) break;
      pushDistractor(d);
    }
    return {
      tiles: shuffleArray([...targetChunks, ...distractors.slice(0, 2)]),
      targetChunks,
      targetAnswer: cleanSentence,
    };
  }

  const endings = WORD_ENDINGS[lang];
  const lower = word.toLowerCase();
  const ending = endings.find((suffix) => word.length >= suffix.length + 3 && lower.endsWith(suffix));
  let targetChunks: string[];
  const apostrophe = word.search(/['’]/);
  if (apostrophe > 0 && apostrophe < word.length - 1) {
    targetChunks = [word.slice(0, apostrophe + 1), word.slice(apostrophe + 1)];
  } else if (word.length === 1) {
    targetChunks = [word];
  } else if (word.length <= 3) {
    targetChunks = [word.slice(0, 1), word.slice(1)];
  } else if (ending) {
    targetChunks = [word.slice(0, -ending.length), word.slice(-ending.length)];
  } else if (word.length >= 8) {
    const p1 = Math.floor(word.length / 3);
    const p2 = Math.floor((2 * word.length) / 3);
    targetChunks = [word.slice(0, p1), word.slice(p1, p2), word.slice(p2)];
  } else {
    const mid = Math.ceil(word.length / 2);
    targetChunks = [word.slice(0, mid), word.slice(mid)];
  }

  const distractors = shuffleArray(endings.filter(
    (suffix) => suffix.toLowerCase() !== word.toLowerCase() &&
      !targetChunks.some((chunk) => chunk.toLowerCase() === suffix)
  ));
  const allTiles = shuffleArray([...targetChunks, distractors[0], distractors[1]]);
  return {
    tiles: allTiles,
    targetChunks,
    targetAnswer: word,
  };
}
