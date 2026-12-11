"use client";

import React, { useEffect, useId, useRef } from "react";

/**
 * The liquid-type moment: a large headline that ripples like type seen through
 * water wherever the pointer crosses it, and settles back to crisp type within
 * about a second. One SVG displacement filter, put on the headline only while
 * the ripple has energy and taken off again at rest, so it paints and never
 * reflows. Touch screens, reduced motion and no script: plain type.
 */
export function LiquidType({
  as: Tag = "h1",
  id,
  className,
  strength = 1,
  children,
}: {
  as?: "h1" | "h2" | "p";
  id?: string;
  className?: string;
  strength?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const filterId = `t8-lt-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    const type = ref.current;
    const svg = svgRef.current;
    if (!type || !svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const turb = svg.querySelector("feTurbulence");
    const disp = svg.querySelector("feDisplacementMap");
    if (!turb || !disp) return;

    const push = Math.min(1.6, Math.max(0.3, strength));
    let energy = 0;
    let raf = 0;
    let on = false;
    let lastX = 0;
    let lastY = 0;
    let hasLast = false;
    let clock = 0;
    let px = 0.5;

    const apply = () => {
      const scale = Math.min(44, energy) * push;
      if (scale < 0.6) {
        if (on) {
          type.style.filter = "";
          on = false;
        }
        return false;
      }
      disp.setAttribute("scale", scale.toFixed(1));
      // The noise drifts with the pointer and the clock so the ripple flows rather than sits.
      const fx = 0.006 + (px - 0.5) * 0.002;
      const fy = 0.013 + Math.sin(clock / 700) * 0.003;
      turb.setAttribute("baseFrequency", `${fx.toFixed(4)} ${fy.toFixed(4)}`);
      if (!on) {
        type.style.filter = `url(#${filterId})`;
        on = true;
      }
      return true;
    };
    const tick = (now: number) => {
      raf = 0;
      clock = now;
      energy *= 0.93;
      if (apply()) raf = requestAnimationFrame(tick);
      else energy = 0;
    };
    const move = (event: PointerEvent) => {
      const rect = type.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x > -rect.width * 0.04 && x < rect.width * 1.04 && y > -rect.height * 0.2 && y < rect.height * 1.2;
      if (!inside) {
        hasLast = false;
        return;
      }
      px = Math.min(1, Math.max(0, x / rect.width));
      if (hasLast) {
        const speed = Math.hypot(event.clientX - lastX, event.clientY - lastY);
        energy = Math.min(44, energy + Math.min(9, speed * 0.3) * 0.8);
      }
      lastX = event.clientX;
      lastY = event.clientY;
      hasLast = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      hasLast = false;
    };
    type.addEventListener("pointermove", move, { passive: true });
    type.addEventListener("pointerleave", leave);
    return () => {
      type.removeEventListener("pointermove", move);
      type.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
      type.style.filter = "";
    };
  }, [filterId, strength]);

  return (
    <>
      <svg ref={svgRef} width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", pointerEvents: "none" }}>
        <filter id={filterId} x="-5%" y="-20%" width="110%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.013" numOctaves={1} seed={7} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={0} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <Tag ref={ref} id={id} className={`t8-liquid${className ? ` ${className}` : ""}`} data-moment="liquid-type">
        {children}
      </Tag>
    </>
  );
}
