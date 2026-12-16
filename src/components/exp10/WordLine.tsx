"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * The word-line moment: the next lessons' word pairs ride a single track
 * sideways, each pair a station on the line. It runs only while on screen,
 * stops under the pointer and keyboard focus, and carries a pause button
 * because it moves for longer than five seconds. Reduced motion and no
 * script: a plain wrapped row.
 */
export function WordLine({ items, speed = 38 }: { items: React.ReactNode[]; speed?: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
  }, [items.length]);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!live || !root || !track) return;
    const fit = () => {
      const width = track.scrollWidth;
      root.style.setProperty("--x10-mq-w", `${width}px`);
      root.style.setProperty("--x10-mq-dur", `${(width / speed).toFixed(2)}s`);
    };
    fit();
    void document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(track);
    const io = new IntersectionObserver((entries) => root.classList.toggle("is-on", entries[entries.length - 1].isIntersecting));
    io.observe(root);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [live, speed, items.length]);

  const list = (clone: boolean) => (
    <ul ref={clone ? undefined : trackRef} className="x10-mq-track" aria-hidden={clone || undefined}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );

  return (
    <div ref={rootRef} className={`x10-mq${live ? " is-live" : ""}${paused ? " is-paused" : ""}`} data-moment="marquee-row">
      {live ? (
        <>
          <div className="x10-mq-rail">
            {list(false)}
            {list(true)}
          </div>
          <button
            type="button"
            className="x10-mq-pause"
            aria-label={paused ? "Play the word line" : "Pause the word line"}
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            <svg viewBox="0 0 14 14" aria-hidden="true">
              {paused ? <path d="M4 2l8 5-8 5z" fill="currentColor" /> : <path d="M3 2h3v10H3zM8 2h3v10H8z" fill="currentColor" />}
            </svg>
          </button>
        </>
      ) : (
        list(false)
      )}
    </div>
  );
}
