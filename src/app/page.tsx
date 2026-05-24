import Image from "next/image";
import Link from "next/link";
import { SITE, telLink, whatsappLink } from "@/data/site";
import { TrustBar } from "@/components/TrustBar";
import { PricingTable } from "@/components/PricingTable";
import { LocalityGrid } from "@/components/LocalityGrid";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { LocalBusinessSchema } from "@/components/schema/LocalBusiness";
import { getGeneralFaqs, SERVICES } from "@/data/loader";

export default function Home() {
  const faqItems = getGeneralFaqs().map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  return (
    <>
      <LocalBusinessSchema />

      <section className="bg-gradient-to-br from-brand-50 via-white to-brand-100">
        <div className="container mx-auto pt-12 pb-16 text-center">
          <Image
            src="/images/Navbar/logo.webp"
            alt={`${SITE.name} logo`}
            width={100}
            height={100}
            priority
            className="mx-auto rounded-full shadow-primary"
          />

          <h1 className="mt-6 font-primary text-3xl sm:text-5xl font-bold text-brand-700">
            Trusted Pest Control Services in Pune
          </h1>

          <p className="mt-4 text-base sm:text-lg text-body/70 max-w-2xl mx-auto">
            Govt-licensed treatments for termite, cockroach, bed bug, mosquito,
            rodent and more — starting ₹799. 5-year termite warranty.
            Same-day service across {SITE.address.city}.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={telLink}
              className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-6 py-3 font-semibold text-white shadow-primary transition hover:bg-brand-700"
            >
              Call {SITE.phoneDisplay}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border-2 border-brand-500 bg-white px-6 py-3 font-semibold text-brand-700 transition hover:bg-brand-50"
            >
              WhatsApp Free Quote
            </a>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="container mx-auto py-12">
        <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-6">
          Our Services
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="block rounded-lg border border-brand-100 bg-white p-4 hover:border-brand-500 hover:bg-brand-50 transition"
            >
              <div className="relative w-full aspect-square mb-2">
                <Image
                  src={s.icon}
                  alt={`${s.name} in Pune`}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-contain"
                />
              </div>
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

      <LocalityGrid />

      <TestimonialCarousel />

      <FAQAccordion items={faqItems} />
    </>
  );
}
