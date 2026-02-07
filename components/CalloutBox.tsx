"use client";

import CodeExplorer from "./CodeExplorer";
import type { CodeExample } from "@/lib/types";

interface CalloutBoxProps {
  variant: "personal" | "artemis";
  example: CodeExample;
}

const VARIANTS = {
  personal: {
    label: "In Your Code",
    borderColor: "border-accent-amber/40",
    bgColor: "bg-accent-amber/5",
    iconBg: "bg-accent-amber/20",
    labelColor: "text-accent-amber",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  artemis: {
    label: "At Artemis",
    borderColor: "border-accent-green/40",
    bgColor: "bg-accent-green/5",
    iconBg: "bg-accent-green/20",
    labelColor: "text-accent-green",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 3v18M3 9h18" />
      </svg>
    ),
  },
};

export default function CalloutBox({ variant, example }: CalloutBoxProps) {
  const v = VARIANTS[variant];

  return (
    <div className={`rounded-xl border ${v.borderColor} ${v.bgColor} p-5 my-6`}>
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <div
          className={`w-8 h-8 rounded-lg ${v.iconBg} flex items-center justify-center ${v.labelColor}`}
        >
          {v.icon}
        </div>
        <span className={`text-sm font-semibold ${v.labelColor}`}>
          {v.label}
        </span>
      </div>

      {/* Code */}
      <CodeExplorer example={example} variant={variant} />

      {/* Explanation */}
      {example.explanation && (
        <p className="mt-4 text-sm text-text-primary/80 leading-relaxed">
          {example.explanation}
        </p>
      )}
    </div>
  );
}
