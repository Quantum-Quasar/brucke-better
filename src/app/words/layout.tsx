import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Words — Brücke",
  description: "Browse German, Dutch, French or Spanish course vocabulary. Search by word or English meaning, hear pronunciations and save words to Review.",
};

export default function WordsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
