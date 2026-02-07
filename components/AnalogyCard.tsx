"use client";

import type { Analogy } from "@/lib/types";

interface AnalogyCardProps {
  analogy: Analogy;
}

export default function AnalogyCard({ analogy }: AnalogyCardProps) {
  return (
    <div className="rounded-xl border border-border bg-bg-surface/50 overflow-hidden my-6">
      {/* Header */}
      <div className="px-5 py-3 bg-bg-elevated/50 border-b border-border">
        <span className="text-xs font-semibold text-accent-amber uppercase tracking-wider">
          Finance ↔ Tech Analogy
        </span>
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
        {/* Finance side */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">📊</span>
            <span className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
              Finance
            </span>
          </div>
          <p className="text-base font-semibold text-text-primary">
            {analogy.financeConcept}
          </p>
        </div>

        {/* Tech side */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">💻</span>
            <span className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
              Tech
            </span>
          </div>
          <p className="text-base font-semibold text-text-primary">
            {analogy.techConcept}
          </p>
        </div>
      </div>

      {/* Bridge explanation */}
      <div className="px-5 py-4 bg-bg-elevated/30 border-t border-border">
        <p className="text-sm text-text-primary/80 leading-relaxed">
          {analogy.explanation}
        </p>
      </div>
    </div>
  );
}
