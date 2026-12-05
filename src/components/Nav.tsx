import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";
import { ButtonLink } from "./ui/Button";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contests", label: "Contests" },
  { href: "#awards", label: "Awards" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-nav backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex min-h-14 max-w-[1400px] flex-wrap items-center px-4 lg:flex-nowrap"
      >
        <a href="#top" className="shrink-0 rounded text-base font-bold text-ink">
          {profile.name}.
        </a>
        <ul className="order-last -mx-4 flex w-[calc(100%+2rem)] gap-x-1 overflow-x-auto px-2 pb-1.5 text-sm text-muted [scrollbar-width:none] lg:order-none lg:mx-0 lg:w-auto lg:gap-x-2 lg:overflow-visible lg:px-6 lg:pb-0">
          {links.map((link) => (
            <li key={link.href} className="shrink-0">
              <a href={link.href} className="inline-block rounded p-2 transition-colors hover:text-ink">
                {link.label}
              </a>
            </li>
          ))}
          {/* On small screens Resume lives in the scrollable link row. */}
          <li className="shrink-0 lg:hidden">
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              aria-label="Download resume"
              className="inline-flex items-center gap-1.5 rounded p-2 transition-colors hover:text-ink"
            >
              <Download size={15} strokeWidth={1.8} aria-hidden="true" />
              Resume
            </a>
          </li>
        </ul>
        <div className="ml-auto flex items-center justify-end gap-3 py-2 lg:flex-1">
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            aria-label="Download resume"
            className="hidden min-h-10 items-center gap-1.5 rounded px-1 text-sm font-medium text-muted transition-colors hover:text-ink lg:inline-flex"
          >
            <Download size={15} strokeWidth={1.8} aria-hidden="true" />
            Resume
          </a>
          <ButtonLink href="#contact">Hire me</ButtonLink>
        </div>
      </nav>
    </header>
  );
}
