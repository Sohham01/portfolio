import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SalesMindAI: Case Study | Sohham Choudhary",
  description:
    "Architecture, database design, analytics engine, and 4-provider LLM fallback system behind SalesMindAI.",
};

export default function SalesMindAILayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
