import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustBar } from "@/components/TrustBar";
import { PricingTable } from "@/components/PricingTable";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ServiceSchema } from "@/components/schema/Service";
import { LocalBusinessSchema } from "@/components/schema/LocalBusiness";
import {
  LOCALITIES,
  SERVICES,
  getLocality,
  getService,
  getServiceFaqs,
  getLocalityFaqIds,
  resolveFaq,
} from "@/data/loader";
import { SITE, telLink, whatsappLink } from "@/data/site";

interface ServiceLocalityPageProps {
  params: { locality: string; service: string };
}

export function generateStaticParams() {
  const out: { locality: string; service: string }[] = [];
  for (const locality of LOCALITIES) {
    for (const service of SERVICES) {
      out.push({ locality: locality.slug, service: service.slug });
    }
  }
  return out;
}

export const dynamicParams = false;

export function generateMetadata({
  params,
}: ServiceLocalityPageProps): Metadata {
  const locality = getLocality(params.locality);
  const service = getService(params.service);
  if (!locality || !service) return {};

  const title = `${service.name} in ${locality.name}, Pune | ₹${service.priceFrom.toLocaleString(
    "en-IN"
  )} | Book Today`;
  const description = `Trusted ${service.name.toLowerCase()} in ${locality.name}, Pune (${locality.pincode}). ${service.tagline}. Same-day service. Call ${SITE.phoneDisplay}.`;

  return {
    title,
    description,
    keywords: [
      `${service.shortName.toLowerCase()} control ${locality.name.toLowerCase()}`,
      `${service.name.toLowerCase()} ${locality.name.toLowerCase()}`,
      `${service.name.toLowerCase()} in ${locality.name.toLowerCase()} pune`,
      `${service.shortName.toLowerCase()} pest control near me ${locality.pincode}`,
    ],
    alternates: {
      canonical: `/pune/${locality.slug}/${service.slug}`,
    },
  };
}

export default function ServiceLocalityPage({
  params,
}: ServiceLocalityPageProps) {
  const locality = getLocality(params.locality);
  const service = getService(params.service);
  if (!locality || !service) notFound();

  const serviceFaqs = getServiceFaqs(service.slug).map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  const localityFaqs = getLocalityFaqIds()
    .slice(0, 2)
    .map((id) => resolveFaq(id, { locality, service }))
    .filter((f): f is { question: string; answer: string } => f !== null);

  const combinedFaqs = [...localityFaqs, ...serviceFaqs];

  const nearbyLocalities = locality.nearbyAreas
    .map((slug) => LOCALITIES.find((l) => l.slug === slug))
    .filter((l): l is NonNullable<typeof l> => l !== undefined);

  return (
    <>
      <ServiceSchema service={service} locality={locality} />
      <LocalBusinessSchema locality={locality} />

      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Pune", href: "/pune" },
          { name: locality.name, href: `/pune/${locality.slug}` },
          {
            name: service.shortName,
            href: `/pune/${locality.slug}/${service.slug}`,
          },
        ]}
      />

      <section className="container mx-auto pt-8 pb-12">
        <div className="grid md:grid-cols-[1fr_180px] gap-8 items-start">
          <div>
            <div className="flex items-center gap-2 text-xs text-brand-700 font-semibold uppercase tracking-wide">
              <MapPin size={14} /> {locality.name}, Pune {locality.pincode}
            </div>
            <h1 className="mt-2 font-primary text-3xl sm:text-4xl font-bold text-brand-700">
              {service.name} in {locality.name}, Pune
            </h1>
            <p className="mt-4 text-lg text-body/80">{locality.blurb}</p>
            <p className="mt-3 text-body/70">
              For {service.name.toLowerCase()} in {locality.name}, Entomon uses{" "}
              {service.treatmentMethod.toLowerCase()} with{" "}
              {service.chemicalsUsed.slice(0, 2).join(" and ")} — all
              CIB&amp;RC-registered actives safe for residential use. Pricing
              starts at ₹{service.priceFrom.toLocaleString("en-IN")}{" "}
              {service.priceUnit}, identical to our city-wide Pune rates with no
              locality premium.
              {service.warrantyMonths >= 12
                ? ` Every ${locality.name} booking carries a ${service.warrantyMonths / 12}-year warranty.`
                : service.warrantyMonths > 0
                ? ` Every ${locality.name} booking includes a ${service.warrantyMonths}-day free-callback.`
                : ""}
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
                  `Hi Entomon, I need ${service.name} in ${locality.name}, Pune. Please share a quote.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-brand-500 bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50 transition"
              >
                WhatsApp Quote for {locality.name}
              </a>
            </div>
          </div>

          <div className="bg-brand-50 border border-brand-100 rounded-lg p-3 text-center">
            <Image
              src={service.icon}
              alt={`${service.name} in ${locality.name}`}
              width={140}
              height={140}
              className="mx-auto"
            />
            <div className="mt-2 text-xs text-body/70">From</div>
            <div className="font-primary text-xl font-bold text-brand-700">
              ₹{service.priceFrom.toLocaleString("en-IN")}
            </div>
            <div className="text-xs text-body/60">{service.priceUnit}</div>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="container mx-auto py-12 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-primary text-2xl font-bold text-brand-700">
            Why {service.pestType.toLowerCase()} is an issue in {locality.name}
          </h2>
          <p className="mt-3 text-body/80">{locality.blurb}</p>
          <ul className="mt-4 space-y-2 text-body/80">
            {service.commonSigns.slice(0, 4).map((sign, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 size={18} className="mt-0.5 text-brand-500 shrink-0" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-primary text-2xl font-bold text-brand-700">
            Our treatment process
          </h2>
          <ol className="mt-3 space-y-3 text-body/80">
            {service.process.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="shrink-0 w-7 h-7 rounded-full bg-brand-500 text-white font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PricingTable
        title={`${service.name} Prices in ${locality.name}, Pune`}
        localityName={locality.name}
      />

      {nearbyLocalities.length ? (
        <section className="container mx-auto py-12">
          <h2 className="font-primary text-2xl font-bold text-brand-700">
            {service.name} in areas near {locality.name}
          </h2>
          <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-sm">
            {nearbyLocalities.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/pune/${l.slug}/${service.slug}`}
                  className="block rounded-md border border-brand-100 bg-white px-3 py-2 hover:border-brand-500 hover:bg-brand-50 transition"
                >
                  <div className="font-semibold text-brand-700">
                    {service.shortName} in {l.name}
                  </div>
                  <div className="text-[10px] text-body/50 uppercase tracking-wide">
                    PIN {l.pincode}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <TestimonialCarousel
        title={`Recent ${service.shortName} reviews from Pune`}
        limit={6}
      />

      {combinedFaqs.length ? (
        <FAQAccordion
          title={`${service.name} in ${locality.name} — FAQs`}
          items={combinedFaqs}
        />
      ) : null}

      <section className="container mx-auto py-12">
        <h2 className="font-primary text-2xl font-bold text-brand-700">
          Other services in {locality.name}
        </h2>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-sm">
          {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
            <li key={s.slug}>
              <Link
                href={`/pune/${locality.slug}/${s.slug}`}
                className="block rounded-md border border-brand-100 bg-white px-3 py-2 hover:border-brand-500 hover:bg-brand-50 transition"
              >
                <div className="font-semibold text-brand-700">
                  {s.shortName} in {locality.name}
                </div>
                <div className="text-[10px] text-body/50">
                  from ₹{s.priceFrom.toLocaleString("en-IN")}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
