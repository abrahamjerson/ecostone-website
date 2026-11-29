import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function CTABand({
  title = "Planning a project? Let's talk.",
  text = "Tell us what you have in mind. We'll visit the site, give honest advice and send a clear estimate.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="section">
      <div className="container-x">
        <div
          data-reveal
          className="relative overflow-hidden rounded-3xl bg-brand px-6 py-12 text-white sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-12"
        >
          {/* Decorative building lines echoing the logo */}
          <svg
            aria-hidden
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -right-10 -top-6 h-[130%] w-auto text-white/10"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
          >
            <path d="M20 200V95h45v105M65 200V40l45 25v135M110 200V70l35 30v100M145 200v-60h35v60" />
          </svg>
          <div className="relative max-w-xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">{title}</h2>
            <p className="mt-4 text-white/80">{text}</p>
          </div>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link href="/contact/" className="btn-light">
              Send an enquiry <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <a href={`tel:${site.phones[0].tel}`} className="btn-ghost-light">
              <Phone className="size-4" aria-hidden /> Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
