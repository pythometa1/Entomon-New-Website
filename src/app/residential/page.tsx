import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Home,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SITE, telLink, whatsappLink } from "@/data/site";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Breadcrumb } from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Residential Pest Control in Pune — Entomon",
  description:
    "Pest control designed for Pune homes, apartments and gated societies. Kitchen-safe cockroach gel, termite, mosquito, bed bug and rodent treatments.",
  alternates: { canonical: "/residential" },
};

const highlights = [
  {
    icon: CheckCircle2,
    title: "Family-safe formulations",
    body: "Low-odour, low-exposure chemicals — safe for children and pets once dry.",
  },
  {
    icon: ShieldCheck,
    title: "No vacating required",
    body: "Most home treatments happen with you at home. Only the treated area is off-limits briefly.",
  },
  {
    icon: Sparkles,
    title: "Kitchen-safe cockroach gel",
    body: "No spraying on counters. Micro-drops of gel bait wipe out the colony in 7–10 days.",
  },
];

const faqs = [
  {
    question: "Do you serve gated societies and apartment complexes?",
    answer:
      "Yes — from single flats to large societies. We offer monthly AMC plans for common areas, mosquito fogging and rodent control.",
  },
  {
    question: "Is the treatment safe for infants and pets?",
    answer:
      "Yes. We use CIB&RC-approved, low-odour formulations that are safe once surfaces are dry (about 60–90 minutes).",
  },
  {
    question: "How soon can a technician visit my home?",
    answer:
      "Same-day service across Pune in most cases. Book by 2 PM for a same-day slot; otherwise within 24 hours.",
  },
];

export default function ResidentialPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Residential", href: "/residential" },
        ]}
      />

      <section className="relative overflow-hidden bg-brand text-white">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "linear-gradient(180deg, oklch(0.22 0.05 165 / 0.85), oklch(0.16 0.04 165 / 0.95)), url(/images/photos/family-handover.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container mx-auto py-20 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            <Home size={14} /> Residential flow
          </span>
          <h1 className="mt-5 max-w-3xl font-primary text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
            Pest control designed for Pune homes and families.
          </h1>
          <p className="mt-5 max-w-2xl text-white/80 sm:text-lg">
            Apartments, bungalows and gated societies. Family-safe treatments,
            kitchen-safe cockroach gel, mosquito fogging, bed bug and rodent
            control — delivered by uniformed technicians with a written scope
            on every visit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-brand-700 hover:opacity-90"
            >
              Book home inspection <ArrowRight size={16} />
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
            Why homes choose us
          </p>
          <h2 className="mt-3 font-primary text-3xl font-bold text-balance sm:text-4xl text-brand-700">
            Modern treatments, made for the way you live.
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
            Home treatments
          </p>
          <h2 className="mt-3 font-primary text-3xl font-bold text-balance sm:text-4xl text-brand-700">
            Every pest a Pune home faces.
          </h2>
        </Reveal>
        <ServiceGrid segment="residential" />
      </section>

      <section className="container mx-auto py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { img: "/images/photos/action-kitchen.jpg", label: "Kitchen gel-baiting" },
            { img: "/images/photos/action-bedbug.jpg", label: "Bed bug — 2-round therapy" },
            { img: "/images/photos/action-termite.jpg", label: "Termite inspection" },
          ].map((it) => (
            <div key={it.label} className="relative overflow-hidden rounded-3xl">
              <Image
                src={it.img}
                alt={it.label}
                width={1280}
                height={960}
                className="h-56 w-full object-cover sm:h-64"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <p className="font-primary text-sm font-semibold text-white">
                  {it.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto max-w-4xl pb-16">
        <h2 className="font-primary text-3xl font-bold text-brand-700">
          Residential FAQs
        </h2>
        <div className="mt-6">
          <FAQAccordion items={faqs} bare />
        </div>
      </section>

      <CTASection />
    </>
  );
}
