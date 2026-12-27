import { expect, test } from "@playwright/test";
import { activateWithKeyboard, readLearningProgress, seedReturningLearner } from "./product-quality-helpers";
import { MISTAKE_NOTEBOOK_STORAGE_KEY } from "../../src/lib/mistake-notebook";
import type { CompendiumData, SRSCard } from "../../src/lib/types";

const due = { interval: 1, repetitions: 0, ease_factor: 2.5, due_date: "2000-01-01", lapses: 0, last_reviewed: null };

test("review announces the accepted answer, focuses the next article and respects modified keys and Exit", async ({ page }) => {
  await seedReturningLearner(page, {
    preferredReviewMode: "typing",
    srsCards: {
      sentence_2: { ...due, word_id: "sentence_2" },
      article_decke: { ...due, due_date: "2000-01-02", word_id: "article_decke" },
      removed: { ...due, word_id: "removed" },
    },
    sentenceCards: {
      "1:l1_e5": { ...due, id: "1:l1_e5", lessonId: 1, exerciseId: "l1_e5" },
    },
  });
  await page.goto("/review");
  await expect(page.getByRole("status").filter({ hasText: "3 due today" })).toHaveText("3 due today · 2 vocabulary cards · 1 sentence replay");
  await page.getByRole("button", { name: "start due review", exact: true }).click();
  const input = page.getByRole("textbox", { name: "Type the German answer" });
  await expect(input).toBeFocused();
  await input.fill("Morgen kann ich kommen.");
  await input.press("Control+Enter");
  await expect(input).toBeFocused();
  await input.press("Enter");
  const answer = page.getByRole("group", { name: "Review answer" });
  await expect(answer).toBeFocused();
  await expect(page.getByRole("status").filter({ hasText: "Correct." })).toContainText("Answer: Morgen kann ich kommen");
  await expect(answer.getByText("Morgen kann ich kommen.", { exact: true })).toBeVisible();
  for (const modifier of ["Control", "Meta", "Alt"]) {
    await page.keyboard.press(`${modifier}+3`);
    await expect(answer).toBeFocused();
  }
  await page.keyboard.press("3");
  await expect(page.getByText("card 2 / 2", { exact: true })).toHaveAttribute("aria-live", "polite");
  await expect(page.getByRole("heading", { name: /missing article/i })).toBeFocused();
  await expect(page.getByText(/- Decke/)).toHaveCount(0);
  await page.keyboard.press("Control+1");
  await expect(answer).toBeHidden();
  await page.keyboard.press("1");
  await expect(answer).toBeFocused();
  await expect(answer.getByRole("button", { name: "View etymology and details for Decke" })).toBeVisible();
  await activateWithKeyboard(page, page.getByRole("button", { name: /exit.*esc/i }));
  await expect(page.getByRole("heading", { name: "review", exact: true })).toBeFocused();
});

test("a notebook-only word can be graded from Weak words without seeding the due queue", async ({ page }) => {
  await seedReturningLearner(page);
  await page.addInitScript((key) => {
    localStorage.setItem(key, JSON.stringify([{
      id: "open", languageId: "de", errorType: "spelling", prompt: "learn",
      expected: "lernen", attempt: "lerne", count: 1, lastSeenAt: "2026-09-01T12:00:00Z",
    }]));
  }, MISTAKE_NOTEBOOK_STORAGE_KEY);
  await page.goto("/review");
  await expect(page.getByRole("button", { name: "no due reviews" })).toBeDisabled();
  await page.getByRole("button", { name: "practise weak words" }).click();
  await expect(page.getByRole("heading", { name: "lernen", exact: true })).toBeFocused();
  expect((await readLearningProgress(page)).srsCards?.lernen).toBeUndefined();
  await page.keyboard.press("Space");
  await page.keyboard.press("3");
  await expect(page.getByRole("heading", { name: /session logged/i })).toBeFocused();
  expect((await readLearningProgress(page)).srsCards.lernen.repetitions).toBe(1);
});

test("bounded article review keeps suspended and buried nouns identifiable after reload", async ({ page, request }) => {
  await seedReturningLearner(page, { preferredReviewMode: "mcq" });
  await page.goto("/review");
  const size = page.getByRole("group", { name: "Review session length" });
  await expect(size.getByRole("button", { name: "10", exact: true })).toHaveAttribute("aria-pressed", "true");
  await size.getByRole("button", { name: "5", exact: true }).click();
  await page.getByText("Show all decks", { exact: true }).click();
  await page.getByRole("button", { name: "start article mcq", exact: true }).click();
  await expect(page.getByText("card 1 / 5", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Suspend", exact: true }).click();
  await expect(page.getByText("card 1 / 4", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Bury today", exact: true }).click();
  await expect(page.getByText("card 1 / 3", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /exit.*esc/i }).click();

  const state = await readLearningProgress(page);
  const paused = (Object.values(state.srsCards) as SRSCard[]).filter((card) => card.suspended || card.buriedUntil);
  expect(paused).toHaveLength(2);
  expect(paused.every((card) => card.word_id.startsWith("article_"))).toBe(true);
  const data = await (await request.get("/data/de/compendium.json")).json() as CompendiumData;
  await page.reload();
  await page.getByText("Suspended & buried cards (2)", { exact: true }).click();
  const management = page.getByRole("region", { name: "Manage review cards" });
  for (const card of paused) {
    const noun = data.words[card.word_id.slice("article_".length)];
    const row = management.getByRole("listitem").filter({ hasText: `${noun.gender} ${noun.target_word} · article` });
    await expect(row).toBeVisible();
    await row.getByRole("button", { name: card.suspended ? "Unsuspend" : "Unbury now", exact: true }).click();
  }
  await expect(page.getByText("Suspended & buried cards (0)", { exact: true })).toBeVisible();
  expect((await readLearningProgress(page)).wordMastery).toEqual(state.wordMastery);
});
