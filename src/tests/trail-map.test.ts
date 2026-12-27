import { describe, it, expect, beforeEach } from "vitest";
import { TOPICS, TRAIL_BRANCHES, TOTAL_TOPICS, flattenTrailNodes } from "../data/curriculum";
import { spineNodeIds } from "../data/curriculum-core";
import { getCurriculum } from "../data/curriculum-registry";
import { LESSONS } from "../data/lessons";
import {
  buildTrailEdgePairs,
  buildTrailLayout,
  getTrailState,
  FIRST_NODE_ID,
} from "../lib/trail-map";
import { useAppStore } from "../lib/store";

describe("Curriculum structure", () => {
  // Raised each time a new topic core is authored; shells beyond it stay hollow.
  const AUTHORED_SPINE_LIMIT = 30;

  it("has exactly 30 topics with core ids matching topic ids", () => {
    expect(TOPICS).toHaveLength(TOTAL_TOPICS);
    TOPICS.forEach((topic, i) => {
      expect(topic.id).toBe(i + 1);
      expect(topic.core.id).toBe(topic.id);
      expect(topic.blurb.length).toBeGreaterThan(0);
    });
  });

  it("keeps cluster sizes within the 1–8 lesson budget", () => {
    for (const topic of TOPICS) {
      expect(topic.sprigs.length).toBeLessThanOrEqual(7);
    }
  });

  it("has authored content up to the frontier and hollow shells beyond", () => {
    for (const topic of TOPICS) {
      const authored = LESSONS.find((l) => l.id === topic.core.id);
      if (topic.id <= AUTHORED_SPINE_LIMIT) {
        expect(authored, `topic ${topic.id} core must be authored`).toBeDefined();
        expect(topic.core.authored).toBe(true);
        expect(authored!.title).toBe(topic.core.title);
        // the map signpost shows the cluster title — it must match the authored lesson too
        expect(topic.title).toBe(authored!.title);
      } else {
        expect(authored, `topic ${topic.id} core must not exist yet`).toBeUndefined();
        expect(topic.core.authored).toBeFalsy();
      }
    }
  });

  it("gives every shell a unique id and a non-empty authoring plan", () => {
    const nodes = flattenTrailNodes();
    const ids = new Set(nodes.map((n) => n.id));
    expect(ids.size).toBe(nodes.length);
    for (const node of nodes) {
      expect(node.title.length).toBeGreaterThan(0);
      expect(node.plan.length).toBeGreaterThan(0);
    }
  });

});

describe("Trail graph", () => {
  const edges = buildTrailEdgePairs();
  const has = (a: number, b: number) => edges.some((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a));

  it("chains the spine through every core and required story", () => {
    const spine = spineNodeIds(TOPICS);
    for (let i = 0; i < spine.length - 1; i++) {
      expect(has(spine[i], spine[i + 1]), `spine edge ${spine[i]}→${spine[i + 1]}`).toBe(true);
    }
    // a story replaces the direct core→core edge it sits between
    expect(has(10, 11)).toBe(false);
    expect(has(10, 9001)).toBe(true);
    expect(has(9001, 11)).toBe(true);
  });

  it("hangs every sprig directly off its own topic core", () => {
    for (const topic of TOPICS) {
      for (const sprig of topic.sprigs) expect(has(topic.core.id, sprig.id)).toBe(true);
    }
  });

  it("chains branch lessons off their attach node", () => {
    for (const branch of TRAIL_BRANCHES) {
      // required branches chain from the attach topic's spine end (its last story,
      // else the core) so the Part 2 region opens only after the pre-capstone spine
      let prev = branch.attach;
      if (branch.required) {
        const topic = TOPICS.find(
          (t) =>
            t.core.id === branch.attach ||
            t.sprigs.some((s) => s.id === branch.attach) ||
            (t.stories ?? []).some((s) => s.id === branch.attach)
        )!;
        const stories = topic.stories ?? [];
        prev = stories.length > 0 ? stories[stories.length - 1].id : topic.core.id;
      }
      for (const lesson of branch.lessons) {
        expect(has(prev, lesson.id), `branch edge ${prev}→${lesson.id}`).toBe(true);
        prev = lesson.id;
      }
    }
  });
});

