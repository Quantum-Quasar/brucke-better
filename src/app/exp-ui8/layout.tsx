import type { Metadata } from "next";
import { E8Shell } from "@/components/exp8/E8Shell";
import "@/components/exp8/e8.css";

export const metadata: Metadata = {
  title: "Brücke — Learn German through the words you already know",
  robots: { index: false, follow: false },
};

export default function E8Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href="/exp-ui8/Newsreader-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/exp-ui8/Onest-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <E8Shell>{children}</E8Shell>
    </>
  );
}
