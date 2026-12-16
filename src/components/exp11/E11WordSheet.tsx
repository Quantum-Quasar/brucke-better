"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { X } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useCompendium, useLessonIndex } from "@/lib/content-client";
import { buildWordEntityMaps, lookupWordEntity } from "@/lib/word-entities-core";
import { getLanguageDefinition } from "@/data/languages";
import { pluralForWord } from "@/data/noun-plurals";
import { playTargetAudio } from "@/lib/audio";
import { spokenWordEntity } from "@/lib/gender";
import { useAppNavigation } from "@/lib/app-navigation";
import { RegMark, ShiftedWord } from "./e11-kit";

/** A modal catalogue card: focus moves in, Escape and the backdrop close it, focus returns. */
export function E11Sheet({
  label,
  onClose,
  head,
  children,
}: {
  label: string;
  onClose: () => void;
  head: React.ReactNode;
  children: React.ReactNode;
}) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    sheetRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeRef.current();
      } else if (event.key === "Tab" && sheetRef.current) {
        const focusable = sheetRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey, true);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = overflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <div className="x11-modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div ref={sheetRef} className="x11-modal" role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}>
        <div className="x11-modal-panel">
          <RegMark className="x11-modal-reg x11-modal-reg--tl" />
          <RegMark className="x11-modal-reg x11-modal-reg--br" />
          <div className="x11-modal-head">
            <div style={{ minWidth: 0 }}>{head}</div>
          </div>
          <div className="x11-modal-body">{children}</div>
        </div>
        <button type="button" className="x11-modal-close" onClick={onClose} aria-label="Close">
          <X width={18} height={18} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  );
}

export function E11WordSheet({ wordId }: { wordId: string }) {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const close = useAppStore((s) => s.closeWordDrawer);
  const isStarred = useAppStore((s) => (s.starredWordIds[s.activeLanguageId] ?? []).includes(wordId));
  const toggleStar = useAppStore((s) => s.toggleStarWord);
  const { openLesson } = useAppNavigation();
  const language = getLanguageDefinition(activeLanguageId);
  const compendium = useCompendium(activeLanguageId);
  const lessonIndex = useLessonIndex(activeLanguageId);
  const maps = useMemo(
    () => (compendium.data ? buildWordEntityMaps(activeLanguageId, compendium.data, lessonIndex.data ?? []) : null),
    [activeLanguageId, compendium.data, lessonIndex.data]
  );
  const word = maps ? lookupWordEntity(maps, wordId) : undefined;

  if (!maps || !word) {
    return (
      <E11Sheet
        label="Word"
        onClose={close}
        head={<p className="x11-strong">{compendium.error ? "Couldn’t load this word." : maps ? "Word not found." : "Loading…"}</p>}
      >
        <button type="button" className="x11-btn" onClick={close}>
          Close
        </button>
      </E11Sheet>
    );
  }

  const plural = pluralForWord(activeLanguageId, word);
  const lessonId = maps.wordLesson[word.id];
  const lesson = lessonId ? lessonIndex.data?.find((item) => item.id === lessonId) : undefined;
  const family = word.sound_shift_ids[0] ? compendium.data?.shifts[word.sound_shift_ids[0]] : undefined;
  const spoken = spokenWordEntity(word, activeLanguageId);

  return (
    <E11Sheet
      label={`${word.target_word}: word details`}
      onClose={close}
      head={
        <p className="x11-small x11-mono">
          Katalogkarte · {word.english_cognate} → {language.name}
        </p>
      }
    >
      <div>
        <p className="x11-modal-word" lang={language.id}>
          {word.gender && <span style={{ fontWeight: 500 }}>{word.gender} </span>}
          <ShiftedWord english={word.english_cognate} target={word.target_word} rule={word.shift_rule} lang={language.id} />
        </p>
        <p className="x11-lead" style={{ marginTop: 8 }}>
          “{word.english_meaning}”
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button type="button" className="x11-btn x11-btn--primary x11-btn--small" onClick={() => playTargetAudio(spoken, language.ttsLocale)}>
          Hear it
        </button>
        <button type="button" className="x11-btn x11-btn--small" aria-pressed={isStarred} onClick={() => toggleStar(word.id)}>
          {isStarred ? "Remove from my words" : "Star this word"}
        </button>
        {lesson && (
          <button
            type="button"
            className="x11-btn x11-btn--small"
            onClick={() => {
              close();
              openLesson(activeLanguageId, lesson.id);
            }}
          >
            Open its lesson
          </button>
        )}
      </div>

      <dl className="x11-info">
        {word.shift_rule && (
          <div>
            <dt className="x11-label">The shift</dt>
            <dd className="x11-body" style={{ margin: 0 }}>
              {word.shift_rule}
              {family ? ` · ${family.name}` : ""}
            </dd>
          </div>
        )}
        {plural && (
          <div>
            <dt className="x11-label">Plural</dt>
            <dd className="x11-body" style={{ margin: 0 }} lang={language.id}>
              {plural}
            </dd>
          </div>
        )}
        {word.context_phrase && (
          <div>
            <dt className="x11-label">In a sentence</dt>
            <dd className="x11-body" style={{ margin: 0 }}>
              <span lang={language.id} className="x11-strong">
                {word.context_phrase}
              </span>{" "}
              — {word.context_translation}
            </dd>
          </div>
        )}
      </dl>
    </E11Sheet>
  );
}
