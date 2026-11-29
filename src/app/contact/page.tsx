import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Ecostone Engineers & Modelers in Kakkanad, Ernakulam for construction, turnkey, renovation and design enquiries. Call +91 94464 67632.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;

  return (
    <>
      <PageHeader
        title="Let's talk about your project."
        eyebrow="Contact"
        intro="Call, WhatsApp or send an enquiry. We'll get back to you within one working day."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          <ContactForm />

          <aside className="space-y-4">
            <a
              href={`tel:${site.phones[0].tel}`}
              className="flex items-center gap-4 rounded-2xl bg-brand p-6 text-white transition-colors hover:bg-brand-dark"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/15">
                <Phone className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-white/75">Call us</span>
                <span className="font-display text-lg font-bold">{site.phones[0].display}</span>
              </span>
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#25D366]/15 text-[#128C7E]">
                <WhatsAppIcon className="size-6" />
              </span>
              <span>
                <span className="block text-sm">WhatsApp</span>
                <span className="font-display text-lg font-bold text-ink">Chat with us</span>
              </span>
            </a>

            <div className="space-y-6 rounded-2xl bg-white p-6 sm:p-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                <div>
                  <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em]">Office</h2>
                  <address className="mt-2 not-italic leading-relaxed">
                    {site.name}
                    {site.address.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                <div>
                  <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em]">Phone</h2>
                  {site.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="mt-2 block hover:text-brand">
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em]">Email</h2>
                  <a href={`mailto:${site.email}`} className="mt-2 block break-all hover:text-brand">
                    {site.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                <div>
                  <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em]">Office hours</h2>
                  <p className="mt-2">{site.hours}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="container-x mt-10">
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <iframe
              src={mapSrc}
              title="Ecostone office location on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[360px] w-full sm:h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
