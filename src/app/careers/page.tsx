import type { Metadata } from "next";
import { Briefcase, Clock, Mail, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { careersEmail, openings, roles } from "@/data/careers";
import { whatsappLink } from "@/data/site";
import { mainPhoto } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build your career with Ecostone Engineers & Modelers. We hire site engineers, supervisors and skilled construction trades based in Ernakulam, for sites in Kerala and beyond.",
  alternates: { canonical: "/careers/" },
};

export default function CareersPage() {
  const mailto = `mailto:${careersEmail}?subject=${encodeURIComponent("Job application: ")}`;

  return (
    <>
      <PageHeader
        title="Build with us."
        eyebrow="Careers"
        intro="We are a hands-on team of engineers and skilled trades. If you take pride in good work, we'd like to hear from you."
        photo={mainPhoto("Ongoing/commercial_njarackal").hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow">Open positions</p>
            {openings.length > 0 ? (
              <ul className="mt-6 space-y-4">
                {openings.map((o) => (
                  <li key={o.title} className="rounded-2xl border border-line p-6">
                    <h2 className="text-xl font-bold">{o.title}</h2>
                    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      <span className="flex items-center gap-1.5"><MapPin className="size-4" aria-hidden /> {o.location}</span>
                      <span className="flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> {o.type}</span>
                      <span className="flex items-center gap-1.5"><Briefcase className="size-4" aria-hidden /> {o.experience}</span>
                    </p>
                    <p className="mt-3 leading-relaxed">{o.description}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">No advertised openings right now.</h2>
                <p className="mt-5 text-base leading-relaxed sm:text-lg">
                  We are always glad to hear from skilled people. Send us your CV with the role you are interested in,
                  and we will contact you when a suitable position opens on one of our sites.
                </p>
              </>
            )}

            <h3 className="mt-12 text-sm font-semibold uppercase tracking-[0.15em] text-slate">Roles we regularly hire</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {roles.map((r) => (
                <li key={r} className="rounded-full border border-line px-4 py-2 text-sm text-ink">
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-2xl bg-mist p-8 sm:p-10">
            <h2 className="text-2xl font-bold">How to apply</h2>
            <p className="mt-3 leading-relaxed">
              Email your CV with your name, phone number, the role you are applying for and your years of experience.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <a href={mailto} className="btn-primary py-4">
                <Mail className="size-4" aria-hidden /> Email your CV
              </a>
              <a
                href={whatsappLink("Hello Ecostone, I would like to apply for a job.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline py-4"
              >
                <WhatsAppIcon className="size-4" /> Ask on WhatsApp
              </a>
            </div>
            <p className="mt-6 break-all text-sm">{careersEmail}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
