"use client";

import { useSyncExternalStore } from "react";
import { T9_SYSTEM_DARK as SYSTEM_DARK, T9_THEME_ATTR as ATTR, T9_THEME_KEY } from "./theme-script";

/**
 * exp-ui9's light / dark switch. The choice lives on <html data-t9-theme>, so
 * the inline script in the layout can set it before the first paint; every
 * dark rule in e9.css is scoped to that attribute and to .t9, so no other
 * interface is affected. With no stored choice the system setting decides.
 */
export type T9Theme = "light" | "dark";

function storedTheme(): T9Theme | null {
  try {
    const value = localStorage.getItem(T9_THEME_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): T9Theme {
  return typeof matchMedia === "function" && matchMedia(SYSTEM_DARK).matches ? "dark" : "light";
}

function readTheme(): T9Theme {
  return document.documentElement.getAttribute(ATTR) === "dark" ? "dark" : "light";
}

/**
 * Applies the stored or system theme, and follows the system while the
 * learner has not chosen. Client-side navigation into /exp-ui9 skips the
 * inline script, so the shell calls this on mount. Returns a cleanup.
 */
export function syncT9Theme(): () => void {
  document.documentElement.setAttribute(ATTR, storedTheme() ?? systemTheme());
  if (typeof matchMedia !== "function") return () => {};
  const query = matchMedia(SYSTEM_DARK);
  const onChange = () => {
    if (!storedTheme()) document.documentElement.setAttribute(ATTR, systemTheme());
  };
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function setT9Theme(theme: T9Theme) {
  try {
    localStorage.setItem(T9_THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the switch still works for this page view.
  }
  document.documentElement.setAttribute(ATTR, theme);
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: [ATTR] });
  return () => observer.disconnect();
}

/** The theme currently on the page; "light" during server rendering. */
export function useT9Theme(): T9Theme {
  return useSyncExternalStore(subscribe, readTheme, () => "light");
}
