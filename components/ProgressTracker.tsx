"use client";

import { useEffect, useState } from "react";
import { getModuleProgress } from "@/lib/progress";
import type { Module, ModuleProgress } from "@/lib/types";
import Link from "next/link";

interface ProgressTrackerProps {
  modules: Module[];
}

export default function ProgressTracker({ modules }: ProgressTrackerProps) {
  const [progress, setProgress] = useState<Record<number, ModuleProgress>>({});

  useEffect(() => {
    const p: Record<number, ModuleProgress> = {};
    modules.forEach((m) => {
      p[m.id] = getModuleProgress(m.id);
    });
    setProgress(p);
  }, [modules]);

  const totalSections = modules.reduce((sum, m) => sum + m.sections.length, 0);
  const completedSections = Object.values(progress).reduce(
    (sum, p) => sum + p.sectionsCompleted.length,
    0
  );
  const completedQuizzes = Object.values(progress).filter(
    (p) => p.quizCompleted
  ).length;
  const overallPercent =
    totalSections > 0 ? Math.round((completedSections / totalSections) * 100) : 0;

  return (
    <div>
      {/* Overall stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl bg-bg-surface border border-border p-5 text-center">
          <div className="text-3xl font-bold text-accent-amber font-mono">
            {overallPercent}%
          </div>
          <div className="text-xs text-text-secondary mt-1">
            Overall Progress
          </div>
        </div>
        <div className="rounded-xl bg-bg-surface border border-border p-5 text-center">
          <div className="text-3xl font-bold text-accent-green font-mono">
            {completedSections}
            <span className="text-lg text-text-muted">/{totalSections}</span>
          </div>
          <div className="text-xs text-text-secondary mt-1">
            Sections Complete
          </div>
        </div>
        <div className="rounded-xl bg-bg-surface border border-border p-5 text-center">
          <div className="text-3xl font-bold text-accent-blue font-mono">
            {completedQuizzes}
            <span className="text-lg text-text-muted">/{modules.length}</span>
          </div>
          <div className="text-xs text-text-secondary mt-1">
            Quizzes Passed
          </div>
        </div>
      </div>

      {/* Module cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((module) => {
          const mp = progress[module.id];
          const sectionCount = module.sections.length;
          const completedCount = mp?.sectionsCompleted.length ?? 0;
          const percent =
            sectionCount > 0
              ? Math.round((completedCount / sectionCount) * 100)
              : 0;
          const hasContent = sectionCount > 0;
          const isComplete = mp?.quizCompleted;
          const isInProgress = completedCount > 0 && !isComplete;

          // Status chip + border style
          let statusChip = null;
          let borderStyle = "border-border";
          if (isComplete) {
            statusChip = (
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent-green/15 text-accent-green font-medium">
                Complete
              </span>
            );
            borderStyle = "border-l-4 border-l-accent-green border-t border-r border-b border-border";
          } else if (isInProgress) {
            statusChip = (
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent-amber/15 text-accent-amber font-medium">
                In Progress
              </span>
            );
            borderStyle = "border-l-4 border-l-accent-amber border-t border-r border-b border-border";
          } else {
            statusChip = (
              <span className="text-xs px-2 py-0.5 rounded-full bg-bg-primary text-text-muted font-medium">
                Not Started
              </span>
            );
          }

          return (
            <Link
              key={module.id}
              href={hasContent ? `/module/${module.id}` : "#"}
              className={`group rounded-xl bg-bg-surface p-5 transition-all
                ${hasContent ? `${borderStyle} hover:bg-bg-elevated/30 cursor-pointer` : "border border-border/50 opacity-50 cursor-not-allowed"}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-bold
                    ${
                      isComplete
                        ? "bg-accent-green/20 text-accent-green"
                        : isInProgress
                          ? "bg-accent-amber/20 text-accent-amber"
                          : "bg-bg-primary text-text-muted"
                    }`}
                  >
                    {isComplete
                      ? "✓"
                      : String(module.id).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary group-hover:text-accent-amber transition-colors">
                      {module.title}
                    </h3>
                    <p className="text-xs text-text-muted mt-0.5">
                      {module.subtitle}
                    </p>
                  </div>
                </div>
                {statusChip}
              </div>

              {/* Progress bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-bg-primary rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isComplete ? "bg-accent-green" : "bg-accent-amber"
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="text-xs text-text-muted font-mono w-8 text-right">
                  {percent}%
                </span>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-4 mt-3">
                <span className="text-xs text-text-muted">
                  {module.estimatedTime}
                </span>
                {hasContent && (
                  <span className="text-xs text-text-muted">
                    {completedCount}/{sectionCount} sections
                  </span>
                )}
                {mp?.quizCompleted && (
                  <span className="text-xs text-accent-green">
                    Quiz: {mp.quizScore}%
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
