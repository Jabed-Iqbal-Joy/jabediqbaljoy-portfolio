import { GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { Accordion } from "./Accordion";
import { Section } from "./ui/Section";

export function Education() {
  return (
    <Section id="education" title="Education" subtitle="My academic background">
      <Accordion items={profile.education} icon={GraduationCap} />
    </Section>
  );
}
