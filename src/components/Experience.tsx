import { Building2 } from "lucide-react";
import { profile } from "@/data/profile";
import { Accordion } from "./Accordion";
import { Section } from "./ui/Section";

export function Experience() {
  return (
    <Section
      id="experience"
      title="Work Experience"
      subtitle="My professional journey in software engineering and mentoring"
    >
      <Accordion items={profile.experience} icon={Building2} />
    </Section>
  );
}
