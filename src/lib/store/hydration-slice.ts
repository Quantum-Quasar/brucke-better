import type { AppState, LanguageProgress, StoreSlice } from "./types";
import { saveState, persistenceRuntime, loadSavedState, safeStorageGet, parseStoredJson, cancelPendingSave, isValidSnapshot } from "./persistence";
import { applyAppearanceSettings, applyTheme, DEFAULT_THEME } from "../theme-runtime";
import { applyFont, DEFAULT_FONT } from "@/data/fonts";
import { DEFAULT_SETTINGS } from "@/data/settings";
import { isValidLanguageId } from "@/data/languages";
import { STORAGE_KEY } from "../storage-keys";
import { preloadClickSoundOnFirstInteraction } from "../sound";
import { compareProgressReset, emptyVersions, sliceFromMirrors, mergeLanguageSlice, resetTime } from "./progress-state";
import { isPlausibleStateObject, normalizeParsedState, normalizeSettings, normalizeStarredWordIds, normalizeThemeId, normalizeFontId, isDangerousKey, normalizeLanguageSlice, normalizeTolerance, oneOf, VALID_REVIEW_MODES } from "./schema";

/**
 * Returns true when a first-time visitor (no persisted progress) is on a coarse-pointer
 * touch device, where umlaut/diacritic tolerance (`lazyMode`) should default to enabled.
 */
export function shouldDefaultTouchUmlautTolerance(
  hasSavedProgress: boolean,
  matchMediaFn?: ((query: string) => { matches: boolean }) | null
): boolean {
  if (hasSavedProgress) return false;
  const matcher =
    matchMediaFn !== undefined
      ? matchMediaFn
      : typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia.bind(window)
      : null;
  if (typeof matcher !== "function") return false;
  try {
    return Boolean(matcher("(pointer: coarse)").matches);
  } catch {
    return false;
  }
}

