import { ArrowUpRight, CodeXml } from "lucide-react";
import { profile } from "@/data/profile";
import { Card } from "./ui/Card";
import { Chip } from "./ui/Chip";
import { Section } from "./ui/Section";

export function Contests() {
  return (
    <Section id="contests" title="Competitive Programming" subtitle="Online judges and onsite contests">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.contests.map((c) => (
          <li key={c.name}>
            <Card className="flex h-full flex-col gap-3 px-5 pt-[22px] pb-[18px]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[17px] font-bold text-ink">
                  {c.url ? (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded underline-offset-4 hover:underline"
                    >
                      {c.name}
                      <ArrowUpRight
                        size={15}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="ml-1 inline-block align-[-2px] text-muted"
                      />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    c.name
                  )}
                </h3>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-tint text-[15px] font-bold text-tint-ink">
                  {c.rank !== undefined ? (
                    <>
                      <span className="sr-only">Rank </span>
                      {c.rank}
                    </>
                  ) : (
                    <CodeXml size={18} strokeWidth={1.8} aria-hidden="true" />
                  )}
                </span>
              </div>
              <p className="flex-1 text-sm text-muted">{c.description}</p>
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <div className="flex justify-between text-sm text-muted">
                <span>{c.footerLabel}</span>
                {c.footerValue && <span className="font-semibold text-ink">{c.footerValue}</span>}
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
