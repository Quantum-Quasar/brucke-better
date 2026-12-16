import type { Metadata } from "next";
import { E10Shell } from "@/components/exp10/E10Shell";
import "@/components/exp10/e10.css";

export const metadata: Metadata = {
  title: "Brücke — Learn German through English",
  robots: { index: false, follow: false },
};

export default function E10Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href="/exp-ui10/SchibstedGrotesk-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/exp-ui10/IBMPlexMono-400-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <E10Shell>{children}</E10Shell>
    </>
  );
}
