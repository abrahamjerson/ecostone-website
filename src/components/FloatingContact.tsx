import { Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import WhatsAppIcon from "./WhatsAppIcon";

// Always-visible WhatsApp button (all screens) plus a Call button on phones.
export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`tel:${site.phones[0].tel}`}
        aria-label="Call us"
        className="grid size-14 place-items-center rounded-full bg-brand text-white shadow-lg shadow-brand/30 transition-transform hover:scale-105 lg:hidden"
      >
        <Phone className="size-6" />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
