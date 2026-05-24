import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustBar } from "@/components/TrustBar";
import { PricingTable } from "@/components/PricingTable";
import { LocalityGrid } from "@/components/LocalityGrid";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { LocalBusinessSchema } from "@/components/schema/LocalBusiness";
import { LOCALITIES, SERVICES, getGeneralFaqs } from "@/data/loader";
import { SITE, telLink, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Pest Control in Pune | ₹799 onwards | Govt-Licensed — Entomon",
  description:
    "Trusted pest control across all 60+ Pune localities. Termite, cockroach, bed bug, mosquito, rodent treatment from ₹799. Free inspection. 5-yr warranty.",
  alternates: { canonical: "/pune" },
};

export default function PuneHubPage() {
  const faqItems = getGeneralFaqs().map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  return (
    <>
      <LocalBusinessSchema />

      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Pune", href: "/pune" },
        ]}
      />

      <section className="container mx-auto pt-8 pb-12">
        <h1 className="font-primary text-3xl sm:text-4xl font-bold text-brand-700">
          Pest Control Services Across Pune
        </h1>
        <p className="mt-4 text-lg text-body/80 max-w-3xl">
          Entomon serves all 60+ Pune localities — from the IT corridor at
          Hinjewadi and Kharadi, to the older neighbourhoods of Aundh,
          Kothrud and Erandwane, to the PCMC belt covering Pimpri-Chinchwad,
          Nigdi and Chakan. Same-day inspections, transparent pricing,
          CIB&amp;RC-registered chemicals, and up to a 5-year warranty.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-5 py-3 font-semibold text-white shadow-primary hover:bg-brand-700 transition"
          >
            Call {SITE.phoneDisplay}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border-2 border-brand-500 bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50 transition"
          >
            WhatsApp for Free Quote
          </a>
        </div>
      </section>

      <TrustBar />

      <section className="container mx-auto py-12">
        <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-6">
          Services available across Pune
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="block rounded-md border border-brand-100 bg-white p-3 hover:border-brand-500 hover:bg-brand-50 transition"
            >
              <div className="font-semibold text-brand-700 text-sm">
                {s.name}
              </div>
              <div className="text-xs text-body/60">
                from ₹{s.priceFrom.toLocaleString("en-IN")}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <PricingTable />

      <LocalityGrid
        title={`Pest Control in ${LOCALITIES.length}+ Pune Localities`}
      />

      <TestimonialCarousel />

      <FAQAccordion items={faqItems} />
    </>
  );
}
