"use client";

import { ChevronDown, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useActiveSection } from "@/lib/useActiveSection";
import type { NavLink } from "./Nav";
import { ThemeToggle } from "./ThemeToggle";
import { buttonClass } from "./ui/Button";

/** Below 1024px: a single menu button that drops down the links, theme toggle and actions. */
export function MobileMenu({
  links,
  resumeUrl,
  resumeFileName,
}: {
  links: NavLink[];
  resumeUrl: string;
  resumeFileName: string;
}) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(links.map((l) => l.href.slice(1)));
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    // Close if the screen grows to the desktop layout.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className="ml-auto lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className={`-mr-2 inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-chip hover:text-ink ${
          open ? "bg-chip text-ink" : ""
        }`}
      >
        <ChevronDown
          size={22}
          strokeWidth={2}
          aria-hidden="true"
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-card shadow-card"
      >
        <nav aria-label="Sections" className="mx-auto max-w-[720px] px-4 pt-2 pb-4">
          <ul className="flex flex-col">
            {links.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={close}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-11 items-center rounded-md px-3 text-[15px] transition-colors hover:bg-chip hover:text-ink ${
                      isActive ? "bg-chip font-medium text-ink" : "text-muted"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-line pt-4">
            <ThemeToggle />
            <a
              href={resumeUrl}
              download={resumeFileName}
              onClick={close}
              aria-label="Download resume"
              className={buttonClass("secondary")}
            >
              <Download size={15} strokeWidth={1.8} aria-hidden="true" />
              Resume
            </a>
            <a href="#contact" onClick={close} className={buttonClass("primary", "ml-auto")}>
              Hire me
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
