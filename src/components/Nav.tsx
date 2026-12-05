import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import { ButtonLink } from "./ui/Button";

export type NavLink = { href: `#${string}`; label: string };

const links: NavLink[] = [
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
      <nav aria-label="Main" className="relative mx-auto flex h-14 max-w-[1400px] items-center px-4">
        <a href="#top" className="shrink-0 rounded text-base font-bold text-ink">
          {profile.name}.
        </a>

        {/* Desktop: inline links, theme toggle, Resume and Hire me. */}
        <NavLinks links={links} />
        <div className="hidden flex-1 items-center justify-end gap-3 lg:flex">
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            aria-label="Download resume"
            className="inline-flex min-h-10 items-center gap-1.5 rounded px-1 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <Download size={15} strokeWidth={1.8} aria-hidden="true" />
            Resume
          </a>
          <ButtonLink href="#contact">Hire me</ButtonLink>
        </div>

        {/* Below 1024px: one menu button, like the reference site. */}
        <MobileMenu links={links} resumeUrl={profile.resumeUrl} resumeFileName={profile.resumeFileName} />
      </nav>
    </header>
  );
}
