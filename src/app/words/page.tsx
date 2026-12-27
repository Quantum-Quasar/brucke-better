"use client";

import { useMemo, useState } from "react";
import { BookA, ChevronRight, Search } from "lucide-react";
import { getLanguageDefinition } from "@/data/languages";
import { useCompendium } from "@/lib/content-client";
import { wordWithArticle } from "@/lib/gender";
import { normalizeSearch } from "@/lib/search-index";
import { useAppStore } from "@/lib/store";
import type { WordEntity } from "@/lib/types";

const PAGE_SIZE = 60;
const FILTERS = ["All words", "Starred", "In Review"] as const;

function Vocabulary({ languageId, words }: { languageId: string; words: WordEntity[] }) {
  const language = getLanguageDefinition(languageId);
  const openWordDrawer = useAppStore((s) => s.openWordDrawer);
  const starred = useAppStore((s) => s.starredWordIds[languageId]);
  const cards = useAppStore((s) => s.srsCards);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All words");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const vocabulary = useMemo(() => {
    const collator = new Intl.Collator(languageId, { sensitivity: "base" });
    return words.map((word) => {
      const target = wordWithArticle(word.gender, word.target_word, languageId);
      const searchText = normalizeSearch(`${target}\n${word.english_meaning}\n${word.english_cognate}`).replaceAll("’", "'");
      return { word, target, searchText };
    }).sort((a, b) => collator.compare(a.word.target_word, b.word.target_word));
  }, [languageId, words]);

  const needle = normalizeSearch(query).replaceAll("’", "'");
  const results = useMemo(() => {
    if (!needle && filter === "All words") return vocabulary;
    const starredIds = filter === "Starred" ? new Set(starred) : null;
    return vocabulary.filter(({ word, searchText }) => {
      if (starredIds && !starredIds.has(word.id)) return false;
      if (filter === "In Review" && !cards[word.id]) return false;
      return searchText.includes(needle);
    });
  }, [cards, filter, needle, starred, vocabulary]);

  return (
    <>
      <label className="block space-y-2 text-sm font-medium">
        <span>Search in {language.name} or English</span>
        <span className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--sub-color)]" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setVisible(PAGE_SIZE); }}
            placeholder="Word, meaning or cognate"
            autoComplete="off"
            spellCheck={false}
            className="min-h-11 w-full rounded-lg border border-[var(--sub-color)]/30 bg-[var(--sub-alt-color)] pl-10 pr-3 text-base font-normal placeholder:text-[var(--sub-color)] focus-visible:outline-2 focus-visible:outline-[var(--main-color)]"
          />
        </span>
      </label>
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div role="group" aria-label="Filter words" className="flex flex-wrap gap-1">
          {FILTERS.map((choice) => (
            <button
              type="button"
              key={choice}
              aria-pressed={choice === filter}
              onClick={() => { setFilter(choice); setVisible(PAGE_SIZE); }}
              className="min-h-11 cursor-pointer rounded-lg px-2.5 transition hover:bg-[var(--sub-alt-color)] aria-pressed:bg-[var(--main-color)]/10 aria-pressed:font-bold aria-pressed:text-[var(--main-color)]"
            >
              {choice}
            </button>
          ))}
        </div>
        <p role="status" className="text-[var(--sub-color)]">
          {results.length > visible ? `Showing ${visible} of ` : ""}{results.length} {results.length === 1 ? "word" : "words"}
        </p>
      </div>
      {results.length === 0 ? (
        <p className="py-6 text-sm text-[var(--sub-color)]">
          {needle ? "No matches. Try a different spelling or filter."
            : filter === "Starred" ? "Star a word on its card to find it here."
            : filter === "In Review" ? "Choose Save to Review on a word’s card to add it here."
            : `The ${language.name} word list isn’t available yet.`}
        </p>
      ) : (
        <ul className="divide-y divide-[var(--sub-color)]/20 border-y border-[var(--sub-color)]/20">
          {results.slice(0, visible).map(({ word, target }) => (
            <li key={word.id}>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => openWordDrawer(word.id)}
                className="group grid min-h-11 w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-2 py-3 text-left transition hover:bg-[var(--sub-alt-color)] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto]"
              >
                <span lang={languageId} className="font-semibold [overflow-wrap:anywhere] group-hover:text-[var(--main-color)]">{target}</span>
                <span className="text-sm [overflow-wrap:anywhere]">
                  {word.english_meaning}
                  {word.english_cognate && word.english_cognate !== word.english_meaning && (
                    <span className="block text-xs text-[var(--sub-color)]">Cognate: {word.english_cognate}</span>
                  )}
                </span>
                <ChevronRight aria-hidden className="col-start-2 row-span-2 row-start-1 h-4 w-4 text-[var(--sub-color)] group-hover:text-[var(--main-color)] sm:col-start-3 sm:row-span-1" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {results.length > visible && (
        <button
          type="button"
          onClick={() => setVisible((count) => count + PAGE_SIZE)}
          className="min-h-11 w-full cursor-pointer rounded-lg border border-[var(--sub-color)]/30 px-4 font-mono text-sm transition hover:border-[var(--main-color)] hover:text-[var(--main-color)]"
        >
          Show {Math.min(PAGE_SIZE, results.length - visible)} more
        </button>
      )}
    </>
  );
}

export default function WordsPage() {
  const languageId = useAppStore((s) => s.activeLanguageId);
  const hydrated = useAppStore((s) => s.storeHydrated);
  // The store starts on the default course until hydration; wait for the
  // learner's real course so a non-German learner never fetches German data.
  const { data, error, retry } = useCompendium(hydrated ? languageId : "");

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-8 font-sans text-[var(--text-color)]">
      <div className="space-y-2">
        <h1 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight sm:text-3xl">
          <BookA className="h-6 w-6 text-[var(--main-color)]" aria-hidden /> Words
        </h1>
        <p className="text-sm text-[var(--sub-color)]">Open a word to hear it, see an example or save it to Review.</p>
      </div>
      {error ? (
        <div role="alert" className="flex flex-wrap items-center gap-3 text-sm">
          Could not load the word list.
          <button type="button" onClick={retry} className="min-h-11 cursor-pointer rounded-lg bg-[var(--main-color)] px-4 font-bold text-[var(--bg-color)]">Retry</button>
        </div>
      ) : !hydrated || !data ? (
        <p role="status" className="text-sm text-[var(--sub-color)]">Loading words…</p>
      ) : (
        <Vocabulary key={languageId} languageId={languageId} words={data.wordList} />
      )}
    </div>
  );
}
