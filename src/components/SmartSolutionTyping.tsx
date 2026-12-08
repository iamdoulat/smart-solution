"use client";

import { useEffect, useState } from "react";

const FULL_TEXT = "SMART SOLUTION";

export function SmartSolutionTyping() {
  const [count, setCount] = useState(FULL_TEXT.length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && count === FULL_TEXT.length) {
      timeout = setTimeout(() => setDeleting(true), 2800);
    } else if (deleting && count > 0) {
      timeout = setTimeout(() => setCount((c) => c - 1), 45);
    } else if (deleting && count === 0) {
      timeout = setTimeout(() => {
        setDeleting(false);
        setCount(1);
      }, 280);
    } else {
      timeout = setTimeout(() => setCount((c) => c + 1), 85);
    }

    return () => clearTimeout(timeout);
  }, [count, deleting]);

  const visibleText = FULL_TEXT.slice(0, count);

  return (
    <span className="inline-flex shrink-0 flex-col items-stretch">
      <span className="inline-grid items-center leading-none">
        {/* Invisible single-line spacer preserves exact width & height so nothing jumps or wraps */}
        <span
          aria-hidden="true"
          className="font-magistral invisible col-start-1 row-start-1 tracking-wide whitespace-nowrap uppercase select-none"
        >
          {FULL_TEXT}
        </span>

        {/* Visible Typed & Lit Single-Line Text */}
        <span className="font-magistral col-start-1 row-start-1 flex items-center tracking-wide whitespace-nowrap uppercase">
          <span className="smart-solution-lit">{visibleText}</span>
        </span>
      </span>

      {/* Full-Width Illuminated Underline */}
      <span className="mt-2 flex w-full items-center gap-1.5">
        <span className="h-0.5 w-6 shrink-0 rounded-full bg-white/25" />
        <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#1A5DA7] via-[#4ea1f7] to-[#86bc42] shadow-[0_0_14px_rgba(78,161,247,0.65)]" />
        <span className="h-0.5 w-6 shrink-0 rounded-full bg-white/25" />
      </span>
    </span>
  );
}
