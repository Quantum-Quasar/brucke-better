import type { AppState, LanguageProgress } from "./types";
import { STORAGE_KEY, STORAGE_COOKIE_KEY } from "../storage-keys";
import { isValidLanguageId } from "@/data/languages";
import { getStorageHealth, reportStorageCorruption, reportStorageWrite } from "../storage-health";
import { loadIdbStateSnapshot, saveIdbStateSnapshot } from "../idb-backup";
import { compareProgressReset, resetActor, resetTime, sliceFromMirrors, mergeLanguageSlice } from "./progress-state";
import { isPlausibleStateObject, normalizeParsedState, normalizeLanguageSlice, isDangerousKey } from "./schema";
import { applyTheme, applyAppearanceSettings, DEFAULT_THEME } from "../theme-runtime";
import { applyFont, DEFAULT_FONT } from "@/data/fonts";
import { DEFAULT_SETTINGS } from "@/data/settings";

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  let match;
  try {
    match = document.cookie.match(new RegExp("(^|;\\s*)" + name + "=([^;]*)"));
  } catch {
    return null;
  }
  if (!match) return null;
  // A stray "%" in the raw cookie (written by another app, an older build, or
  // an extension) makes decodeURIComponent throw a URIError. This runs at
  // module load via loadSavedState, so an unguarded throw is a white screen
  // before React can mount. Fall back to the captured bytes instead.
  try {
    return decodeURIComponent(match[2]);
  } catch {
    return match[2];
  }
}

