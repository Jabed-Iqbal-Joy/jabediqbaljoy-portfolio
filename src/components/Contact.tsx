import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";
import { Card } from "./ui/Card";
import { Section } from "./ui/Section";

export function Contact() {
  return (
    <Section id="contact" title="Get in Touch" subtitle="Interested in connecting? Feel free to reach out">
      <Card className="relative flex flex-wrap items-center gap-8 p-5 sm:gap-10 sm:p-11">
        <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-3.5">
          <h3 className="text-[24px] font-semibold uppercase text-heading sm:text-[28px]">Let&apos;s connect</h3>
          <p className="text-[15px] text-body">Fill in the form to start a conversation, or reach me directly.</p>
          <ul className="flex flex-col gap-3.5 text-[15px] text-ink2">
            <li className="flex items-center gap-2.5">
              <Mail size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
              <a href={`mailto:${profile.email}`} className="break-all rounded hover:underline">
                {profile.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
              <a href={`tel:${profile.phoneHref}`} className="rounded hover:underline">
                {profile.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
              {profile.location}
            </li>
          </ul>
        </div>
        <ContactForm />
      </Card>
    </Section>
  );
}
