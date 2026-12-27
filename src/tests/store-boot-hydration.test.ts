import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { LocalStorageMock } from "./storage-fixture";
import { STORAGE_COOKIE_KEY } from "../lib/storage-keys";

// Regression guard for a boot-order bug that only exists in a real browser:
//
// The store deliberately starts from deterministic defaults (so the client's
// first render matches the server HTML) and hydrates from localStorage in the
// root layout's mount effect. But React runs CHILD effects before the parent's,
// and LessonReader's mount effect persisted the current segment. That write
// landed on the not-yet-hydrated defaults and overwrote the saved state, so
// hydration re-read the clobbered copy: progress vanished, and a returning
// learner got the onboarding modal again.
//
// The fix is `bootSavedState`: the store reads storage once at module load and
// the FIRST hydrate consumes that snapshot instead of re-reading the (possibly
// clobbered) storage. React Strict Mode's second mount effect must not re-read
// storage at all — a real cross-tab event asks for `{ reread: true }`.

const STORAGE_KEY = "brucke_app_state_v1";

describe("boot hydration snapshot", () => {
  beforeAll(() => {
    // store.ts only hydrates when `window` exists, and the suite runs in node
    (globalThis as any).window = globalThis;
    (globalThis as any).localStorage = new LocalStorageMock();
    (globalThis as any).document = { cookie: "" };
  });

  afterAll(() => {
    delete (globalThis as any).window;
    delete (globalThis as any).localStorage;
    delete (globalThis as any).document;
  });

  it("keeps the boot snapshot, ignores a strict-mode re-read, and honours explicit re-reads", async () => {
    localStorage.clear();
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeLanguageId: "de",
        completedLessons: [1, 2, 3],
        currentLessonId: 4,
        lessonProgress: {
          2: { segment: "practice", practiceIndex: 1, completedSegments: ["hook", "pattern", "table"] },
        },
        lessonStars: { 1: "gold" },
        seenIntroLanguages: ["de"],
        hasCompletedOnboarding: true,
        isOnboardingOpen: false,
      })
    );

    // A fresh module instance so `bootSavedState` is captured from the seed.
    vi.resetModules();
    const store = await import("../lib/store");
    expect(store.useAppStore.getState().storeHydrated).toBe(false);

    // LessonReader's mount effect runs before the layout's hydration effect.
    store.useAppStore.getState().setLessonProgress(2, {
      segment: "hook",
      practiceIndex: 0,
      completedSegments: ["hook"],
    });
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).completedLessons).toEqual([1, 2, 3]);

    store.useAppStore.getState().hydrateFromStorage();

    const state = store.useAppStore.getState();
    expect(state.completedLessons).toEqual([1, 2, 3]);
    expect(state.lessonProgress[2].segment).toBe("practice");
    expect(state.hasCompletedOnboarding).toBe(true);
    expect(state.isOnboardingOpen).toBe(false);
    expect(state.storeHydrated).toBe(true);

    // The storage the clobbering write damaged must be repaired, otherwise the
    // next reload hydrates from the defaults.
    const persisted = JSON.parse(localStorage.getItem(STORAGE_KEY)!);
    expect(persisted.progressByLanguage.de.completedLessons).toEqual([1, 2, 3]);
    expect(persisted.progressByLanguage.de.lessonProgress["2"].segment).toBe("practice");
    expect(persisted.hasCompletedOnboarding).toBe(true);

    // Strict Mode runs the layout's mount effect twice. A clobbered storage
    // copy must not be re-read by the second call...
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeLanguageId: "de",
        completedLessons: [],
        lessonProgress: { 2: { segment: "hook", practiceIndex: 0, completedSegments: [] } },
        hasCompletedOnboarding: false,
      })
    );
    store.useAppStore.getState().hydrateFromStorage();
    expect(store.useAppStore.getState().lessonProgress[2].segment).toBe("practice");
    expect(store.useAppStore.getState().hasCompletedOnboarding).toBe(true);

    // ...while a genuine cross-tab event still re-reads and merges. Another tab
    // writes both stores, so clear the stale cookie this tab received.
    (document as any).cookie = "";
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeLanguageId: "de",
        progressByLanguage: { de: { completedLessons: [4, 5] } },
        seenIntroLanguages: ["de"],
        hasCompletedOnboarding: true,
      })
    );
    store.useAppStore.getState().hydrateFromStorage({ reread: true });
    expect(store.useAppStore.getState().completedLessons).toEqual([1, 2, 3, 4, 5]);
  });

  it("adopts a cross-tab reset instead of union-resurrecting the deleted progress", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    const week = [false, false, false, false, false, false, false];
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeLanguageId: "de",
        progressByLanguage: {
          de: {
            completedLessons: [1, 2, 3],
            currentLessonId: 4,
            lessonProgress: {},
            lessonStars: {},
            wordMastery: { haus: "mastered" },
            srsCards: {},
            weeklyActivity: week,
          },
        },
        completedLessons: [1, 2, 3],
        currentLessonId: 4,
        wordMastery: { haus: "mastered" },
        hasCompletedOnboarding: true,
      })
    );
    vi.resetModules();
    const store = await import("../lib/store");
    store.useAppStore.getState().hydrateFromStorage();
    expect(store.useAppStore.getState().completedLessons).toEqual([1, 2, 3]);

    // Another tab pressed "reset all progress": same shape, empty slices, and a
    // newer reset marker that tells this tab this is a deletion, not an addition.
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeLanguageId: "de",
        progressByLanguage: {
          de: {
            completedLessons: [],
            currentLessonId: 1,
            lessonProgress: {},
            lessonStars: {},
            wordMastery: {},
            srsCards: {},
            weeklyActivity: week,
          },
        },
        completedLessons: [],
        currentLessonId: 1,
        wordMastery: {},
        progressResetAt: Date.now() + 1000,
        hasCompletedOnboarding: true,
      })
    );
    store.useAppStore.getState().hydrateFromStorage({ reread: true });
    expect(store.useAppStore.getState().completedLessons).toEqual([]);
    expect(store.useAppStore.getState().wordMastery).toEqual({});

    // The next ordinary save in this tab must not write the stale list back.
    store.useAppStore.getState().setPreferredReviewMode("mcq");
    const persisted = JSON.parse(localStorage.getItem(STORAGE_KEY)!);
    expect(persisted.completedLessons).toBeUndefined(); // schema v2: slice only
    expect(persisted.progressByLanguage.de.completedLessons).toEqual([]);
  });

  it("keeps new progress when another tab echoes this tab's reset", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    vi.resetModules();
    const store = await import("../lib/store");
    store.useAppStore.getState().hydrateFromStorage();
    store.useAppStore.getState().resetProgress();
    const resetSnapshot = localStorage.getItem(STORAGE_KEY)!;
    store.useAppStore.getState().completeLesson(1);
    localStorage.setItem(STORAGE_KEY, resetSnapshot);
    store.useAppStore.getState().hydrateFromStorage({ reread: true });
    expect(store.useAppStore.getState().completedLessons).toContain(1);
  });

  it("preserves the best star and combines activity from the same week across tabs", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    vi.resetModules();
    const store = await import("../lib/store");
    store.useAppStore.getState().hydrateFromStorage();
    store.useAppStore.setState({ lessonStars: { 1: "purple" }, lastActivityWeek: "2026-W10-26", weeklyActivity: [true, false, false, false, false, false, false] });
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeLanguageId: "de", progressByLanguage: { de: {
      lessonStars: { 1: "gold" }, lastActivityWeek: "2026-W10-26", weeklyActivity: [false, true, false, false, false, false, false],
    } } }));
    store.useAppStore.getState().hydrateFromStorage({ reread: true });
    expect(store.useAppStore.getState().lessonStars[1]).toBe("purple");
    expect(store.useAppStore.getState().weeklyActivity).toEqual([true, true, false, false, false, false, false]);
  });

  it("does not restore the boot snapshot after a reset before hydration", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeLanguageId: "de", completedLessons: [1] }));
    vi.resetModules();
    const store = await import("../lib/store");
    store.useAppStore.getState().resetProgress();
    store.useAppStore.getState().hydrateFromStorage();
    expect(store.useAppStore.getState().completedLessons).toEqual([]);
  });

  it("does not resurrect pre-reset progress when a storage re-read carries no reset marker", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    vi.resetModules();
    const store = await import("../lib/store");
    store.useAppStore.getState().hydrateFromStorage();
    store.useAppStore.getState().completeLesson(1);
    store.useAppStore.getState().resetProgress();
    (document as any).cookie = "";
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ activeLanguageId: "de", progressByLanguage: { de: { completedLessons: [9] } } })
    );
    store.useAppStore.getState().hydrateFromStorage({ reread: true });
    expect(store.useAppStore.getState().completedLessons).toEqual([]);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).progressByLanguage.de.completedLessons).toEqual([]);
  });

  it("persists an import made before hydration while keeping saved preferences", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeLanguageId: "de", completedLessons: [1], preferredReviewMode: "mcq" }));
    vi.resetModules();
    const store = await import("../lib/store");
    expect(store.useAppStore.getState().importBackupState({ completedLessons: [2] })).toBe(true);
    store.useAppStore.getState().hydrateFromStorage();
    expect(store.useAppStore.getState().completedLessons).toEqual([2]);
    expect(store.useAppStore.getState().preferredReviewMode).toBe("mcq");
    const { loadSavedState } = await import("../lib/store/persistence");
    expect(loadSavedState().completedLessons).toEqual([2]);
  });

  it("keeps a newer reset epoch from a minimal cookie over stale local progress", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeLanguageId: "de", savedAt: 100, progressResetAt: 1, progressByLanguage: { de: { completedLessons: [1] } } }));
    vi.resetModules();
    await import("../lib/store");
    const { setCookie, loadSavedState } = await import("../lib/store/persistence");
    setCookie(STORAGE_COOKIE_KEY, JSON.stringify({ activeLanguageId: "de", savedAt: 200, progressResetAt: 2, progressResetActor: "abc", storageFailed: true }));
    const restored = loadSavedState();
    expect(restored.completedLessons).toEqual([]);
    expect(restored.progressResetAt).toBe(2);
    expect(restored.progressResetActor).toBe("abc");
  });

  it("keeps another tab's update that arrives before boot hydration", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeLanguageId: "de", completedLessons: [1] }));
    vi.resetModules();
    const a = await import("../lib/store");
    vi.resetModules();
    const b = await import("../lib/store");
    b.useAppStore.getState().hydrateFromStorage();
    b.useAppStore.getState().markWordMastered("haus");
    a.useAppStore.getState().setLessonProgress(1, { segment: "hook", practiceIndex: 0, completedSegments: [] });
    a.useAppStore.getState().hydrateFromStorage();
    expect(a.useAppStore.getState().completedLessons).toContain(1);
    expect(a.useAppStore.getState().wordMastery.haus).toBe("mastered");
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).progressByLanguage.de.wordMastery.haus).toBe("mastered");
  });

  it("merges concurrent tab snapshots and rejects stale events after an undo or reset", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    vi.resetModules();
    const a = await import("../lib/store");
    a.useAppStore.getState().hydrateFromStorage();
    vi.resetModules();
    const b = await import("../lib/store");
    b.useAppStore.getState().hydrateFromStorage();

    a.useAppStore.getState().markWordEncountered("haus");
    a.useAppStore.getState().setLessonProgress(1, { segment: "practice", practiceIndex: 2, completedSegments: ["hook"] });
    const snapshotA = localStorage.getItem(STORAGE_KEY)!;
    b.useAppStore.getState().markWordEncountered("boot");
    const snapshotB = localStorage.getItem(STORAGE_KEY)!;
    a.useAppStore.getState().hydrateFromStorage({ reread: true, snapshot: snapshotB });
    b.useAppStore.getState().hydrateFromStorage({ reread: true, snapshot: snapshotA });
    expect(b.useAppStore.getState().wordMastery).toMatchObject({ haus: "encountered", boot: "encountered" });
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).progressByLanguage.de.lessonProgress[1].practiceIndex).toBe(2);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).progressByLanguage.de.wordMastery).toMatchObject({ haus: "encountered", boot: "encountered" });

    const original = b.useAppStore.getState().srsCards.haus;
    b.useAppStore.getState().recordReview("haus", 5);
    const graded = localStorage.getItem(STORAGE_KEY)!;
    b.useAppStore.getState().restoreSrsCard("haus", { card: original, mastery: null });
    const undone = localStorage.getItem(STORAGE_KEY)!;
    a.useAppStore.getState().hydrateFromStorage({ reread: true, snapshot: undone });
    a.useAppStore.getState().hydrateFromStorage({ reread: true, snapshot: graded });
    expect(a.useAppStore.getState().wordMastery.haus).toBeUndefined();
    expect(a.useAppStore.getState().srsCards.haus).toEqual(original);

    a.useAppStore.getState().resetProgress();
    a.useAppStore.getState().hydrateFromStorage({ reread: true, snapshot: snapshotA });
    expect(a.useAppStore.getState().wordMastery).toEqual({});
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).progressByLanguage.de.wordMastery).toEqual({});

    const now = vi.spyOn(Date, "now").mockReturnValue(Date.now() + 10000);
    try {
      a.useAppStore.getState().resetProgress();
      const resetA = localStorage.getItem(STORAGE_KEY)!;
      b.useAppStore.getState().resetProgress();
      const resetB = localStorage.getItem(STORAGE_KEY)!;
      a.useAppStore.getState().hydrateFromStorage({ reread: true, snapshot: resetB });
      b.useAppStore.getState().hydrateFromStorage({ reread: true, snapshot: resetA });
      expect(a.useAppStore.getState().progressResetAt).toBe(b.useAppStore.getState().progressResetAt);
      expect(a.useAppStore.getState().progressResetActor).toBe(b.useAppStore.getState().progressResetActor);
    } finally {
      now.mockRestore();
    }
  });

  it("unions a parked slice when another tab switches language", async () => {
    localStorage.clear();
    (document as any).cookie = "";
    const week = [false, false, false, false, false, false, false];
    const slice = (completedLessons: number[], currentLessonId: number) => ({
      completedLessons,
      currentLessonId,
      lessonProgress: {},
      lessonStars: {},
      wordMastery: {},
      srsCards: {},
      weeklyActivity: week,
    });
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeLanguageId: "de",
        progressByLanguage: {
          de: slice([1], 2),
          fr: slice([1, 2], 3),
        },
        completedLessons: [1],
        currentLessonId: 2,
        hasCompletedOnboarding: true,
      })
    );
    vi.resetModules();
    const store = await import("../lib/store");
    store.useAppStore.getState().hydrateFromStorage();
    expect(store.useAppStore.getState().activeLanguageId).toBe("de");

    // The other tab switches to French and saves its own older French slice.
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeLanguageId: "fr",
        progressByLanguage: { fr: slice([3], 4) },
        completedLessons: [3],
        currentLessonId: 4,
        hasCompletedOnboarding: true,
      })
    );
    store.useAppStore.getState().hydrateFromStorage({ reread: true });
    expect(store.useAppStore.getState().activeLanguageId).toBe("fr");
    // this tab's fresher [1,2] must survive the other tab's [3]
    expect(store.useAppStore.getState().completedLessons).toEqual([1, 2, 3]);
  });

  it("receives fallback snapshots without echoing, reviving deleted progress, or trusting malformed resets", async () => {
    localStorage.clear();
    document.cookie = "";
    const postMessage = vi.fn();
    let receive!: (event: { data: unknown }) => void;
    vi.stubGlobal("addEventListener", vi.fn());
    // The channel listener and the IndexedDB read below are bound at module
    // initialization; static imports would share a boot snapshot between cases.
    vi.stubGlobal("BroadcastChannel", class {
      postMessage = postMessage;
      set onmessage(handler: typeof receive) { receive = handler; }
    });
    vi.resetModules();
    const write = vi.spyOn(localStorage, "setItem").mockImplementation(() => { throw new Error("quota"); });
    try {
      const { useAppStore } = await import("../lib/store");
      const { getState } = useAppStore;
      getState().hydrateFromStorage();
      getState().markWordEncountered("haus");
      getState().toggleStarWord("haus");
      expect(postMessage).toHaveBeenCalled();
      postMessage.mockClear();
      const send = (payload: object) => receive({ data: JSON.stringify(payload) });
      const incoming = {
        activeLanguageId: "de",
        progressByLanguage: { de: { completedLessons: [2], wordMastery: { boot: "encountered" } } },
        settings: { showKeyTips: false },
        hasCompletedOnboarding: true,
        starredWordIds: { de: ["haus"] },
      };
      send(incoming);
      expect(getState().completedLessons).toEqual([2]);
      expect(getState().wordMastery).toMatchObject({ haus: "encountered", boot: "encountered" });
      expect(getState().settings.showKeyTips).toBe(false);
      expect(getState().hasCompletedOnboarding).toBe(true);

      const reset = { ...incoming, progressResetAt: 20, progressResetActor: "b", progressByLanguage: { de: { completedLessons: [] } }, starredWordIds: {} };
      const before = getState();
      for (const data of [incoming, "{", "null", "[]", "{}", '{"progressResetAt":99}']) receive({ data });
      send({ ...reset, progressByLanguage: { de: { completedLessons: "bad" } } });
      send({ ...reset, progressByLanguage: { de: { completedLessons: ["bad"] } } });
      send({ ...reset, progressResetAt: "99" });
      send({ ...reset, padding: "x".repeat(2 * 1024 * 1024) });
      expect(getState()).toBe(before);

      send(reset);
      expect(getState().wordMastery).toEqual({});
      expect(getState().srsCards).toEqual({});
      expect(getState().completedLessons).toEqual([]);
      expect(getState().starredWordIds).toEqual({});
      expect(postMessage).not.toHaveBeenCalled();
      getState().completeLesson(3);
      postMessage.mockClear();
      send({ ...incoming, progressResetAt: 19 });
      send({ ...incoming, progressResetAt: 20, progressResetActor: "a" });
      expect(getState().wordMastery).toEqual({});
      expect(getState().starredWordIds).toEqual({});
      expect(getState().completedLessons).toEqual([3]);
      send({ ...reset, progressByLanguage: { de: { completedLessons: [4] } } });
      expect(getState().completedLessons).toEqual([3, 4]);
      expect(postMessage).not.toHaveBeenCalled();
    } finally {
      write.mockRestore();
      vi.unstubAllGlobals();
    }
  });

  it("recovers a newer durable snapshot despite a preferences-only cookie and preserves corrupt primary data until consent", async () => {
    localStorage.clear();
    localStorage.setItem(STORAGE_KEY, "{damaged");
    const cookie = { savedAt: 200, activeLanguageId: "de", storageFailed: true };
    document.cookie = `${STORAGE_COOKIE_KEY}=${encodeURIComponent(JSON.stringify(cookie))}`;
    const raw = JSON.stringify({ ...cookie, progressByLanguage: { de: { completedLessons: [3], wordMastery: { haus: "mastered" } } } });
    vi.resetModules();
    vi.doMock("../lib/idb-backup", () => ({
      loadIdbStateSnapshot: () => Promise.resolve(raw),
      saveIdbStateSnapshot: async () => true,
    }));
    try {
      const { useAppStore } = await import("../lib/store");
      const { dismissStorageCorruption, getStorageHealth, getQuarantinedStoragePayload } = await import("../lib/storage-health");
      useAppStore.getState().hydrateFromStorage();
      await Promise.resolve();
      expect(useAppStore.getState().completedLessons).toEqual([3]);
      expect(useAppStore.getState().wordMastery.haus).toBe("mastered");
      expect(getStorageHealth()).toBe("corrupt");
      expect(getQuarantinedStoragePayload()).toBe("{damaged");
      expect(localStorage.getItem(STORAGE_KEY)).toBe("{damaged");
      dismissStorageCorruption();
      useAppStore.getState().completeLesson(4);
      expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).progressByLanguage.de.completedLessons).toEqual([3, 4]);
    } finally {
      vi.doUnmock("../lib/idb-backup");
    }
  });

  it("merges a newer durable snapshot over stale local progress and avoids writing the same state again", async () => {
    localStorage.clear();
    document.cookie = "";
    const stale = { activeLanguageId: "de", savedAt: 100, progressByLanguage: { de: { completedLessons: [1] } } };
    const fresh = { ...stale, savedAt: 200, progressByLanguage: { de: { completedLessons: [2] } }, preferredReviewMode: "typing" };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stale));
    vi.resetModules();
    const saveIdbStateSnapshot = vi.fn(async () => true);
    vi.doMock("../lib/idb-backup", () => ({ loadIdbStateSnapshot: async () => JSON.stringify(fresh), saveIdbStateSnapshot }));
    try {
      const { useAppStore } = await import("../lib/store");
      const { saveState } = await import("../lib/store/persistence");
      useAppStore.getState().hydrateFromStorage();
      await Promise.resolve();
      expect(useAppStore.getState().completedLessons).toEqual([1, 2]);
      expect(useAppStore.getState().preferredReviewMode).toBe("typing");
      const restored = localStorage.getItem(STORAGE_KEY)!;
      expect(JSON.parse(restored).progressByLanguage.de.completedLessons).toEqual([1, 2]);
      saveState(useAppStore.getState(), { immediate: true });
      expect(localStorage.getItem(STORAGE_KEY)).toBe(restored);
      expect(saveIdbStateSnapshot).toHaveBeenCalledTimes(1);
    } finally {
      vi.doUnmock("../lib/idb-backup");
    }
  });

  it("does not overwrite a newer durable snapshot during boot or apply it over a later reset", async () => {
    localStorage.clear();
    document.cookie = "";
    const base = { activeLanguageId: "de", savedAt: 100, progressByLanguage: { de: { completedLessons: [1] } } };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(base));
    const { promise, resolve } = Promise.withResolvers<string>();
    const saveIdbStateSnapshot = vi.fn(async () => true);
    vi.resetModules();
    vi.doMock("../lib/idb-backup", () => ({ loadIdbStateSnapshot: () => promise, saveIdbStateSnapshot }));
    try {
      const { useAppStore } = await import("../lib/store");
      useAppStore.getState().hydrateFromStorage();
      expect(saveIdbStateSnapshot).not.toHaveBeenCalled();
      useAppStore.getState().resetProgress();
      resolve(JSON.stringify({ ...base, savedAt: Date.now() + 1000 }));
      await promise;
      expect(useAppStore.getState().completedLessons).toEqual([]);
      expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).progressByLanguage.de.completedLessons).toEqual([]);
    } finally {
      vi.doUnmock("../lib/idb-backup");
    }
  });
});
