"use client";

import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import type { QuizQuestion } from "@/lib/types";

interface QuizCardProps {
  question: QuizQuestion;
  questionNumber: number;
  onAnswer: (correct: boolean) => void;
}

const DIFFICULTY_STYLES = {
  easy: "bg-accent-green/15 text-accent-green",
  medium: "bg-accent-amber/15 text-accent-amber",
  hard: "bg-accent-red/15 text-accent-red",
};

export default function QuizCard({
  question,
  questionNumber,
  onAnswer,
}: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;

  const handleSelect = (index: number) => {
    if (answered) return;
    setSelected(index);
    onAnswer(index === question.correctAnswer);
  };

  return (
    <div className="rounded-xl border border-border bg-bg-surface p-6 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-mono text-text-muted">
          Question {questionNumber}
        </span>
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

      {/* Code snippet if present */}
      {question.codeSnippet && (
        <div className="rounded-lg overflow-hidden border border-border mb-5">
          <Highlight
            theme={themes.nightOwl}
            code={question.codeSnippet}
            language="tsx"
          >
            {({ style, tokens, getLineProps, getTokenProps }) => (
              <pre
                className="p-4 text-sm overflow-x-auto !bg-code-bg"
                style={{ ...style, background: "transparent" }}
              >
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })}>
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </div>
                ))}
              </pre>
            )}
          </Highlight>
        </div>
      )}

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, i) => {
          const isCorrect = i === question.correctAnswer;
          const isSelected = i === selected;

          let optionStyle =
            "border-border hover:border-border-light hover:bg-bg-elevated/50 text-text-primary";
          if (answered) {
            if (isCorrect) {
              optionStyle =
                "border-accent-green/50 bg-accent-green/10 text-accent-green";
            } else if (isSelected && !isCorrect) {
              optionStyle =
                "border-accent-red/50 bg-accent-red/10 text-accent-red";
            } else {
              optionStyle = "border-border/50 text-text-muted opacity-60";
            }
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={answered}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-all flex items-start gap-3 ${optionStyle}
                ${!answered ? "cursor-pointer" : "cursor-default"}`}
            >
              <span className="flex-shrink-0 w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-mono mt-0.5">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-sm leading-relaxed">{option}</span>
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {answered && (
        <div
          className={`mt-5 p-4 rounded-lg border ${
            selected === question.correctAnswer
              ? "border-accent-green/30 bg-accent-green/5"
              : "border-accent-red/30 bg-accent-red/5"
          }`}
        >
          <p className="text-sm font-semibold mb-2">
            {selected === question.correctAnswer
              ? "Correct!"
              : "Not quite — here's why:"}
          </p>
          <p className="text-sm text-text-primary/80 leading-relaxed">
            {question.explanationsPerOption?.[selected!] ?? question.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
