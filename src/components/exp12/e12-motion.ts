"use client";

/**
 * exp-ui12: the design kit's motion layer, ported to React lifetimes.
 * The kit's motion.js, layout.js and moments loader run once on a static page; here each piece
 * binds when its component mounts and lets go when it unmounts. Every number is the kit's own.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

const ENTER_EASE = "cubic-bezier(.22, 1, .36, 1)";
const ENTER_MEDIA = "[data-enter-media], .hero__bg, .hero__media, .hero__stage, .hero__art, .hero__window, .hero-visual, .ly-collage";
const ENTER_TEXT = "h1 ~ *, :has(> h1) ~ *, :has(~ h1)";
const ENTER_LEAF = "p, dl, ul, ol, a, button, img, picture, video, figure, blockquote, h2, h3, .pill, .btn";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isPhoneWidth = () => window.matchMedia("(max-width: 639px)").matches;
/** A phone, as the kit's moments loader sees it: under 640px, or a touch screen sideways under 500px tall. */
export const isPhone = () =>
  window.matchMedia("(max-width: 639px)").matches ||
  window.matchMedia("(pointer: coarse) and (max-height: 499px) and (max-width: 959px)").matches;

/** The kit's motion.js shot() test, ported unchanged: a headless browser sees moving things at rest. */
const shot = () => /HeadlessChrome/.test(navigator.userAgent) && document.querySelector(".x12")?.getAttribute("data-motion") !== "live";

/* ---------------------------------------------------------------- the head line */

let enterTimer = 0;
let firstHeroThisLoad = true;

/** The kit's head line: html.m-enter from the first paint, its 700ms safety mark m-enter-done. */
function armEnter() {
  const html = document.documentElement;
  html.classList.add("m-enter");
  html.classList.remove("m-enter-done");
  window.clearTimeout(enterTimer);
  enterTimer = window.setTimeout(() => html.classList.add("m-enter-done"), 700);
}

/** Arms the entrance when the interface arrives by client-side navigation; the inline head line arms a first load. */
export function useEnterFlag() {
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("m-enter")) armEnter();
    return () => {
      window.clearTimeout(enterTimer);
      html.classList.remove("m-enter", "m-enter-done");
    };
  }, []);
}

/* ---------------------------------------------------------------- the hero's entrance */

function maskWords(h1: HTMLElement) {
  // an h1 another script reworks rises whole
  if (h1.matches("[data-ly-letters], [data-enter-whole]") || h1.querySelector(".ly-word, .ly-pic, .ly-mark, svg, img")) return null;
  const own = document.createDocumentFragment();
  own.append(...h1.childNodes);
  const copy = own.cloneNode(true) as HTMLElement;
  const words: HTMLElement[] = [];
  const walk = (node: Node) =>
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 1) return walk(n);
      if (n.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      (n.textContent ?? "").split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.append(part);
          return;
        }
        const w = document.createElement("span");
        const i = document.createElement("span");
        w.className = "m-w";
        i.className = "m-w__in";
        i.textContent = part;
        w.append(i);
        frag.append(w);
        words.push(w);
      });
      n.replaceWith(frag);
    });
  walk(copy);
  const label = h1.hasAttribute("aria-label");
  if (!label) h1.setAttribute("aria-label", (own.textContent ?? "").replace(/\s+/g, " ").trim());
  h1.append(copy);
  h1.querySelectorAll(".m-w").forEach((w) => w.setAttribute("aria-hidden", "true"));
  // words grouped into the lines the browser set them on
  const lines: HTMLElement[][] = [];
  let top: number | null = null;
  words.forEach((w) => {
    const t = w.getBoundingClientRect().top;
    if (top === null || Math.abs(t - top) > 3) {
      lines.push([]);
      top = t;
    }
    lines[lines.length - 1].push(w.firstChild as HTMLElement);
  });
  return {
    lines,
    restore() {
      h1.replaceChildren(own);
      if (!label) h1.removeAttribute("aria-label");
    },
  };
}

