"use client";

import { useAppStore } from "@/lib/store";
import { SettingItem } from "./SettingItem";
import React, { useEffect, useState } from "react";
import type { SettingsSearch } from "./settings-search";
import { ShieldAlert, Download, Upload, RotateCcw, Copy, Info } from "lucide-react";
import { LocalDataControls } from "./LocalDataControls";
import { BACKUP_STATUS_EVENT, downloadProgressBackup, readBackupReminder } from "@/lib/progress-backup";

const MAX_BACKUP_BYTES = 2 * 1024 * 1024;
const IMPORT_MESSAGE = "Backup restored. Only valid settings and progress entries were imported.";

export function DangerZoneSettings({ matches, sectionVisible }: SettingsSearch) {
  const resetSettings = useAppStore((s) => s.resetSettings);
  const resetProgress = useAppStore((s) => s.resetProgress);
  const [backupStatusNote, setBackupStatusNote] = useState<{ text: string; isError: boolean } | null>(null);
  const [lastBackupAt, setLastBackupAt] = useState<number>(0);
  const [diagnosticStatus, setDiagnosticStatus] = useState("");

  useEffect(() => {
    const refresh = () => setLastBackupAt(readBackupReminder().downloadedAt);
    refresh();
    window.addEventListener(BACKUP_STATUS_EVENT, refresh);
    return () => window.removeEventListener(BACKUP_STATUS_EVENT, refresh);
  }, []);

  const appVersion = process.env.NEXT_PUBLIC_APP_VERSION || "dev";
  const dataVersion = process.env.NEXT_PUBLIC_CONTENT_VERSION || "dev";

  const handleCopyDiagnostics = async () => {
    const activeLanguageId = useAppStore.getState().activeLanguageId;
    const payload = [
      `Brücke diagnostics (no personal progress included)`,
      `App build: ${appVersion}`,
      `Data build: ${dataVersion}`,
      `Language: ${activeLanguageId}`,
      `Route: ${typeof window !== "undefined" ? window.location.pathname : "/settings"}`,
      `Browser: ${typeof navigator !== "undefined" ? navigator.userAgent : "unknown"}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(payload);
      setDiagnosticStatus("Copied diagnostics.");
    } catch {
      setDiagnosticStatus("Could not copy diagnostic info to clipboard.");
    }
  };
  const [jsonPasteOpen, setJsonPasteOpen] = useState(false);
  const [jsonPasteText, setJsonPasteText] = useState("");
  const handleExportBackup = () => {
    try {
      downloadProgressBackup(useAppStore.getState());
      setBackupStatusNote({ text: "Backup download started. Keep the file outside this browser.", isError: false });
    } catch {
      setBackupStatusNote({ text: "Could not start the backup download. Please try again.", isError: true });
    }
  };

  // Import JSON backup
  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_BACKUP_BYTES) {
      alert("Backup file is too large (maximum allowed size is 2 MB).");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && typeof parsed === "object") {
          const success = useAppStore.getState().importBackupState(parsed);
          if (success) {
            alert(IMPORT_MESSAGE);
          } else {
            alert("Could not restore backup. File contents are missing valid data.");
          }
        } else {
          alert("Invalid backup file format. Please upload a valid JSON backup.");
        }
      } catch {
        alert("Invalid backup file format. Please upload a valid JSON backup.");
      }
    };
    reader.onerror = () => alert("Could not read this backup. Please select the file again.");
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
        <section id="danger_zone" style={{ display: sectionVisible("danger_zone") ? undefined : "none" }} className="space-y-3 pt-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--error-color)] border-b border-[var(--error-color)]/20 pb-2">
            <ShieldAlert className="w-4 h-4 text-[var(--error-color)]" />
            <span>danger zone</span>
          </div>

          {/* Dedicated Progress Backup & Restore (JSON File + Raw JSON) */}
          <div id="backup" hidden={!sectionVisible("backup")} className="space-y-2">
            <div hidden={!matches("local-data")}>
              <LocalDataControls />
            </div>
            <SettingItem
              id="export-import"
              icon={Download}
              title="export & import progress as json"
              description="Export settings, completed lessons, review schedules, word mastery and the Mistake Notebook across all languages to a portable JSON file. Import a file or paste a backup to restore valid entries."
              matches={matches}
            >
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportBackup}
                  className="flex min-h-11 items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono bg-[var(--sub-alt-color)] text-[var(--text-color)] hover:border-[var(--main-color)] border border-[var(--sub-color)]/20 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--main-color)]" />
                  <span>export json</span>
                </button>

                <label className="flex min-h-11 items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono bg-[var(--sub-alt-color)] text-[var(--text-color)] hover:border-[var(--main-color)] border border-[var(--sub-color)]/20 transition cursor-pointer focus-within:outline-2 focus-within:outline-[var(--main-color)]">
                  <Upload className="w-3.5 h-3.5 text-[var(--main-color)]" />
                  <span>import json</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportBackup}
                    className="sr-only"
                  />
                </label>

                <button
                  type="button"
                  aria-expanded={jsonPasteOpen}
                  aria-controls="backup-json-panel"
                  onClick={() => setJsonPasteOpen((v) => !v)}
                  className="flex min-h-11 items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono bg-[var(--sub-alt-color)] text-[var(--sub-color)] hover:text-[var(--text-color)] hover:border-[var(--main-color)] border border-[var(--sub-color)]/20 transition cursor-pointer"
                >
                  <span>{jsonPasteOpen ? "hide raw json" : "paste json"}</span>
                </button>
              </div>
            </SettingItem>

            <p hidden={!matches("export-import")} className="text-xs font-mono text-[var(--sub-color)] pl-2">
              Last backup download started:{" "}
              <span className="text-[var(--text-color)]">
                {lastBackupAt > 0 ? new Date(lastBackupAt).toLocaleString() : "not exported yet"}
              </span>
            </p>

            {matches("export-import") && backupStatusNote && (
              <p
                className={`text-xs font-mono pl-2 ${
                  backupStatusNote.isError ? "text-[var(--error-color)]" : "text-[var(--main-color)]"
                }`}
                role={backupStatusNote.isError ? "alert" : "status"}
              >
                {backupStatusNote.text}
              </p>
            )}

            {matches("export-import") && jsonPasteOpen && (
              <div id="backup-json-panel" className="p-4 rounded-lg bg-[var(--sub-alt-color)] border border-[var(--sub-color)]/25 space-y-2.5 font-mono text-xs">
                <label htmlFor="backup-json" className="block text-[var(--sub-color)]">
                  Paste a Brücke JSON backup below to restore your progress directly without a file picker:
                </label>
                <textarea
                  id="backup-json"
                  value={jsonPasteText}
                  onChange={(e) => setJsonPasteText(e.target.value)}
                  rows={4}
                  placeholder={'{"version": 2, "activeLanguageId": "de", ...}'}
                  className="w-full p-2.5 rounded bg-[var(--bg-color)] border border-[var(--sub-color)]/30 text-[var(--text-color)] text-xs font-mono outline-none focus:border-[var(--main-color)]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        if (new Blob([jsonPasteText]).size > MAX_BACKUP_BYTES) {
                          setBackupStatusNote({ text: "Could not restore: pasted JSON is too large (maximum 2 MB).", isError: true });
                        } else {
                          const parsed = JSON.parse(jsonPasteText);
                          if (parsed && typeof parsed === "object" && useAppStore.getState().importBackupState(parsed)) {
                            setBackupStatusNote({ text: IMPORT_MESSAGE, isError: false });
                            setJsonPasteText("");
                            setJsonPasteOpen(false);
                          } else {
                            setBackupStatusNote({ text: "Could not restore: JSON does not contain valid Brücke progress fields.", isError: true });
                          }
                        }
                      } catch {
                        setBackupStatusNote({ text: "Invalid JSON syntax.", isError: true });
                      }
                    }}
                    disabled={!jsonPasteText.trim()}
                    className="min-h-11 px-3.5 py-1.5 rounded bg-[var(--main-color)] text-[var(--bg-color)] font-bold text-xs transition cursor-pointer disabled:opacity-40"
                  >
                    restore pasted json
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Reset Settings to Default */}
          <SettingItem
            id="reset-settings"
            icon={RotateCcw}
            title="reset settings"
            description="Resets all customization preferences back to default values without affecting your lesson progress or SRS mastery."
            matches={matches}
          >
            <button
              type="button"
              onClick={() => {
                if (confirm("Reset all settings to default values?")) {
                  resetSettings();
                }
              }}
              className="min-h-11 px-3 py-1.5 rounded text-xs font-mono text-[var(--error-color)] bg-[var(--error-color)]/10 hover:bg-[var(--error-color)] hover:text-[var(--bg-color)] border border-[var(--error-color)]/30 transition cursor-pointer"
            >
              reset settings
            </button>
          </SettingItem>

          {/* Reset Progress */}
          <SettingItem
            id="reset-progress"
            icon={ShieldAlert}
            title="reset learning progress"
            description="Clears review cards, lesson completions, word mastery and the Mistake Notebook for all languages. This cannot be undone."
            matches={matches}
          >
            <button
              type="button"
              onClick={() => {
                if (
                  confirm(
                    "Reset all lesson progress, review cards and the Mistake Notebook for every language? This cannot be undone."
                  )
                ) {
                  resetProgress();
                  alert("Progress has been reset.");
                }
              }}
              className="min-h-11 px-3 py-1.5 rounded text-xs font-mono font-bold text-[var(--bg-color)] bg-[var(--error-color)] hover:opacity-90 transition cursor-pointer"
            >
              reset all progress
            </button>
          </SettingItem>

          {/* Build & Diagnostics */}
          <SettingItem
            id="build-diagnostics"
            icon={Info}
            title="app version & diagnostics"
            description={`App build ${appVersion} · Data build ${dataVersion}. Copy build and browser details for bug reports (never includes your answers or learning progress).`}
            matches={matches}
          >
            <button
              type="button"
              onClick={handleCopyDiagnostics}
              className="flex min-h-11 items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono bg-[var(--sub-alt-color)] text-[var(--text-color)] hover:border-[var(--main-color)] border border-[var(--sub-color)]/20 transition cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5 text-[var(--main-color)]" />
              <span>copy diagnostics</span>
            </button>
            <span role="status" className="text-xs font-mono">{diagnosticStatus}</span>
          </SettingItem>
        </section>
  );
}