describe("Unlock & recommendation logic", () => {
  const available = (completed: number[]) => {
    const state = getTrailState(completed, {});
    return [...state.nodes.entries()].filter(([, v]) => v.status === "available").map(([id]) => id);
  };

  it("starts with only the first node available", () => {
    expect(available([])).toEqual([FIRST_NODE_ID]);
    expect(getTrailState([], {}).recommendedId).toBe(1);
  });

  it("unlocks all adjacent nodes at once (Baba OR-join)", () => {
    const next = available([1]).sort((a, b) => a - b);
    // topic 1 core done → topic 2 core + all topic 1 sprigs + branch 5070's first lesson unlock together
    expect(next).toEqual([2, 101, 102, 103, 5071]);
  });

  it("keeps sprigs skippable and the spine strict", () => {
    // skipping all sprigs: completing cores 1 and 2 must reach core 3
    expect(available([1, 2])).toContain(3);
    // branch lessons attached to topic 2 unlock with core 2
    expect(available([1, 2])).toContain(5011);
    // but branch lesson 2 needs branch lesson 1
    expect(available([1, 2])).not.toContain(5012);
  });

  it("recommends missed side lessons before later spine lessons", () => {
    expect(getTrailState([1], {}).recommendedId).toBe(101);
    expect(getTrailState([1, 2, 3], {}).recommendedId).toBe(101);
    expect(getTrailState([1, 101], {}).recommendedId).toBe(102);
  });

  it("stops resurfacing a gap after three explicit bypasses without completing it", () => {
    const completed = [1, 2, 3];
    const initial = getTrailState(completed);
    expect(initial.forwardId).toBe(301);
    const twice = Object.fromEntries(initial.missedIds.map((id) => [id, 2]));
    expect(getTrailState(completed, {}, undefined, undefined, [], { bypasses: twice }).recommendedId).toBe(101);
    const three = Object.fromEntries(initial.missedIds.map((id) => [id, 3]));
    const skipped = getTrailState(completed, {}, undefined, undefined, [], { bypasses: three });
    expect(skipped.recommendedId).toBe(301);
    expect(skipped.nodes.get(101)?.status).toBe("available");
    expect(skipped.nodes.get(101)?.star).toBeUndefined();
    expect(completed).toEqual([1, 2, 3]);
  });

  it.each(["de", "fr", "es", "nl"])("can recommend every authored lesson in %s without repeats or locked jumps", (language) => {
    const curriculum = getCurriculum(language);
    const data = { topics: curriculum.topics, branches: curriculum.trailBranches, gates: curriculum.trailGates, totalTopics: curriculum.totalTopics };
    const remaining = new Set([
      ...curriculum.topics.flatMap((topic) => [topic.core, ...topic.sprigs, ...(topic.stories ?? [])]),
      ...curriculum.trailBranches.flatMap((branch) => branch.lessons),
    ].filter((lesson) => lesson.authored).map((lesson) => lesson.id));
    const completed: number[] = [];
    const passed = curriculum.trailGates.map((gate) => gate.id);
    while (remaining.size) {
      const state = getTrailState(completed, {}, undefined, data, passed);
      const id = state.recommendedId;
      expect(id, `unreachable lessons: ${[...remaining].join(", ")}`).not.toBeNull();
      if (id === null) break;
      expect(state.nodes.get(id)?.status).toBe("available");
      expect(remaining.delete(id), `repeated lesson ${id}`).toBe(true);
      completed.push(id);
    }
    expect(remaining.size).toBe(0);
    expect(getTrailState(completed, {}, undefined, data, passed).recommendedId).toBeNull();
  });

  it("never recommends a locked node", () => {
    const state = getTrailState([], {});
    const rec = state.nodes.get(state.recommendedId!);
    expect(rec?.status).toBe("available");
  });
});

