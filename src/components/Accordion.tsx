import { ChevronDown, type LucideIcon } from "lucide-react";
import type { TimelineItem } from "@/data/profile";
import { Card } from "./ui/Card";
import { Chip, DatePill } from "./ui/Chip";

/** Native <details>/<summary> accordion: keyboard and screen-reader accessible without JS. */
export function Accordion({ items, icon: Icon }: { items: TimelineItem[]; icon: LucideIcon }) {
  return (
    <Card className="overflow-hidden">
      {items.map((item, i) => (
        <details key={item.title} open={i === 0} className="group border-t border-line first:border-t-0">
          <summary className="flex cursor-pointer items-start gap-3 px-4 py-4 focus-visible:outline-offset-[-2px] sm:items-center sm:gap-3.5 sm:px-6 sm:py-5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-tint text-tint-ink">
              <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold leading-snug text-ink sm:leading-[1.6]">{item.title}</span>
              <span className="block text-sm font-medium text-muted">{item.org}</span>
              <span className="mt-0.5 block text-[13px] font-medium text-body sm:hidden">{item.period}</span>
            </span>
            <span className="hidden sm:block">
              <DatePill>{item.period}</DatePill>
            </span>
            <ChevronDown
              size={16}
              strokeWidth={1.8}
              aria-hidden="true"
              className="mt-1 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180 sm:mt-0"
            />
          </summary>
          <div className="px-4 pb-5 text-[15px] text-body sm:pr-6 sm:pb-[22px] sm:pl-[74px]">
            {item.bullets && (
              <ul className="flex list-disc flex-col gap-2 pl-[18px]">
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {item.paragraphs?.map((p, j) => (
              <p key={p} className={j > 0 ? "pt-1.5" : undefined}>
                {p}
              </p>
            ))}
            {item.tags && (
              <div className="flex flex-wrap gap-2 pt-3.5">
                {item.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            )}
          </div>
        </details>
      ))}
    </Card>
  );
}
