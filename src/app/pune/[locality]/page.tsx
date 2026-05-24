import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustBar } from "@/components/TrustBar";
import { PricingTable } from "@/components/PricingTable";
import { LocalityGrid } from "@/components/LocalityGrid";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { LocalBusinessSchema } from "@/components/schema/LocalBusiness";
import {
  LOCALITIES,
  getLocality,
  SERVICES,
  getLocalityFaqIds,
  resolveFaq,
  getReviewsForLocality,
} from "@/data/loader";
import { SITE, telLink, whatsappLink } from "@/data/site";

interface LocalityPageProps {
  params: { locality: string };
}

export function generateStaticParams() {
  return LOCALITIES.map((l) => ({ locality: l.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: LocalityPageProps): Metadata {
  const locality = getLocality(params.locality);
  if (!locality) return {};

  const title = `Pest Control in ${locality.name}, Pune | ₹799 | Same-Day Service`;
  const description = `Top-rated pest control in ${locality.name}, Pune (${locality.pincode}). Termite, cockroach, bed bug & mosquito treatment from ₹799. 5-yr warranty. Call ${SITE.phoneDisplay}.`;

  return {
    title,
    description,
    keywords: [
      `pest control ${locality.name.toLowerCase()}`,
      `pest control in ${locality.name.toLowerCase()} pune`,
      `termite control ${locality.name.toLowerCase()}`,
      `cockroach control ${locality.name.toLowerCase()}`,
      `bed bug treatment ${locality.name.toLowerCase()}`,
      `pest control near me ${locality.pincode}`,
    ],
    alternates: { canonical: `/pune/${locality.slug}` },
    openGraph: {
      title,
      description,
      url: `/pune/${locality.slug}`,
    },
  };
}

export default function LocalityPage({ params }: LocalityPageProps) {
  const locality = getLocality(params.locality);
  if (!locality) notFound();

  const faqItems = getLocalityFaqIds()
    .map((id) => resolveFaq(id, { locality }))
    .filter((f): f is { question: string; answer: string } => f !== null);

  const reviews = getReviewsForLocality(locality.slug);

  const nearbyLocalities = locality.nearbyAreas
    .map((slug) => LOCALITIES.find((l) => l.slug === slug))
    .filter((l): l is NonNullable<typeof l> => l !== undefined);

  const primaryServices = SERVICES.filter((s) =>
    locality.commonPestIssues.includes(s.slug.replace("-control", ""))
  ).slice(0, 4);

  return (
    <>
      <LocalBusinessSchema locality={locality} />

      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Pune", href: "/pune" },
          { name: locality.name, href: `/pune/${locality.slug}` },
        ]}
      />

      <section className="container mx-auto pt-8 pb-12">
        <div className="flex items-center gap-2 text-xs text-brand-700 font-semibold uppercase tracking-wide">
          <MapPin size={14} /> {locality.name}, Pune {locality.pincode}
        </div>
        <h1 className="mt-2 font-primary text-3xl sm:text-4xl font-bold text-brand-700">
          Pest Control Services in {locality.name}, Pune
        </h1>
        <p className="mt-4 text-lg text-body/80 max-w-3xl">{locality.blurb}</p>
        <p className="mt-3 text-body/70 max-w-3xl">
          Entomon&apos;s technicians serve {locality.name} ({locality.pincode}) and
          surrounding areas including{" "}
          {nearbyLocalities.map((l, i) => (
            <span key={l.slug}>
              <Link
                href={`/pune/${l.slug}`}
                className="text-brand-700 underline"
              >
                {l.name}
              </Link>
              {i < nearbyLocalities.length - 1 ? ", " : ""}
            </span>
          ))}
          . We typically reach {locality.name} the same day for free
          inspections, and offer the full Entomon warranty — 5 years on
          termite, 90-day callback on cockroach, bed bug, ant and rodent.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-5 py-3 font-semibold text-white shadow-primary hover:bg-brand-700 transition"
          >
            Call {SITE.phoneDisplay}
          </a>
          <a
            href={whatsappLink(
              `Hi Entomon, I need pest control in ${locality.name}, Pune. Please share a quote.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border-2 border-brand-500 bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50 transition"
          >
            WhatsApp Free Quote
          </a>
        </div>
      </section>

      <TrustBar />

      <section className="container mx-auto py-12 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-primary text-2xl font-bold text-brand-700">
            Common pests in {locality.name}
          </h2>
          <ul className="mt-4 space-y-2 text-body/80">
            {locality.commonPestIssues.map((pestSlug) => {
              const svc = SERVICES.find(
                (s) => s.slug.replace("-control", "") === pestSlug
              );
              if (!svc) return null;
              return (
                <li key={pestSlug} className="flex items-start gap-2">
                  <CheckCircle2 size={18} className="mt-0.5 text-brand-500 shrink-0" />
                  <span>
                    <Link
                      href={`/pune/${locality.slug}/${svc.slug}`}
                      className="font-semibold text-brand-700 underline"
                    >
                      {svc.name}
                    </Link>{" "}
                    — from ₹{svc.priceFrom.toLocaleString("en-IN")}{" "}
                    {svc.priceUnit}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h2 className="font-primary text-2xl font-bold text-brand-700">
            Landmarks we serve in {locality.name}
          </h2>
          <ul className="mt-4 space-y-2 text-body/80">
            {locality.landmarks.map((lm) => (
              <li key={lm} className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 text-brand-500 shrink-0" />
                <span>{lm}</span>
              </li>
            ))}
            <li className="flex items-start gap-2">
              <MapPin size={18} className="mt-0.5 text-brand-500 shrink-0" />
              <span>All residential societies, shops and offices in PIN {locality.pincode}</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="container mx-auto pb-12">
        <h2 className="font-primary text-2xl font-bold text-brand-700">
          {locality.name} — book a service
        </h2>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {SERVICES.map((s) => {
            const featured = primaryServices.some((p) => p.slug === s.slug);
            return (
              <Link
                key={s.slug}
                href={`/pune/${locality.slug}/${s.slug}`}
                className={`block rounded-md border p-3 transition ${
                  featured
                    ? "border-brand-500 bg-brand-50"
                    : "border-brand-100 bg-white hover:border-brand-500 hover:bg-brand-50"
                }`}
              >
                <div className="font-semibold text-brand-700 text-sm">
                  {s.name} in {locality.name}
                </div>
                <div className="text-xs text-body/60">
                  from ₹{s.priceFrom.toLocaleString("en-IN")}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <PricingTable
        title={`Pest Control Prices in ${locality.name}, Pune`}
        localityName={locality.name}
      />

      <LocalityGrid
        title={`Areas near ${locality.name}`}
        localities={nearbyLocalities}
      />

      {reviews.length ? (
        <TestimonialCarousel
          title={`Recent reviews from ${locality.name}`}
          limit={6}
        />
      ) : (
        <TestimonialCarousel />
      )}

      {faqItems.length ? (
        <FAQAccordion
          title={`Pest Control in ${locality.name} — FAQs`}
          items={faqItems}
        />
      ) : null}
    </>
  );
}
