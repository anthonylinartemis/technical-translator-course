"use client";

import { useState } from "react";
import type { FreeResponseQuestion } from "@/lib/types";

interface FreeResponseCardProps {
  question: FreeResponseQuestion;
  questionNumber: number;
  onAnswer: (correct: boolean, text: string) => void;
  showExplanation?: boolean;
  disabled?: boolean;
  savedText?: string;
  savedGrade?: boolean;
}

const DIFFICULTY_STYLES = {
  easy: "bg-accent-green/15 text-accent-green",
  medium: "bg-accent-amber/15 text-accent-amber",
  hard: "bg-accent-red/15 text-accent-red",
};

export default function FreeResponseCard({
  question,
  questionNumber,
  onAnswer,
  showExplanation = false,
  disabled = false,
  savedText,
  savedGrade,
}: FreeResponseCardProps) {
  const [response, setResponse] = useState(savedText ?? "");
  const [revealed, setRevealed] = useState(showExplanation || savedGrade !== undefined);
  const [graded, setGraded] = useState<boolean | null>(savedGrade ?? null);
  const [showHints, setShowHints] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
  };

  const handleGrade = (correct: boolean) => {
    setGraded(correct);
    onAnswer(correct, response);
  };

  return (
    <div className="rounded-xl border border-border bg-bg-surface p-6 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono text-text-muted">
            Question {questionNumber}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-accent-blue/15 text-accent-blue font-medium">
            Free Response
          </span>
        </div>
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${DIFFICULTY_STYLES[question.difficulty]}`}
        >
          {question.difficulty}
        </span>
      </div>

      {/* Question text */}
      <p className="text-lg text-text-primary font-medium mb-4 leading-relaxed">
        {question.question}
      </p>

      {/* Hints */}
      {question.hints && question.hints.length > 0 && !revealed && (
        <div className="mb-4">
          {!showHints ? (
            <button
              onClick={() => setShowHints(true)}
              className="text-xs text-accent-blue hover:text-accent-blue/80 flex items-center gap-1"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="8" cy="8" r="6" />
                <path d="M8 6v4M8 11v.5" />
              </svg>
              Show hints
            </button>
          ) : (
            <div className="p-3 rounded-lg border border-accent-blue/20 bg-accent-blue/5">
              <p className="text-xs font-semibold text-accent-blue mb-1.5">Hints:</p>
              <ul className="text-sm text-text-secondary space-y-1">
                {question.hints.map((hint, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-accent-blue/60 mt-0.5">•</span>
                    {hint}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Text area */}
      <textarea
        value={response}
        onChange={(e) => setResponse(e.target.value)}
        disabled={disabled || graded !== null}
        placeholder="Type your answer here..."
        rows={4}
        className="w-full px-4 py-3 rounded-lg border border-border bg-bg-primary text-text-primary
          text-sm leading-relaxed resize-y placeholder:text-text-muted/50
          focus:outline-none focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/20
          disabled:opacity-60 disabled:cursor-not-allowed"
      />

      {/* Reveal button */}
      {!revealed && !disabled && (
        <div className="mt-4 flex justify-center">
          <button
            onClick={handleReveal}
            disabled={response.trim().length === 0}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all
              ${
                response.trim().length > 0
                  ? "bg-accent-blue text-bg-primary hover:bg-accent-blue/90 cursor-pointer"
                  : "bg-bg-elevated text-text-muted border border-border cursor-not-allowed"
              }`}
          >
            Reveal Model Answer
          </button>
        </div>
      )}

      {/* Model answer + self-grade */}
      {revealed && (
        <div className="mt-5">
          <div className="p-4 rounded-lg border border-accent-blue/30 bg-accent-blue/5">
            <p className="text-sm font-semibold text-accent-blue mb-2">Model Answer:</p>
            <p className="text-sm text-text-primary/80 leading-relaxed">
              {question.modelAnswer}
            </p>
          </div>

          {/* Self-grade buttons */}
          {graded === null && !disabled && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <p className="text-sm text-text-secondary mr-2">How did you do?</p>
              <button
                onClick={() => handleGrade(true)}
                className="px-4 py-2 rounded-lg text-sm font-medium
                  border border-accent-green/40 text-accent-green hover:bg-accent-green/10 transition-all"
              >
                I got it right
              </button>
              <button
                onClick={() => handleGrade(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium
                  border border-accent-red/40 text-accent-red hover:bg-accent-red/10 transition-all"
              >
                I didn&apos;t get it
              </button>
            </div>
          )}

          {/* Grade result */}
          {graded !== null && (
            <div
              className={`mt-4 p-3 rounded-lg border text-center text-sm font-medium ${
                graded
                  ? "border-accent-green/30 bg-accent-green/5 text-accent-green"
                  : "border-accent-red/30 bg-accent-red/5 text-accent-red"
              }`}
            >
              {graded
                ? "Marked as correct — great work!"
                : "Marked for review — compare your answer with the model above."}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
