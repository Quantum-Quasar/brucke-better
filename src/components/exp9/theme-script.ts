/**
 * Server-safe half of exp-ui9's theme switch (no React): the storage key,
 * the attribute and the inline script the layout runs before first paint.
 */
export const T9_THEME_KEY = "brucke:exp9-theme";
export const T9_THEME_ATTR = "data-t9-theme";
export const T9_SYSTEM_DARK = "(prefers-color-scheme: dark)";

/** Runs before first paint (the CSP allows inline scripts). Keep it tiny. */
export const T9_THEME_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(T9_THEME_KEY)});if(t!=="light"&&t!=="dark")t=matchMedia(${JSON.stringify(T9_SYSTEM_DARK)}).matches?"dark":"light";document.documentElement.setAttribute(${JSON.stringify(T9_THEME_ATTR)},t)}catch(e){}})();`;
