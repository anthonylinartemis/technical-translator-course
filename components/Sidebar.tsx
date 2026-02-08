"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { getModuleProgress } from "@/lib/progress";
import { getAllModules } from "@/lib/modules";

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moduleInfo, setModuleInfo] = useState<
    { id: number; title: string; icon: string; totalSections: number; completedSections: number; quizCompleted: boolean }[]
  >([]);

  useEffect(() => {
    const modules = getAllModules();
    const info = modules.map((m) => {
      const progress = getModuleProgress(m.id);
      return {
        id: m.id,
        title: m.title,
        icon: String(m.id).padStart(2, "0"),
        totalSections: m.sections.length,
        completedSections: progress.sectionsCompleted.length,
        quizCompleted: progress.quizCompleted,
      };
    });
    setModuleInfo(info);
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
          {moduleInfo.map(({ id, title, icon, totalSections, completedSections, quizCompleted }) => (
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
                  quizCompleted
                    ? "bg-accent-green/20 text-accent-green"
                    : isActive(id)
                      ? "bg-accent-amber/20 text-accent-amber"
                      : "bg-bg-primary text-text-muted"
                }`}
              >
                {quizCompleted ? "✓" : icon}
              </span>
              <div className="min-w-0">
                <span className="leading-tight block">{title}</span>
                {totalSections > 0 && (
                  <span className="text-xs text-text-muted mt-0.5 block">
                    {completedSections}/{totalSections} sections
                  </span>
                )}
              </div>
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
