import { Mail, Phone } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";
import { BrandIcon } from "./ui/BrandIcon";

const ICON = 22;

export function SocialLinks() {
  const { socials } = profile;
  const items = [
    { href: socials.github, label: "GitHub", icon: <BrandIcon name="github" size={ICON} />, external: true },
    { href: socials.x, label: "X (Twitter)", icon: <BrandIcon name="x" size={ICON} />, external: true },
    { href: socials.linkedin, label: "LinkedIn", icon: <FaLinkedin size={ICON} aria-hidden="true" />, external: true },
    { href: socials.medium, label: "Medium", icon: <BrandIcon name="medium" size={ICON} />, external: true },
    { href: `tel:${profile.phoneHref}`, label: `Call ${profile.phone}`, icon: <Phone size={ICON} strokeWidth={1.8} aria-hidden="true" /> },
    { href: `mailto:${profile.email}`, label: `Email ${profile.email}`, icon: <Mail size={ICON} strokeWidth={1.8} aria-hidden="true" /> },
  ].filter((item) => item.href);

  return (
    <ul className="flex flex-wrap justify-center gap-2 pt-5">
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            aria-label={item.label}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex size-10 items-center justify-center rounded-lg text-muted transition-colors hover:text-ink"
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
