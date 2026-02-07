"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { getModule } from "@/lib/modules";
import { markSectionComplete, getModuleProgress } from "@/lib/progress";
import Blackboard from "@/components/Blackboard";
import CodeExplorer from "@/components/CodeExplorer";
import CalloutBox from "@/components/CalloutBox";
import AnalogyCard from "@/components/AnalogyCard";
import DeepDive from "@/components/DeepDive";
import ReflectionPrompt from "@/components/ReflectionPrompt";
import SectionNav from "@/components/SectionNav";
import type { Module } from "@/lib/types";

export default function ModulePage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = Number(params.id);
  const [currentSection, setCurrentSection] = useState(0);
  const [module, setModule] = useState<Module | undefined>();

  useEffect(() => {
    const mod = getModule(moduleId);
    setModule(mod);
  }, [moduleId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentSection]);

  if (!module || module.sections.length === 0) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center p-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-4 font-[family-name:var(--font-serif)]">
            {module?.title ?? "Module Not Found"}
          </h2>
          <p className="text-text-secondary mb-6">
            {module
              ? "This module is coming soon. Check back after more content is generated."
              : "The module you're looking for doesn't exist."}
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

  const section = module.sections[currentSection];
  const progress = getModuleProgress(moduleId);

  const handleNext = () => {
    markSectionComplete(moduleId, section.id);
    if (currentSection < module.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const handlePrev = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleGoToQuiz = () => {
    markSectionComplete(moduleId, section.id);
    router.push(`/module/${moduleId}/quiz`);
  };

  return (
    <div className="relative z-10 min-h-screen pb-28">
      {/* Module header */}
      <div className="bg-bg-surface/50 border-b border-border px-6 md:px-10 py-6">
        <button
          onClick={() => router.push("/")}
          className="text-xs text-text-muted hover:text-text-primary mb-3 flex items-center gap-1"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M10 12L6 8l4-4" />
          </svg>
          Back to Dashboard
        </button>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-mono text-accent-amber bg-accent-amber/10 px-2 py-1 rounded">
            Module {module.id}
          </span>
          <span className="text-xs text-text-muted">{module.estimatedTime}</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary font-[family-name:var(--font-serif)]">
          {module.title}
        </h1>
        <p className="text-sm text-text-secondary mt-1">{module.subtitle}</p>
      </div>

      {/* Section content */}
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-8">
        {/* Section heading */}
        <div className="mb-8">
          <span className="text-xs font-mono text-text-muted">
            Section {section.id}
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-text-primary mt-1 font-[family-name:var(--font-serif)]">
            {section.title}
          </h2>
        </div>

        {/* Main lesson content */}
        <Blackboard content={section.content} />

        {/* Analogy */}
        {section.analogy && <AnalogyCard analogy={section.analogy} />}

        {/* Personal code example */}
        {section.personalExample && (
          <CalloutBox variant="personal" example={section.personalExample} />
        )}

        {/* Artemis code example */}
        {section.artemisExample && (
          <CalloutBox variant="artemis" example={section.artemisExample} />
        )}

        {/* Deep dive */}
        {section.deepDive && <DeepDive content={section.deepDive} />}

        {/* Reflection */}
        {section.reflection && (
          <ReflectionPrompt
            prompt={section.reflection}
            storageKey={`${moduleId}-${section.id}`}
          />
        )}
      </div>

      {/* Bottom nav */}
      <SectionNav
        currentIndex={currentSection}
        totalSections={module.sections.length}
        sectionTitles={module.sections.map((s) => s.title)}
        onPrev={handlePrev}
        onNext={handleNext}
        onGoToQuiz={handleGoToQuiz}
      />
    </div>
  );
}
