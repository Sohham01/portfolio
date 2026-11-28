"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyActionProps {
  value: string;
  label: string;
  copiedLabel?: string;
  className?: string;
}

export function CopyAction({
  value,
  label,
  copiedLabel = "Copied",
  className = "btn btn--glass",
}: CopyActionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleCopy}
      aria-live="polite"
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
