import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, HardHat, Layers, MapPinned, ShieldCheck, Truck } from "lucide-react";
import HeroSlider, { type HeroSlide } from "@/components/HeroSlider";
import CountUp from "@/components/CountUp";
import ProjectCard from "@/components/ProjectCard";
import ServiceIcon from "@/components/ServiceIcon";
import CTABand from "@/components/CTABand";
import { clients, site, stats } from "@/data/site";
import { services } from "@/data/services";
import { getFeaturedProjects, getProject, mainPhoto, pickPhoto } from "@/lib/projects";
import { toCard } from "@/lib/cards";

export const metadata = {
  alternates: { canonical: "/" },
};

// Home slideshow: the main photo of each of these projects, in this order. Edit the list to change it.
const heroProjects = [
  "sensory-park-school-thrissur",
  "residence-kothamangalam-basil",
  "vikram-sarabhai-science-school",
  "apartment-guest-house-keezhillam",
  "residence-allapra",
];

const heroSlides: HeroSlide[] = heroProjects.map((slug) => {
  const p = getProject(slug);
  if (!p?.folder) throw new Error(`Hero project "${slug}" has no photos`);
  return { photo: mainPhoto(p.folder).hero, title: p.title, location: p.location, href: `/projects/${slug}/` };
});

const strengths = [
  {
    icon: HardHat,
    title: "84-member in-house team",
    text: "Engineers, an architect, supervisors and skilled trades on our own payroll, not a chain of subcontractors.",
  },
  {
    icon: Truck,
    title: "Our own machinery",
    text: "Formwork for 15,000 sq ft, a construction hoist, scaffolding, 28 vibrators and 5 concrete mixers.",
  },
  {
    icon: Layers,
    title: "True turnkey delivery",
    text: "Civil, electrical, plumbing and interiors under one contract, with one point of contact.",
  },
  {
    icon: ShieldCheck,
    title: "Quality at every stage",
    text: "Standard quality-control procedures followed from foundation to finishing.",
  },
  {
    icon: Award,
    title: "Trusted by institutions",
    text: "Repeat work for corporate houses, schools and NGOs, including A V Thomas & Co across five sites.",
  },
  {
    icon: MapPinned,
    title: "Kerala & Tamil Nadu",
    text: "Sites from Varkala to Coimbatore and Coonoor, managed from our base in Kakkanad.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProjects().map(toCard);
  // Hand-picked gallery photos for the About section.
  const aboutMain = pickPhoto("Completed/sensory_park_thrissur", 3);
  const aboutSmall = pickPhoto("Completed/residential_allapra", 1);

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
        <HeroSlider slides={heroSlides} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />
        <div className="container-x relative z-10 pb-24 pt-36 sm:pb-36">
          <p className="eyebrow text-white/80">Engineers &amp; builders · Since {site.founded}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-6xl lg:text-7xl">
            Engineered with care. Built to last.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Homes, workplaces and institutions, from structure to turnkey finish, delivered by our own engineers,
            trades and machinery wherever your site is.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/projects/completed/" className="btn-light px-7 py-3.5">
              View our projects <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/contact/" className="btn-ghost-light px-7 py-3.5">
              Get a quote
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Stats ───────── */}
      <section className="relative z-10 -mt-14 sm:-mt-16">
        <div className="container-x">
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-24px_rgba(15,22,38,0.35)] lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse justify-end px-5 py-7 sm:px-8 sm:py-9 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                <dt className="mt-2 text-sm leading-snug text-slate">{s.label}</dt>
                <dd className="font-display text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl">
                  <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── About ───────── */}
      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal className="relative pb-16 pr-10 sm:pr-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={aboutMain.full.src}
                alt="Sensory park school building, Thrissur"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-1/2 overflow-hidden rounded-2xl border-[6px] border-white shadow-xl">
              <div className="relative aspect-[4/3]">
                <Image src={aboutSmall.thumb.src} alt="Timber interior of a home in Allapra" fill sizes="300px" className="object-cover" />
              </div>
            </div>
          </div>
          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <p className="eyebrow">About Ecostone</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Over 35 years of building experience, one dependable team.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                Ecostone Engineers &amp; Modelers is a partnership construction firm based in Kakkanad, Ernakulam. Our
                managing partner, {site.managingPartner}, brings more than 35 years of experience across commercial,
                residential and industrial projects.
              </p>
              <p>
                In the last five years we have completed over 25 projects for corporate regional offices, schools and
                private developers, from structural execution to complete turnkey delivery including electrical,
                plumbing and interiors.
              </p>
            </div>
            <Link href="/services/" className="btn-primary mt-8">
              What we do <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section className="section bg-mist">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div data-reveal>
              <p className="eyebrow">Services</p>
              <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
                Everything a building needs, under one roof.
              </h2>
            </div>
            <Link href="/services/" className="btn-outline shrink-0 self-start sm:self-auto">
              All services <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug} data-reveal style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}>
                <Link
                  href={`/services/#${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-transparent bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:shadow-[0_20px_50px_-24px_rgba(46,85,181,0.45)]"
                >
                  <span className="grid size-14 place-items-center rounded-xl bg-brand-light text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <ServiceIcon name={s.icon} className="size-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed">{s.short}</p>
                  <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand">
                    Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Featured projects ───────── */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div data-reveal>
              <p className="eyebrow">Featured work</p>
              <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight sm:text-4xl">Projects we&apos;re proud of.</h2>
            </div>
            <div className="flex gap-3">
              <Link href="/projects/ongoing/" className="btn-outline">
                Ongoing
              </Link>
              <Link href="/projects/completed/" className="btn-primary">
                Completed <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {featured.map((p, i) => (
              <li key={p.slug} data-reveal style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Why Ecostone ───────── */}
      <section className="section bg-ink text-white/75">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div data-reveal>
              <p className="eyebrow text-brand-light">Why Ecostone</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                The people who plan your project are the people who build it.
              </h2>
            </div>
            <p data-reveal className="max-w-lg text-base leading-relaxed lg:justify-self-end">
              Our own engineers, trades and equipment mean fewer hand-offs, tighter quality control and a schedule we
              can actually commit to.
            </p>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-ink p-7 sm:p-9">
                <Icon className="size-8 text-brand-light" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
                <p className="mt-3 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Clients ───────── */}
      <section className="border-b border-line py-14">
        <div className="container-x">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate">
            Trusted by corporate, institutional and private clients
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {clients.map((c) => (
              <li key={c} className="font-display text-base font-bold text-ink/45 transition-colors hover:text-ink sm:text-lg">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABand />
    </>
  );
}
