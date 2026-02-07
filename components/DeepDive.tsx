"use client";

import { useState } from "react";
import Blackboard from "./Blackboard";

interface DeepDiveProps {
  content: string;
}

export default function DeepDive({ content }: DeepDiveProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-border bg-bg-surface/30 my-6 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-bg-elevated/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-accent-blue text-lg">🔬</span>
          <span className="text-sm font-semibold text-accent-blue">
            Want to go deeper?
          </span>
        </div>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`text-text-muted transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-5 border-t border-border pt-4">
          <Blackboard content={content} />
        </div>
      )}
    </div>
  );
}