describe("Star gates", () => {
  const coreRange = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i);

  it("stays closed on cores alone and locks everything beyond it", () => {
    const state = getTrailState(coreRange(1, 7), {});
    const gate1 = state.gates.get(1)!;
    expect(gate1.open).toBe(false);
    expect(gate1.stars).toBe(7);
    const core8 = state.nodes.get(8)!;
    expect(core8.status).toBe("locked");
    expect(core8.gate?.title).toBe("The Shift Gate");
    expect(core8.gate?.requiredStars).toBe(14);
    // nodes before the gate are unaffected
    expect(state.nodes.get(7)!.status).toBe("completed");
    // and the spine edge across the gate is dark
    expect(state.litEdges.has("7-8")).toBe(false);
  });

  it("opens once the stretch spine is complete and the checkpoint is passed without forcing side-lesson stars", () => {
    // 7 cores + 7 side lessons without checkpoint pass still stays closed
    const completed = [...coreRange(1, 7), 101, 102, 103, 201, 202, 301, 302];
    const starsOnly = getTrailState(completed, {});
    expect(starsOnly.gates.get(1)).toMatchObject({ stars: 14, passed: false, open: false });
    expect(starsOnly.nodes.get(8)!.status).toBe("locked");
    // Completing the spine + passing the checkpoint opens the gate immediately
    const spineAndPass = getTrailState(coreRange(1, 7), {}, undefined, undefined, [1]);
    expect(spineAndPass.gates.get(1)).toMatchObject({ stars: 7, passed: true, open: true });
    expect(spineAndPass.nodes.get(8)!.status).toBe("available");
    expect(spineAndPass.nodes.get(8)!.gate).toBeUndefined();
    expect(spineAndPass.litEdges.has("7-8")).toBe(true);
  });

  it("counts stars only inside its own stretch", () => {
    // 14 stars, but every one of them earned beyond the Shift Gate's stretch (topics 8–19)
    const completed = [...coreRange(8, 10), 141, 142, 151, 152, 161, 162, 171, 172, 181, 182, 191];
    const state = getTrailState(completed, {});
    expect(state.gates.get(1)!.stars).toBe(0);
    expect(state.gates.get(1)!.open).toBe(false);
    // nodes 8–10 are already completed, so the closed gate cannot lock them retroactively
    expect(state.nodes.get(8)!.status).toBe("completed");
    // a required story counts in the stretch it follows
    const withStory = getTrailState([...coreRange(8, 10), 9001], {});
    expect(withStory.gates.get(2)!.stars).toBe(4);
  });

  it("places every gate between the stretch's last spine node and the next core", () => {
    const layout = buildTrailLayout(640);
    expect(layout.gates).toHaveLength(6);
    for (const gate of layout.gates) {
      const topic = TOPICS.find((t) => t.id === gate.afterTopic)!;
      const stories = topic.stories ?? [];
      const lowerId = stories.length > 0 ? stories[stories.length - 1].id : gate.afterTopic;
      const a = layout.nodes.find((n) => n.id === lowerId)!;
      const b = layout.nodes.find((n) => n.id === gate.afterTopic + 1)!;
      expect(a && b).toBeTruthy();
      if (gate.afterTopic === 10) expect(a.id).toBe(9001);
      if (gate.afterTopic === 20) expect(a.id).toBe(9002);
      // the pill sits between the two spine nodes vertically
      expect(gate.y).toBeGreaterThanOrEqual(Math.min(a.y, b.y) - 60);
      expect(gate.y).toBeLessThanOrEqual(Math.max(a.y, b.y) + 60);
    }
  });
});

describe("Purple star persistence", () => {
  beforeEach(() => {
    useAppStore.getState().resetProgress();
  });

  it("awards purple for perfect runs and never downgrades it", () => {
    const store = useAppStore.getState();
    store.completeLesson(1, { perfect: true });
    expect(useAppStore.getState().lessonStars[1]).toBe("purple");

    useAppStore.getState().completeLesson(1); // flawed replay
    expect(useAppStore.getState().lessonStars[1]).toBe("purple");

    useAppStore.getState().completeLesson(2); // ordinary completion
    expect(useAppStore.getState().lessonStars[2]).toBe("gold");
  });

  it("resets stars with progress", () => {
    useAppStore.getState().completeLesson(1, { perfect: true });
    useAppStore.getState().resetProgress();
    expect(useAppStore.getState().lessonStars).toEqual({});
  });
});

describe("Trail layout", () => {
  const widths = [375, 640, 900];

  it.each(widths)("fits every node inside the canvas at width %i", (width) => {
    const layout = buildTrailLayout(width);
    for (const node of layout.nodes) {
      expect(node.x).toBeGreaterThanOrEqual(9);
      expect(node.x + node.w).toBeLessThanOrEqual(width - 9);
      expect(node.y).toBeGreaterThanOrEqual(0);
      expect(node.y + node.h).toBeLessThanOrEqual(layout.height);
    }
  });

  it.each(widths)("never overlaps two nodes at width %i", (width) => {
    const layout = buildTrailLayout(width);
    const pad = 2;
    for (let i = 0; i < layout.nodes.length; i++) {
      for (let j = i + 1; j < layout.nodes.length; j++) {
        const a = layout.nodes[i];
        const b = layout.nodes[j];
        const separated =
          a.x + a.w + pad <= b.x ||
          b.x + b.w + pad <= a.x ||
          a.y + a.h + pad <= b.y ||
          b.y + b.h + pad <= a.y;
        expect(separated, `${a.id} (${a.kind}) overlaps ${b.id} (${b.kind}) at width ${width}`).toBe(true);
      }
    }
  });

  it("starts at the bottom and climbs upward", () => {
    const layout = buildTrailLayout(640);
    const first = layout.nodes.find((n) => n.id === 1)!;
    const last = layout.nodes.find((n) => n.id === 9005)!;
    expect(first.y).toBeGreaterThan(last.y);
  });

  it("contains every curriculum node exactly once", () => {
    const layout = buildTrailLayout(640);
    const nodes = flattenTrailNodes();
    expect(layout.nodes).toHaveLength(nodes.length);
    expect(new Set(layout.nodes.map((n) => n.id)).size).toBe(nodes.length);
  });
});

