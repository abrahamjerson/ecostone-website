import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ServiceIcon from "@/components/ServiceIcon";
import CTABand from "@/components/CTABand";
import { processSteps, services } from "@/data/services";
import { machinery, team } from "@/data/site";
import { mainPhoto } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Building construction, turnkey projects, structural works, design and 3D visualisation, renovation and project management by Ecostone Engineers & Modelers, Kakkanad.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  const teamTotal = team.reduce((n, t) => n + t.count, 0);

  return (
    <>
      <PageHeader
        title="Construction services, end to end."
        eyebrow="Services"
        intro="From the first sketch to the final coat of paint, our engineers, architect and in-house trades handle every stage of your building."
        photo={mainPhoto("Completed/sensory_park_thrissur").hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* Quick jump links */}
      <nav aria-label="Services" className="sticky top-[72px] z-30 border-b border-line bg-white/95 backdrop-blur lg:top-20">
        <ul className="container-x flex gap-2 overflow-x-auto py-3">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="block rounded-full border border-line px-4 py-2 text-sm font-medium text-slate transition-colors hover:border-brand hover:text-brand"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="section space-y-20 sm:space-y-28">
        {services.map((s, i) => {
          const photo = mainPhoto(s.photo);
          return (
            <section key={s.slug} id={s.slug} className="container-x scroll-mt-40 lg:scroll-mt-44">
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <div data-reveal className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={photo.full.src} alt={s.title} fill sizes="(min-width: 1024px) 580px, 100vw" className="object-cover" />
                </div>
                <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
                  <span className="grid size-14 place-items-center rounded-xl bg-brand-light text-brand">
                    <ServiceIcon name={s.icon} className="size-7" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate">0{i + 1}</p>
                  <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{s.title}</h2>
                  <p className="mt-5 text-base leading-relaxed sm:text-lg">{s.description}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-ink">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* How we work */}
      <section className="section bg-mist">
        <div className="container-x">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-4 max-w-xl text-3xl font-bold sm:text-4xl">Five clear steps from idea to handover.</h2>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <li key={step.title} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties} className="rounded-2xl bg-white p-6">
                <span className="font-display text-4xl font-extrabold text-brand/20">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team & machinery */}
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Our team</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{teamTotal} people, all in-house.</h2>
            <p className="mt-4 leading-relaxed">
              Site-tested supervisors, shuttering carpenters, steel fixers, masons, tile layers, painters and fabricators,
              led by our engineers and architect.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {team.map((t) => (
                <li key={t.role} className="rounded-full border border-line px-4 py-2 text-sm">
                  <span className="font-semibold text-ink">{t.count}</span> {t.role}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Machinery</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Owned, not hired.</h2>
            <p className="mt-4 leading-relaxed">Our own equipment keeps sites moving without waiting on rentals.</p>
            <table className="mt-8 w-full text-left text-sm">
              <caption className="sr-only">Machinery owned by Ecostone</caption>
              <thead>
                <tr className="border-b-2 border-ink text-xs uppercase tracking-[0.15em] text-slate">
                  <th scope="col" className="py-3 font-semibold">Equipment</th>
                  <th scope="col" className="py-3 text-right font-semibold">Quantity / capacity</th>
                </tr>
              </thead>
              <tbody>
                {machinery.map((m) => (
                  <tr key={m.item} className="border-b border-line">
                    <td className="py-3 text-ink">{m.item}</td>
                    <td className="py-3 text-right font-semibold text-ink">{m.qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