function enterSteps(hero: HTMLElement, h1: HTMLElement, media: Element[]) {
  // what follows (and precedes) the h1 in its column, as whole blocks in reading order; a picture
  // or collage is never opened: it stands as one block and settles by CSS
  const out: HTMLElement[] = [];
  const take = (el: Element) => {
    if (el === h1 || el.contains(h1) || out.includes(el as HTMLElement) || el.matches("img, picture, video, canvas, .frame__img")) return;
    if (media.includes(el) || media.some((m) => el.contains(m))) return;
    if (el.matches(".btn-row")) {
      [...el.children].forEach(take);
      return;
    }
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && (n.textContent ?? "").trim());
    if (own || !el.children.length || el.matches(ENTER_LEAF)) out.push(el as HTMLElement);
    else [...el.children].forEach(take);
  };
  hero.querySelectorAll(ENTER_TEXT).forEach(take);
  return out
    .filter((el) => !el.closest('[aria-hidden="true"]') && !out.some((o) => o !== el && o.contains(el)))
    .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
}

/** Once on load the hero arrives, then stands (motion.md, The hero's entrance). */
export function useHeroEnter(heroRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    // coming back to a hero after the safety mark: the entrance is armed again
    if (!firstHeroThisLoad && document.documentElement.classList.contains("m-enter-done")) armEnter();
    firstHeroThisLoad = false;
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const html = document.documentElement;
    if (!hero || hero.classList.contains("is-entered") || hero.classList.contains("is-entering")) return;
    const anims: Array<Animation | { finished: Promise<void>; cancel(): void }> = [];
    let masks: ReturnType<typeof maskWords> = null;
    let over = false;
    let safety = 0;
    const done = (still = false) => {
      if (still) hero.classList.add("is-still");
      hero.classList.add("is-entered");
    };
    const finish = () => {
      if (over) return;
      over = true;
      anims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          /* gone */
        }
      });
      masks?.restore();
      hero.classList.remove("is-entering");
      done();
    };
    // the head line did not run, reduced motion, a headless shot or the visitor is already below
    // the hero: it stands as written. The safety mark has passed: CSS fades the words in
    if (!html.classList.contains("m-enter") || prefersReducedMotion() || shot() || hero.getBoundingClientRect().bottom < 0) {
      done(true);
      return;
    }
    if (html.classList.contains("m-enter-done")) {
      safety = window.setTimeout(() => {
        over = true;
        done();
      }, 1150);
      return () => window.clearTimeout(safety);
    }
    const h1 = hero.querySelector("h1");
    if (!h1) {
      done(true);
      return;
    }
    const media = [...hero.querySelectorAll<HTMLElement>(ENTER_MEDIA)].filter((m, i, all) => !all.some((o) => o !== m && o.contains(m)));
    const steps = enterSteps(hero, h1, media);
    // the fonts first (a line set in the fallback face breaks elsewhere), 250ms at most
    Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 250))]).then(() => {
      if (over) return;
      if (html.classList.contains("m-enter-done") && !hero.classList.contains("is-entering")) {
        over = true;
        safety = window.setTimeout(() => {
          over = true;
          done();
        }, 1150);
        return;
      }
      masks = maskWords(h1);
      // .is-entering ends the CSS hold: the words are held by their animations from here
      hero.classList.add("is-entering");
      const lines = masks ? masks.lines : [[h1]];
      const lineStep = Math.min(80, 240 / Math.max(1, lines.length - 1));
      lines.forEach((ws, k) =>
        ws.forEach((w) =>
          anims.push(
            w.animate(
              masks
                ? [{ transform: "translateY(calc(100% + .2em))" }, { transform: "none" }]
                : [{ transform: "translateY(.35em)", opacity: 0 }, { transform: "none", opacity: 1 }],
              { duration: 700, delay: 80 + k * lineStep, easing: ENTER_EASE, fill: "both" },
            ),
          ),
        ),
      );
      const after = 80 + (lines.length - 1) * lineStep + 220;
      let k = 0;
      steps.forEach((el) => {
        const above = !!(el.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING);
        const t = { duration: 520, delay: above ? 40 : after + Math.min(k++, 6) * 60, easing: ENTER_EASE, fill: "both" as const };
        anims.push(el.animate([{ opacity: 0 }, { opacity: 1 }], t), el.animate([{ transform: "translateY(12px)" }, { transform: "none" }], { ...t, composite: "add" }));
      });
      anims.push({ finished: new Promise<void>((r) => setTimeout(r, 1150)), cancel() {} });
      Promise.all(anims.map((a) => a.finished)).then(finish, finish);
    });
    safety = window.setTimeout(finish, 2400); // whatever stalls, the hero stands after 2.4 s
    return () => {
      window.clearTimeout(safety);
      over = true;
      anims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          /* gone */
        }
      });
      masks?.restore();
      hero.classList.remove("is-entering");
    };
  }, [heroRef]);
}

