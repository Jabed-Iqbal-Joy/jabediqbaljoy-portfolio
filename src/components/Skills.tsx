import { profile } from "@/data/profile";
import { BrandIcon } from "./ui/BrandIcon";
import { Card } from "./ui/Card";
import { Section } from "./ui/Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Technologies and tools I work with">
      <ul className="flex flex-wrap justify-center gap-3 md:gap-3.5">
        {profile.skills.map((skill) => (
          <li
            key={skill.name}
            className="basis-[calc(33.333%-8px)] sm:basis-[calc(25%-9px)] md:max-w-32 md:min-w-[104px] md:flex-[1_1_104px] lg:max-w-none lg:min-w-0 lg:flex-none lg:basis-[calc(12.5%-12.25px)]"
          >
            <Card className="flex h-full flex-col items-center gap-2.5 px-2 pt-4 pb-3.5 md:pt-[18px] md:pb-3.5">
              <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-chip text-ink">
                <BrandIcon name={skill.icon} size={28} />
              </span>
              <span className="text-center text-sm font-medium text-body">{skill.name}</span>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
