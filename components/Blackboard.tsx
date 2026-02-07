"use client";

import ReactMarkdown from "react-markdown";

interface BlackboardProps {
  content: string;
}

export default function Blackboard({ content }: BlackboardProps) {
  return (
    <div className="prose prose-invert max-w-none">
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h1 className="text-3xl font-bold text-text-primary mb-6 font-[family-name:var(--font-serif)]">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-2xl font-semibold text-text-primary mt-8 mb-4 font-[family-name:var(--font-serif)]">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-xl font-semibold text-accent-amber mt-6 mb-3 font-[family-name:var(--font-serif)]">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-text-primary/90 leading-relaxed mb-4 text-base">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="text-accent-amber font-semibold">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="text-text-secondary italic">{children}</em>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-inside space-y-2 mb-4 text-text-primary/90">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside space-y-2 mb-4 text-text-primary/90">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          code: ({ className, children }) => {
            const isInline = !className;
            if (isInline) {
              return (
                <code className="bg-code-bg text-accent-amber px-1.5 py-0.5 rounded text-sm font-mono">
                  {children}
                </code>
              );
            }
            return (
              <code className="block bg-code-bg p-4 rounded-lg text-sm font-mono overflow-x-auto">
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto mb-4 border border-border">
              {children}
            </pre>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-accent-amber pl-4 my-4 text-text-secondary italic">
              {children}
            </blockquote>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
