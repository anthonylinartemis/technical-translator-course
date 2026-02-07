"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { getModuleProgress } from "@/lib/progress";

const MODULE_LIST = [
  { id: 1, title: "How Computers Actually Think", icon: "01" },
  { id: 2, title: "How Data Lives, Moves, and Transforms", icon: "02" },
  { id: 3, title: "Architecture — How Systems Are Designed", icon: "03" },
  { id: 4, title: "The Language Layer — Reading Code", icon: "04" },
  { id: 5, title: "How the Internet Actually Works", icon: "05" },
  { id: 6, title: "Prompting as Programming", icon: "06" },
  { id: 7, title: "Security, Reliability, and Practices", icon: "07" },
  { id: 8, title: "The Technical Translator's Playbook", icon: "08" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [completedModules, setCompletedModules] = useState<Set<number>>(
    new Set()
  );

  useEffect(() => {
    const completed = new Set<number>();
    MODULE_LIST.forEach(({ id }) => {
      const progress = getModuleProgress(id);
      if (progress.quizCompleted) completed.add(id);
    });
    setCompletedModules(completed);
  }, [pathname]);

  const isActive = (id: number) => pathname?.startsWith(`/module/${id}`);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 md:hidden rounded-lg bg-bg-surface p-2 border border-border"
        aria-label="Toggle navigation"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-text-primary"
        >
          {mobileOpen ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18" />
          )}
        </svg>
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-72 bg-bg-surface border-r border-border
          flex flex-col transform transition-transform duration-200
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Header */}
        <Link
          href="/"
          className="block p-6 border-b border-border hover:bg-bg-elevated/50"
          onClick={() => setMobileOpen(false)}
        >
          <h1 className="text-lg font-bold text-accent-amber font-[family-name:var(--font-serif)]">
            The Technical Translator
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            CS First Principles — Your Code, Your Way
          </p>
        </Link>

        {/* Module list */}
        <nav className="flex-1 overflow-y-auto py-3">
          {MODULE_LIST.map(({ id, title, icon }) => (
            <Link
              key={id}
              href={`/module/${id}`}
              onClick={() => setMobileOpen(false)}
              className={`flex items-start gap-3 px-4 py-3 mx-2 rounded-lg text-sm transition-all
                ${
                  isActive(id)
                    ? "bg-accent-amber/10 text-accent-amber border border-accent-amber/20"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated/50 border border-transparent"
                }`}
            >
              <span
                className={`flex-shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-xs font-mono font-semibold
                ${
                  completedModules.has(id)
                    ? "bg-accent-green/20 text-accent-green"
                    : isActive(id)
                      ? "bg-accent-amber/20 text-accent-amber"
                      : "bg-bg-primary text-text-muted"
                }`}
              >
                {completedModules.has(id) ? "✓" : icon}
              </span>
              <span className="leading-tight">{title}</span>
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <div className="text-xs text-text-muted">
            Built for Anthony @ Artemis Analytics
          </div>
        </div>
      </aside>
    </>
  );
}
