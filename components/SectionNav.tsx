"use client";

interface SectionNavProps {
  currentIndex: number;
  totalSections: number;
  sectionTitles: string[];
  onPrev: () => void;
  onNext: () => void;
  onGoToQuiz: () => void;
}

export default function SectionNav({
  currentIndex,
  totalSections,
  sectionTitles,
  onPrev,
  onNext,
  onGoToQuiz,
}: SectionNavProps) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalSections - 1;

  return (
    <div className="fixed bottom-0 left-0 md:left-72 right-0 z-20 bg-bg-surface/95 backdrop-blur border-t border-border">
      <div className="max-w-4xl mx-auto px-6 py-4">
        {/* Progress dots */}
        <div className="flex items-center justify-center gap-1.5 mb-3">
          {sectionTitles.map((title, i) => (
            <div
              key={i}
              title={title}
              className={`h-1.5 rounded-full transition-all ${
                i === currentIndex
                  ? "w-8 bg-accent-amber"
                  : i < currentIndex
                    ? "w-3 bg-accent-green/60"
                    : "w-3 bg-border"
              }`}
            />
          ))}
        </div>

        {/* Nav buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={onPrev}
            disabled={isFirst}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
              ${
                isFirst
                  ? "text-text-muted cursor-not-allowed"
                  : "text-text-primary hover:bg-bg-elevated border border-border hover:border-border-light"
              }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M10 12L6 8l4-4" />
            </svg>
            Previous
          </button>

          <span className="text-xs text-text-muted font-mono">
            {currentIndex + 1} / {totalSections}
          </span>

          {isLast ? (
            <button
              onClick={onGoToQuiz}
              className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium
                bg-accent-amber text-bg-primary hover:bg-accent-amber/90 transition-all"
            >
              Take Quiz
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 12l4-4-4-4" />
              </svg>
            </button>
          ) : (
            <button
              onClick={onNext}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                text-text-primary hover:bg-bg-elevated border border-border hover:border-border-light transition-all"
            >
              Next
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 12l4-4-4-4" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
