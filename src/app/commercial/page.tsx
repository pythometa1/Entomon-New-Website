import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileCheck2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { SITE, telLink, whatsappLink } from "@/data/site";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Breadcrumb } from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Commercial Pest Control in Pune — Entomon",
  description:
    "AMC pest control plans for restaurants, offices, clinics, hotels, warehouses and builders in Pune. HACCP-ready plans and audit-grade reports.",
  alternates: { canonical: "/commercial" },
};

const highlights = [
  {
    icon: FileCheck2,
    title: "Audit-grade reports",
    body: "Documented treatment reports accepted by HACCP, FSSAI and ISO auditors.",
  },
  {
    icon: Clock,
    title: "Flexible scheduling",
    body: "After-hours and weekend visits so your business is never disrupted during service.",
  },
  {
    icon: ShieldCheck,
    title: "Pre-construction certification",
    body: "Signed and stamped anti-termite completion certificates accepted by lenders.",
  },
];

const faqs = [
  {
    question: "Do you offer monthly AMC contracts?",
    answer:
      "Yes — restaurants, offices, warehouses and societies typically run on monthly or quarterly AMC plans with a fixed visit schedule.",
  },
  {
    question: "Can you provide documentation for our auditors?",
    answer:
      "Yes. Every visit includes a written treatment report you can share with HACCP, FSSAI or ISO auditors, or with lenders for pre-construction certification.",
  },
  {
    question: "Can you work outside business hours?",
    answer:
      "Yes — we schedule after-hours and weekend visits for kitchens, warehouses and offices so operations are never disrupted.",
  },
];

export default function CommercialPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Commercial", href: "/commercial" },
        ]}
      />

      <section className="relative overflow-hidden bg-brand text-white">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "linear-gradient(180deg, oklch(0.22 0.05 165 / 0.85), oklch(0.16 0.04 165 / 0.95)), url(/images/photos/action-fogging.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container mx-auto py-20 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            <Building2 size={14} /> Commercial flow
          </span>
          <h1 className="mt-5 max-w-3xl font-primary text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
            Audit-ready pest control for Pune businesses.
          </h1>
          <p className="mt-5 max-w-2xl text-white/80 sm:text-lg">
            Restaurants, offices, clinics, hotels, warehouses and builders.
            HACCP-ready plans, monthly AMCs, pre-construction anti-termite and
            audit-grade reports on every visit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-brand-700 hover:opacity-90"
            >
              Book business inspection <ArrowRight size={16} />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium hover:bg-white/10"
            >
              <MessageCircle size={16} /> WhatsApp us
            </a>
            <a
              href={telLink}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium hover:bg-white/10"
            >
              <Phone size={16} /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="container mx-auto py-16">
        <Reveal className="mb-10 max-w-2xl">
          <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
            Why businesses choose us
          </p>
          <h2 className="mt-3 font-primary text-3xl font-bold text-balance sm:text-4xl text-brand-700">
            Compliance-grade pest control, on your schedule.
          </h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((h) => (
            <div key={h.title} className="bento-card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500 text-white">
                <h.icon size={20} />
              </span>
              <h3 className="mt-4 font-primary text-lg font-semibold text-body">
                {h.title}
              </h3>
              <p className="mt-2 text-sm text-body/70">{h.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto pb-8">
        <Reveal className="mb-8 max-w-2xl">
          <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
            Business treatments
          </p>
          <h2 className="mt-3 font-primary text-3xl font-bold text-balance sm:text-4xl text-brand-700">
            Every pest a Pune business faces.
          </h2>
        </Reveal>
        <ServiceGrid segment="commercial" />
      </section>

      <section className="container mx-auto max-w-4xl py-16">
        <h2 className="font-primary text-3xl font-bold text-brand-700">
          Commercial FAQs
        </h2>
        <div className="mt-6">
          <FAQAccordion items={faqs} bare />
        </div>
      </section>

      <CTASection />
    </>
  );
}
