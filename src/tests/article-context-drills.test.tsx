import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ReviewSessionCard } from "@/components/review/ReviewSessionCard";
import type { ReviewController } from "@/components/review/use-review-controller";
import germanCompendium from "@/data/compendium.json";
import { GERMAN_ARTICLE_EXAMPLES } from "@/data/german-article-contexts";
import { contextualArticleCard } from "@/lib/article-review";
import { dutchCompendium } from "@/data/dutch/compendium-nl";
import { frenchCompendium } from "@/data/french/compendium-fr";
import { getLanguageDefinition } from "@/data/languages";
import { DEFAULT_SETTINGS } from "@/data/settings";
import { generateMCQOptions } from "@/lib/review-modes";
import { createInitialCard } from "@/lib/srs";
import type { CompendiumData, WordEntity } from "@/lib/types";
import { buildArticleContextCloze, buildWordEntityMaps } from "@/lib/word-entities-core";

function renderArticleCard(entity: WordEntity, languageId = "de", isRevealed = false) {
  const controller: Partial<ReviewController> = {
    currentCard: createInitialCard(entity.id),
    currentWord: entity,
    currentIndex: 0,
    sessionCards: [createInitialCard(entity.id)],
    sessionRef: { current: null },
    supportedModesForCard: ["mcq"],
    effectiveReviewMode: "mcq",
    recognitionReason: null,
    settings: DEFAULT_SETTINGS,
    language: getLanguageDefinition(languageId),
    wordMastery: {},
    isRevealed,
    currentCloze: null,
    mcqOptions: entity.customMcqOptions ?? [],
    selectedOption: null,
    handleSelectMCQ: vi.fn(),
    inputGuess: "",
    currentFeedbackNote: null,
    canGoBack: false,
    canGoForward: false,
    setIsRevealed: vi.fn(),
    handleGrade: vi.fn(),
  };
  return renderToStaticMarkup(<ReviewSessionCard controller={controller as ReviewController} />);
}

describe("Sentence-context article cloze builder", () => {
  it("blanks nominative articles at sentence start and mid-sentence", () => {
    expect(buildArticleContextCloze("Der Hund ist groß.", "Hund", "der", "de")).toEqual({
      cloze: "___ Hund ist groß.",
      article: "der",
    });
    expect(buildArticleContextCloze("Das Gras ist grün.", "Gras", "das", "de")).toEqual({
      cloze: "___ Gras ist grün.",
      article: "das",
    });
    expect(buildArticleContextCloze("Die Sonne scheint.", "Sonne", "die", "de")).toEqual({
      cloze: "___ Sonne scheint.",
      article: "die",
    });
  });

  it("blanks German masculine accusative 'den' and returns 'den' as the graded answer", () => {
    expect(buildArticleContextCloze("Ich sehe den Hund.", "Hund", "der", "de")).toEqual({
      cloze: "Ich sehe ___ Hund.",
      article: "den",
    });
    expect(buildArticleContextCloze("Ich höre den Donner.", "Donner", "der", "de")).toEqual({
      cloze: "Ich höre ___ Donner.",
      article: "den",
    });
  });

  it("blanks German articles separated from the noun by a single lowercase adjective", () => {
    expect(buildArticleContextCloze("Der goldene Ring ist schön.", "Ring", "der", "de")).toEqual({
      cloze: "___ goldene Ring ist schön.",
      article: "der",
    });
    expect(buildArticleContextCloze("Die weiße Taube fliegt.", "Taube", "die", "de")).toEqual({
      cloze: "___ weiße Taube fliegt.",
      article: "die",
    });
  });

  it("handles French elided l' cleanly", () => {
    expect(buildArticleContextCloze("L'hôtel est vieux.", "hôtel", "le", "fr")).toEqual({
      cloze: "___ hôtel est vieux.",
      article: "l'",
    });
    expect(buildArticleContextCloze("Merci pour l'invitation.", "invitation", "la", "fr")).toEqual({
      cloze: "Merci pour ___ invitation.",
      article: "l'",
    });
  });

  it("returns null for possessives, indefinites, dative/plural mismatches, and dummy subjects", () => {
    expect(buildArticleContextCloze("Mein Arm tut weh.", "Arm", "der", "de")).toBeNull();
    expect(buildArticleContextCloze("Ein Glas Wasser, bitte.", "Glas", "das", "de")).toBeNull();
    expect(buildArticleContextCloze("Der Teller steht auf dem Tisch.", "Tisch", "der", "de")).toBeNull();
    expect(buildArticleContextCloze("Ich drücke die Daumen.", "Daumen", "der", "de")).toBeNull();
    expect(buildArticleContextCloze("Das Essen brät in der Pfanne.", "Pfanne", "die", "de")).toBeNull();
    expect(buildArticleContextCloze("Vandaag is het maandag.", "maandag", "de", "nl")).toBeNull();
  });
});

