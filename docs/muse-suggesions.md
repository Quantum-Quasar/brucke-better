# Muse suggestions still open

Use the [North Star](./NORTH_STAR.md) to decide what to take on next.

## Waiting for learner testing

- **Test with five beginners** using the [first-run test kit](./USER_TESTING.md). Watch whether shared lesson links make course changes clear, whether mobile actions appear twice, and whether learners find Review after finishing. Check what they remember the next day.
- **German: Your First Week** — test a short, practical path built from existing lessons and dialogues.
- **Today home** — test a returning-learner screen that combines review, a lesson and a short task using what was learned.
- **Grammar beyond A2.2** — consider adding the past perfect, Konjunktiv I for indirect speech, n-declension and more future-tense practice.
- **Recorded audio** — consider human recordings for the five German stories and the dialogue scenarios.

## Engineering follow-ups

- **Design pages:** compare the six `/design` forks visually before replacing them with wrappers. Preserve public URLs and distinct layouts.
- **Build size:** if deployment size becomes a problem, investigate how to avoid generating each lesson separately for the main trail, `/taste` and `/design` without breaking public links.
- **Shared navigation:** reduce repeated navigation and trail-route logic in `AppShell`, `DesignShell` and `TasteShell`.
- **Homepage loading:** measure whether loading `TrailMap` separately improves initial load in a production build.
- **Lesson loading:** consider splitting `german-alternatives.ts`, `error-diagnosis.ts` and `letter-diff.ts` only if the first Check stays immediate and works offline.
- **Imports across tabs:** prevent a partial backup import from overwriting newer progress in another tab. Compare handling imports separately from resets with merging changes against a common snapshot.
- **Offline and storage tests:** cover offline update notices and storage failures in real browsers, large review sessions that exceed `sessionStorage` limits, and offline behavior in Firefox and WebKit.
- **Simultaneous saves:** handle edits from different tabs that share the same millisecond timestamp without losing their order.
- **Local error history:** decide whether learners need to inspect and export recent errors without including answers or personal progress.

## Explicitly deferred

- **Exercise reporting:** offer a prefilled issue link per exercise, without automatic reporting or telemetry.
- **Curriculum rewrite:** revisit topic order, a 7–8-word cap, 40% production practice, 30 reading stories and earlier pronunciation lessons. See [open ideas](./ideas%20to%20add%20in%20future/open-ideas.md).
- **Other courses:** extend level mapping, can-do checklists, stories and required grammar only after testing the German course with learners.
- **Other proposals:** accounts and cloud sync, an AI tutor, more languages, themes, fonts, review decks and export formats, push notifications, streaks, gamification, adaptive difficulty, automatic CEFR claims, analytics and deeper etymology.
