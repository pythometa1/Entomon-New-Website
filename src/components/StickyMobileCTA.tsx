import { Phone, MessageCircle, Calendar } from "lucide-react";
import Link from "next/link";
import { SITE, telLink, whatsappLink } from "@/data/site";

export function StickyMobileCTA() {
  return (
    <nav
      aria-label="Quick contact"
      className="md:hidden fixed bottom-3 left-3 right-3 z-40 rounded-2xl border border-brand-100 bg-white/95 backdrop-blur shadow-elegant"
    >
      <ul className="grid grid-cols-3 text-xs font-semibold">
        <li>
          <a
            href={telLink}
            className="flex flex-col items-center justify-center gap-1 py-3 rounded-l-2xl text-brand-700 hover:bg-cream"
          >
            <Phone size={20} /> Call
          </a>
        </li>
        <li>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-3 text-emerald-700 hover:bg-emerald-50"
          >
            <MessageCircle size={20} /> WhatsApp
          </a>
        </li>
        <li>
          <Link
            href="/contact"
            className="flex flex-col items-center justify-center gap-1 py-3 rounded-r-2xl text-white bg-brand-500"
          >
            <Calendar size={20} /> Free Inspection
          </Link>
        </li>
      </ul>
      {/* Spacer label so screen-readers know who they're calling */}
      <span className="sr-only">
        Call {SITE.phoneDisplay} or chat on WhatsApp
      </span>
    </nav>
  );
}
