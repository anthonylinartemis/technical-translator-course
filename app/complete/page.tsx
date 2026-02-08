"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllModules } from "@/lib/modules";
import { getModuleProgress, isCourseComplete } from "@/lib/progress";
import type { Module, ModuleProgress } from "@/lib/types";

export default function CourseCompletePage() {
  const router = useRouter();
  const [modules, setModules] = useState<Module[]>([]);
  const [progress, setProgress] = useState<Record<number, ModuleProgress>>({});
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const mods = getAllModules();
    setModules(mods);

    const p: Record<number, ModuleProgress> = {};
    mods.forEach((m) => {
      p[m.id] = getModuleProgress(m.id);
    });
    setProgress(p);
    setIsComplete(isCourseComplete(mods.length));
  }, []);

  const totalSections = modules.reduce((sum, m) => sum + m.sections.length, 0);
  const completedSections = Object.values(progress).reduce(
    (sum, p) => sum + p.sectionsCompleted.length,
    0
  );
  const quizScores = Object.values(progress)
    .filter((p) => p.quizCompleted)
    .map((p) => p.quizScore ?? 0);
  const avgScore =
    quizScores.length > 0
      ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
      : 0;

  if (!isComplete) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center p-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-4 font-[family-name:var(--font-serif)]">
            Keep going!
          </h2>
          <p className="text-text-secondary mb-6">
            Complete all 8 modules to see your course completion summary.
          </p>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-2 rounded-lg bg-accent-amber text-bg-primary font-medium hover:bg-accent-amber/90"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen pb-10">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-12 text-center">
        {/* Celebration */}
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-accent-green/10 border-2 border-accent-green/30 flex items-center justify-center">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-green">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4 font-[family-name:var(--font-serif)]">
          Course Complete!
        </h1>
        <p className="text-lg text-text-secondary mb-10 max-w-xl mx-auto">
          You&apos;ve completed <span className="text-accent-amber font-medium">The Technical Translator</span> — all 8 modules of CS first principles, built from your own code.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="rounded-xl bg-bg-surface border border-border p-5">
            <div className="text-3xl font-bold text-accent-green font-mono">{completedSections}</div>
            <div className="text-xs text-text-secondary mt-1">Sections Completed</div>
          </div>
          <div className="rounded-xl bg-bg-surface border border-border p-5">
            <div className="text-3xl font-bold text-accent-amber font-mono">{avgScore}%</div>
            <div className="text-xs text-text-secondary mt-1">Average Quiz Score</div>
          </div>
          <div className="rounded-xl bg-bg-surface border border-border p-5">
            <div className="text-3xl font-bold text-accent-blue font-mono">8/8</div>
            <div className="text-xs text-text-secondary mt-1">Modules Complete</div>
          </div>
        </div>

        {/* Module badges grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {modules.map((mod) => {
            const mp = progress[mod.id];
            return (
              <div
                key={mod.id}
                className="rounded-xl border border-accent-green/30 bg-accent-green/5 p-4 text-center"
              >
                <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-accent-green/20 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-green">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <p className="text-xs font-semibold text-text-primary mb-0.5 leading-tight">
                  {mod.title}
                </p>
                <p className="text-xs text-accent-green font-mono">
                  {mp?.quizScore ?? 0}%
                </p>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => router.push("/")}
          className="px-6 py-2.5 rounded-lg bg-accent-amber text-bg-primary font-medium hover:bg-accent-amber/90"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
