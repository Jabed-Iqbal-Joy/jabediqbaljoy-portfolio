import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="px-6 pt-8 pb-6 text-center text-sm text-muted">
      © 2026 {profile.name}
      <span aria-hidden="true" className="px-2">
        ·
      </span>
      <a
        href={profile.resumeUrl}
        download={profile.resumeFileName}
        className="inline-flex min-h-10 items-center rounded underline underline-offset-2 transition-colors hover:text-ink"
      >
        Download Resume
      </a>
    </footer>
  );
}
