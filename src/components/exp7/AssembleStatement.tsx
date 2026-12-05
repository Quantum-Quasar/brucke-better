"use client";

import React, { useEffect, useRef } from "react";
import { letters } from "./e7-kit";

/**
 * The assembling statement moment: each letter gets a deterministic scatter
 * and index, then settles into the line once the block is in view. The plain
 * sentence stays in the accessible name, and without script every letter is
 * simply in place.
 */
export function AssembleStatement({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reveal = () => root.setAttribute("data-in", "true");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveal();
      return;
    }
    const all = Array.from(root.querySelectorAll<HTMLElement>(".x7-letter"));
    all.forEach((letter, index) => {
      const seed = (index * 2654435761) >>> 0;
      letter.style.setProperty("--i", String(index));
      letter.style.setProperty("--dx", `${((seed % 41) - 20) * 1.6}px`);
      letter.style.setProperty("--dy", `${(((seed >>> 8) % 33) - 16) * 1.4}px`);
      letter.style.setProperty("--rot", `${((seed >>> 16) % 29) - 14}deg`);
    });
    if (!("IntersectionObserver" in window)) {
      reveal();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  let offset = 0;
  return (
    <p ref={ref} aria-label={lines.join(" ")}>
      {lines.map((line, index) => {
        const node = (
          <React.Fragment key={index}>
            {letters(line, offset)}
            {index < lines.length - 1 ? <br /> : null}
          </React.Fragment>
        );
        offset += line.length;
        return node;
      })}
    </p>
  );
}
