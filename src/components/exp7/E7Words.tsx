"use client";

import { useMemo, useState } from "react";
import { useAppStore } from "@/lib/store";
import { useCompendium, useLessonIndex } from "@/lib/content-client";
import { buildSearchIndex, searchIndex } from "@/lib/search-index";
import { getLanguageDefinition } from "@/data/languages";
import { useAppNavigation } from "@/lib/app-navigation";
import type { WordEntity } from "@/lib/types";
import { E7Footer } from "./E7Chrome";
import { ShiftedWord } from "./e7-kit";

function WordLine({ word, languageId }: { word: WordEntity; languageId: string }) {
  const open = useAppStore((s) => s.openWordDrawer);
  return (
    <li>
      <button type="button" className="x7-wordline" onClick={() => open(word.id)}>
        <span className="x7-wordline-en">{word.english_cognate}</span>
        <span className="x7-wordline-target">
          {word.gender && <span style={{ fontWeight: 500 }}>{word.gender} </span>}
          <ShiftedWord english={word.english_cognate} target={word.target_word} rule={word.shift_rule} lang={languageId} />
        </span>
        <span className="x7-wordline-meaning">{word.english_meaning}</span>
      </button>
    </li>
  );
}

/** The live answer: whatever you type, its twin set large beside the list. */
function LiveTwin({
  word,
  fallback,
  languageId,
}: {
  word: WordEntity | null;
  fallback?: { english: string; target: string; rule: string };
  languageId: string;
}) {
  const open = useAppStore((s) => s.openWordDrawer);
  const shown = word
    ? { english: word.english_cognate, target: word.target_word, rule: word.shift_rule, meaning: word.english_meaning }
    : fallback
      ? { ...fallback, meaning: null as string | null }
      : null;
  if (!shown) return <div className="x7-live" />;
  return (
    <div className="x7-live" aria-live="polite" key={shown.target}>
      <p className="x7-small">
        {shown.english}
        {shown.meaning && shown.meaning.toLowerCase() !== shown.english.toLowerCase() ? ` (“${shown.meaning}”)` : ""} becomes
      </p>
      <p className="x7-live-target" lang={languageId}>
        <ShiftedWord english={shown.english} target={shown.target} rule={shown.rule} lang={languageId} />
      </p>
      {word && (
        <button type="button" className="x7-btn x7-btn--small" style={{ justifySelf: "start" }} onClick={() => open(word.id)}>
          More about {word.target_word}
        </button>
      )}
    </div>
  );
}

export function E7Words() {
  const languageId = useAppStore((s) => s.activeLanguageId);
  const starred = useAppStore((s) => s.starredWordIds[s.activeLanguageId]);
  const srsCards = useAppStore((s) => s.srsCards);
  const language = getLanguageDefinition(languageId);
  const compendium = useCompendium(languageId);
  const lessons = useLessonIndex(languageId);
  const { openLesson } = useAppNavigation();
  const [query, setQuery] = useState("");

  const index = useMemo(
    () => (compendium.data && lessons.data ? buildSearchIndex(languageId, compendium.data, lessons.data) : null),
    [languageId, compendium.data, lessons.data]
  );
  const results = useMemo(() => (index ? searchIndex(index, query, 60) : []), [index, query]);
  const words = useMemo<Record<string, WordEntity>>(() => compendium.data?.words ?? {}, [compendium.data]);
  const wordHits = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^to\s+/, "");
    const score = (w: WordEntity) => {
      const en = w.english_cognate.toLowerCase().replace(/^to\s+/, "");
      const target = w.target_word.toLowerCase();
      if (en === q || target === q) return 0;
      if (w.english_meaning.toLowerCase().replace(/^to\s+/, "") === q) return 1;
      if (en.startsWith(q) || target.startsWith(q)) return 2;
      return 3;
    };
    return results
      .filter((r) => r.kind === "word" && words[r.id])
      .map((r) => words[r.id])
      .map((w, i) => ({ w, i, s: score(w) }))
      .sort((a, b) => a.s - b.s || a.i - b.i)
      .map(({ w }) => w);
  }, [results, words, query]);
  const lessonHits = results.filter((r) => r.kind === "lesson");
  const mine = useMemo(() => {
    const ids = new Set([...(starred ?? []), ...Object.keys(srsCards)]);
    return [...ids].map((id) => words[id]).filter((w): w is WordEntity => Boolean(w));
  }, [starred, srsCards, words]);
  const examples = language.onboarding.philosophy.demos.map((d) => d.english).slice(0, 4);
  const demo = language.onboarding.philosophy.demos[1] ?? language.onboarding.philosophy.demos[0];

  return (
    <>
      <section className="x7-wrap x7-page-hero" aria-labelledby="x7-words-title">
        <p className="x7-label">The word list · {language.name}</p>
        <h1 id="x7-words-title" className="x7-head">
          Words
        </h1>
        <p className="x7-lead">
          Type an English word and see its {language.name} twin, or search in {language.name}.
        </p>
        <div className="x7-search">
          <div>
            <label htmlFor="x7-word-search" className="x7-label" style={{ display: "block", marginBottom: 8 }}>
              Word or lesson
            </label>
            <input
              id="x7-word-search"
              type="search"
              className="x7-input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`water, Haus, “to swim”…`}
              autoComplete="off"
              spellCheck={false}
              autoFocus
            />
          </div>
          {!query && (
            <div className="x7-tiles" aria-label="Try one">
              {examples.map((example) => (
                <button key={example} type="button" className="x7-tile" onClick={() => setQuery(example)}>
                  {example}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="x7-wrap x7-results" aria-live="polite">
        <div className="x7-results-main">
          {!index ? (
            <p className="x7-lead" role="status">
              {compendium.error || lessons.error ? "The word list didn’t load." : "Loading the word list…"}
            </p>
          ) : query ? (
            <>
              <h2 className="x7-card-h">
                {wordHits.length + lessonHits.length === 0 ? `Nothing for “${query}”.` : `${wordHits.length} ${wordHits.length === 1 ? "word" : "words"}`}
              </h2>
              <ul className="x7-wordlist">
                {wordHits.map((word) => (
                  <WordLine key={word.id} word={word} languageId={languageId} />
                ))}
              </ul>
              {lessonHits.length > 0 && (
                <>
                  <h2 className="x7-card-h" style={{ marginTop: 56 }}>
                    Lessons
                  </h2>
                  <ul className="x7-wordlist">
                    {lessonHits.map((hit) => (
                      <li key={hit.id}>
                        <button type="button" className="x7-wordline" onClick={() => openLesson(languageId, Number(hit.id))}>
                          <span className="x7-wordline-target" style={{ gridColumn: "1 / span 2" }}>
                            {hit.title}
                          </span>
                          <span className="x7-wordline-meaning">{hit.description}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          ) : (
            <>
              <h2 className="x7-card-h">
                {mine.length ? `Your ${mine.length} words` : "Your words appear here"}
              </h2>
              <p className="x7-body" style={{ marginTop: 12 }}>
                {mine.length
                  ? "Everything in your review deck and everything you starred."
                  : "Finish a lesson, or star a word, and it joins this list."}
              </p>
              <ul className="x7-wordlist">
                {mine.map((word) => (
                  <WordLine key={word.id} word={word} languageId={languageId} />
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="x7-results-side" aria-label="The twin of what you type">
          <LiveTwin word={wordHits[0] ?? null} fallback={demo} languageId={languageId} />
          <p className="x7-small" style={{ marginTop: 16 }}>
            Underlined letters are the ones the sound rule changed from English.
          </p>
        </aside>
      </div>

      <E7Footer />
    </>
  );
}
