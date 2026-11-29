import { projects, type Project, type Status } from "@/data/projects";
import manifest from "@/data/images.json";

export type Photo = { src: string; width: number; height: number };
export type ProjectImage = { thumb: Photo; full: Photo; hero?: Photo };
export type ImageGroup = { label: string | null; images: ProjectImage[] };
type FolderImages = { cover: ProjectImage | null; groups: ImageGroup[] };

const images = manifest as Record<string, FolderImages>;

export function getProjects(status?: Status): Project[] {
  return status ? projects.filter((p) => p.status === status) : projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getCover(project: Project): ProjectImage | null {
  return project.folder ? images[project.folder]?.cover ?? null : null;
}

export function getGallery(project: Project): ImageGroup[] {
  return project.folder ? images[project.folder]?.groups ?? [] : [];
}

export function photoCount(project: Project): number {
  return getGallery(project).reduce((n, g) => n + g.images.length, 0);
}

// The main.* photo of a project folder. Outside a project's own page, only main photos are used
// (home slideshow, banners, services); the other photos appear only in the project gallery.
export function mainPhoto(folder: string): Required<ProjectImage> {
  const cover = images[folder]?.cover;
  if (!cover) throw new Error(`No main photo in ${folder}. Run "npm run images".`);
  return { ...cover, hero: cover.hero ?? cover.full };
}

// A specific (non-main) photo by position, for the few hand-picked spots that use one (home About section).
export function pickPhoto(folder: string, index: number): ProjectImage {
  const all = images[folder]?.groups.flatMap((g) => g.images) ?? [];
  if (!all[index]) throw new Error(`No photo ${index} in ${folder}. Run "npm run images".`);
  return all[index];
}

export const clientLabel = (p: Project) => (p.privateClient ? "Private client" : p.client);
