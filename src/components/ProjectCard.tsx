import { Code, ExternalLink, Globe, Lock, Package, CirclePlay, Server, type LucideIcon } from "lucide-react";
import { profile, type Project, type ProjectIcon } from "@/data/profile";
import { ProjectGallery } from "./ProjectGallery";
import { BrandIcon } from "./ui/BrandIcon";
import { ButtonLink } from "./ui/Button";
import { Card } from "./ui/Card";
import { Chip } from "./ui/Chip";

const icons: Record<ProjectIcon, LucideIcon> = { package: Package, server: Server, code: Code, globe: Globe };

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function ProjectCard({ project }: { project: Project }) {
  const Icon = icons[project.icon];
  const hasActions = !!(project.githubUrl || project.liveUrl || project.videoUrl || project.demoRequestSubject);

  return (
    <Card className="flex flex-col gap-4 px-5 py-6 sm:px-7 sm:py-[26px]">
      <div className="flex flex-wrap items-center gap-3.5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-tint text-tint-ink">
          <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-[1_1_200px]">
          <h3 className="text-xl leading-[1.3] font-bold text-heading">{project.title}</h3>
          <p className="text-sm font-medium text-muted">{project.subtitle}</p>
        </div>
        {project.badges.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Project details">
            {project.badges.map((b) => (
              <li key={b} className="rounded-full bg-chip px-3 py-1 text-xs font-medium text-body">
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>

      {project.screenshots.length > 0 && (
        <ProjectGallery title={project.title} screenshots={project.screenshots} />
      )}

      <p className="text-[15px] text-body">{project.description}</p>

      <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
        {project.tech.map((t) => (
          <li key={t}>
            <Chip>{t}</Chip>
          </li>
        ))}
      </ul>

      {(project.privateNote || hasActions) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          {project.privateNote && (
            <p className="flex items-center gap-2 text-sm text-muted">
              <Lock size={16} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
              {project.privateNote}
            </p>
          )}
          {hasActions && (
            <div className="flex flex-wrap gap-2.5">
              {project.githubUrl && (
                <ButtonLink variant="secondary" href={project.githubUrl} {...external}>
                  <BrandIcon name="github" size={15} />
                  Source code
                </ButtonLink>
              )}
              {project.liveUrl && (
                <ButtonLink variant="secondary" href={project.liveUrl} {...external}>
                  <ExternalLink size={15} aria-hidden="true" />
                  Live demo
                </ButtonLink>
              )}
              {project.videoUrl && (
                <ButtonLink variant="secondary" href={project.videoUrl} {...external}>
                  <CirclePlay size={15} aria-hidden="true" />
                  Watch video
                </ButtonLink>
              )}
              {project.demoRequestSubject && (
                <ButtonLink
                  variant="secondary"
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(project.demoRequestSubject)}`}
                >
                  Request demo
                </ButtonLink>
              )}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