/* ---------------------------------------------------------------- a loop of steps in a box */

/**
 * The kit's [data-ly-steps]: the box shows its finished picture first, holds it 1.8 s, then its
 * [data-step] children arrive 0.7 s apart and it holds again. The pointer entering the host
 * restarts it; a phone and reduced motion hold the finished picture. Returns the pause state.
 */
export function useStepLoop(boxRef: RefObject<HTMLElement | null>, hostRef?: RefObject<HTMLElement | null>) {
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const toggle = useCallback(() => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const host = hostRef?.current ?? box;
    const items = [...box.querySelectorAll<HTMLElement>("[data-step]")]
      .map((el, i) => ({ el, at: el.dataset.stepAt != null ? Number.parseFloat(el.dataset.stepAt) : i }))
      .sort((a, b) => a.at - b.at)
      .map((o) => o.el);
    if (!items.length) return;
    const every = Number.parseInt(box.dataset.lySteps ?? "", 10) || 700;
    const hold = Number.parseInt(box.dataset.lyHold ?? "", 10) || 1800;
    const set = (n: number) => items.forEach((s, k) => s.classList.toggle("is-off", k >= n));
    const done = () => set(items.length);
    done();
    if (prefersReducedMotion() || isPhoneWidth()) return;

    box.setAttribute("data-loop-live", "");
    let gen = 0;
    let on = true;
    let live = true;
    let began = 0;
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
    }, { rootMargin: "48px" });
    io.observe(host);
    // waits that long of on-screen, unpaused time
    const wait = (ms: number, g: number) =>
      new Promise<void>((resolve) => {
        let left = ms;
        let last = performance.now();
        const step = (now: number) => {
          if (!live || g !== gen) return resolve();
          if (on && !pausedRef.current) left -= now - last;
          last = now;
          if (left <= 0) return resolve();
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    const run = async (g: number) => {
      began = performance.now();
      for (;;) {
        await wait(hold, g);
        if (!live || g !== gen) return;
        set(0);
        for (let n = 1; n <= items.length; n++) {
          await wait(n === 1 ? 380 : every, g);
          if (!live || g !== gen) return;
          set(n);
        }
        await wait(1200, g);
        if (!live || g !== gen) return;
      }
    };
    const restart = () => {
      // not in its first 800 ms, so a quick in-and-out never stutters
      if (pausedRef.current || performance.now() - began < 800) return;
      gen += 1;
      void run(gen);
    };
    void run(gen);
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== "touch") restart();
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target as HTMLElement | null)?.closest(".loop-pause")) restart();
    };
    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("focusin", onFocus);
    return () => {
      live = false;
      gen += 1;
      io.disconnect();
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("focusin", onFocus);
      box.removeAttribute("data-loop-live");
      done();
    };
  }, [boxRef, hostRef]);

  return { paused, toggle };
}

/* ---------------------------------------------------------------- the tab indicator */

