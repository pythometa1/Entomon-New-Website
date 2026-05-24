import { Phone, MessageCircle, Calendar } from "lucide-react";
import Link from "next/link";
import { SITE, telLink, whatsappLink } from "@/data/site";

export function StickyMobileCTA() {
  return (
    <nav
      aria-label="Quick contact"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-brand-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
    >
      <ul className="grid grid-cols-3 text-xs font-semibold">
        <li>
          <a
            href={telLink}
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-brand-700 hover:bg-brand-50"
          >
            <Phone size={20} /> Call
          </a>
        </li>
        <li>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-green-700 hover:bg-green-50"
          >
            <MessageCircle size={20} /> WhatsApp
          </a>
        </li>
        <li>
          <Link
            href="/contact"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-white bg-brand-500"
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
