"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { getModule } from "@/lib/modules";
import { getModuleProgress } from "@/lib/progress";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Module, ModuleProgress } from "@/lib/types";

export default function ModuleCompletePage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = Number(params.id);
  const [module, setModule] = useState<Module | undefined>();
  const [progress, setProgress] = useState<ModuleProgress | null>(null);

  useEffect(() => {
    setModule(getModule(moduleId));
    setProgress(getModuleProgress(moduleId));
  }, [moduleId]);

  if (!module) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <p className="text-text-muted">Loading...</p>
      </div>
    );
  }

  const score = progress?.quizScore ?? 0;
  const previousScores = progress?.previousQuizScores ?? [];
  const lastPrevious = previousScores.length > 0 ? previousScores[previousScores.length - 1] : null;

  return (
    <div className="relative z-10 min-h-screen pb-10">
      {/* Header */}
      <div className="bg-bg-surface/50 border-b border-border px-6 md:px-10 py-6">
        <Breadcrumbs
          moduleId={moduleId}
          moduleTitle={module.title}
          current="Complete"
        />
      </div>

      <div className="max-w-2xl mx-auto px-6 md:px-10 py-12 text-center">
        {/* Celebration icon */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent-green/10 border-2 border-accent-green/30 flex items-center justify-center">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-green">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3 font-[family-name:var(--font-serif)]">
          Module {moduleId} Complete!
        </h1>
        <p className="text-lg text-text-secondary mb-8">
          You&apos;ve finished <span className="text-accent-amber font-medium">{module.title}</span>
        </p>

        {/* Score */}
        <div className="rounded-xl border border-border bg-bg-surface p-6 mb-8 inline-block min-w-[200px]">
          <div className="text-4xl font-bold font-mono mb-1">
            <span className={score >= 70 ? "text-accent-green" : "text-accent-amber"}>
              {score}%
            </span>
          </div>
          <p className="text-xs text-text-muted">Quiz Score</p>
          {lastPrevious !== null && (
            <p className="text-xs text-text-muted mt-1">
              Previous: {lastPrevious}%
              {score > lastPrevious && (
                <span className="text-accent-green ml-1">+{score - lastPrevious}%</span>
              )}
            </p>
          )}
        </div>

        {/* What you learned */}
        <div className="rounded-xl border border-border bg-bg-surface p-6 mb-8 text-left">
          <h2 className="text-sm font-semibold text-text-primary mb-4 font-[family-name:var(--font-serif)]">
            What you learned
          </h2>
          <ul className="space-y-2">
            {module.sections.map((section) => (
              <li key={section.id} className="flex items-start gap-2 text-sm text-text-secondary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-green flex-shrink-0 mt-0.5">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {section.title}
              </li>
            ))}
          </ul>
        </div>

        {/* CTAs */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button
            onClick={() => router.push(`/module/${moduleId}/quiz`)}
            className="px-5 py-2 rounded-lg border border-border text-text-primary text-sm font-medium hover:bg-bg-elevated"
          >
            Review Quiz Answers
          </button>
          {moduleId < 8 ? (
            <button
              onClick={() => router.push(`/module/${moduleId + 1}`)}
              className="px-5 py-2 rounded-lg bg-accent-amber text-bg-primary text-sm font-medium hover:bg-accent-amber/90 flex items-center gap-2"
            >
              Next Module
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 12l4-4-4-4" />
              </svg>
            </button>
          ) : (
            <button
              onClick={() => router.push("/complete")}
              className="px-5 py-2 rounded-lg bg-accent-green text-bg-primary text-sm font-medium hover:bg-accent-green/90 flex items-center gap-2"
            >
              Course Complete!
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 12l4-4-4-4" />
              </svg>
            </button>
          )}
          <button
            onClick={() => router.push("/")}
            className="px-5 py-2 rounded-lg border border-border text-text-muted text-sm font-medium hover:bg-bg-elevated"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
