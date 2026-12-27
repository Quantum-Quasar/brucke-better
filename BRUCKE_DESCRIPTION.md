# Brücke — learn German through familiar words

**Start with something familiar. Build something you can use.**

*Wasser* looks like *water*. *Handschuh* breaks into “hand” and “shoe.” Connections like these can make a word easier to remember, but they are a starting point, not a promise that every German word follows one conversion rule. Brücke pairs short explanations with examples, practice and spaced repetition.

## What it is

Four surfaces, one learning engine:

- **The Trail** — 30 topic clusters and 179 lessons, including extra practice and reading stories. Lessons introduce a useful pattern, show examples, then let you practise. Star quotas and checkpoint tests gate later stretches; missed answers return for correction or guided re-learning.
- **The Sound Shift Atlas** — an optional visual reference for word families and sound correspondences, with highlighted letters and short practice drills. You do not need to study historical linguistics to take a lesson.
- **The Grammar Panorama** — an optional reference map of German structure, including articles, the verb bracket, adjective endings and tense patterns. No levels or gating.
- **The Review Hub** — FSRS-4.5 spaced repetition (21-day mastery) with **12 review deck types** for vocabulary and example sentences: due, weakest words, learned, starred (My words), listening review, shift family, domain, recent lessons, compounds & traps, sentence patterns, article & gender, and everything. A separate failed-sentence-process queue replays the exercise that went wrong, up to 15 per session, without changing stars or word mastery. Four word-review styles are available overall; Article & Gender uses multiple choice only.

Start with **Due today**, **Weak words**, or **Continue your lesson** (reachable from the 4-tab bottom navigation across 11 main static routes). Extra decks and filters are tucked under **Show all decks**. The article drill practises definite articles in sentence-context clozes and noun drills across German, Dutch, French, and Spanish. Gender is hidden before recall so the answer is not given away.

Review sessions offer 5, 10, 20 or all cards. Bury pauses a card for the day;
Suspend pauses it until you resume it. Repeatedly failed cards move to Relearn,
with a teaching-lesson link where one exists, instead of looping indefinitely.
Search in the top navigation finds words, meanings, patterns and teaching lessons.
Atlas families also have readable tables; reduced motion and keyboard focus work
without requiring the constellation animation.

Lessons mix supported word-building, sentence production, translation and listening. Historical notes are optional. Explanations should be short and grounded in the meaning and example: keep a useful memory aid, or teach the word plainly when the connection is shaky. There is no requirement to prove every historical derivation or add citations before teaching a word.

The same engine also runs French, Spanish and Dutch courses. The German compendium contains **1227 words**; the [canonical project guide](./docs/README.md) describes course coverage and implementation.

German cores from Topic 5 include mixed-pattern recognition. Each taught German word
has assessed retrieval in at least two distinct lessons; this is a practice floor,
not a guaranteed number of repetitions needed to learn it. Exact-form subtitle
frequency ranks help prioritize tied word reviews, with corpus limits shown in the drawer.
Appearance starts with 12 themes and six fonts; the full collections remain available.
Learners can choose daily minutes during onboarding to set a suggested review session size.
A short placement check recommends a topic without awarding progress; lesson
previews estimate time and show exercise counts plus possible retries.

## Links, storage and privacy

Lessons and atlas details open as overlays with short shareable query URLs such as `/?lesson=1&lang=de`. Changing a view replaces the current history entry rather than filling browser history. Canonical `/trail/<lang>/<id>` reference pages also pre-render introductions, patterns, word tables and outcomes, with lesson structured data and sitemap discovery; their practice links open the same interactive lesson.

The app uses **Next.js 16.4.6** (declared `^16.4.6`, locked in `bun.lock`) with static top-level tabs and browser-rendered lesson content. Progress is local-first, with JSON backup export/import. There are no accounts or telemetry; accounts, cross-device recovery and optional privacy-respecting tracking remain future ideas, not implemented features. Use `bun run test` for current automated test totals rather than a manually pinned marketing count.

Pronunciation uses system speech voices, with per-language voice and speed choices, a deliberate preview, and missing-voice installation guidance.
Optional microphone practice gives lenient feedback without gating completion.
Browser recognition may send audio to its provider; the app warns before starting
and stores no recordings or transcripts. It is not an app-operated speech service
or a substitute for a human pronunciation assessment.

**The pitch in one line:** *Learn useful German by connecting familiar words, trying the pattern, and practising what needs another look.*
