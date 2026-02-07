"use client";

import { getAllModules } from "@/lib/modules";
import ProgressTracker from "@/components/ProgressTracker";

export default function Home() {
  const modules = getAllModules();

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
          <span>80 Quiz Questions</span>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span>Real Code Examples</span>
        </div>
      </div>

      {/* Progress & Module Cards */}
      <div className="max-w-4xl mx-auto">
        <ProgressTracker modules={modules} />
      </div>
    </div>
  );
}
