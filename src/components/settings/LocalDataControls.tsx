"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Download } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getLanguageDefinition } from "@/data/languages";
import { courseNeedsUpdate, downloadCourseForOffline, type OfflineCourseProgress } from "@/lib/offline";

export function LocalDataControls() {
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const language = getLanguageDefinition(activeLanguageId);
  const [status, setStatus] = useState("Checking browser storage protection…");
  const [canRequest, setCanRequest] = useState(false);
  const [requesting, setRequesting] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadingLanguageId, setDownloadingLanguageId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<OfflineCourseProgress | null>(null);
  const [downloadMessage, setDownloadMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [needsUpdate, setNeedsUpdate] = useState(false);

  useEffect(() => {
    let current = true;
    setNeedsUpdate(false);
    setDownloadMessage(null);
    void courseNeedsUpdate(activeLanguageId).then((stale) => {
      if (current) setNeedsUpdate(stale);
    }).catch(() => {
      if (current) {
        setDownloadMessage({
          text: "Could not check saved course data. Check your browser’s storage permissions.",
          isError: true,
        });
      }
    });
    return () => { current = false; };
  }, [activeLanguageId]);

  useEffect(() => {
    let current = true;
    if (!navigator.storage?.persisted || !navigator.storage?.persist) {
      setStatus("This browser does not offer persistent-storage protection. Keep a JSON backup.");
      return;
    }
    void navigator.storage.persisted().then((persisted) => {
      if (!current) return;
      setStatus(persisted ? "Persistent storage is enabled." : "Storage can be evicted when this device runs low on space.");
      setCanRequest(!persisted);
    }).catch(() => { if (current) setStatus("Could not check storage protection. Keep a JSON backup."); });
    return () => { current = false; };
  }, []);

  const requestProtection = async () => {
    setRequesting(true);
    try {
      const granted = await navigator.storage.persist();
      setStatus(granted ? "Persistent storage is enabled." : "The browser did not grant protection. Keep downloading backups.");
      setCanRequest(!granted);
    } catch {
      setStatus("This browser could not enable storage protection. Keep a JSON backup.");
    } finally {
      setRequesting(false);
    }
  };

  const handleDownloadCourse = async () => {
    const languageId = activeLanguageId;
    setDownloading(true);
    setDownloadingLanguageId(languageId);
    setDownloadMessage(null);
    setDownloadProgress({ done: 0, total: 1, failed: 0 });
    try {
      const result = await downloadCourseForOffline(languageId, (p) => {
        // Switching course mid-download must not paint the old course's progress here.
        if (useAppStore.getState().activeLanguageId === languageId) setDownloadProgress(p);
      });
      if (useAppStore.getState().activeLanguageId !== languageId) return;
      if (result.failed === 0) {
        setNeedsUpdate(false);
        setDownloadMessage({
          text: `Saved all ${result.total} ${language.name} course data files. Open lessons online before using them offline.`,
          isError: false,
        });
      } else {
        setDownloadMessage({
          text: `Saved ${result.total - result.failed} of ${result.total} ${language.name} files (${result.failed} skipped). Try again to finish.`,
          isError: true,
        });
      }
    } catch {
      if (useAppStore.getState().activeLanguageId === languageId) {
        setDownloadMessage({
          text: "Could not download course files right now. Check your connection and try again.",
          isError: true,
        });
      }
    } finally {
      setDownloading(false);
      setDownloadingLanguageId(null);
    }
  };

  const downloadingThisLanguage = downloading && downloadingLanguageId === activeLanguageId;
  const pct = downloadProgress && downloadProgress.total > 0
    ? Math.round((downloadProgress.done / downloadProgress.total) * 100)
    : 0;

  return (
    <div className="space-y-3 rounded-lg border border-[var(--sub-color)]/25 bg-[var(--sub-alt-color)] p-4 text-xs font-mono text-[var(--sub-color)]">
      <h3 className="font-bold text-[var(--text-color)]">offline app & progress safety</h3>
      <p>Install Brücke using your browser’s Install app or Add to Home Screen menu. This download saves {language.name} lesson data, vocabulary and the Atlas, not the interactive lesson interface. Open the lessons you need and start practice while online so your browser can cache them.</p>

      {needsUpdate && <p role="status">Offline update required. Download the latest {language.name} course data before going offline.</p>}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={downloading}
          onClick={() => void handleDownloadCourse()}
          className="inline-flex min-h-11 items-center gap-1.5 rounded bg-[var(--main-color)] px-3 py-2 text-[var(--bg-color)] font-bold cursor-pointer disabled:opacity-60 hover:opacity-90 transition"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {downloadingThisLanguage
              ? `downloading ${language.name.toLowerCase()}… ${pct}%`
              : downloading
              ? "downloading course data…"
              : `download ${language.name.toLowerCase()} course data for offline use`}
          </span>
        </button>

        {canRequest && (
          <button
            type="button"
            disabled={requesting}
            onClick={() => void requestProtection()}
            className="min-h-11 rounded border border-[var(--main-color)]/40 px-3 py-2 text-[var(--main-color)] cursor-pointer disabled:opacity-50"
          >
            {requesting ? "requesting protection…" : "protect storage from automatic eviction"}
          </button>
        )}
      </div>

      {downloadingThisLanguage && downloadProgress && (
        <div className="space-y-1">
          <div role="progressbar" aria-label={`Downloading ${language.name} course data`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--sub-color)]/20">
            <div className="h-full bg-[var(--main-color)] transition-all duration-150" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-[11px]">Cached {downloadProgress.done} / {downloadProgress.total} files…</p>
        </div>
      )}

      {downloadMessage && (
        <p
          role={downloadMessage.isError ? "alert" : "status"}
          className={`flex items-center gap-1.5 font-medium ${
            downloadMessage.isError ? "text-[var(--error-color)]" : "text-[var(--main-color)]"
          }`}
        >
          {downloadMessage.isError ? (
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{downloadMessage.text}</span>
        </p>
      )}

      <p role="status">{status}</p>
      <p>Protection reduces automatic eviction; it does not prevent manual deletion, private-mode cleanup, or device loss. JSON backups are your recovery copy. There are no accounts or automatic cross-device sync.</p>
    </div>
  );
}
