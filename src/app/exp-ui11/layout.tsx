import type { Metadata } from "next";
import { E11Shell } from "@/components/exp11/E11Shell";
import "@/components/exp11/e11.css";

export const metadata: Metadata = {
  title: "Brücke — Learn German through English",
  robots: { index: false, follow: false },
};

export default function E11Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href="/exp-ui11/Newsreader-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/exp-ui11/Geist-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <E11Shell>{children}</E11Shell>
    </>
  );
}
