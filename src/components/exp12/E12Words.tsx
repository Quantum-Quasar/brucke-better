"use client";

import { useMemo, useState } from "react";
import { BookOpen, Search, Star, Type } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useCompendium, useLessonIndex } from "@/lib/content-client";
import { buildSearchIndex, searchIndex } from "@/lib/search-index";
import { getLanguageDefinition } from "@/data/languages";
import { useAppNavigation } from "@/lib/app-navigation";
import type { WordEntity } from "@/lib/types";
import { E12Footer } from "./E12Chrome";
import { ShiftedWord } from "./e12-kit";

function WordRow({
  word,
  languageId,
  active,
  starred,
  onPick,
  onOpen,
}: {
  word: WordEntity;
  languageId: string;
  active: boolean;
  starred: boolean;
  onPick: () => void;
  onOpen: () => void;
}) {
  return (
    <li>
      <button type="button" className="x12-cliprow" data-active={active || undefined} onClick={onOpen} onPointerEnter={onPick} onFocus={onPick}>
        {starred ? <Star aria-hidden="true" fill="currentColor" /> : <Type aria-hidden="true" />}
        <span className="x12-cliprow-en">{word.english_cognate}</span>
        <span className="x12-cliprow-target">
          {word.gender && <span className="x12-gender">{word.gender} </span>}
          <ShiftedWord english={word.english_cognate} target={word.target_word} rule={word.shift_rule} lang={languageId} />
        </span>
      </button>
    </li>
  );
}

/** The preview: a ruled index card for whatever row is picked. */
function Preview({
  word,
  fallback,
  languageId,
}: {
  word: WordEntity | null;
  fallback?: { english: string; target: string; rule: string; note?: string };
  languageId: string;
}) {
  const open = useAppStore((s) => s.openWordDrawer);
  const shown = word
    ? { english: word.english_cognate, target: word.target_word, rule: word.shift_rule, meaning: word.english_meaning, phrase: word.context_phrase }
    : fallback
      ? { ...fallback, meaning: null as string | null, phrase: "" }
      : null;
  if (!shown) return <div className="x12-preview" />;
  return (
    <div className="x12-preview" aria-live="polite">
      <div className="x12-preview-card" key={shown.target}>
        <div className="x12-preview-head">
          <span className="x12-mono">Word twin</span>
          <span className="x12-mono">{word ? "01" : "—"}</span>
        </div>
        <p className="x12-preview-en">{shown.english}</p>
        <p className="x12-preview-target" lang={languageId}>
          <ShiftedWord english={shown.english} target={shown.target} rule={shown.rule} lang={languageId} />
        </p>
        {shown.rule && <p className="x12-preview-rule">{shown.rule}</p>}
      </div>
      <div className="x12-preview-meta">
        {shown.meaning && <p className="x12-strong">“{shown.meaning}”</p>}
        {shown.phrase && <p lang={languageId}>{shown.phrase}</p>}
        {word && (
          <button type="button" className="x12-btn x12-btn--primary x12-btn--small" onClick={() => open(word.id)}>
            More about {word.target_word}
          </button>
        )}
      </div>
    </div>
  );
}

