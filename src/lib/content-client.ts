"use client";

// On-demand content loading. The heavy per-language data lives under
// public/data and is fetched once per language, then shared from an in-memory
// promise cache. Curriculum and insights stay bundled because they are small.

import { useAsyncResource, type AsyncResource } from "@/lib/async-resource";
import { EMPTY_COMPENDIUM } from "@/data/empty-compendium";
import { LANGUAGES } from "@/data/languages";
import type { CompendiumData, LessonIndexEntry, LessonPayload, WordEntity } from "@/lib/types";
import type { SearchEntry } from "@/lib/search-index";

type CompendiumPayload = Omit<CompendiumData, "wordList">;

// Only courses the registry makes available have payloads under public/data
// (export-client-data writes exactly those). A second hand-kept id list here
// silently emptied a new language instead of loading it.
const AVAILABLE_LANGUAGES = new Set(
  LANGUAGES.filter((language) => language.status === "available").map((language) => language.id)
);

// Content hash baked in at build time (next.config.mjs). Versioned URLs let
// the server mark /data/* immutable without risking stale content after a deploy.
const CONTENT_VERSION = process.env.NEXT_PUBLIC_CONTENT_VERSION;

export function dataUrl(languageId: string, file: string): string {
  const base = `/data/${languageId}/${file}`;
  return CONTENT_VERSION ? `${base}?v=${CONTENT_VERSION}` : base;
}

const cache = new Map<string, Promise<unknown>>();
const loadedLessons = new Map<string, LessonPayload>();

export function peekLesson(languageId: string, lessonId: number): LessonPayload | undefined {
  return loadedLessons.get(dataUrl(languageId, `lessons/${lessonId}.json`));
}

const RELOAD_GUARD_KEY = "brucke_content_reload";

/**
 * A 404 on a versioned /data URL usually means the tab outlived a deploy, but
 * a genuinely missing export produces the same response. Reload at most once
 * per content version so the latter degrades to the retry button instead of
 * reloading on every attempt.
 */
export function attemptMissingContentReload(key: string): boolean {
  if (typeof window === "undefined") return false;
  const marker = `${CONTENT_VERSION ?? "dev"}:${key}`;
  try {
    if (window.sessionStorage.getItem(RELOAD_GUARD_KEY) === marker) return false;
    window.sessionStorage.setItem(RELOAD_GUARD_KEY, marker);
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}

function loadJson<T>(url: string): Promise<T> {
  const cached = cache.get(url) as Promise<T> | undefined;
  if (cached) return cached;
  const promise = fetch(url)
    .then(async (response) => {
      if (!response.ok) {
        const error = new Error(`failed to load ${url} (${response.status})`) as Error & {
          status?: number;
        };
        error.status = response.status;
        throw error;
      }
      return (await response.json()) as T;
    })
    .catch((error: unknown) => {
      cache.delete(url);
      throw error;
    });
  cache.set(url, promise);
  return promise;
}

export function loadCompendium(languageId: string): Promise<CompendiumData> {
  if (!AVAILABLE_LANGUAGES.has(languageId)) return Promise.resolve(EMPTY_COMPENDIUM);
  return loadJson(dataUrl(languageId, "compendium.json")).then((payload) => {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw new Error("invalid compendium payload for " + languageId);
    }
    const typed = payload as CompendiumPayload;
    if (!typed.words || typeof typed.words !== "object" || Array.isArray(typed.words)) {
      throw new Error("invalid compendium payload for " + languageId);
    }
    return {
      ...typed,
      wordList: Object.values(typed.words),
    };
  });
}

export function loadLessonIndex(languageId: string): Promise<LessonIndexEntry[]> {
  if (!AVAILABLE_LANGUAGES.has(languageId)) return Promise.resolve([]);
  return loadJson(dataUrl(languageId, "lesson-index.json")).then((payload) => {
    if (!Array.isArray(payload)) throw new Error("invalid lesson index payload for " + languageId);
    return payload as LessonIndexEntry[];
  });
}

/**
 * One lesson plus only the words it renders. Resolves null for a language the
 * app does not ship, so callers can render their "unavailable" state.
 */
export function loadLesson(languageId: string, lessonId: number): Promise<LessonPayload | null> {
  if (!AVAILABLE_LANGUAGES.has(languageId)) return Promise.resolve(null);
  if (!Number.isInteger(lessonId) || lessonId <= 0) return Promise.resolve(null);
  const url = dataUrl(languageId, `lessons/${lessonId}.json`);
  return loadJson(url).then((payload) => {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw new Error("invalid lesson payload for " + languageId + " " + lessonId);
    }
    const typed = payload as LessonPayload;
    if (!typed.lesson || typeof typed.lesson !== "object" || Array.isArray(typed.lesson)) {
      throw new Error("invalid lesson payload for " + languageId + " " + lessonId);
    }
    loadedLessons.set(url, typed);
    return typed;
  });
}

