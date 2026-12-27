# Muse Suggestions (Remaining Backlog)

Checked against [NORTH_STAR.md](./NORTH_STAR.md). Implemented fixes, resolved audit findings and duplicate reports were removed; this file keeps only open decisions, deferred work and human-dependent checks.

## 1. Needs a decision

- **Placement scoring:** The 15-question check already requires 4/5 on the first five questions to skip topic 1. With fewer than four correct in the middle five, it recommends topic 4, 8 or 10 based on that group alone. Decide whether to keep those intermediate starting points or recommend topic 4 for everyone who misses the second cutoff.
- **Skipped-lesson reminders:** After three explicit “Continue ahead” choices, automatic reminders for those gaps stop (the gaps stay available and incomplete). Decide whether to remove that hidden counter and keep reminding forever.
- **What's next thresholds:** Due review is promoted at 5+ due cards and unresolved mistakes show a secondary link at 5+ mistakes. Decide whether those numbers fit real use.
- **Learning goal:** Travel / work / exam / fun is stored as a reminder but does not steer lessons, review emphasis or recommendations. Decide whether to wire it to something, remove it, or leave it as a label.
- **Front door:** All four available courses are presented as peers. Decide whether to lead with German and put the other courses behind a secondary switch.
- **Exercise problem reporting:** A prefilled local/GitHub issue link per exercise was not selected in the previous pass. It remains an option if learners need an in-app reporting path; no telemetry is involved.

## 2. Held until learner testing (do not change yet)

- **German: Your First Week** — a short practical survival path from existing lessons/dialogues. The getting-started flow was left unchanged by request.
- **Today home** — a single returning-learner screen combining review, lesson and a short transfer task. The current trail landing was left unchanged by request.
- **Run the five-beginner phone test** in [USER_TESTING.md](./USER_TESTING.md). Results are still needed before using findings to reshape the first lessons, recommendations, analytics or the survival path.
- **First-run questions:** Do shared lesson links switching course confuse learners? Do mobile inline and sticky actions double up? Do novices discover Review after finishing? Measure these in the same sessions.
- **Grammar coverage beyond A2.2** — past perfect, Konjunktiv I (indirect speech) and n-declension are not taught; the future tense appears in only two lessons. Expanding content is deferred until learners return.
- **Recorded audio for stories/dialogues** — German listening is now represented by a dictation in every core, but the five stories and dialogue scenarios still use browser TTS only.

## 3. Deferred architecture / performance work

- **Convert `/design` page forks to wrappers:** keep public URLs and independent layouts for now; do not collapse the six forks without a visual comparison pass.
- **Stop prerendering every lesson three times:** `/taste` and `/design` still prerender the same lessons as the main trail. Keeping those public routes is a deliberate choice; env-gating production remains an option if deploy size becomes a problem.
- **Dedupe shell chrome and trail-route logic (P2):** `AppShell` / `DesignShell` / `TasteShell` and the three trail route variants still repeat some wiring.
- **Trim home initial JS:** `TrailMap` remains statically imported by the home page. A dynamic chunk split was not applied without a measured production build delta.
- **Lazy-load grading libraries:** `german-alternatives.ts`, `error-diagnosis.ts` and `letter-diff.ts` still arrive with the lesson chunk; kept immediately available so the first Check has no new delay or offline dependency.
- **Multi-tab import semantics:** importing progress still advances a global reset epoch; a partial import in one tab can therefore override newer progress in another tab that has not reloaded. A separate deletion vs import model (or three-way merge) is a deliberate follow-up if multi-tab restore becomes important.
- **Optional hardening:** real-browser coverage for offline update markers and quota failures, sessionStorage-quota stress for very large review sessions, causal same-millisecond cross-tab ordering, and Firefox/WebKit offline jobs are not covered yet.
- **Diagnostics:** errors are still mostly transient or swallowed. A privacy-preserving local diagnostics/export panel is a product addition, not a bug fix; decide whether to build it after the reliability pass is exercised in the field.
- **Deployment headers:** CSP is set in `next.config.mjs`; HSTS still depends on the host. Verify headers at the deployment layer rather than changing app behavior.

## 4. Explicitly deferred

- **Full lesson/curriculum rewrite:** reordering German cores/survival topics, 7–8-word caps, 40% production, 30 reading stories and early pronunciation cores. Keep the existing spine; see [`ideas to add in future/open-ideas.md`](./ideas%20to%20add%20in%20future/open-ideas.md).
- **Sibling-course parity:** level mapping, can-do checklist, stories and required grammar remain German-first work; do not expand them before the German loop proves itself.
- **Branching trail experiment:** lives on the separate `experiment/german-branching-trail` branch, not in this backlog.
- **Deliberately not building yet:** accounts/cloud sync, an AI tutor, more languages, more themes/fonts/review decks/export formats, push notifications/streaks/gamification, adaptive difficulty or automatic CEFR claims before measurement, analytics, and etymology depth.
