"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { getModule } from "@/lib/modules";
import { saveQuizScore, getModuleProgress } from "@/lib/progress";
import QuizCard from "@/components/QuizCard";
import type { Module } from "@/lib/types";

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = Number(params.id);
  const [module, setModule] = useState<Module | undefined>();
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const mod = getModule(moduleId);
    setModule(mod);

    // Check if quiz was already completed
    const progress = getModuleProgress(moduleId);
    if (progress.quizCompleted) {
      setSubmitted(true);
    }
  }, [moduleId]);

  if (!module || module.quiz.length === 0) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center p-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-4 font-[family-name:var(--font-serif)]">
            Quiz Not Available
          </h2>
          <p className="text-text-secondary mb-6">
            This quiz hasn&apos;t been created yet.
          </p>
          <button
            onClick={() => router.push(`/module/${moduleId}`)}
            className="px-6 py-2 rounded-lg bg-accent-amber text-bg-primary font-medium hover:bg-accent-amber/90"
          >
            Back to Module
          </button>
        </div>
      </div>
    );
  }

  const totalQuestions = module.quiz.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.values(answers).filter(Boolean).length;
  const allAnswered = answeredCount === totalQuestions;
  const score = Math.round((correctCount / totalQuestions) * 100);

  const handleAnswer = (questionId: number, correct: boolean) => {
    setAnswers((prev) => ({ ...prev, [questionId]: correct }));
  };

  const handleSubmit = () => {
    saveQuizScore(moduleId, score);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative z-10 min-h-screen pb-10">
      {/* Header */}
      <div className="bg-bg-surface/50 border-b border-border px-6 md:px-10 py-6">
        <button
          onClick={() => router.push(`/module/${moduleId}`)}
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
          Back to Module {moduleId}
        </button>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-mono text-accent-amber bg-accent-amber/10 px-2 py-1 rounded">
            Module {module.id} Quiz
          </span>
          <span className="text-xs text-text-muted">
            {totalQuestions} questions
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary font-[family-name:var(--font-serif)]">
          {module.title}
        </h1>
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-10 py-8">
        {/* Score card (shown after submit) */}
        {submitted && (
          <div
            className={`rounded-xl border p-8 mb-8 text-center ${
              score >= 70
                ? "border-accent-green/40 bg-accent-green/5"
                : "border-accent-amber/40 bg-accent-amber/5"
            }`}
          >
            <div className="text-5xl font-bold font-mono mb-2">
              <span
                className={
                  score >= 70 ? "text-accent-green" : "text-accent-amber"
                }
              >
                {score}%
              </span>
            </div>
            <p className="text-text-secondary text-sm mb-4">
              {correctCount} of {totalQuestions} correct
            </p>
            <p className="text-text-primary mb-6">
              {score >= 90
                ? "Outstanding! You've mastered this material."
                : score >= 70
                  ? "Great job! You have a solid understanding."
                  : "Good effort! Review the explanations below and try again."}
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => router.push("/")}
                className="px-6 py-2 rounded-lg bg-accent-amber text-bg-primary font-medium hover:bg-accent-amber/90"
              >
                Back to Dashboard
              </button>
              {moduleId < 8 && (
                <button
                  onClick={() => router.push(`/module/${moduleId + 1}`)}
                  className="px-6 py-2 rounded-lg border border-border text-text-primary font-medium hover:bg-bg-elevated"
                >
                  Next Module →
                </button>
              )}
            </div>
          </div>
        )}

        {/* Progress bar */}
        {!submitted && (
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-2 bg-bg-surface rounded-full overflow-hidden">
              <div
                className="h-full bg-accent-amber rounded-full transition-all duration-300"
                style={{
                  width: `${(answeredCount / totalQuestions) * 100}%`,
                }}
              />
            </div>
            <span className="text-xs text-text-muted font-mono">
              {answeredCount}/{totalQuestions}
            </span>
          </div>
        )}

        {/* Questions */}
        {module.quiz.map((q, i) => (
          <QuizCard
            key={q.id}
            question={q}
            questionNumber={i + 1}
            onAnswer={(correct) => handleAnswer(q.id, correct)}
          />
        ))}

        {/* Submit button */}
        {!submitted && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleSubmit}
              disabled={!allAnswered}
              className={`px-8 py-3 rounded-lg font-semibold text-sm transition-all
                ${
                  allAnswered
                    ? "bg-accent-amber text-bg-primary hover:bg-accent-amber/90 cursor-pointer"
                    : "bg-bg-surface text-text-muted border border-border cursor-not-allowed"
                }`}
            >
              {allAnswered
                ? "Submit Quiz"
                : `Answer all questions (${answeredCount}/${totalQuestions})`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
