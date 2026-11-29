import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Factory, Hotel, House, Images, MapPin, School } from "lucide-react";
import type { Category, Status } from "@/data/projects";
import type { ProjectImage } from "@/lib/projects";
import StatusBadge from "./StatusBadge";

export type CardProject = {
  slug: string;
  title: string;
  location: string;
  category: Category;
  status: Status;
  area?: string;
  nature: string;
  client: string;
  cover: ProjectImage | null;
  photos: number;
};

export const categoryIcon = {
  Residential: House,
  Commercial: Building2,
  Institutional: School,
  Industrial: Factory,
  Hospitality: Hotel,
} as const;

// Short company name for the photo-less card, e.g. "A V Thomas & Co Ltd (Regional Office)" → "A V Thomas & Co Ltd".
const shortClient = (c: string) => c.replace(/\s*\(.*\)\s*$/, "");

export default function ProjectCard({ project, priority = false }: { project: CardProject; priority?: boolean }) {
  const Icon = categoryIcon[project.category];
  return (
    <Link
      href={`/projects/${project.slug}/`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_20px_50px_-20px_rgba(15,22,38,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        {project.cover ? (
          <Image
            src={project.cover.thumb.src}
            alt={`${project.title}, ${project.location}`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          // No photos for this project: a clean typographic panel instead of an empty image.
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-brand to-brand-dark p-6 text-white">
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:28px_28px]"
            />
            <Icon className="relative size-10 self-end text-white/90" strokeWidth={1.5} aria-hidden />
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">Corporate client</p>
              <p className="mt-2 font-display text-2xl font-bold leading-tight">{shortClient(project.client)}</p>
              <p className="mt-2 text-sm text-white/80">
                {[project.area, project.nature].filter(Boolean).join(" · ")}
              </p>
            </div>
          </div>
        )}
        <StatusBadge status={project.status} className="absolute left-4 top-4" />
        {project.photos > 1 && (
          <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
            <Images className="size-3.5" aria-hidden /> {project.photos}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand">{project.category}</p>
        <h3 className="mt-2 text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand">
          {project.title}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-slate">
          <MapPin className="size-4 shrink-0" aria-hidden /> {project.location}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm">
          <span className="font-medium text-ink">{project.area ?? project.nature}</span>
          <ArrowUpRight
            className="size-5 text-slate transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
            aria-hidden
          />
        </div>
      </div>
    </Link>
  );
}