function useContentResource<T>(key: string, load: (key: string) => Promise<T>): AsyncResource<T> {
  return useAsyncResource(key, load, {
    onRetry: (retryKey, error) => {
      clearContentCache(retryKey);
      // A 404 on a versioned /data URL means this tab outlived a deploy; the
      // file it is asking for may no longer exist. Reload once, then surface
      // the error again and retry in place.
      const status = (error as (Error & { status?: number }) | null)?.status;
      if (typeof window !== "undefined" && status === 404) {
        attemptMissingContentReload(retryKey);
      }
    },
  });
}

function contentKeyPath(key: string): { languageId: string; file: string } | null {
  const [kind, languageId, lessonId] = key.split(":");
  if (!languageId) return null;
  if (kind === "compendium") return { languageId, file: "compendium.json" };
  if (kind === "lesson-index" || kind === "word-index" || kind === "search-index") {
    return { languageId, file: `${kind}.json` };
  }
  if (kind === "word-details" && languageId !== "empty") return { languageId, file: "word-details.json" };
  if (kind === "lesson" && /^\d+$/.test(lessonId ?? "")) {
    return { languageId, file: `lessons/${lessonId}.json` };
  }
  return null;
}

function clearContentCache(key: string) {
  const target = contentKeyPath(key);
  if (!target) return;
  const url = dataUrl(target.languageId, target.file);
  cache.delete(url);
  loadedLessons.delete(url);
}

function loadCompendiumKey(key: string): Promise<CompendiumData> {
  return loadCompendium(key.slice("compendium:".length));
}

function loadLessonIndexKey(key: string): Promise<LessonIndexEntry[]> {
  return loadLessonIndex(key.slice("lesson-index:".length));
}

type WordIndex = Record<string, Pick<WordEntity, "id" | "target_word" | "english_meaning" | "gender">>;

function loadWordIndexKey(key: string): Promise<WordIndex> {
  const languageId = key.slice("word-index:".length);
  if (!AVAILABLE_LANGUAGES.has(languageId)) return Promise.resolve({});
  return loadJson<WordIndex>(dataUrl(languageId, "word-index.json"));
}

export function useWordIndex(languageId: string): AsyncResource<WordIndex> {
  return useContentResource(`word-index:${languageId}`, loadWordIndexKey);
}

async function loadSearchIndexKey(key: string): Promise<SearchEntry[]> {
  const languageId = key.slice("search-index:".length);
  if (!AVAILABLE_LANGUAGES.has(languageId)) return [];
  const entries = await loadJson<SearchEntry[]>(dataUrl(languageId, "search-index.json"));
  if (!Array.isArray(entries)) throw new Error("Invalid search index");
  return entries;
}

export function useSearchIndex(languageId: string): AsyncResource<SearchEntry[]> {
  return useContentResource(`search-index:${languageId}`, loadSearchIndexKey);
}

function loadLessonKey(key: string): Promise<LessonPayload | null> {
  const [, languageId, rawId] = key.split(":");
  return loadLesson(languageId, Number.parseInt(rawId, 10));
}

export function useCompendium(languageId: string): AsyncResource<CompendiumData> {
  return useContentResource(`compendium:${languageId}`, loadCompendiumKey);
}

export function useLessonIndex(languageId: string): AsyncResource<LessonIndexEntry[]> {
  return useContentResource(`lesson-index:${languageId}`, loadLessonIndexKey);
}

export function useLesson(languageId: string, lessonId: number): AsyncResource<LessonPayload | null> {
  return useContentResource(`lesson:${languageId}:${lessonId}`, loadLessonKey);
}

/**
 * Warm the JSON a route will need when the learner shows intent (hover, touch,
 * keyboard focus). Failures are swallowed: the route's own loader still reports
 * them with a retry affordance.
 */
export function prefetchReviewContent(languageId: string): void {
  void loadCompendium(languageId).catch(() => {});
  void loadLessonIndex(languageId).catch(() => {});
}

export function prefetchAtlasContent(languageId: string): void {
  void loadCompendium(languageId).catch(() => {});
}

/** Warm one lesson payload before the learner commits to opening it. */
export function prefetchLesson(languageId: string, lessonId: number): void {
  void loadLesson(languageId, lessonId).catch(() => {});
  void loadLessonIndex(languageId).catch(() => {});
}

export function loadWordDetails(languageId: string): Promise<Record<string, string>> {
  if (!AVAILABLE_LANGUAGES.has(languageId)) {
    return Promise.resolve({});
  }
  return loadJson<Record<string, string>>(dataUrl(languageId, "word-details.json")).catch(() => ({}));
}

const EMPTY_DETAILS: Record<string, string> = {};

function loadWordDetailsKey(key: string): Promise<Record<string, string>> {
  if (key === "word-details:empty") return Promise.resolve(EMPTY_DETAILS);
  return loadWordDetails(key.slice("word-details:".length));
}

export function useWordDetails(languageId: string, enabled = true): Record<string, string> {
  const { data } = useAsyncResource<Record<string, string>>(
    enabled && AVAILABLE_LANGUAGES.has(languageId) ? `word-details:${languageId}` : "word-details:empty",
    loadWordDetailsKey,
  );
  return data ?? EMPTY_DETAILS;
}
