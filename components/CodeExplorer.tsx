"use client";

import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import type { CodeExample } from "@/lib/types";

interface CodeExplorerProps {
  example: CodeExample;
  variant?: "personal" | "artemis";
}

const LANGUAGE_COLORS: Record<string, string> = {
  typescript: "bg-blue-500/20 text-blue-400",
  javascript: "bg-yellow-500/20 text-yellow-400",
  python: "bg-green-500/20 text-green-400",
  sql: "bg-purple-500/20 text-purple-400",
  html: "bg-orange-500/20 text-orange-400",
  css: "bg-pink-500/20 text-pink-400",
  jinja2: "bg-red-500/20 text-red-400",
};

// Map language names to Prism-compatible names
function getPrismLanguage(lang: string): string {
  const map: Record<string, string> = {
    typescript: "tsx",
    javascript: "jsx",
    python: "python",
    sql: "sql",
    jinja2: "python",
    html: "markup",
    css: "css",
  };
  return map[lang.toLowerCase()] || lang;
}

export default function CodeExplorer({
  example,
  variant = "personal",
}: CodeExplorerProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeAnnotation, setActiveAnnotation] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const lines = example.codeSnippet.split("\n");
  const previewLines = lines.slice(0, 3).join("\n") + (lines.length > 3 ? "\n..." : "");
  const langColor =
    LANGUAGE_COLORS[example.language.toLowerCase()] ||
    "bg-gray-500/20 text-gray-400";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(example.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-code-bg border-b border-border">
        <div className="flex items-center gap-3">
          <span className={`text-xs px-2 py-0.5 rounded font-mono ${langColor}`}>
            {example.language}
          </span>
          <span className="text-xs text-text-muted font-mono truncate max-w-[250px]">
            {example.repoName}/{example.filePath}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="text-xs text-text-muted hover:text-text-primary px-2 py-1 rounded hover:bg-bg-elevated"
            title="Copy code"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-accent-amber hover:text-accent-amber/80 px-2 py-1 rounded hover:bg-bg-elevated"
          >
            {expanded ? "Collapse" : "Expand"}
          </button>
        </div>
      </div>

      {/* Code block */}
      <div className={`relative ${!expanded ? "max-h-[120px]" : ""} overflow-hidden`}>
        <Highlight
          theme={themes.nightOwl}
          code={expanded ? example.codeSnippet : previewLines}
          language={getPrismLanguage(example.language)}
        >
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className="p-4 text-sm overflow-x-auto !bg-code-bg"
              style={{ ...style, background: "transparent" }}
            >
              {tokens.map((line, i) => {
                const lineNum = i + 1;
                const hasAnnotation = example.annotations?.[String(lineNum)];
                return (
                  <div
                    key={i}
                    {...getLineProps({ line })}
                    className={`relative flex ${hasAnnotation ? "cursor-pointer hover:bg-accent-amber/5" : ""}`}
                    onClick={() => {
                      if (hasAnnotation)
                        setActiveAnnotation(
                          activeAnnotation === lineNum ? null : lineNum
                        );
                    }}
                  >
                    <span className="select-none w-8 text-right mr-4 text-text-muted/40 text-xs leading-6">
                      {lineNum}
                    </span>
                    <span className="leading-6 flex-1">
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </span>
                    {hasAnnotation && (
                      <span className="ml-2 text-accent-amber/40 text-xs leading-6">
                        ●
                      </span>
                    )}
                    {activeAnnotation === lineNum && hasAnnotation && (
                      <div className="absolute left-12 top-full z-10 mt-1 p-3 bg-bg-elevated border border-accent-amber/30 rounded-lg text-xs text-text-primary max-w-sm shadow-lg">
                        {example.annotations![String(lineNum)]}
                      </div>
                    )}
                  </div>
                );
              })}
            </pre>
          )}
        </Highlight>
        {!expanded && lines.length > 3 && (
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-code-bg to-transparent" />
        )}
      </div>
    </div>
  );
}