export function E12Words() {
  const languageId = useAppStore((s) => s.activeLanguageId);
  const starredIds = useAppStore((s) => s.starredWordIds[s.activeLanguageId]);
  const srsCards = useAppStore((s) => s.srsCards);
  const open = useAppStore((s) => s.openWordDrawer);
  const language = getLanguageDefinition(languageId);
  const compendium = useCompendium(languageId);
  const lessons = useLessonIndex(languageId);
  const { openLesson } = useAppNavigation();
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(null);

  const index = useMemo(
    () => (compendium.data && lessons.data ? buildSearchIndex(languageId, compendium.data, lessons.data) : null),
    [languageId, compendium.data, lessons.data]
  );
  const results = useMemo(() => (index ? searchIndex(index, query, 60) : []), [index, query]);
  const words = useMemo<Record<string, WordEntity>>(() => compendium.data?.words ?? {}, [compendium.data]);
  const starred = useMemo(() => new Set(starredIds ?? []), [starredIds]);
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
    const ids = new Set([...(starredIds ?? []), ...Object.keys(srsCards)]);
    return [...ids].map((id) => words[id]).filter((w): w is WordEntity => Boolean(w));
  }, [starredIds, srsCards, words]);
  const examples = language.onboarding.philosophy.demos.map((d) => d.english).slice(0, 4);
  const demo = language.onboarding.philosophy.demos[1] ?? language.onboarding.philosophy.demos[0];

  const list = query ? wordHits : mine;
  const active = (picked && list.find((w) => w.id === picked)) || list[0] || null;

  return (
    <>
      <section className="x12-wrap x12-page-hero" aria-labelledby="x12-words-title">
        <p className="x12-kicker">
          <span className="x12-kicker-tag">Dictionary</span>
          {language.name} word list
        </p>
        <h1 id="x12-words-title" className="x12-title">
          Words
        </h1>
        <p className="x12-lead">Type an English word and see its {language.name} twin, or search in {language.name}. Pick a row to hear it and see it in a sentence.</p>
      </section>

      <div className="x12-wrap x12-words-stage">
        <div className="x12-clip">
          <div className="x12-clip-search">
            <label htmlFor="x12-word-search" className="sr-only">
              Search words and lessons
            </label>
            <input
              id="x12-word-search"
              type="search"
              className="x12-clip-input"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPicked(null);
              }}
              placeholder="Search words…"
              autoComplete="off"
              spellCheck={false}
              autoFocus
            />
            <Search aria-hidden="true" />
          </div>

          <div className="x12-clip-body">
            <div className="x12-clip-list" aria-live="polite">
              {!index ? (
                <p className="x12-clip-group" role="status">
                  {compendium.error || lessons.error ? "The word list didn’t load." : "Loading the word list…"}
                </p>
              ) : (
                <>
                  <p className="x12-clip-group">
                    {query
                      ? wordHits.length + lessonHits.length === 0
                        ? `Nothing for “${query}”`
                        : `${wordHits.length} ${wordHits.length === 1 ? "word" : "words"}`
                      : mine.length
                        ? `Your ${mine.length} words`
                        : "Your words appear here after a lesson"}
                  </p>
                  {!query && !mine.length && (
                    <div className="x12-clip-tries" aria-label="Try one">
                      {examples.map((example) => (
                        <button key={example} type="button" className="x12-cliprow" onClick={() => setQuery(example)}>
                          <Search aria-hidden="true" />
                          <span className="x12-cliprow-en">Try “{example}”</span>
                        </button>
                      ))}
                    </div>
                  )}
                  <ul className="x12-clip-rows">
                    {list.map((word) => (
                      <WordRow
                        key={word.id}
                        word={word}
                        languageId={languageId}
                        active={active?.id === word.id}
                        starred={starred.has(word.id)}
                        onPick={() => setPicked(word.id)}
                        onOpen={() => open(word.id)}
                      />
                    ))}
                  </ul>
                  {query && lessonHits.length > 0 && (
                    <>
                      <p className="x12-clip-group">Lessons</p>
                      <ul className="x12-clip-rows">
                        {lessonHits.map((hit) => (
                          <li key={hit.id}>
                            <button type="button" className="x12-cliprow" onClick={() => openLesson(languageId, Number(hit.id))}>
                              <BookOpen aria-hidden="true" />
                              <span className="x12-cliprow-en">{hit.title}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </>
              )}
            </div>
            <Preview word={active} fallback={demo} languageId={languageId} />
          </div>
        </div>
        {active && (
          <p className="x12-small x12-words-note">
            Marked letters are the ones that changed from English.{" "}
            <button type="button" className="x12-link" onClick={() => open(active.id)}>
              Open {active.target_word}
            </button>
          </p>
        )}
      </div>

      <E12Footer />
    </>
  );
}
