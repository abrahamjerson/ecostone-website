import type { Project } from "@/data/projects";
import type { CardProject } from "@/components/ProjectCard";
import { clientLabel, getCover, photoCount } from "./projects";

// The small, serialisable shape that project cards need (keeps the full image list out of the browser bundle).
export function toCard(p: Project): CardProject {
  return {
    slug: p.slug,
    title: p.title,
    location: p.location,
    category: p.category,
    status: p.status,
    area: p.area,
    nature: p.nature,
    client: clientLabel(p),
    cover: getCover(p),
    photos: photoCount(p),
  };
}
