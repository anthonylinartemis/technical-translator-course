"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllModules } from "@/lib/modules";
import { isCourseComplete } from "@/lib/progress";
import ProgressTracker from "@/components/ProgressTracker";
import ContinueBanner from "@/components/ContinueBanner";

export default function Home() {
  const modules = getAllModules();
  const router = useRouter();
  const [courseComplete, setCourseComplete] = useState(false);

  useEffect(() => {
    setCourseComplete(isCourseComplete(modules.length));
  }, [modules.length]);

  return (
    <div className="relative z-10 min-h-screen p-6 md:p-10">
      {/* Hero */}
      <div className="max-w-4xl mx-auto mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4 font-[family-name:var(--font-serif)]">
          The Technical Translator
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl leading-relaxed">
          A personalized CS course built from{" "}
          <span className="text-accent-amber font-medium">your own code</span>{" "}
          and{" "}
          <span className="text-accent-green font-medium">
            your company&apos;s codebase
          </span>
          . Learn what you&apos;ve actually been building — and the computer science
          theory behind it.
        </p>
        <div className="flex items-center gap-6 mt-6 text-sm text-text-muted">
          <span>8 Modules</span>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span>61 Sections</span>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span>80+ Quiz Questions</span>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span>Real Code Examples</span>
        </div>
      </div>

      {/* Continue banner + completion indicator */}
      <div className="max-w-4xl mx-auto">
        {courseComplete ? (
          <div
            onClick={() => router.push("/complete")}
            className="rounded-xl border border-accent-green/30 bg-accent-green/5 border-l-4 border-l-accent-green p-5 mb-8 cursor-pointer hover:bg-accent-green/10 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-accent-green mb-1">
                  Course Complete!
                </p>
                <p className="text-xs text-text-secondary">
                  You&apos;ve finished all 8 modules. View your completion summary.
                </p>
              </div>
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-green">
                <path d="M6 12l4-4-4-4" />
              </svg>
            </div>
          </div>
        ) : (
          <ContinueBanner />
        )}
      </div>

      {/* Progress & Module Cards */}
      <div className="max-w-4xl mx-auto">
        <ProgressTracker modules={modules} />
      </div>
    </div>
  );
}
