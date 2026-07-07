import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SITE, telLink } from "@/data/site";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export function CTASection({
  title = "Book a free inspection today. Same-day service across Pune.",
  subtitle = "Certified inspector, transparent plan, honest recommendation — with zero pressure to buy.",
}: CTASectionProps) {
  return (
    <section className="container mx-auto py-16">
      <div className="relative overflow-hidden rounded-3xl bg-brand p-10 text-white shadow-elegant sm:p-14">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
              Ready when you are
            </p>
            <h2 className="mt-3 max-w-xl font-primary text-3xl font-bold text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-lg text-sm text-white/75">{subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-brand-700 hover:opacity-90"
            >
              Book inspection
              <ArrowRight size={16} />
            </Link>
            <a
              href={telLink}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium hover:bg-white/10"
            >
              <Phone size={16} />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
