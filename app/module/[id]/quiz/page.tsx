"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { getModule } from "@/lib/modules";
import {
  saveQuizScoreWithHistory,
  saveQuizAnswers,
  getModuleProgress,
  resetQuiz,
} from "@/lib/progress";
import QuizCard from "@/components/QuizCard";
import FreeResponseCard from "@/components/FreeResponseCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Module, QuizAnswer } from "@/lib/types";

type Phase = "quiz" | "review" | "complete";

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = Number(params.id);
  const [module, setModule] = useState<Module | undefined>();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Map<number, QuizAnswer>>(new Map());
  const [phase, setPhase] = useState<Phase>("quiz");
  const [previousScore, setPreviousScore] = useState<number | null>(null);

  useEffect(() => {
    const mod = getModule(moduleId);
    setModule(mod);

    const progress = getModuleProgress(moduleId);
    if (progress.quizCompleted && progress.quizAnswers) {
      // Restore previous answers for review
      const restored = new Map<number, QuizAnswer>();
      progress.quizAnswers.forEach((a) => restored.set(a.questionId, a));
      setAnswers(restored);
      setPhase("review");
    }
    if (progress.previousQuizScores?.length) {
      setPreviousScore(progress.previousQuizScores[progress.previousQuizScores.length - 1]);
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
  const currentQ = module.quiz[currentQuestion];
  const answeredCount = answers.size;
  const correctCount = Array.from(answers.values()).filter((a) => a.correct).length;
  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const currentAnswered = currentQ ? answers.has(currentQ.id) : false;
  const isLastQuestion = currentQuestion === totalQuestions - 1;

  const handleMCAnswer = (questionId: number, correct: boolean, selectedOption: number) => {
    setAnswers((prev) => {
      const next = new Map(prev);
      next.set(questionId, {
        questionId,
        type: "multiple-choice",
        selectedOption,
        correct,
      });
      return next;
    });
  };

  const handleFRAnswer = (questionId: number, correct: boolean, text: string) => {
    setAnswers((prev) => {
      const next = new Map(prev);
      next.set(questionId, {
        questionId,
        type: "free-response",
        freeResponseText: text,
        selfGraded: true,
        correct,
      });
      return next;
    });
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSeeResults = () => {
    const answersArray = Array.from(answers.values());
    saveQuizAnswers(moduleId, answersArray);
    saveQuizScoreWithHistory(moduleId, score);
    setPhase("review");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRetake = () => {
    setPreviousScore(score);
    resetQuiz(moduleId);
    setAnswers(new Map());
    setCurrentQuestion(0);
    setPhase("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleContinue = () => {
    router.push(`/module/${moduleId}/complete`);
  };

  // --- QUIZ PHASE: One question at a time ---
  if (phase === "quiz") {
    return (
      <div className="relative z-10 min-h-screen pb-10">
        {/* Header */}
        <div className="bg-bg-surface/50 border-b border-border px-6 md:px-10 py-6">
          <Breadcrumbs
            moduleId={moduleId}
            moduleTitle={module.title}
            current={`Question ${currentQuestion + 1} of ${totalQuestions}`}
          />
          <div className="flex items-center gap-3 mb-2 mt-3">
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
          {/* Progress bar */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-2 bg-bg-surface rounded-full overflow-hidden">
              <div
                className="h-full bg-accent-amber rounded-full transition-all duration-500"
                style={{
                  width: `${((currentQuestion + (currentAnswered ? 1 : 0)) / totalQuestions) * 100}%`,
                }}
              />
            </div>
            <span className="text-xs text-text-muted font-mono">
              {currentQuestion + 1}/{totalQuestions}
            </span>
          </div>

          {/* Single question */}
          <div key={currentQ.id} className="animate-fade-in">
            {currentQ.type === "free-response" ? (
              <FreeResponseCard
                question={currentQ}
                questionNumber={currentQuestion + 1}
                onAnswer={(correct, text) => handleFRAnswer(currentQ.id, correct, text)}
              />
            ) : (
              <QuizCard
                question={currentQ}
                questionNumber={currentQuestion + 1}
                onAnswer={(correct, selectedOption) =>
                  handleMCAnswer(currentQ.id, correct, selectedOption)
                }
              />
            )}
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={handlePrev}
              disabled={currentQuestion === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                ${
                  currentQuestion === 0
                    ? "text-text-muted cursor-not-allowed"
                    : "text-text-primary hover:bg-bg-elevated border border-border"
                }`}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 12L6 8l4-4" />
              </svg>
              Previous
            </button>

            {isLastQuestion && currentAnswered ? (
              <button
                onClick={handleSeeResults}
                disabled={answeredCount < totalQuestions}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all
                  ${
                    answeredCount >= totalQuestions
                      ? "bg-accent-amber text-bg-primary hover:bg-accent-amber/90"
                      : "bg-bg-surface text-text-muted border border-border cursor-not-allowed"
                  }`}
              >
                See Results
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 12l4-4-4-4" />
                </svg>
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!currentAnswered}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all
                  ${
                    currentAnswered
                      ? "text-text-primary hover:bg-bg-elevated border border-border hover:border-border-light"
                      : "text-text-muted cursor-not-allowed border border-border/50"
                  }`}
              >
                Next Question
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 12l4-4-4-4" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- REVIEW PHASE: Score + all questions with answers ---
  return (
    <div className="relative z-10 min-h-screen pb-10">
      {/* Header */}
      <div className="bg-bg-surface/50 border-b border-border px-6 md:px-10 py-6">
        <Breadcrumbs
          moduleId={moduleId}
          moduleTitle={module.title}
          current="Quiz Results"
        />
        <div className="flex items-center gap-3 mb-2 mt-3">
          <span className="text-xs font-mono text-accent-amber bg-accent-amber/10 px-2 py-1 rounded">
            Module {module.id} Quiz
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary font-[family-name:var(--font-serif)]">
          {module.title}
        </h1>
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-10 py-8">
        {/* Score card */}
        <div
          className={`rounded-xl border p-8 mb-8 text-center ${
            score >= 70
              ? "border-accent-green/40 bg-accent-green/5"
              : "border-accent-amber/40 bg-accent-amber/5"
          }`}
        >
          <div className="text-5xl font-bold font-mono mb-2">
            <span className={score >= 70 ? "text-accent-green" : "text-accent-amber"}>
              {score}%
            </span>
          </div>
          <p className="text-text-secondary text-sm mb-2">
            {correctCount} of {totalQuestions} correct
          </p>
          {previousScore !== null && (
            <p className="text-xs text-text-muted mb-2">
              Previous attempt: {previousScore}%
              {score > previousScore ? (
                <span className="text-accent-green ml-1">
                  (+{score - previousScore}% improvement)
                </span>
              ) : score === previousScore ? (
                <span className="text-text-muted ml-1">(same score)</span>
              ) : (
                <span className="text-accent-red ml-1">
                  ({score - previousScore}%)
                </span>
              )}
            </p>
          )}
          <p className="text-text-primary mb-6">
            {score >= 90
              ? "Outstanding! You've mastered this material."
              : score >= 70
                ? "Great job! You have a solid understanding."
                : "Good effort! Review the explanations below and try again."}
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={handleRetake}
              className="px-5 py-2 rounded-lg border border-border text-text-primary font-medium hover:bg-bg-elevated text-sm"
            >
              Retake Quiz
            </button>
            <button
              onClick={handleContinue}
              className="px-5 py-2 rounded-lg bg-accent-amber text-bg-primary font-medium hover:bg-accent-amber/90 text-sm"
            >
              Continue
            </button>
          </div>
        </div>

        {/* All questions with review */}
        <h2 className="text-lg font-bold text-text-primary mb-6 font-[family-name:var(--font-serif)]">
          Review Your Answers
        </h2>
        {module.quiz.map((q, i) => {
          const answer = answers.get(q.id);
          if (q.type === "free-response") {
            return (
              <FreeResponseCard
                key={q.id}
                question={q}
                questionNumber={i + 1}
                onAnswer={() => {}}
                showExplanation
                disabled
                savedText={answer?.freeResponseText}
                savedGrade={answer?.correct}
              />
            );
          }
          return (
            <QuizCard
              key={q.id}
              question={q}
              questionNumber={i + 1}
              onAnswer={() => {}}
              showExplanation
              disabled
              savedSelection={answer?.selectedOption}
            />
          );
        })}
      </div>
    </div>
  );
}
