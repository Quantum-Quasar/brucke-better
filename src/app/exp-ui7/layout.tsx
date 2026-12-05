import type { Metadata } from "next";
import { E7Shell } from "@/components/exp7/E7Shell";
import "@/components/exp7/e7.css";

export const metadata: Metadata = {
  title: "Brücke — Learn German through the words you already know",
  robots: { index: false, follow: false },
};

export default function E7Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href="/exp-ui7/Geist-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <E7Shell>{children}</E7Shell>
    </>
  );
}
