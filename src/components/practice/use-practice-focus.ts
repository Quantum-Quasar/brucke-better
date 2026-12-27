import { useLayoutEffect, useRef } from "react";

/** Only move focus when an action replaces its own control. Opening a tab or
 * finishing a background fetch should leave focus with the learner. */
export function usePracticeFocus() {
  const target = useRef<HTMLHeadingElement>(null);
  const pending = useRef(false);
  useLayoutEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    target.current?.focus();
  });
  return { target, focusNext: () => { pending.current = true; } };
}
