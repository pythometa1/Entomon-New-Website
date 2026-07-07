import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustBar } from "@/components/TrustBar";
import { ProcessSteps } from "@/components/ProcessSteps";
import { LocalityGrid } from "@/components/LocalityGrid";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { LocalBusinessSchema } from "@/components/schema/LocalBusiness";
import { LOCALITIES, SERVICES, getGeneralFaqs } from "@/data/loader";
import { telLink, whatsappLink, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Pest Control in Pune | Govt-Licensed — Entomon",
  description:
    "Trusted pest control across all 60+ Pune localities. Termite, cockroach, bed bug, mosquito, rodent treatment. Free inspection.",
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

      <PageHero
        eyebrow="Pune-Wide Coverage"
        title="Pest Control Services Across Pune"
        subtitle={
          <>
            Entomon serves all 60+ Pune localities — from the IT corridor at
            Hinjewadi and Kharadi, to the older neighbourhoods of Aundh,
            Kothrud and Erandwane, to the PCMC belt covering Pimpri-Chinchwad,
            Nigdi and Chakan. Same-day inspections, transparent process,
            CIB&amp;RC-registered chemicals, and a real guarantee if pests
            return.
          </>
        }
      >
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-brand-700 shadow-elegant hover:bg-cream transition"
          >
            Call {SITE.phoneDisplay}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-5 py-3 font-semibold text-white hover:bg-white/10 transition"
          >
            WhatsApp for Free Quote
          </a>
        </div>
      </PageHero>

      <TrustBar />

      <Reveal>
        <section className="container mx-auto py-12">
          <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-6">
            Services available across Pune
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="bento-card block p-3"
              >
                <div className="font-semibold text-brand-700 text-sm">
                  {s.name}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <ProcessSteps />
      </Reveal>

      <Reveal>
        <LocalityGrid
          title={`Pest Control in ${LOCALITIES.length}+ Pune Localities`}
        />
      </Reveal>

      <Reveal>
        <TestimonialCarousel />
      </Reveal>

      <FAQAccordion items={faqItems} />

      <CTASection />
    </>
  );
}
