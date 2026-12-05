import Image from "next/image";
import { Download, MapPin, Terminal } from "lucide-react";
import { profile } from "@/data/profile";
import { Avatar } from "./Avatar";
import { SocialLinks } from "./SocialLinks";
import { TypingRoles } from "./TypingRoles";
import { ButtonLink } from "./ui/Button";
import { Card } from "./ui/Card";

export function Hero() {
  return (
    <section id="about" aria-label="About" className="page-container pt-6 sm:pt-[52px]">
      <Card className="relative flex flex-col items-center overflow-hidden px-5 pb-8 sm:px-11 sm:pb-9">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[140px] bg-[var(--cover)]">
          <Image src="/cover-light.webp" alt="" fill priority sizes="(max-width: 1280px) 100vw, 1092px" className="object-cover object-left lg:object-center dark:hidden" />
          <Image src="/cover-dark.webp" alt="" fill priority sizes="(max-width: 1280px) 100vw, 1092px" className="hidden object-cover object-left lg:object-center dark:block" />
        </div>

        <Avatar />

        <h1 className="mt-[22px] text-center text-[26px] font-semibold uppercase leading-snug sm:leading-[1.6] tracking-[0.02em] text-heading sm:text-[32px]">
          {profile.name}
        </h1>

        {profile.openToWork && (
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-ok-bg px-3.5 py-1.5 text-[13px] font-semibold text-ok-ink">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#16A34A]" />
            Open to new opportunities
          </p>
        )}

        <div className="flex flex-wrap justify-between gap-2 self-stretch pt-6 text-sm text-ink2">
          <span className="inline-flex w-full items-center gap-2 sm:w-auto">
            <Terminal size={15} strokeWidth={1.8} aria-hidden="true" />
            <TypingRoles roles={profile.roles} />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
            {profile.location}
          </span>
        </div>

        <p className="mt-[18px] self-stretch text-base text-body">{profile.summary}</p>

        <div className="flex flex-wrap justify-center gap-2.5 pt-[26px]">
          <ButtonLink href="#experience">See My Work</ButtonLink>
          <ButtonLink href="#contact" variant="secondary">
            Get In Touch
          </ButtonLink>
          <ButtonLink
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            variant="secondary"
            aria-label="Download resume (PDF)"
          >
            <Download size={15} strokeWidth={1.8} aria-hidden="true" />
            Resume
          </ButtonLink>
        </div>

        <SocialLinks />
      </Card>
    </section>
  );
}
