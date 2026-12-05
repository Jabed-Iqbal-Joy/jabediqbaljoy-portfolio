import { profile } from "@/data/profile";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./ui/Section";

export function Projects() {
  if (profile.projects.length === 0) return null;
  return (
    <Section id="projects" title="Projects" subtitle="Things I have built">
      <ul className="flex flex-col gap-4">
        {profile.projects.map((project) => (
          <li key={project.title}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
