"use client";

import React, { useEffect, useRef } from "react";

/**
 * The line-carries-colour moment: the section sits on a new ground edge to
 * edge, an inset panel inside it keeps the old ground, and a one-pixel accent
 * line climbs through the panel from its foot to its top. Below the line the
 * section's own ground shows; above it the old ground. Each block stays hidden
 * until the line has passed above all of it, then fades in whole.
 * Under reduced motion the panel is simply cleared; without script it reads.
 */
export function ClearedSection({
  heading,
  body,
  action,
  className,
}: {
  heading: React.ReactNode;
  body: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    const panel = panelRef.current;
    const ink = inkRef.current;
    const line = lineRef.current;
    if (!root || !panel || !ink || !line) return;
    const items = Array.from(panel.querySelectorAll<HTMLElement>("[data-clears]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ink.style.opacity = "0";
      line.style.opacity = "0";
      items.forEach((item) => item.setAttribute("data-cleared", "true"));
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0: the section's foot at the screen's foot; 1: its top above the middle
      const raw = (vh - box.top) / (vh * 0.5 + box.height);
      const p = Math.min(1, Math.max(0, raw));
      ink.style.clipPath = `inset(${p * 100}% 0 0 0)`;
      line.style.bottom = `calc(${p * 100}% - 1px)`;
      line.style.opacity = p >= 1 || p <= 0 ? "0" : "1";
      const panelBox = panel.getBoundingClientRect();
      for (const item of items) {
        const r = item.getBoundingClientRect();
        const topFrac = (r.top - panelBox.top) / Math.max(1, panelBox.height);
        item.setAttribute("data-cleared", String(p >= 1 - topFrac));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className={["x7-cleared", className].filter(Boolean).join(" ")} aria-labelledby="x7-cleared-h">
      <div className="x7-wrap" style={{ paddingBlock: "clamp(56px, 7vw, 104px)" }}>
        <div ref={panelRef} className="x7-cleared-panel">
          <h2 id="x7-cleared-h" data-clears className="x7-cleared-h">
            {heading}
          </h2>
          <p data-clears className="x7-cleared-p">
            {body}
          </p>
          {action && (
            <div data-clears className="x7-cleared-action">
              {action}
            </div>
          )}
          <span ref={inkRef} aria-hidden="true" className="x7-cleared-ink" />
          <span ref={lineRef} aria-hidden="true" className="x7-cleared-line" />
        </div>
      </div>
    </section>
  );
}