/** The kit's sliding pill: it travels by transform only and settles at the selected tab. */
export function useTabIndicator(listRef: RefObject<HTMLElement | null>, indRef: RefObject<HTMLElement | null>, active: number) {
  const activeRef = useRef(active);
  activeRef.current = active;
  const at = useRef<{ x: number; y: number; w: number; h: number } | null>(null);
  const instant = useRef(true);

  useEffect(() => {
    const list = listRef.current;
    const ind = indRef.current;
    if (!list || !ind) return;
    const sel = list.querySelectorAll<HTMLElement>('[role="tab"]')[activeRef.current];
    if (!sel) return;
    const to = { x: sel.offsetLeft, y: sel.offsetTop, w: sel.offsetWidth, h: sel.offsetHeight };
    const prev = at.current;
    const setVars = (b: { x: number; y: number; w: number; h: number }, sx = 1, sy = 1) => {
      ind.style.setProperty("--x", `${b.x}px`);
      ind.style.setProperty("--y", `${b.y}px`);
      ind.style.setProperty("--w", `${b.w}px`);
      ind.style.setProperty("--h", `${b.h}px`);
      ind.style.setProperty("--sx", String(sx));
      ind.style.setProperty("--sy", String(sy));
    };
    // drawn scaled to the old tab's size at the old place, then settles to scale 1 at the new one
    if (instant.current || prefersReducedMotion() || !prev || !to.w || !to.h) {
      ind.classList.add("is-jump");
      setVars(to);
      ind.getBoundingClientRect();
      ind.classList.remove("is-jump");
    } else {
      ind.classList.add("is-jump");
      setVars({ ...to, x: prev.x, y: prev.y }, prev.w / to.w, prev.h / to.h);
      ind.getBoundingClientRect();
      ind.classList.remove("is-jump");
      setVars(to);
    }
    at.current = to;
    instant.current = false;
  }, [listRef, indRef, active]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const again = () => {
      instant.current = true;
      at.current = null;
    };
    const ro = new ResizeObserver(again);
    ro.observe(list);
    document.fonts?.ready.then(again);
    return () => ro.disconnect();
  }, [listRef]);
}

/**
 * The kit's action bar: the phone bar comes up once the hero's main button has scrolled away,
 * and steps down while a link or button that does what it does (the same address or the same
 * words) is on the screen, so one screen never shows the action twice.
 */
export function useActionBar(barRef: RefObject<HTMLElement | null>, deps: unknown[]) {
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const set = (shown: boolean) => {
      const v = shown ? "shown" : "hidden";
      if (bar.dataset.bar === v) return;
      bar.dataset.bar = v;
      bar.inert = !shown;
    };
    if (!("IntersectionObserver" in window)) {
      set(true);
      return;
    }
    set(false);
    const words = (el: Element) => ((el as HTMLElement).textContent || el.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().toLowerCase();
    const own = [...bar.querySelectorAll<HTMLElement>("a[href], button")];
    const hrefs = new Set(own.filter((a) => a.tagName === "A").map((a) => (a as HTMLAnchorElement).href));
    const labels = new Set(own.map(words).filter(Boolean));
    const twins = [...document.querySelectorAll<HTMLElement>("a[href], button")].filter(
      (el) =>
        !bar.contains(el) &&
        ((el.tagName === "A" && hrefs.has((el as HTMLAnchorElement).href)) || labels.has(words(el))),
    );
    const hero = document.querySelector("main > :is(.hero, .section--hero)");
    const lead = hero ? hero.querySelector(".btn--primary") || hero.querySelector(".btn") || hero : null;
    let past = !lead; // no hero: only the twins on the screen decide
    const onScreen = new Set<Element>();
    const update = () => {
      const show = past && onScreen.size === 0;
      if (!show && bar.contains(document.activeElement)) return;
      set(show);
    };
    const observers: IntersectionObserver[] = [];
    if (lead) {
      const io = new IntersectionObserver((es) => {
        for (const e of es) past = !e.isIntersecting && e.boundingClientRect.top < 0;
        update();
      });
      io.observe(lead);
      observers.push(io);
    }
    // a twin under the bar's own strip is hidden by it, so it counts once it is above the strip
    if (twins.length) {
      const io = new IntersectionObserver(
        (es) => {
          for (const e of es) {
            if (e.isIntersecting) onScreen.add(e.target);
            else onScreen.delete(e.target);
          }
          update();
        },
        { rootMargin: "0px 0px -64px 0px" },
      );
      twins.forEach((t) => io.observe(t));
      observers.push(io);
    }
    const onOut = () => window.setTimeout(update);
    bar.addEventListener("focusout", onOut);
    update();
    return () => {
      observers.forEach((io) => io.disconnect());
      bar.removeEventListener("focusout", onOut);
    };
    // the twins are read again when the action's own address or words change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** The kit's moments loader once it has run from public/exp-ui12/moments (a module script, so the bundler never resolves it). */
declare global {
  interface Window {
    __x12Moments?: { mountAll: (root: Document) => Promise<unknown>; unmountAll: (root: Document) => void };
  }
}

export {};
