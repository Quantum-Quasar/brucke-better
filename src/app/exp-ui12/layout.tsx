import type { Metadata, Viewport } from "next";
import { E12Shell } from "@/components/exp12/E12Shell";
import "@/components/exp12/kit.css";
import "@/components/exp12/e12-pages.css";
import "@/components/exp12/e12.css";

export const metadata: Metadata = {
  title: "Brücke: a free offline German course for English speakers",
  description: "Start with the English words you already know and build them into German sentences. 1,227 words in 179 lessons, with review that brings each word back before you forget it.",
  robots: { index: false, follow: false },
  other: { "page-type": "software", "site-kind": "software" },
  openGraph: {
    title: "Brücke: a free offline German course for English speakers",
    description: "German lessons that start from the English words you already know. Free, offline, no account.",
    type: "website",
    images: [{ url: "/og-brucke.png" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ecebe7",
};

/** The kit's head line: the page's scope and its deal on <html> before the first paint, and the
 * hero's words waiting for the motion layer instead of flashing. The shell sets the same on a
 * client navigation and takes it off again on the way out. */
const HEAD_LINE = "var h=document.documentElement;h.classList.add('x12','m-enter');h.dataset.type='software';h.dataset.radius='soft';h.dataset.buttons='tonal';h.dataset.ground='sky';h.dataset.motion='';setTimeout(function(){h.classList.add('m-enter-done')},700)";

export default function E12Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href="/exp-ui12/Urbanist-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/exp-ui12/DMMono-400-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <script dangerouslySetInnerHTML={{ __html: HEAD_LINE }} />
      {/* the kit's moments loader: preloaded here, imported by the statement after hydration so it
          never mutates the server-rendered tree before React hydrates */}
      <link rel="modulepreload" href="/exp-ui12/moments/moments.js" />
      <E12Shell>{children}</E12Shell>
    </>
  );
}