// --- Thinking Method upgrade (TM-1/TM-2): trail-wide content invariants ---

describe("Thinking Method trail invariants", () => {
  it("gives every core lesson from topic 2 on at least one transcribe production drill", () => {
    for (let topic = 2; topic <= TOTAL_TOPICS; topic++) {
      const core = LESSONS.find((l) => l.id === topic);
      expect(core, `core lesson ${topic} exists`).toBeDefined();
      const transcribes = core!.exercises.filter((e) => e.type === "transcribe");
      expect(transcribes.length, `core ${topic} has a transcribe`).toBeGreaterThanOrEqual(1);
    }
  });

  it("gives all seven word-order clusters at least one literal_gloss", () => {
    const WORD_ORDER_CLUSTERS = [2, 12, 13, 14, 15, 20, 27];
    for (const topicId of WORD_ORDER_CLUSTERS) {
      const topic = TOPICS.find((item) => item.id === topicId);
      expect(topic, `topic ${topicId} exists`).toBeDefined();
      const clusterLessons = [topic!.core.id, ...topic!.sprigs.map((sprig) => sprig.id)]
        .map((id) => LESSONS.find((lesson) => lesson.id === id))
        .filter((lesson): lesson is (typeof LESSONS)[number] => Boolean(lesson));
      const glosses = clusterLessons.flatMap((lesson) =>
        lesson.exercises
          .filter((exercise) => exercise.type === "literal_gloss")
          .map((exercise) => ({ lesson, exercise }))
      );
      expect(glosses.length, `topic ${topicId} cluster has a literal_gloss`).toBeGreaterThanOrEqual(1);
      for (const { lesson, exercise } of glosses) {
        const ctx = `topic ${topicId} lesson ${lesson.id} ${exercise.id}`;
        expect(exercise.german?.trim(), `${ctx} german`).toBeTruthy();
        expect(exercise.natural?.trim(), `${ctx} natural`).toBeTruthy();
        expect(exercise.options, `${ctx} options`).toBeDefined();
        expect(exercise.options!.length, `${ctx} option count`).toBeGreaterThanOrEqual(3);
        expect(exercise.options!.length, `${ctx} option count`).toBeLessThanOrEqual(4);
        expect(new Set(exercise.options).size, `${ctx} unique options`).toBe(exercise.options!.length);
        expect(exercise.options, `${ctx} includes target`).toContain(exercise.target_answer);
        expect(exercise.target_answer, `${ctx} literal differs from natural`).not.toBe(exercise.natural);
      }
    }
  });

  it("gives every core lesson from topic 2 on exactly one ungraded twist", () => {
    for (let topic = 2; topic <= TOTAL_TOPICS; topic++) {
      const core = LESSONS.find((l) => l.id === topic);
      expect(core, `core lesson ${topic} exists`).toBeDefined();
      expect(core!.twist, `core ${topic} has a twist`).toBeDefined();
    }
  });

  it("clamps placedAtTopic to 1..maxTopicId and keeps gate regionStars equal to real completions", () => {
    const clamped = getTrailState([], {}, undefined, undefined, [], { placedAtTopic: 9999 });
    expect(clamped.nodes.get(30)?.status).toBe("available");
    expect(clamped.gates.get(1)?.stars).toBe(0);

    // Mid-region placement (Topic 9 sits between Gate 1 after 7 and Gate 2 after 10):
    // Gate 2 stars must reflect real completions (0), not inflated placedPriorStars.
    const midRegion = getTrailState([], {}, undefined, undefined, [], { placedAtTopic: 9 });
    expect(midRegion.gates.get(2)?.stars).toBe(0);
    expect(midRegion.gates.get(2)?.open).toBe(false);
  });
});
