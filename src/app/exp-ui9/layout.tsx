import type { Metadata } from "next";
import { E9Shell } from "@/components/exp9/E9Shell";
import "@/components/exp9/e9.css";
import { T9_THEME_SCRIPT } from "@/components/exp9/theme-script";

export const metadata: Metadata = {
  title: "Brücke — Learn German through the words you already know",
  robots: { index: false, follow: false },
};

export default function E9Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Sets light or dark before the first paint, so a dark page never flashes light */}
      <script dangerouslySetInnerHTML={{ __html: T9_THEME_SCRIPT }} />
      <link rel="preload" href="/exp-ui8/Newsreader-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/exp-ui8/Onest-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <E9Shell>{children}</E9Shell>
    </>
  );
}
