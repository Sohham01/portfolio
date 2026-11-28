import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reddit Community Intelligence (RCI): Case Study | Sohham Choudhary",
  description:
    "Architecture, zero-leakage multilingual NLP methodology, 4-architecture benchmarks, and zero-ML deployment behind Reddit Community Intelligence.",
};

export default function RciCaseStudyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
