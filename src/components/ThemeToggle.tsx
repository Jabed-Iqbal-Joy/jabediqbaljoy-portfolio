"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");
const getServerTheme = (): Theme | null => null;

function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
}

// The highlight is driven by the `dark` class in CSS, so it is right before hydration too.
const buttonClass =
  "group inline-flex size-10 items-center justify-center rounded-full text-muted";
const dotClass = "inline-flex size-[34px] items-center justify-center rounded-full transition-colors";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className="flex shrink-0 items-center rounded-full border border-line bg-card"
    >
      <button
        type="button"
        className={buttonClass}
        aria-label="Light theme"
        aria-pressed={theme === null ? undefined : theme === "light"}
        onClick={() => setTheme("light")}
      >
        <span className={`${dotClass} bg-tint text-tint-ink dark:bg-transparent dark:text-muted`}>
          <Sun size={16} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </button>
      <button
        type="button"
        className={buttonClass}
        aria-label="Dark theme"
        aria-pressed={theme === null ? undefined : theme === "dark"}
        onClick={() => setTheme("dark")}
      >
        <span className={`${dotClass} dark:bg-tint dark:text-tint-ink`}>
          <Moon size={16} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
