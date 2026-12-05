"use client";

import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Link = { href: `#${string}`; label: string };

/** Header below this many px counts as "in view" (sticky nav height + a little air). */
const OFFSET = 120;

/** Section links that highlight the section currently on screen (scroll spy). */
export function NavLinks({
  links,
  resumeUrl,
  resumeFileName,
}: {
  links: Link[];
  resumeUrl: string;
  resumeFileName: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    let frame = 0;

    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= OFFSET) current = id;
      }
      // At the very bottom the last section may never reach the top: treat it as active.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [links]);

  // On small screens the link row scrolls sideways: keep the active link visible.
  useEffect(() => {
    const list = listRef.current;
    const link = active ? list?.querySelector<HTMLElement>(`a[href="#${active}"]`) : null;
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <ul
      ref={listRef}
      className="order-last -mx-4 flex w-[calc(100%+2rem)] gap-x-1 overflow-x-auto px-2 pb-1.5 text-sm text-muted [scrollbar-width:none] lg:order-none lg:mx-0 lg:w-auto lg:gap-x-1 lg:overflow-visible lg:px-6 lg:pb-0"
    >
      {links.map((link) => {
        const isActive = active === link.href.slice(1);
        return (
          <li key={link.href} className="shrink-0">
            <a
              href={link.href}
              aria-current={isActive ? "location" : undefined}
              className={`inline-block rounded-md p-2 transition-colors hover:text-ink ${
                isActive ? "bg-chip font-medium text-ink" : ""
              }`}
            >
              {link.label}
            </a>
          </li>
        );
      })}
      {/* On small screens Resume lives in the scrollable link row. */}
      <li className="shrink-0 lg:hidden">
        <a
          href={resumeUrl}
          download={resumeFileName}
          aria-label="Download resume"
          className="inline-flex items-center gap-1.5 rounded-md p-2 transition-colors hover:text-ink"
        >
          <Download size={15} strokeWidth={1.8} aria-hidden="true" />
          Resume
        </a>
      </li>
    </ul>
  );
}
