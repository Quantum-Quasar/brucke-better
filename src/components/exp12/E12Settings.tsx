"use client";

import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { useViewStore } from "@/lib/view-store";
import { LANGUAGES, getLanguageDefinition } from "@/data/languages";
import { DEFAULT_PRONUNCIATION_PREFERENCE, type CustomizationSettings, type PronunciationRate } from "@/data/settings";
import { playTargetAudio } from "@/lib/audio";
import { E12Footer } from "./E12Chrome";

function Choice<T extends string | number | boolean>({
  label,
  hint,
  value,
  options,
  onChange,
}: {
  label: string;
  hint?: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <div className="x12-setting">
      <div>
        <h2>{label}</h2>
        {hint && <p>{hint}</p>}
      </div>
      <div role="radiogroup" aria-label={label} className="x12-seg-control">
        {options.map((option) => (
          <button key={String(option.value)} type="button" role="radio" aria-checked={value === option.value} onClick={() => onChange(option.value)}>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function E12Settings() {
  const settings = useAppStore((s) => s.settings);
  const update = useAppStore((s) => s.updateSetting);
  const activeLanguageId = useAppStore((s) => s.activeLanguageId);
  const setActiveLanguage = useAppStore((s) => s.setActiveLanguage);
  const language = getLanguageDefinition(activeLanguageId);
  const set = <K extends keyof CustomizationSettings>(key: K) => (value: CustomizationSettings[K]) => update(key, value);
  const pronunciation = settings.pronunciationByLanguage[activeLanguageId] ?? DEFAULT_PRONUNCIATION_PREFERENCE;
  const strictness =
    settings.lazyMode && settings.capitalizationTolerance && settings.stopOnError === "off"
      ? "forgiving"
      : settings.lazyMode && !settings.capitalizationTolerance && settings.stopOnError === "off"
        ? "standard"
        : !settings.lazyMode && !settings.capitalizationTolerance && settings.stopOnError === "letter"
          ? "strict"
          : "custom";

  const applyStrictness = (preset: string) => {
    update("confidenceMode", "off");
    update("lazyMode", preset !== "strict");
    update("capitalizationTolerance", preset === "forgiving");
    update("stopOnError", preset === "strict" ? "letter" : "off");
  };

  return (
    <>
      <section className="x12-wrap x12-page-hero" aria-labelledby="x12-settings-title">
        <p className="x12-kicker">
          <span className="x12-kicker-tag">Settings</span>
          Preferences
        </p>
        <h1 id="x12-settings-title" className="x12-title">
          Settings
        </h1>
        <p className="x12-lead">Saved in this browser as you change them. Each language keeps its own progress.</p>
      </section>

      <section className="x12-wrap x12-settings" aria-label="Your settings">
        <div className="x12-setting">
          <div>
            <h2>Course</h2>
            <p>Language you are learning right now.</p>
          </div>
          <div role="radiogroup" aria-label="Course" className="x12-seg-control">
            {LANGUAGES.filter((item) => item.status === "available").map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={item.id === activeLanguageId}
                onClick={() => {
                  useViewStore.getState().closeSubview();
                  setActiveLanguage(item.id);
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <Choice
          label="Daily goal"
          hint="Sets how many review cards you get each day."
          value={settings.dailyMinutes}
          options={[5, 10, 20, 30].map((m) => ({ value: m as CustomizationSettings["dailyMinutes"], label: `${m} min` }))}
          onChange={set("dailyMinutes")}
        />

        <Choice
          label="How strict is marking?"
          hint={`Forgiving accepts ae for ä and ignores capitals. Strict wants every letter${strictness === "custom" ? " — you have a custom mix right now" : ""}.`}
          value={strictness}
          options={[
            { value: "forgiving", label: "Forgiving" },
            { value: "standard", label: "Standard" },
            { value: "strict", label: "Strict" },
          ]}
          onChange={applyStrictness}
        />

        <div className="x12-setting">
          <div>
            <h2>Speaking speed</h2>
            <p>Uses your device’s {language.name} voice.</p>
          </div>
          <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
            <div role="radiogroup" aria-label="Speaking speed" className="x12-seg-control">
              {(["slow", "normal", "faster"] as PronunciationRate[]).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  role="radio"
                  aria-checked={pronunciation.rate === rate}
                  onClick={() =>
                    update("pronunciationByLanguage", {
                      ...settings.pronunciationByLanguage,
                      [activeLanguageId]: { ...pronunciation, rate },
                    })
                  }
                >
                  {rate === "slow" ? "Slow" : rate === "normal" ? "Normal" : "Faster"}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="x12-btn x12-btn--small"
              onClick={() => playTargetAudio(language.onboarding.philosophy.demos[1]?.target ?? language.name, language.ttsLocale)}
            >
              Hear a sample
            </button>
          </div>
        </div>

        <Choice
          label="Accent keys under answers"
          value={settings.showCharBar}
          options={[
            { value: "always", label: "Always" },
            { value: "on_focus", label: "While typing" },
            { value: "off", label: "Hide" },
          ]}
          onChange={set("showCharBar")}
        />

        <Choice
          label="Keyboard hints"
          hint="Small numbers on tiles and keys on buttons."
          value={settings.showKeyTips}
          options={[
            { value: true, label: "Show" },
            { value: false, label: "Hide" },
          ]}
          onChange={set("showKeyTips")}
        />

        <Choice
          label="Sound for a wrong answer"
          value={settings.playSoundOnError === "off" ? "off" : "on"}
          options={[
            { value: "on", label: "On" },
            { value: "off", label: "Off" },
          ]}
          onChange={(v) => update("playSoundOnError", v === "off" ? "off" : "1")}
        />

        <Choice
          label="Coaching lines in practice"
          hint="Short reminders like “Slow is smooth.”"
          value={settings.showPostureCues}
          options={[
            { value: true, label: "Show" },
            { value: false, label: "Hide" },
          ]}
          onChange={set("showPostureCues")}
        />

        <div className="x12-setting">
          <div>
            <h2>Everything else</h2>
            <p>Backups, import and export, voices, themes and resetting progress live in the classic settings. They work on the same progress.</p>
          </div>
          <Link href="/settings" className="x12-btn x12-btn--small">
            Open classic settings
          </Link>
        </div>
      </section>

      <E12Footer />
    </>
  );
}
