import { Building2, Trophy } from "lucide-react";
import { profile } from "@/data/profile";
import { Card } from "./ui/Card";
import { Chip } from "./ui/Chip";
import { Section } from "./ui/Section";

export function Awards() {
  return (
    <Section id="awards" title="Awards & Recognition" subtitle="Honors received for teaching and mentoring">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.awards.map((a) => (
          <li key={`${a.title}-${a.date}`}>
            <Card className="flex h-full flex-col gap-2.5 px-5 py-[22px]">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-full bg-tint text-tint-ink">
                  <Trophy size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <Chip>{a.date}</Chip>
              </div>
              <h3 className="pt-1.5 text-[17px] font-bold text-ink">{a.title}</h3>
              <p className="flex items-center gap-1.5 text-sm text-muted">
                <Building2 size={15} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
                {a.org}
              </p>
              <p className="text-sm text-muted">{a.description}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
