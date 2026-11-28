"use client";

import CountUp from "@/components/reactbits/CountUp";

/**
 * Renders verified numeric metrics with React Bits' CountUp when purely numeric
 * (with optional commas, decimals, or suffix like `%` / `+` / ` LLMs`),
 * falling back cleanly for compound ratios like `0 / 44`.
 */
export function MetricFigure({
  value,
  className = "tabular",
}: {
  value: string;
  className?: string;
}) {
  const match = value.trim().match(/^(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?(.*)$/);

  // Keep compound ratios such as "0 / 44" exact without mis-animating the numerator
  if (!match || value.includes("/")) {
    return <span className={className}>{value}</span>;
  }

  const intPart = match[1];
  const decPart = match[2] ?? "";
  const suffix = match[3] ?? "";
  const numeric = Number(`${intPart.replace(/,/g, "")}${decPart ? `.${decPart}` : ""}`);

  if (!Number.isFinite(numeric)) {
    return <span className={className}>{value}</span>;
  }

  return (
    <CountUp
      to={numeric}
      from={0}
      duration={1.35}
      easing="expo"
      decimals={decPart.length}
      separator={intPart.includes(",") ? "," : ""}
      suffix={suffix}
      trigger="view"
      className={className}
    />
  );
}
