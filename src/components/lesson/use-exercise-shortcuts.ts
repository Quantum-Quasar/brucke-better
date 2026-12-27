"use client";

import { useEffect, useEffectEvent } from "react";
import { hasBlockingKeyboardDialog } from "@/components/common/ModalDialog";

/** Read the current attempt without reattaching a window listener on every keystroke. */
export function useExerciseShortcuts(onKey: (event: KeyboardEvent) => void) {
  const handleKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented || event.isComposing || event.repeat || event.ctrlKey || event.metaKey || event.altKey || hasBlockingKeyboardDialog()) return;
    const active = document.activeElement;
    if (active instanceof HTMLElement) {
      if (active.isContentEditable || active.matches("input, textarea, select")) return;
      if (event.key === "Enter" && active.matches("button, a, summary, [role=button], [role=link]")) return;
    }
    onKey(event);
  });

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);
}
