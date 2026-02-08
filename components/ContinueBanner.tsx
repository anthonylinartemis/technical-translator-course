"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getLastAccessed } from "@/lib/progress";
import { getModule } from "@/lib/modules";
import type { CourseState } from "@/lib/types";

export default function ContinueBanner() {
  const router = useRouter();
  const [state, setState] = useState<CourseState | null>(null);
  const [moduleTitle, setModuleTitle] = useState("");
  const [sectionTitle, setSectionTitle] = useState("");

  useEffect(() => {
    const last = getLastAccessed();
    if (last?.lastModuleId) {
      setState(last);
      const mod = getModule(last.lastModuleId);
      if (mod) {
        setModuleTitle(mod.title);
        const sectionIdx = last.lastSectionIndex ?? 0;
        if (mod.sections[sectionIdx]) {
          setSectionTitle(mod.sections[sectionIdx].title);
        }
      }
    }
  }, []);

  if (!state?.lastModuleId) return null;

  const handleResume = () => {
    const sectionParam = state.lastSectionIndex != null ? `?section=${state.lastSectionIndex}` : "";
    router.push(`/module/${state.lastModuleId}${sectionParam}`);
  };

  return (
    <div className="rounded-xl border border-accent-amber/30 bg-accent-amber/5 border-l-4 border-l-accent-amber p-5 mb-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm font-semibold text-text-primary mb-1">
            Continue where you left off
          </p>
          <p className="text-xs text-text-secondary">
            Module {state.lastModuleId}: {moduleTitle}
            {sectionTitle && (
              <span className="text-text-muted"> — {sectionTitle}</span>
            )}
          </p>
        </div>
        <button
          onClick={handleResume}
          className="px-5 py-2 rounded-lg bg-accent-amber text-bg-primary text-sm font-medium hover:bg-accent-amber/90 flex items-center gap-2 flex-shrink-0"
        >
          Resume
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 12l4-4-4-4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
