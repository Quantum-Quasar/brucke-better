import { GERMAN_ARTICLE_EXAMPLES, type ArticleExample } from "@/data/german-article-contexts";
import type { CompendiumData, WordEntity } from "./types";
import { buildArticleEntity } from "./word-entities-core";

// Review-only: neither the word drawer nor search needs the example deck.
let examplesByNoun: Map<string, ArticleExample[]> | undefined;

function examplesFor(id: string) {
  if (!examplesByNoun) {
    examplesByNoun = new Map();
    for (const example of GERMAN_ARTICLE_EXAMPLES) {
      for (const target of example[0].split(" ")) {
        const examples = examplesByNoun.get(target);
        if (examples) examples.push(example);
        else examplesByNoun.set(target, [example]);
      }
    }
  }
  return examplesByNoun.get(id);
}

/** Select a German article prompt without changing the stored SRS identity. */
export function contextualArticleCard(
  card: WordEntity,
  words: CompendiumData["words"],
  lapses: number,
): WordEntity {
  if (card.articleCloze && lapses < 2) return card;
  const id = card.id.slice("article_".length);
  const examples = examplesFor(id);
  if (!examples) return card;

  // Keep an existing cloze as the first choice. After two misses rotate
  // through other contexts, then return to the original for retrieval.
  const original = card.articleCloze ? 1 : 0;
  const index = Math.max(0, lapses - 1) % (examples.length + original);
  if (index < original) return card;
  const [, context_phrase, context_translation] = examples[index - original];
  const noun = words[id];
  // These examples use the ordinary plural and weak adjective forms, not
  // the dictionary's singular gender or uninflected citation form.
  const plural = id === "geschwister" || id === "möbel";
  const nominalized = id === "erwachsener" || id === "fremder";
  return buildArticleEntity("de", {
    ...noun,
    gender: plural ? "die" : noun.gender,
    target_word: nominalized ? noun.target_word.slice(0, -1) : noun.target_word,
    context_phrase,
    context_translation,
  });
}
