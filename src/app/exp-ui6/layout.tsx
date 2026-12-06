import type { Metadata } from "next";
import "@/components/exp6/u6.css";
import { E6Shell } from "@/components/exp6/E6Shell";

export const metadata: Metadata = {
  title: "Brücke — Learn German through the words you already know",
  robots: { index: false, follow: false },
};

export default function Exp6Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href="/webfonts/LexendDeca-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <E6Shell>{children}</E6Shell>
    </>
  );
}
