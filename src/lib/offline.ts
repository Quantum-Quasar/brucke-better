import { dataUrl } from "@/lib/content-client";

let registration: Promise<ServiceWorkerRegistration> | undefined;

export const OFFLINE_COURSES_CACHE = "brucke-offline-courses";

export function registerOfflineSupport() {
  if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return null;
  registration ??= navigator.serviceWorker.register(
    `/sw.js?v=${process.env.NEXT_PUBLIC_APP_VERSION}`,
    { scope: "/", updateViaCache: "none" }
  ).catch((error: unknown) => {
    registration = undefined;
    throw error;
  });
  return registration;
}

export async function cacheCurrentVisit() {
  const registered = registerOfflineSupport();
  if (!registered) return;
  await registered;
  const ready = await navigator.serviceWorker.ready;
  const urls = [
    `${location.origin}${location.pathname}`,
    ...performance.getEntriesByType("resource").map((entry) => entry.name),
  ];
  ready.active?.postMessage({ type: "CACHE_VISIT", urls });
}

export interface OfflineCourseProgress {
  done: number;
  total: number;
  failed: number;
}

// Only publish a completion marker after every file is safely cached. Existing
// downloads (before markers) and interrupted updates must not look current.
function courseMarker(languageId: string) {
  return `/data/${languageId}/offline-version`;
}

export async function courseNeedsUpdate(languageId: string): Promise<boolean> {
  if (!("caches" in window)) return false;
  const cache = await window.caches.open(OFFLINE_COURSES_CACHE);
  const marker = await cache.match(courseMarker(languageId));
  if (marker) return (await marker.text()) !== dataUrl(languageId, "lesson-index.json");
  return Boolean(await cache.match(dataUrl(languageId, "lesson-index.json"), { ignoreSearch: true }));
}
export async function downloadCourseForOffline(
  languageId: string,
  onProgress?: (progress: OfflineCourseProgress) => void
): Promise<OfflineCourseProgress> {
  if (typeof window === "undefined" || !("caches" in window)) {
    throw new Error("Offline Cache API is not available in this browser.");
  }

  const baseUrls = [
    dataUrl(languageId, "lesson-index.json"),
    dataUrl(languageId, "compendium.json"),
    dataUrl(languageId, "word-details.json"),
    dataUrl(languageId, "word-index.json"),
    dataUrl(languageId, "search-index.json"),
  ];

  const indexRes = await fetch(baseUrls[0], { cache: "no-cache" });
  if (!indexRes.ok) {
    throw new Error(`Could not load ${languageId} lesson index (${indexRes.status}).`);
  }
  const indexData = await indexRes.clone().json();
  if (!Array.isArray(indexData) || !indexData.length ||
      indexData.some((entry) => !Number.isSafeInteger(entry?.id) || entry.id <= 0)) {
    throw new Error("Invalid offline lesson index");
  }
  const lessonUrls = indexData.map((entry) => dataUrl(languageId, `lessons/${entry.id}.json`));

  const allUrls = [...baseUrls, ...lessonUrls];
  const cache = await window.caches.open(OFFLINE_COURSES_CACHE);
  const priorFiles = await cache.keys();
  await cache.put(baseUrls[0], indexRes);

  let done = 1;
  let failed = 0;
  const total = allUrls.length;
  onProgress?.({ done, total, failed });

  const remaining = allUrls.slice(1);
  const BATCH_SIZE = 8;
  for (let i = 0; i < remaining.length; i += BATCH_SIZE) {
    const batch = remaining.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async (url) => {
        try {
          const res = await fetch(url);
          if (res.ok) {
            await cache.put(url, res);
          } else {
            failed += 1;
          }
        } catch {
          failed += 1;
        } finally {
          done += 1;
          onProgress?.({ done, total, failed });
        }
      })
    );
  }

  if (failed === 0) {
    const marker = courseMarker(languageId);
    await cache.put(marker, new Response(baseUrls[0]));
    const keep = new Set(allUrls);
    for (const request of priorFiles) {
      const { pathname, search } = new URL(request.url);
      if (pathname.startsWith(`/data/${languageId}/`) && pathname !== marker && !keep.has(pathname + search)) {
        await cache.delete(request);
      }
    }
  }
  return { done, total, failed };
}
