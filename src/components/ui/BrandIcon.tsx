import {
  siApachekafka,
  siCplusplus,
  siDocker,
  siGit,
  siGithub,
  siJavascript,
  siMedium,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siRabbitmq,
  siRedis,
  siSpringboot,
  siTypescript,
  siX,
  type SimpleIcon,
} from "simple-icons";
import type { SkillIcon } from "@/data/profile";

const icons: Record<SkillIcon | "github" | "x" | "medium", SimpleIcon> = {
  openjdk: siOpenjdk,
  springboot: siSpringboot,
  javascript: siJavascript,
  typescript: siTypescript,
  nodedotjs: siNodedotjs,
  nextdotjs: siNextdotjs,
  nestjs: siNestjs,
  mysql: siMysql,
  postgresql: siPostgresql,
  redis: siRedis,
  rabbitmq: siRabbitmq,
  apachekafka: siApachekafka,
  docker: siDocker,
  git: siGit,
  cplusplus: siCplusplus,
  github: siGithub,
  x: siX,
  medium: siMedium,
};

/** Monochrome brand logo from simple-icons, drawn in currentColor. */
export function BrandIcon({ name, size = 24 }: { name: keyof typeof icons; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d={icons[name].path} />
    </svg>
  );
}
