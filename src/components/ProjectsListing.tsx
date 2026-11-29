import type { Status } from "@/data/projects";
import { getProjects, mainPhoto } from "@/lib/projects";
import { toCard } from "@/lib/cards";
import PageHeader from "./PageHeader";
import ProjectExplorer from "./ProjectExplorer";
import CTABand from "./CTABand";

const copy = {
  ongoing: {
    title: "Ongoing Projects",
    intro: "What our teams are building right now, from an 8-storey apartment block to a resort, a gym and family homes.",
    photo: "Ongoing/apartment_keezhillam",
  },
  completed: {
    title: "Completed Projects",
    intro: "Schools, offices, factories, commercial buildings and homes we have delivered in Kerala and beyond.",
    photo: "Completed/school_kakkanad",
  },
} as const;

export default function ProjectsListing({ status }: { status: Status }) {
  const { title, intro, photo } = copy[status];
  const cards = getProjects(status).map(toCard);
  const counts = { ongoing: getProjects("ongoing").length, completed: getProjects("completed").length };

  return (
    <>
      <PageHeader
        title={title}
        intro={intro}
        eyebrow="Our work"
        photo={mainPhoto(photo).hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }, { label: title }]}
      />

      <section className="section">
        <div className="container-x">
          <ProjectExplorer status={status} projects={cards} counts={counts} />

          {status === "completed" && (
            <p className="mt-12 rounded-2xl border border-line bg-mist px-6 py-5 text-center text-sm leading-relaxed text-slate sm:text-base">
              In addition to the projects above, our team has executed{" "}
              <strong className="text-ink">20+ residential and commercial projects</strong> between 2018 and 2024, with a
              cumulative value exceeding <strong className="text-ink">₹15 crore</strong>.
            </p>
          )}
        </div>
      </section>

      <CTABand />
    </>
  );
}
