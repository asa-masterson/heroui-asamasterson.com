import type { SimpleIcon } from "simple-icons";

import {
  siBetterstack,
  siCloudflare,
  siCoolify,
  siCss,
  siDart,
  siDjango,
  siDocker,
  siFastapi,
  siFlutter,
  siGit,
  siGoogleanalytics,
  siHtml5,
  siJavascript,
  siLinux,
  siMinio,
  siNeo4j,
  siNextdotjs,
  siPhp,
  siPrometheus,
  siPython,
  siRaspberrypi,
  siReact,
  siRedis,
  siRust,
  siSanity,
  siTailscale,
  siTailwindcss,
  siTypescript,
  siVite,
} from "simple-icons";

export type StackItem = {
  name: string;
  icon?: SimpleIcon;
  /** Where it's been used — shown as a tooltip / subtitle. */
  where?: string;
};

export type FeaturedStackItem = StackItem & {
  icon: SimpleIcon;
  proof: string;
  href: string;
  external?: boolean;
};

/** The four things I reach for most, each tied to real work. */
export const featuredStack: FeaturedStackItem[] = [
  {
    name: "Rust",
    icon: siRust,
    proof: "Dissertation agent · 99.6% less RAM than Prometheus exporters",
    href: "/projects/#dissertation",
  },
  {
    name: "Python",
    icon: siPython,
    proof: "FastAPI services — leaderboard, view counter, error-page API",
    href: "https://github.com/asa-masterson/fastapi-redis-counter",
    external: true,
  },
  {
    name: "React + TypeScript",
    icon: siReact,
    proof: "This site and six playable browser games",
    href: "/projects/#games",
  },
  {
    name: "Docker",
    icon: siDocker,
    proof: "Everything self-hosted across my own servers with Coolify",
    href: "https://status.asamasterson.com/",
    external: true,
  },
];

export const stackGroups: { label: string; items: StackItem[] }[] = [
  {
    label: "Frontend & mobile",
    items: [
      { name: "TypeScript", icon: siTypescript, where: "This site, games" },
      { name: "JavaScript", icon: siJavascript },
      { name: "React", icon: siReact, where: "This site, games" },
      { name: "Next.js", icon: siNextdotjs, where: "Client music site" },
      { name: "Vite", icon: siVite, where: "This site" },
      { name: "Tailwind", icon: siTailwindcss, where: "This site" },
      { name: "HTML", icon: siHtml5, where: "pigsare.pink" },
      { name: "CSS", icon: siCss, where: "pigsare.pink" },
      { name: "Flutter", icon: siFlutter, where: "Mobile apps" },
      { name: "Dart", icon: siDart, where: "Mobile apps" },
    ],
  },
  {
    label: "Backend & data",
    items: [
      { name: "Python", icon: siPython, where: "APIs, scripts" },
      { name: "FastAPI", icon: siFastapi, where: "Leaderboard, counters" },
      { name: "Redis", icon: siRedis, where: "Leaderboards, view counts" },
      { name: "Django", icon: siDjango, where: "University" },
      { name: "PHP", icon: siPhp, where: "University" },
      { name: "SQL", where: "University" },
      { name: "Neo4j", icon: siNeo4j, where: "University" },
      { name: "Sanity", icon: siSanity, where: "Client CMS" },
    ],
  },
  {
    label: "Infrastructure",
    items: [
      { name: "Docker", icon: siDocker, where: "Everything self-hosted" },
      { name: "Coolify", icon: siCoolify, where: "Deploys on my servers" },
      { name: "Linux", icon: siLinux, where: "Daily" },
      { name: "Raspberry Pi", icon: siRaspberrypi, where: "My first server" },
      { name: "Tailscale", icon: siTailscale, where: "Private network" },
      { name: "Cloudflare", icon: siCloudflare, where: "Hosts my sites" },
      { name: "MinIO S3", icon: siMinio, where: "Object storage" },
      { name: "Git", icon: siGit, where: "Daily" },
    ],
  },
  {
    label: "Systems & observability",
    items: [
      { name: "Rust", icon: siRust, where: "Dissertation" },
      { name: "Prometheus", icon: siPrometheus, where: "Dissertation" },
      { name: "Better Stack", icon: siBetterstack, where: "Status pages" },
      { name: "Google Analytics", icon: siGoogleanalytics, where: "Site analytics" },
    ],
  },
];

/** Brand colour, unless it's too dark to read on a dark background. */
export function readableHex(icon: SimpleIcon): string | undefined {
  const n = parseInt(icon.hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  return luminance < 0.22 ? undefined : `#${icon.hex}`;
}
