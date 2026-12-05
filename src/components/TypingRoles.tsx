"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1800;
const NEXT_MS = 400;

/**
 * Types each phrase, holds it, deletes it, then types the next.
 * Starts with the first phrase fully shown (also what the server renders),
 * and stays still for people who prefer reduced motion.
 */
export function TypingRoles({ roles }: { roles: string[] }) {
  const [state, setState] = useState({ index: 0, length: roles[0]?.length ?? 0, deleting: false });

  useEffect(() => {
    if (roles.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const phrase = roles[state.index];
    let delay: number;
    let next: typeof state;

    if (!state.deleting && state.length < phrase.length) {
      delay = TYPE_MS;
      next = { ...state, length: state.length + 1 };
    } else if (!state.deleting) {
      delay = HOLD_MS;
      next = { ...state, deleting: true };
    } else if (state.length > 0) {
      delay = DELETE_MS;
      next = { ...state, length: state.length - 1 };
    } else {
      delay = NEXT_MS;
      next = { index: (state.index + 1) % roles.length, length: 0, deleting: false };
    }

    const timer = window.setTimeout(() => setState(next), delay);
    return () => window.clearTimeout(timer);
  }, [state, roles]);

  return (
    <>
      {/* Screen readers get the plain title, not every keystroke. */}
      <span className="sr-only">{roles[0]}</span>
      <span aria-hidden="true" className="inline-flex min-h-[1.6em] items-center">
        {roles[state.index].slice(0, state.length)}
        <span className="ml-0.5 inline-block h-[1.1em] w-[2px] animate-caret bg-current motion-reduce:hidden" />
      </span>
    </>
  );
}