describe("Article review cards in buildWordEntityMaps & ReviewSessionCard", () => {
  const deMaps = buildWordEntityMaps("de", germanCompendium as unknown as CompendiumData, []);
  const frMaps = buildWordEntityMaps("fr", frenchCompendium, []);
  const nlMaps = buildWordEntityMaps("nl", dutchCompendium, []);

  it("synthesizes sentence-context clozes for real German nouns and grades accusative 'den' accurately", () => {
    const wolf = deMaps.entities.article_wolf;
    expect(wolf?.articleCloze).toBe("___ Wolf lebt im Wald.");
    expect(wolf?.target_word).toBe("der");
    expect(generateMCQOptions(wolf!, [], 4)).toContain("der");

    const donner = deMaps.entities.article_donner;
    expect(donner?.articleCloze).toBe("Ich höre ___ Donner.");
    expect(donner?.target_word).toBe("den");
    const donnerOpts = generateMCQOptions(donner!, [], 4);
    expect(donnerOpts).toContain("den");
    expect(donnerOpts).toContain("der");
    // Grading compares option.toLowerCase() === entity.target_word.toLowerCase()
    expect("den".toLowerCase() === donner!.target_word.toLowerCase()).toBe(true);
    expect("der".toLowerCase() === donner!.target_word.toLowerCase()).toBe(false);
  });

  const deWords = (germanCompendium as unknown as CompendiumData).words;

  it("offers a translated sentence and a gradeable blank for every German article, including every retry", () => {
    const variants = new Map<string, string[]>();
    for (const [targets, phrase] of GERMAN_ARTICLE_EXAMPLES) {
      for (const id of targets.split(" ")) {
        expect(deMaps.entities[`article_${id}`], phrase).toBeDefined();
        const phrases = variants.get(id) ?? [];
        phrases.push(phrase);
        variants.set(id, phrases);
      }
    }
    for (const article of deMaps.articles) {
      const expected = variants.get(article.id.slice("article_".length)) ?? [];
      const seen = new Set<string>();
      for (let n = 0; n <= expected.length; n++) {
        const card = contextualArticleCard(article, deWords, n === 0 ? 0 : n + 1);
        expect(card.articleCloze, `${article.id}: ${card.context_phrase}`).toContain("___ ");
        expect(card.context_translation.trim(), card.id).not.toBe("");
        expect(card.customMcqOptions, card.id).toContain(card.target_word);
        expect(card.articleCloze!.replace("___", card.target_word).toLowerCase(), card.id)
          .toBe(card.context_phrase.toLowerCase());
        seen.add(card.context_phrase);
      }
      for (const phrase of expected) expect(seen, article.id).toContain(phrase);
    }
  });

  it("changes the graded case with the sentence after repeated lapses without changing the card id", () => {
    const original = deMaps.entities.article_tisch;
    const first = contextualArticleCard(original, deWords, 0);
    expect(first.articleCloze).toBe("___ Tisch passt nicht in die Küche.");
    expect(first.target_word).toBe("der");
    const retry = contextualArticleCard(original, deWords, 2);
    expect(retry.id).toBe(original.id);
    expect(retry.articleCloze).toBe("Schieb den Stuhl unter ___ Tisch.");
    expect(retry.target_word).toBe("den");
    expect(retry.context_translation).toBe("Push the chair under the table.");
    expect(contextualArticleCard(original, deWords, 3).articleCloze).toBe(first.articleCloze);
    expect(contextualArticleCard(deMaps.entities.article_donner, deWords, 2).target_word).toBe("der");
  });

  it("uses the article for the actual plural or declined noun in the sentence", () => {
    const siblings = contextualArticleCard(deMaps.entities.article_geschwister, deWords, 0);
    expect(siblings.articleCloze).toBe("___ Geschwister teilen sich ein Zimmer.");
    expect(siblings.target_word).toBe("die");
    const adult = contextualArticleCard(deMaps.entities.article_erwachsener, deWords, 0);
    expect(adult.articleCloze).toContain("___ Erwachsene ");
    expect(adult.target_word).toBe("der");
  });

  it("does not turn a Dutch dummy subject into a cloze", () => {
    // Dutch dummy subject "Vandaag is het maandag." must not blank "het" for de-noun maandag
    const maandag = nlMaps.entities.article_maandag;
    if (maandag) {
      expect(maandag.articleCloze).toBeUndefined();
      expect(maandag.target_word).toBe("de");
    }
  });

  it("renders the chosen sentence and translation in ReviewSessionCard", () => {
    const donner = deMaps.entities.article_donner!;
    const clozeHtml = renderArticleCard(donner, "de");
    expect(clozeHtml).toContain("Ich höre ");
    expect(clozeHtml).toContain(" Donner.");
    expect(clozeHtml).toContain("missing article");
    expect(clozeHtml).toContain(donner.context_translation);

    const arm = contextualArticleCard(deMaps.entities.article_arm, deWords, 0);
    const armHtml = renderArticleCard(arm, "de");
    expect(armHtml).toContain("missing article");
    expect(armHtml).toContain("Arm ist warm");
    expect(armHtml).toContain(arm.context_translation);
    expect(armHtml).not.toContain("Mein Arm tut weh.");
  });

  it("synthesizes French elided sentence clozes cleanly", () => {
    const hotel = frMaps.articles.find((a) => a.articleCloze && a.target_word === "l'");
    expect(hotel).toBeDefined();
    expect(hotel!.articleCloze).toContain("___ ");
    expect(generateMCQOptions(hotel!, [], 4)).toContain("l'");
  });

  it("uses case-sensitive German matching, guards relative pronouns after commas, supports curly apostrophe in French, and omits article_* from byLowerKey", () => {
    // Lowercase adverb "morgen" must not match capitalized noun "Morgen"
    expect(buildArticleContextCloze("Der morgen kommt bald.", "Morgen", "der", "de")).toBeNull();
    // Relative pronoun after comma must not be blanked as an article + adjective
    expect(buildArticleContextCloze("Der Mann, der heute Wasser trinkt.", "Wasser", "der", "de")).toBeNull();
    // Curly apostrophe in French elision
    expect(buildArticleContextCloze("L’hôtel est vieux.", "hôtel", "le", "fr")).toEqual({
      cloze: "___ hôtel est vieux.",
      article: "l'",
    });
    // Synthetic article_* entries must not pollute byLowerKey (e.g. lookup "den")
    expect(deMaps.byLowerKey["den"]?.id.startsWith("article_")).not.toBe(true);
  });
});
