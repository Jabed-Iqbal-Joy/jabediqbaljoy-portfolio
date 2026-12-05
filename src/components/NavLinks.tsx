"use client";

import { useActiveSection } from "@/lib/useActiveSection";
import type { NavLink } from "./Nav";

/** Desktop section links (1024px and up) that highlight the section in view. */
export function NavLinks({ links }: { links: NavLink[] }) {
  const active = useActiveSection(links.map((l) => l.href.slice(1)));

  return (
    <ul className="hidden items-center gap-x-1 px-6 text-sm text-muted lg:flex">
      {links.map((link) => {
        const isActive = active === link.href.slice(1);
        return (
          <li key={link.href}>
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
    </ul>
  );
}
