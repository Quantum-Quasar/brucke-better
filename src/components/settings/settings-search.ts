// The first entry is the owning section. Rows and section headings must be
// filtered from the same matches, including the nested backup controls.
const TERMS = {
  "active-language": ["language", "language you are learning", "german", "spanish", "french", "dutch", "deutsch", "nederlands", "español", "espanol", "français", "francais", "switch language", "learning language"],
  "dutch-from-german": ["language", "german speaker bridge (dutch)", "german-to-dutch", "dutch mode", "cognate", "false friends"],
  "typing-preset": ["behavior", "typing strictness", "preset", "forgiving", "standard", "strict", "umlaut"],
  "quick-restart": ["behavior", "quick restart", "esc"],
  "lazy-mode": ["behavior", "lazy mode", "umlaut tolerance", "accent tolerance", "unaccented", "special characters", "ae", "oe", "ue", "ss"],
  "cap-tolerance": ["behavior", "capitalization tolerance", "noun", "lowercase", "german only"],
  "posture-cues": ["behavior", "posture cues", "pause", "whisper", "reminders"],
  "stop-on-error": ["input", "stop-on-error", "stop on error", "letter", "typing", "incorrect character"],
  "confidence-mode": ["input", "confidence-mode", "confidence mode", "backspace", "strict"],
  "show-char-bar": ["input", "show-char-bar", "special character bar", "special characters", "char bar", "accents", "umlaut buttons", "on_focus", "on focus", "while typing", "always"],
  pronunciation: ["sound", "pronunciation", "voice", "browser voice", "tts", "speech", "pronunciation speed", "rate", "slow", "normal", "faster", "preview pronunciation"],
  "microphone-practice": ["sound", "microphone-practice", "optional microphone practice", "enable optional microphone practice", "microphone permission", "speaking", "pronunciation", "speech", "conversation"],
  "sound-volume": ["sound", "sound-volume", "sound volume", "audio", "loudness", "mute", "keypresses"],
  "play-sound-click": ["sound", "play-sound-click", "play sound on click", "audio", "switch", "mechanical", "cherry", "typewriter", "keystroke", "test switch"],
  "play-sound-error": ["sound", "play-sound-error", "play sound on error", "error sound", "damage", "test error sound"],
  "active-theme": ["theme", "active-theme", "theme & typography", "color scheme", "colors", "alduin"],
  "font-family": ["theme", "font-family", "theme & typography", "font family", "typeface", "fonts", "typography"],
  "show-key-tips": ["hide_elements", "visibility", "show-key-tips", "visibility & accessibility", "show key tips", "hotkey badges", "shortcuts"],
  "caps-lock-warning": ["hide_elements", "visibility", "caps-lock-warning", "visibility & accessibility", "caps lock warning"],
  "show-mastery-counter": ["hide_elements", "visibility", "show-mastery-counter", "visibility & accessibility", "mastery counter", "progress counter in nav", "badge"],
  "increased-contrast": ["hide_elements", "visibility", "increased-contrast", "visibility & accessibility", "increase contrast", "readability", "muted text", "accessibility"],
  "larger-text": ["hide_elements", "visibility", "larger-text", "visibility & accessibility", "larger text", "font size", "text size", "zoom", "readability", "accessibility"],
  "reduced-text": ["hide_elements", "visibility", "reduced-text", "visibility & accessibility", "reduced text mode", "less text", "compact", "minimal", "accessibility"],
  "local-data": ["backup", "backup & json", "offline app & progress safety", "local data", "local storage", "course data", "course data for offline use", "download german course data for offline use", "offline course", "download", "install", "persistent storage", "eviction", "protection", "offline update required", "protect storage from automatic eviction"],
  "export-import": ["backup", "backup & json", "export & import progress as json", "export json", "import json", "portable json file", "restore", "paste json", "restore pasted json", "raw json", "last backup download started", "mistake notebook"],
  "reset-settings": ["danger_zone", "danger zone", "reset settings", "restore defaults"],
  "reset-progress": ["danger_zone", "danger zone", "reset learning progress", "reset progress", "reset all progress", "clear data", "delete progress", "mistake notebook", "mistakes"],
  "build-diagnostics": ["danger_zone", "danger zone", "app version & diagnostics", "build", "copy diagnostics", "bug", "report", "support"],
} as const;

export type SettingId = keyof typeof TERMS;
type SectionId = (typeof TERMS)[SettingId][0];
const ids = Object.keys(TERMS) as SettingId[];

export interface SettingsSearch {
  normalizedQuery: string;
  matches: (id: SettingId) => boolean;
  sectionVisible: (id: SectionId) => boolean;
}

export function searchSettings(query: string, languageName: string): SettingsSearch {
  const normalizedQuery = query.trim().toLowerCase();
  const language = languageName.toLowerCase();
  const tokens = normalizedQuery ? normalizedQuery.split(/\s+/) : [];
  const languageAliases = (id: SettingId): string => {
    if (id === "lazy-mode" || id === "show-char-bar") return language;
    if (id === "pronunciation") return `${language} pronunciation ${language} voice`;
    if (id === "local-data") return `${language} course data download ${language} course data for offline use`;
    return "";
  };
  const matching = new Set<SettingId>();
  const sections = new Set<SectionId>();
  if (normalizedQuery) {
    for (const id of ids) {
      const aliases = languageAliases(id);
      const terms = TERMS[id];
      const directMatch =
        terms.some((term) => term.includes(normalizedQuery)) ||
        aliases.includes(normalizedQuery);
      // Multi-word queries match when every word appears in the setting's
      // labels or terms (e.g. "german voice", "backup json").
      const tokenMatch =
        tokens.length > 1 &&
        tokens.every((token) => aliases.includes(token) || terms.some((term) => term.includes(token)));
      if (directMatch || tokenMatch) {
        matching.add(id);
        sections.add(TERMS[id][0]);
      }
    }
    if (sections.has("backup")) sections.add("danger_zone");
  }
  return {
    normalizedQuery,
    matches: (id) => !normalizedQuery || matching.has(id),
    sectionVisible: (id) => !normalizedQuery || sections.has(id),
  };
}
