"use client";

import { useState, useEffect } from "react";

interface ReflectionPromptProps {
  prompt: string;
  storageKey: string;
}

export default function ReflectionPrompt({
  prompt,
  storageKey,
}: ReflectionPromptProps) {
  const [response, setResponse] = useState("");
  const fullKey = `tt-reflection-${storageKey}`;

  useEffect(() => {
    const saved = localStorage.getItem(fullKey);
    if (saved) setResponse(saved);
  }, [fullKey]);

  const handleChange = (value: string) => {
    setResponse(value);
    localStorage.setItem(fullKey, value);
  };

  return (
    <div className="rounded-xl border border-accent-amber/20 bg-accent-amber/5 p-5 my-6">
      <div className="flex items-center gap-2.5 mb-3">
        <span className="text-lg">✍️</span>
        <span className="text-sm font-semibold text-accent-amber">
          Explain It Back
        </span>
      </div>
      <p className="text-sm text-text-primary/80 mb-3 leading-relaxed">
        {prompt}
      </p>
      <textarea
        value={response}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Type your explanation here... This saves automatically."
        className="w-full h-28 bg-bg-primary border border-border rounded-lg p-3 text-sm text-text-primary
          placeholder:text-text-muted/50 resize-y focus:outline-none focus:border-accent-amber/40
          focus:ring-1 focus:ring-accent-amber/20"
      />
      {response.length > 0 && (
        <div className="text-xs text-text-muted mt-2">
          {response.split(/\s+/).filter(Boolean).length} words — Saved
          automatically
        </div>
      )}
    </div>
  );
}
