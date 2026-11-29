import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Hammer, MapPin, Ruler, User } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Gallery from "@/components/Gallery";
import CTABand from "@/components/CTABand";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { clientLabel, getCover, getGallery, getProject, getProjects } from "@/lib/projects";
import { toCard } from "@/lib/cards";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const cover = getCover(project);
  const title = `${project.title}, ${project.location}`;
  return {
    title,
    description: `${project.summary} ${project.status === "ongoing" ? "Ongoing" : "Completed"} project by Ecostone Engineers & Modelers.`,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: {
      title,
      description: project.summary,
      images: cover ? [{ url: cover.full.src, width: cover.full.width, height: cover.full.height }] : undefined,
    },
  };
}

const lgCols: Record<number, string> = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

const companyOf = (client: string) => client.replace(/\s*\(.*\)\s*$/, "");

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const cover = getCover(project);
  const gallery = getGallery(project);
  const siblings = getProjects(project.status);
  const i = siblings.findIndex((p) => p.slug === project.slug);
  const prev = siblings[(i - 1 + siblings.length) % siblings.length];
  const next = siblings[(i + 1) % siblings.length];
  const statusLabel = project.status === "ongoing" ? "Ongoing" : "Completed";
  const listHref = `/projects/${project.status}/`;

  // Other work for the same corporate client (e.g. A V Thomas & Co): shows the depth of the relationship.
  const sameClient = project.privateClient
    ? []
    : projects.filter((p) => p.slug !== project.slug && !p.privateClient && companyOf(p.client) === companyOf(project.client));

  const facts = [
    { icon: Ruler, label: "Built-up area", value: project.area },
    { icon: User, label: "Client", value: clientLabel(project) },
    { icon: CalendarDays, label: "Timeline", value: project.timeline },
    { icon: Hammer, label: "Nature of work", value: project.nature },
  ].filter((f) => f.value);

  return (
    <>
      <PageHeader
        title={project.title}
        eyebrow={`${statusLabel} · ${project.category}`}
        photo={cover?.hero ?? cover?.full}
        crumbs={[
          { label: "Home", href: "/" },
          { label: `${statusLabel} Projects`, href: listHref },
          { label: project.title },
        ]}
      >
        <p className="mt-4 flex items-center gap-2 text-white/80">
          <MapPin className="size-5" aria-hidden /> {project.location}
        </p>
      </PageHeader>

      {/* Key facts */}
      <section className="border-b border-line bg-white">
        <div className="container-x">
        <dl className={`grid grid-cols-2 gap-px bg-line [&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*]:!col-span-1 ${lgCols[facts.length] ?? "lg:grid-cols-4"}`}>
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-white px-4 py-6 sm:px-6 lg:py-8">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate">
                <Icon className="size-4 text-brand" aria-hidden /> {label}
              </dt>
              <dd className="mt-2 font-display text-base font-semibold leading-snug text-ink sm:text-lg">{value}</dd>
            </div>
          ))}
        </dl>
        </div>
      </section>

      {/* Overview + scope */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div data-reveal>
            <p className="eyebrow">Overview</p>
            <h2 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">{project.summary}</h2>
          </div>
          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate">Scope of work</h3>
            <ul className="mt-5 space-y-4">
              {project.scope.map((s) => (
                <li key={s} className="flex gap-3 text-base leading-relaxed text-ink">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Photos */}
      {gallery.length > 0 && (
        <section className="section bg-mist pt-16 sm:pt-20">
          <div className="container-x">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-2xl font-bold sm:text-3xl">Project gallery</h2>
              <p className="text-sm text-slate">Tap any photo to view it full screen.</p>
            </div>
            <Gallery groups={gallery} title={project.title} />
            {project.hasRenders && (
              <p className="mt-6 text-sm text-slate">
                Some images are 3D design visualisations prepared by our team and show the finished design.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Related work for the same client */}
      {sameClient.length > 0 && (
        <section className="section">
          <div className="container-x">
            <p className="eyebrow">Long-standing client</p>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">More of our work for {companyOf(project.client)}</h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {sameClient.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={toCard(p)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Previous / next */}
      <nav aria-label="More projects" className="border-y border-line">
        <div className="container-x grid grid-cols-2 divide-x divide-line">
          <Link href={`/projects/${prev.slug}/`} className="group py-8 pr-4 sm:pr-8">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden /> Previous
            </span>
            <span className="mt-2 block font-display font-semibold text-ink group-hover:text-brand sm:text-lg">{prev.title}</span>
            <span className="text-sm text-slate">{prev.location}</span>
          </Link>
          <Link href={`/projects/${next.slug}/`} className="group py-8 pl-4 text-right sm:pl-8">
            <span className="flex items-center justify-end gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate">
              Next <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
            <span className="mt-2 block font-display font-semibold text-ink group-hover:text-brand sm:text-lg">{next.title}</span>
            <span className="text-sm text-slate">{next.location}</span>
          </Link>
        </div>
      </nav>

      <div className="container-x pt-10 text-center">
        <Link href={listHref} className="btn-outline">
          View all {statusLabel.toLowerCase()} projects
        </Link>
      </div>

      <CTABand />
    </>
  );
}
