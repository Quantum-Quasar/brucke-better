import React from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/common/AppShell";
import { THEME_VARS_CACHE_KEY } from "@/lib/theme-runtime";
import { STORAGE_KEY, STORAGE_COOKIE_KEY } from "@/lib/storage-keys";
import { getSiteUrl } from "@/lib/site-url";

const SITE_TITLE = "Brücke — Learn German through the words you already know";
const SITE_DESCRIPTION =
  "Learn German by decoding the English words you already know — 30 topics, sound-law lessons, and spaced review. Also includes Dutch, French, and Spanish.";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    images: [
      {
        url: "/og-brucke.png",
        width: 1200,
        height: 630,
        alt: "Brücke — learn a language through the words you already know.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-brucke.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Required for env(safe-area-inset-*) to resolve on notched devices; the
  // bottom dock and every sheet add their own safe-area padding.
  viewportFit: "cover",
  // Let the Android virtual keyboard resize the layout instead of covering
  // fixed controls.
  interactiveWidget: "resizes-content",
  // Updated at runtime from the selected theme (see syncThemeColor).
  themeColor: "#1c1c1c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="darkreader-lock" />
        <meta name="color-scheme" content="dark light" />
        <link rel="preload" href="/webfonts/LexendDeca-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* Runs before first paint: restores theme/font/contrast from storage */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var raw = localStorage.getItem('${STORAGE_KEY}');
                  var themeId = null;
                  var fontId = null;
                  var increasedContrast = false;
                  if (raw) {
                    var p = JSON.parse(raw);
                    if (p && p.theme) themeId = p.theme;
                    if (p && p.font) fontId = p.font;
                    increasedContrast = Boolean(p && p.settings && p.settings.increasedContrast);
                  }
                  if (!themeId || !fontId) {
                    var m = document.cookie.match(/(?:^|;\\s*)${STORAGE_COOKIE_KEY}=([^;]*)/);
                    if (m) {
                      var cp = JSON.parse(decodeURIComponent(m[1]));
                      if (cp && cp.theme && !themeId) themeId = cp.theme;
                      if (cp && cp.font && !fontId) fontId = cp.font;
                    }
                  }
                  // Landing page vs returning trail: hide the first-visit hero
                  // before first paint so returning learners get no flash.
                  var returning = false;
                  var hasDone = function (slice) {
                    return Boolean(
                      slice &&
                        ((Array.isArray(slice.completedLessons) && slice.completedLessons.length > 0) ||
                          (slice.lessonProgress && Object.keys(slice.lessonProgress).length > 0))
                    );
                  };
                  if (hasDone(p)) returning = true;
                  if (p && p.progressByLanguage) {
                    for (var lang in p.progressByLanguage) {
                      if (hasDone(p.progressByLanguage[lang])) { returning = true; break; }
                    }
                  }
                  if (!returning && hasDone(cp)) returning = true;
                  document.documentElement.setAttribute('data-returning', returning ? 'true' : 'false');
                  var safePattern = /^[a-zA-Z0-9_-]{1,64}$/;
                  if (themeId && safePattern.test(themeId)) {
                    document.documentElement.setAttribute('data-theme', themeId);
                  }
                  if (themeId) {
                    var cached = null;
                    try { cached = JSON.parse(localStorage.getItem('${THEME_VARS_CACHE_KEY}') || 'null'); } catch (e) {}
                    if (cached && cached.vars) {
                      // only re-apply plausibly-safe CSS values (hex/rgb/hsl)
                      // — localStorage is writable by any script, so treat it as untrusted
                      var safeValue = /^(#[0-9a-fA-F]{3,8}|rgba?\\([0-9.,%\\s]+\\)|hsla?\\([0-9.,%\\s/deg]+\\))$/;
                      var cachedCount = 0;
                      for (var k in cached.vars) {
                        if (++cachedCount > 50) break;
                        if (/^--[a-zA-Z0-9_-]+$/.test(k) && typeof cached.vars[k] === 'string' && safeValue.test(cached.vars[k])) {
                          document.documentElement.style.setProperty(k, cached.vars[k]);
                        }
                      }
                      if (cached.scheme === 'dark' || cached.scheme === 'light') {
                        document.documentElement.classList.add(cached.scheme);
                        document.documentElement.classList.remove(cached.scheme === 'dark' ? 'light' : 'dark');
                        document.documentElement.style.colorScheme = cached.scheme;
                      }
                    }
                  }
                  if (fontId && safePattern.test(fontId)) {
                    document.documentElement.setAttribute('data-font', fontId);
                    document.documentElement.style.setProperty('--font-app', '"' + fontId + '", sans-serif');
                  }
                  if (increasedContrast) {
                    document.documentElement.setAttribute('data-contrast', 'increased');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-dvh bg-[var(--bg-color)] text-[var(--text-color)] flex flex-col antialiased selection:bg-[var(--main-color)]/30 selection:text-[var(--text-color)] font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