export function setCookie(name: string, value: string, days = 365) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  const isSecure = typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax${isSecure}`;
}

export function deleteCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}
export function parseStoredJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/** Storage access can throw (privacy modes, blocked cookies/storage). This runs
 * at module load via `loadSavedState`, so an unguarded getItem would white-screen
 * the app before React mounts; degrade to "no saved state" instead. */
export function safeStorageGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Union the per-language slices of a stale local snapshot and a newer fallback
 * cookie so a language (or entry) only one of them holds survives. Each slice is
 * normalized first; mergeLanguageSlice's per-key versions pick the newer value. */
function mergeProgressByLanguage(localRaw: unknown, cookieRaw: unknown): Record<string, LanguageProgress> {
  const localSlices = isPlausibleStateObject(localRaw) ? localRaw : {};
  const cookieSlices = isPlausibleStateObject(cookieRaw) ? cookieRaw : {};
  const merged: Record<string, LanguageProgress> = {};
  for (const langId of new Set([...Object.keys(localSlices), ...Object.keys(cookieSlices)])) {
    if (!isValidLanguageId(langId) || isDangerousKey(langId)) continue;
    const localSlice = normalizeLanguageSlice(localSlices[langId]);
    const cookieSlice = normalizeLanguageSlice(cookieSlices[langId]);
    merged[langId] = mergeLanguageSlice(localSlice, cookieSlice, true);
  }
  return merged;
}

// Missing keys are legitimate in older saves. An invalid container, however,
// must not silently become an empty slice or a cross-tab deletion.
function hasInvalidProgressShape(slice: Record<string, unknown>) {
  for (const field of ["completedLessons", "passedGateIds"]) {
    const list = slice[field];
    if (list !== undefined && (!Array.isArray(list) ||
      (list.length > 0 && !list.some((id) => Number.isSafeInteger(id) && id > 0)))) return true;
  }
  if ("weeklyActivity" in slice && (!Array.isArray(slice.weeklyActivity) || slice.weeklyActivity.length !== 7)) return true;
  for (const field of ["lessonProgress", "lessonStars", "wordMastery", "srsCards", "sentenceCards", "progressVersions"]) {
    if (field in slice && !isPlausibleStateObject(slice[field])) return true;
  }
  return false;
}

export function isValidSnapshot(value: unknown): value is Record<string, unknown> {
  if (!isPlausibleStateObject(value) || !isValidLanguageId(value.activeLanguageId)) return false;
  if (value.progressResetAt !== undefined && resetTime(value.progressResetAt) !== value.progressResetAt) return false;
  if (value.progressResetActor !== undefined && resetActor(value.progressResetActor) !== value.progressResetActor) return false;
  if (value.settings !== undefined && !isPlausibleStateObject(value.settings)) return false;
  if (value.starredWordIds !== undefined && !isPlausibleStateObject(value.starredWordIds)) return false;
  const slices = value.progressByLanguage;
  return isPlausibleStateObject(slices) && Object.hasOwn(slices, value.activeLanguageId) &&
    Object.entries(slices).every(([langId, slice]) => isValidLanguageId(langId) &&
      isPlausibleStateObject(slice) && !hasInvalidProgressShape(slice));
}

let lastSavedAt = 0;
type SavedState = Partial<AppState> & { savedAt?: number; storageFailed?: boolean };

export function loadSavedState(): SavedState {
  return typeof window === "undefined" ? {} : readSavedState(safeStorageGet(STORAGE_KEY));
}

function readSavedState(rawLocal: string | null): SavedState {
  // Parse both stores: a partial local snapshot may still have a usable cookie.
  const local = parseStoredJson(rawLocal);
  const damaged = rawLocal !== null && rawLocal.trim().length > 0 &&
    (!isPlausibleStateObject(local) || hasInvalidProgressShape(local) ||
      (local.progressByLanguage !== undefined && (!isPlausibleStateObject(local.progressByLanguage) ||
        Object.values(local.progressByLanguage).some((slice) => !isPlausibleStateObject(slice) || hasInvalidProgressShape(slice)))));
  if (damaged) reportStorageCorruption(rawLocal);
  const cookie = parseStoredJson(getCookie(STORAGE_COOKIE_KEY));
  const localSavedAt = isPlausibleStateObject(local) && !damaged ? resetTime(local.savedAt) : 0;
  const cookieSavedAt = isPlausibleStateObject(cookie) ? resetTime(cookie.savedAt) : 0;
  lastSavedAt = Math.max(lastSavedAt, localSavedAt, cookieSavedAt);

  let parsed: Record<string, unknown> | null = null;
  if (isPlausibleStateObject(local) && isPlausibleStateObject(cookie)) {
    // The minimal cookie carries preferences and reset metadata only. It must
    // never outrank progress in localStorage just because local lost its
    // reset fields (e.g. a legacy slice-only snapshot).
    const cookieHasProgress = isPlausibleStateObject(cookie.progressByLanguage);
    // A prefs-only cookie can carry a newer reset epoch after a failed local
    // write, but only a local snapshot that also has reset metadata is known
    // to be stale. A legacy slice-only snapshot has no marker to compare, so
    // it must keep its progress instead of being discarded by a minimal cookie.
    const localHasResetMetadata = local.progressResetAt !== undefined || local.progressResetActor !== undefined;
    // Field-level merge: localStorage wins for every field it actually has;
    // the cookie fills whatever the localStorage payload is missing. Exception:
    // a lean cookie (the one carrying progress) written after localStorage
    // rejected a write is newer than the stale local snapshot, so letting
    // localStorage win would resurrect the old progress on every reload. The
    // tiny prefs-only cookie is always written alongside a successful local
    // write, so it never overrides a local payload that has progress.
    const order = cookieHasProgress || localHasResetMetadata ? compareProgressReset(cookie, local) : 0;
    if (order > 0) {
      // Neither legacy top-level progress nor stars may cross a deletion.
      parsed = { settings: local.settings, tolerance: local.tolerance, preferredReviewMode: local.preferredReviewMode, ...cookie };
    } else if (order < 0) {
      parsed = local;
    } else if (cookieHasProgress && cookieSavedAt > localSavedAt) {
      parsed = { ...local, ...cookie };
      parsed.progressByLanguage = mergeProgressByLanguage(local.progressByLanguage, cookie.progressByLanguage);
    } else {
      parsed = { ...cookie, ...local };
    }
  } else if (isPlausibleStateObject(local)) {
    parsed = local;
  } else if (isPlausibleStateObject(cookie)) {
    parsed = cookie;
  }

  if (!parsed) return {};
  // Only a full primary write can supersede a full IndexedDB snapshot. Even
  // the progress cookie omits settings, stars and some review preferences.
  if (localSavedAt) parsed.savedAt = localSavedAt;
  else delete parsed.savedAt;
  if (parsed.storageFailed === true && cookieSavedAt > localSavedAt) reportStorageWrite(false);
  else delete parsed.storageFailed;
  return normalizeParsedState(parsed);
}
let getCurrentState: (() => AppState) | undefined;
let progressChannel: BroadcastChannel | null = null;
let receivingBroadcast = false;

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout?: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

// Rapid actions (grading, typing-adjacent progress) coalesce into one write per
// idle period instead of serializing the whole profile on every action. Node
// test environments have no requestIdleCallback, so saveState() stays
// synchronous there and the persistence tests keep their deterministic reads.
let pendingSave: AppState | null = null;
let idleHandle: number | null = null;

export function cancelPendingSave() {
  pendingSave = null;
  if (idleHandle !== null) {
    if (typeof window !== "undefined") {
      const cancel = (window as IdleWindow).cancelIdleCallback;
      if (typeof cancel === "function") cancel(idleHandle);
    }
    idleHandle = null;
  }
}

/** Write any deferred snapshot right now (unload, route change, reset/import). */
export function flushSave() {
  const state = pendingSave;
  cancelPendingSave();
  if (state) writeState(state);
}

export function saveState(state: AppState, options?: { immediate?: boolean }) {
  if (typeof window === "undefined") return;
  // Child effects can run before hydration. Keep their in-memory changes but
  // do not overwrite either the boot snapshot or another tab's newer write.
  if (!persistenceRuntime.hasHydratedFromStorage && persistenceRuntime.bootSavedState && Object.keys(persistenceRuntime.bootSavedState).length > 0) return;
  const current = getCurrentState?.();
  if (current && (persistenceRuntime.hasHydratedFromStorage || !persistenceRuntime.bootSavedState || Object.keys(persistenceRuntime.bootSavedState).length === 0) && current.activeLanguageId === state.activeLanguageId && current.progressResetAt === state.progressResetAt) {
    let versions = state.progressVersions;
    for (const field of ["lessonProgress", "wordMastery", "srsCards", "sentenceCards"] as const) {
      const before = current[field];
      const after = state[field];
      if (before === after) continue;
      let changed: Record<string, string> | undefined;
      for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
        if (before[key as keyof typeof before] === after[key as keyof typeof after]) continue;
        if (JSON.stringify(before[key as keyof typeof before]) === JSON.stringify(after[key as keyof typeof after])) continue;
        // Versions are compared only within the same field and key. Advance
        // past that key's imported clock, and copy its map once per batch.
        const prior = versions[field][key];
        if (prior) progressClock = Math.max(progressClock, Number(prior.slice(0, 16)));
        changed ??= { ...versions[field] };
        changed[key] = nextProgressVersion();
      }
      if (changed) versions = { ...versions, [field]: changed };
    }
    state.progressVersions = versions;
  }
  const requestIdle = (window as IdleWindow).requestIdleCallback;
  if (!options?.immediate && typeof requestIdle === "function") {
    pendingSave = state;
    if (idleHandle === null) {
      idleHandle = requestIdle(
        () => {
          idleHandle = null;
          flushSave();
        },
        { timeout: 500 }
      );
    }
    return;
  }
  cancelPendingSave();
  writeState(state);
}

// Read once, before React mounts, so the first hydrate still has the learner's
// saved state even if a child mount effect has already written defaults back to
// storage (see hydrateFromStorage). Declared here rather than seeded into the
// store's initial state: the store must start from deterministic defaults or
// the client's first render disagrees with the server-rendered HTML.
const bootRaw = typeof window === "undefined" ? null : safeStorageGet(STORAGE_KEY);
export const persistenceRuntime = {
  bootRaw,
  bootSavedState: typeof window === "undefined" ? null : readSavedState(bootRaw),
  bootBackup: loadIdbStateSnapshot(),
  hasHydratedFromStorage: false,
  hasAutoOpenedOnboarding: false,
  lastSerialized: "",
};
export const progressActor = Math.random().toString(36).slice(2) || "0";
let progressClock = 0;
function nextProgressVersion(): string {
  progressClock = Math.max(Date.now(), progressClock + 1);
  return `${String(progressClock).padStart(16, "0")}:${progressActor}`;
}

// the auto-open of onboarding on first visit must only ever happen once per
// page load — cross-tab `storage` events re-run hydrateFromStorage and must
// not yank the intro open over whatever the user is doing now


function writeState(state: AppState) {
  if (typeof window === "undefined") return;
  // the active language's slice is derived from the mirrored top-level fields
  const progressByLanguage: Record<string, LanguageProgress> = {
    ...state.progressByLanguage,
    [state.activeLanguageId]: sliceFromMirrors(state),
  };
  // The active language's progress lives only in its progressByLanguage
  // slice; the top-level mirrors are rebuilt on load (normalizeParsedState),
  // and older saves that still carry them keep loading.
  const toPersist = {
    activeLanguageId: state.activeLanguageId,
    progressByLanguage,
    seenIntroLanguages: state.seenIntroLanguages,
    starredWordIds: state.starredWordIds,
    progressResetAt: state.progressResetAt,
    progressResetActor: state.progressResetActor,
    tolerance: state.tolerance,
    preferredReviewMode: state.preferredReviewMode,
    hasCompletedOnboarding: state.hasCompletedOnboarding,
    hasSeenGenderIntro: state.hasSeenGenderIntro,
    theme: state.theme,
    font: state.font,
    settings: state.settings,
  };
  const serialized = JSON.stringify(toPersist);
  if (serialized === persistenceRuntime.lastSerialized) {
    const stored = parseStoredJson(safeStorageGet(STORAGE_KEY));
    if (isPlausibleStateObject(stored)) {
      delete stored.savedAt;
      if (JSON.stringify(stored) === serialized) return;
    }
  }

  const savedAt = Math.max(Date.now(), lastSavedAt + 1);
  lastSavedAt = savedAt;

  const storedPayload = JSON.stringify({ ...toPersist, savedAt });
  // Keep damaged primary data in place until the learner explicitly replaces
  // it. The independent durable copy still receives new progress meanwhile.
  let localOk = false;
  if (getStorageHealth() !== "corrupt") {
    try {
      localStorage.setItem(STORAGE_KEY, storedPayload);
      persistenceRuntime.lastSerialized = serialized;
      localOk = true;
    } catch {
      // Quota or privacy restrictions: try both fallback stores below.
    }
  }
  if (!localOk) persistenceRuntime.lastSerialized = "";
  reportStorageWrite(localOk);
  const backup = saveIdbStateSnapshot(storedPayload, {
    savedAt, progressResetAt: state.progressResetAt, progressResetActor: state.progressResetActor,
  });
  if (!localOk) {
    void backup.then((saved) => {
      if (saved && lastSavedAt === savedAt) reportStorageWrite(true);
    });
  }

  // 2. Cookie (sent with every document request, so kept <= 2048 encoded
  // bytes to avoid HTTP 431). The progress copy is only a fallback for when
  // localStorage is unavailable (privacy modes); otherwise only the small
  // prefs/theme/onboarding payload is written.
  try {
    const minimal = JSON.stringify({
      savedAt,
      progressResetAt: state.progressResetAt,
      progressResetActor: state.progressResetActor,
      theme: state.theme,
      font: state.font,
      activeLanguageId: state.activeLanguageId,
      seenIntroLanguages: state.seenIntroLanguages,
      // keep the onboarding flags so losing the larger payload cannot
      // re-open the wizard for a learner who finished it
      hasCompletedOnboarding: state.hasCompletedOnboarding,
      hasSeenGenderIntro: state.hasSeenGenderIntro,
    });
    if (localOk) {
      setCookie(STORAGE_COOKIE_KEY, minimal, 365);
    } else {
      const leanJson = JSON.stringify({
        savedAt,
        progressResetAt: state.progressResetAt,
        progressResetActor: state.progressResetActor,
        activeLanguageId: state.activeLanguageId,
        progressByLanguage,
        seenIntroLanguages: state.seenIntroLanguages,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        hasSeenGenderIntro: state.hasSeenGenderIntro,
        theme: state.theme,
        font: state.font,
      });
      setCookie(
        STORAGE_COOKIE_KEY,
        encodeURIComponent(leanJson).length <= 2048 ? leanJson : JSON.stringify({ ...JSON.parse(minimal), storageFailed: true }),
        365
      );
    }
  } catch {}
  // Cookies emit no storage event. Share the full in-memory snapshot, including
  // progress too large for the fallback cookie, without rebroadcasting merges.
  if (!localOk && progressChannel && !receivingBroadcast) {
    try { progressChannel.postMessage(serialized); } catch {}
  }
}

export function initializePersistence(getState: () => AppState) {
  getCurrentState = getState;
  if (typeof window === "undefined") return;
  const initial = persistenceRuntime.bootSavedState ?? {};
  applyTheme(initial.theme || DEFAULT_THEME);
  applyFont(initial.font || DEFAULT_FONT);
  if (initial.settings) {
    applyAppearanceSettings({ ...DEFAULT_SETTINGS, ...initial.settings });
  } else {
    applyAppearanceSettings(DEFAULT_SETTINGS);
  }

  // The debounced write must never be the thing a tab close loses.
  if (typeof window.addEventListener === "function") {
    if (typeof window.BroadcastChannel === "function") {
      try {
        progressChannel = new window.BroadcastChannel(STORAGE_KEY);
        progressChannel.onmessage = (event: MessageEvent<unknown>) => {
          if (typeof event.data !== "string" || event.data.length > 2 * 1024 * 1024) return;
          receivingBroadcast = true;
          try {
            getState().hydrateFromStorage({ reread: true, snapshot: event.data, source: "broadcast" });
          } finally {
            receivingBroadcast = false;
          }
        };
      } catch {}
    }
    window.addEventListener("pagehide", flushSave);
    window.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flushSave();
    });
  }
}
