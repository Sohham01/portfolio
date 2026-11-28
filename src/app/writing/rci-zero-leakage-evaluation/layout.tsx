import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Catching Data Leakage in Multilingual Reddit NLP | Sohham Choudhary",
  description:
    "How zero test-thread DAPT overlap (0/44), post_id-grouped 5-fold CV, strict OOF governance, and Platt calibration lifted 5-task Macro F1 to 64.62% in Reddit Community Intelligence (RCI).",
  openGraph: {
    title: "Catching Data Leakage in Multilingual Reddit NLP (RCI)",
    description:
      "Zero test-thread DAPT overlap, strict OOF governance, per-task MuRIL-DAPT vs. XLM-RoBERTa specialization, and zero-ML serverless serving.",
    type: "article",
    images: ["/screens/rci-models.png"],
  },
};

export default function RciArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
