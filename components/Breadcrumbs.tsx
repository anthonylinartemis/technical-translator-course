"use client";

import Link from "next/link";

interface BreadcrumbsProps {
  moduleId: number;
  moduleTitle: string;
  current?: string;
}

export default function Breadcrumbs({
  moduleId,
  moduleTitle,
  current,
}: BreadcrumbsProps) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-text-muted flex-wrap">
      <Link href="/" className="hover:text-text-primary transition-colors">
        Dashboard
      </Link>
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
        <path d="M6 12l4-4-4-4" />
      </svg>
      {current ? (
        <>
          <Link
            href={`/module/${moduleId}`}
            className="hover:text-text-primary transition-colors truncate max-w-[200px]"
            title={moduleTitle}
          >
            Module {moduleId}
          </Link>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
            <path d="M6 12l4-4-4-4" />
          </svg>
          <span className="text-text-secondary truncate max-w-[200px]">
            {current}
          </span>
        </>
      ) : (
        <span className="text-text-secondary truncate max-w-[200px]">
          Module {moduleId}: {moduleTitle}
        </span>
      )}
    </nav>
  );
}