export const createHydrationSlice: StoreSlice<"hydrateFromStorage"> = (set, get) => ({
  hydrateFromStorage: (options) => {
    if (typeof window === "undefined") return;
    // Strict Mode mounts effects twice; the second mount must not re-read a
    // storage copy that a child effect may have already overwritten with the
    // defaults. Only an explicit re-read (cross-tab event, test) is allowed.
    if (persistenceRuntime.hasHydratedFromStorage && !options?.reread) return;
    const firstHydration = !persistenceRuntime.hasHydratedFromStorage;
    const snapshot = options?.snapshot !== undefined ? parseStoredJson(options.snapshot) : null;
    // A malformed or pre-reset message is not a request to re-read the local
    // store. In particular, it must not cancel an unsaved change or revive stars.
    if (options?.source && !isValidSnapshot(snapshot)) return;
    if (options?.snapshot !== undefined && !isPlausibleStateObject(snapshot)) return;
    if (isPlausibleStateObject(snapshot) && compareProgressReset(snapshot, get()) < 0) {
      if (!options?.source) saveState(get(), { immediate: true });
      return;
    }
    // The FIRST hydration must use the snapshot captured before React mounted.
    // Child mount effects run before the root layout's effect and some of them
    // (LessonReader persists the current segment) write the not-yet-hydrated
    // defaults back to localStorage. Re-reading storage here would then hydrate
    // from that clobbered copy and lose the learner's real progress. Later calls
    // (cross-tab) re-read storage on purpose.
    const boot = persistenceRuntime.bootSavedState;
    const fromBoot = firstHydration && boot && Object.keys(boot).length > 0;
    const duringBoot = fromBoot ? safeStorageGet(STORAGE_KEY) : null;
    const externalDuringBoot = duringBoot && duringBoot !== persistenceRuntime.bootRaw;
    const snapshotState = isPlausibleStateObject(snapshot) ? normalizeParsedState(snapshot) : null;
    const current = !fromBoot && snapshotState && !options?.source ? loadSavedState() : null;
    const saved = fromBoot ? boot : current && snapshotState
      ? compareProgressReset(current, snapshotState) > 0 ? current : {
          ...current,
          progressByLanguage: snapshotState.progressByLanguage,
          progressResetAt: snapshotState.progressResetAt,
          progressResetActor: snapshotState.progressResetActor,
        }
      : snapshotState ?? loadSavedState();
    if (saved && Object.keys(saved).length > 0 && compareProgressReset(saved, get()) < 0) {
      saveState(get(), { immediate: true });
      return;
    }
    if (options?.reread) cancelPendingSave();
    if (saved && Object.keys(saved).length > 0) {
      set((s) => {
        const nextSettings = normalizeSettings(saved.settings, s.settings);
        const currentTheme = normalizeThemeId(saved.theme, s.theme || DEFAULT_THEME);
        const currentFont = normalizeFontId(saved.font, s.font || DEFAULT_FONT);
        applyTheme(currentTheme);
        applyFont(currentFont);

        const nextLang = isValidLanguageId(saved.activeLanguageId) ? saved.activeLanguageId : s.activeLanguageId;
        const isLangSwitch = nextLang !== s.activeLanguageId;
        const isCrossTab = Boolean(options?.reread);

        // A newer reset marker means the incoming snapshot deliberately deleted
        // progress; a union would resurrect it (and the next save would write
        // the stale progress back to every tab).
        const incomingResetAt =
          typeof saved.progressResetAt === "number" && Number.isFinite(saved.progressResetAt)
            ? saved.progressResetAt
            : 0;
        const incomingResetActor = saved.progressResetActor ?? "";
        const resetComparison = compareProgressReset(saved, s);
        const isReset = resetComparison > 0;

        // Seed the merge with the in-memory mirrors: progressByLanguage is not
        // updated by every action, so the top-level fields are the freshest
        // copy of the active language's slice.
        const mergedSlices: Record<string, LanguageProgress> = isReset
          ? {}
          : {
              ...s.progressByLanguage,
              [s.activeLanguageId]: sliceFromMirrors(s),
            };
        for (const [langId, incoming] of Object.entries(saved.progressByLanguage ?? {})) {
          if (!isValidLanguageId(langId) || isDangerousKey(langId)) continue;
          const existing = mergedSlices[langId];
          // A same-tab language switch restores the parked slice exactly; a
          // cross-tab re-hydration always unions (so a fresher parked slice in
          // this tab is not replaced by an older one from the other tab).
          mergedSlices[langId] =
            !existing || isReset || (isLangSwitch && langId === nextLang && !isCrossTab)
              ? incoming
              : mergeLanguageSlice(existing, incoming, Boolean(fromBoot) || options?.source === "indexedDB");
        }
        const activeSlice = mergedSlices[nextLang] ?? normalizeLanguageSlice({});
        mergedSlices[nextLang] = activeSlice;

        const nextCompletedOnboarding =
          typeof saved.hasCompletedOnboarding === "boolean" ? saved.hasCompletedOnboarding : s.hasCompletedOnboarding;

        const next: AppState = {
          ...s,
          activeLanguageId: nextLang,
          progressByLanguage: mergedSlices,
          progressVersions: activeSlice.progressVersions ?? emptyVersions(),
          progressResetAt: isReset ? incomingResetAt : s.progressResetAt,
          progressResetActor: isReset ? incomingResetActor : s.progressResetActor,
          starredWordIds: isReset
            ? normalizeStarredWordIds(saved.starredWordIds)
            : saved.starredWordIds
            ? (() => {
                const incoming = normalizeStarredWordIds(saved.starredWordIds);
                if (isCrossTab) return incoming;
                const merged: Record<string, string[]> = { ...s.starredWordIds };
                for (const [langId, ids] of Object.entries(incoming)) {
                  merged[langId] = Array.from(new Set([...(merged[langId] ?? []), ...ids]));
                }
                return merged;
              })()
            : s.starredWordIds,
          seenIntroLanguages: Array.isArray(saved.seenIntroLanguages)
            ? Array.from(
                new Set([
                  ...s.seenIntroLanguages,
                  ...saved.seenIntroLanguages.filter((id: unknown): id is string => isValidLanguageId(id)),
                ])
              )
            : s.seenIntroLanguages,
          completedLessons: activeSlice.completedLessons,
          currentLessonId: activeSlice.currentLessonId,
          lessonProgress: activeSlice.lessonProgress,
          lessonStars: activeSlice.lessonStars,
          passedGateIds: activeSlice.passedGateIds,
          placedAtTopic: activeSlice.placedAtTopic ?? 1,
          wordMastery: activeSlice.wordMastery,
          srsCards: activeSlice.srsCards,
          sentenceCards: activeSlice.sentenceCards,
          weeklyActivity: activeSlice.weeklyActivity,
          lastActivityWeek: activeSlice.lastActivityWeek,
          activeWordDrawerId: isLangSwitch ? null : s.activeWordDrawerId,
          preferredReviewMode:
            saved.preferredReviewMode !== undefined
              ? oneOf(saved.preferredReviewMode, VALID_REVIEW_MODES, s.preferredReviewMode)
              : s.preferredReviewMode,
          hasCompletedOnboarding: nextCompletedOnboarding,
          hasSeenGenderIntro:
            typeof saved.hasSeenGenderIntro === "boolean" ? saved.hasSeenGenderIntro : s.hasSeenGenderIntro,
          theme: currentTheme,
          font: currentFont,
          settings: nextSettings,
          tolerance: normalizeTolerance(saved.tolerance, nextSettings, {
            umlautTolerance: nextSettings.lazyMode,
            capitalizationTolerance: nextSettings.capitalizationTolerance,
            umlautDismissals: s.tolerance.umlautDismissals,
            capitalizationDismissals: s.tolerance.capitalizationDismissals,
          }),
          // The intro is opt-in from the landing page / guide button. Auto-opening
          // it hijacked shared deep links and hid the homepage on first visit;
          // language switches still queue their own intro explicitly.
          ...(persistenceRuntime.hasAutoOpenedOnboarding ? {} : { isOnboardingOpen: false }),
        };
        return next;
      });
      const latestSettings = get().settings;
      applyAppearanceSettings(latestSettings);
      if (latestSettings.playSoundOnClick !== "off") {
        preloadClickSoundOnFirstInteraction(latestSettings.playSoundOnClick);
      }
    } else if (!persistenceRuntime.hasAutoOpenedOnboarding) {
      // Clean slate first-time user: trigger onboarding (once per page load)!
      applyTheme(DEFAULT_THEME);
      applyFont(DEFAULT_FONT);
      applyAppearanceSettings(DEFAULT_SETTINGS);
      const enableTouchUmlautTolerance = shouldDefaultTouchUmlautTolerance(false);
      set((s) => ({
        ...s,
        isOnboardingOpen: false,
        ...(enableTouchUmlautTolerance
          ? {
              settings: { ...s.settings, lazyMode: true },
              tolerance: { ...s.tolerance, umlautTolerance: true },
            }
          : {}),
      }));
    }
    persistenceRuntime.hasAutoOpenedOnboarding = true;
    persistenceRuntime.hasHydratedFromStorage = true;
    if (externalDuringBoot) {
      get().hydrateFromStorage({ reread: true, snapshot: duringBoot });
    }
    if (fromBoot && options?.snapshot !== undefined) get().hydrateFromStorage(options);
    if (firstHydration) {
      const backup = persistenceRuntime.bootBackup;
      persistenceRuntime.bootBackup = null;
      persistenceRuntime.bootRaw = null;
      // Read the durable copy before repairing or migrating primary storage.
      // A prefs-only cookie with a matching timestamp must not bury it. A
      // reset/import performed while the read was pending always takes priority.
      if (backup) {
        void backup.then((raw) => {
          const stored = parseStoredJson(raw);
          if (raw && isValidSnapshot(stored)) {
            const order = compareProgressReset(stored, get());
            if (order > 0 || (order === 0 && resetTime(stored.savedAt) > resetTime(boot?.savedAt))) {
              get().hydrateFromStorage({ reread: true, source: "indexedDB", snapshot: raw });
              return;
            }
            if (order === 0 && resetTime(stored.savedAt) === resetTime(boot?.savedAt)) return;
          }
          if (fromBoot && !boot.storageFailed) saveState(get(), { immediate: true });
        });
      } else if (fromBoot && !boot.storageFailed) {
        saveState(get(), { immediate: true });
      }
    }
    // Components that seeded local state from the (default) store at mount can
    // now adopt the real saved values — and an already-open view can re-adopt
    // after a cross-tab save (hydrateEpoch).
    set((s) => ({ ...s, storeHydrated: true, hydrateEpoch: s.hydrateEpoch + 1 }));
    if (options?.reread) {
      // Persist the merged union right away: the other tab keeps its own copy,
      // and the immediate write also means a second cross-tab save from this
      // tab cannot race a stale pending snapshot.
      saveState(get(), { immediate: true });
    }
  },
});
