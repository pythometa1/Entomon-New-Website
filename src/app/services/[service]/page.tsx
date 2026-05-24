import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, Clock, Shield } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustBar } from "@/components/TrustBar";
import { PricingTable } from "@/components/PricingTable";
import { LocalityGrid } from "@/components/LocalityGrid";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ServiceSchema } from "@/components/schema/Service";
import { LocalBusinessSchema } from "@/components/schema/LocalBusiness";
import {
  SERVICES,
  getService,
  getServiceFaqs,
  getReviewsForService,
} from "@/data/loader";
import { SITE, telLink, whatsappLink } from "@/data/site";

interface ServicePageProps {
  params: { service: string };
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = getService(params.service);
  if (!service) return {};

  const warrantyHook =
    service.warrantyMonths >= 12
      ? ` | ${service.warrantyMonths / 12}-Yr Warranty`
      : service.warrantyMonths > 0
      ? ` | ${service.warrantyMonths}-Day Callback`
      : "";

  const title = `${service.name} in Pune${warrantyHook} | ₹${service.priceFrom.toLocaleString(
    "en-IN"
  )} — Entomon`;

  const description = `Govt-licensed ${service.name.toLowerCase()} in Pune from ₹${service.priceFrom.toLocaleString(
    "en-IN"
  )} ${service.priceUnit}. ${service.tagline}. Free inspection. Call ${SITE.phoneDisplay}.`;

  return {
    title,
    description,
    keywords: service.metaKeywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title,
      description,
      url: `/services/${service.slug}`,
      images: [service.icon],
    },
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = getService(params.service);
  if (!service) notFound();

  const faqItems = getServiceFaqs(service.slug).map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  const reviews = getReviewsForService(service.slug);

  return (
    <>
      <ServiceSchema service={service} />
      <LocalBusinessSchema />

      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.name, href: `/services/${service.slug}` },
        ]}
      />

      <section className="container mx-auto pt-8 pb-12">
        <div className="grid md:grid-cols-[1fr_220px] gap-8 items-start">
          <div>
            <h1 className="font-primary text-3xl sm:text-4xl font-bold text-brand-700">
              {service.name} Services in Pune
            </h1>
            <p className="mt-4 text-lg text-body/80">{service.tagline}</p>
            <p className="mt-3 text-body/70">
              Entomon&apos;s {service.shortName.toLowerCase()} treatment in Pune
              starts at ₹{service.priceFrom.toLocaleString("en-IN")} {service.priceUnit}.
              We use {service.treatmentMethod.toLowerCase()} with{" "}
              {service.chemicalsUsed.slice(0, 2).join(" and ")} —
              CIB&amp;RC-registered formulations safe for residential use.
              {service.warrantyMonths >= 12
                ? ` Every treatment carries a ${service.warrantyMonths / 12}-year warranty.`
                : service.warrantyMonths > 0
                ? ` Every treatment includes a ${service.warrantyMonths}-day free-callback guarantee.`
                : ""}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={telLink}
                className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-5 py-3 font-semibold text-white shadow-primary hover:bg-brand-700 transition"
              >
                Book Inspection — Call {SITE.phoneDisplay}
              </a>
              <a
                href={whatsappLink(
                  `Hi Entomon, I need ${service.name} in Pune. Please share a quote.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-brand-500 bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50 transition"
              >
                WhatsApp for Quote
              </a>
            </div>
          </div>

          <div className="bg-brand-50 border border-brand-100 rounded-lg p-4">
            <Image
              src={service.icon}
              alt={`${service.name} in Pune`}
              width={200}
              height={200}
              className="mx-auto"
            />
            <dl className="mt-4 text-xs text-body/70 space-y-2">
              <div className="flex justify-between">
                <dt>From</dt>
                <dd className="font-semibold text-brand-700">
                  ₹{service.priceFrom.toLocaleString("en-IN")} {service.priceUnit}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>Duration</dt>
                <dd className="font-semibold">{service.durationMinutes} min</dd>
              </div>
              <div className="flex justify-between">
                <dt>Warranty</dt>
                <dd className="font-semibold">
                  {service.warrantyMonths >= 12
                    ? `${service.warrantyMonths / 12} year${service.warrantyMonths === 12 ? "" : "s"}`
                    : service.warrantyMonths > 0
                    ? `${service.warrantyMonths} days callback`
                    : "—"}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="container mx-auto py-12 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-primary text-2xl font-bold text-brand-700 flex items-center gap-2">
            <AlertTriangle size={22} className="text-brand-500" /> Common signs of {service.pestType} infestation
          </h2>
          <ul className="mt-4 space-y-2 text-body/80">
            {service.commonSigns.map((sign, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 size={18} className="mt-0.5 text-brand-500 shrink-0" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-primary text-2xl font-bold text-brand-700 flex items-center gap-2">
            <Clock size={22} className="text-brand-500" /> Our 3-step treatment process
          </h2>
          <ol className="mt-4 space-y-3 text-body/80">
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

      <section className="container mx-auto pb-12">
        <h2 className="font-primary text-2xl font-bold text-brand-700 flex items-center gap-2">
          <Shield size={22} className="text-brand-500" /> Chemicals &amp; safety
        </h2>
        <p className="mt-3 text-body/80 max-w-3xl">
          We use {service.chemicalsUsed.join(", ")} — all CIB&amp;RC-registered
          for residential application. {service.treatmentMethod} is the most
          effective protocol for {service.pestType.toLowerCase()} in Indian
          conditions. Your technician will share specific re-entry and pet/child
          safety guidance before starting treatment.
        </p>
      </section>

      <PricingTable
        title={`${service.name} Prices in Pune`}
        caption={`Prices for ${service.name.toLowerCase()} by property size. All figures in INR, exclusive of 18% GST.`}
      />

      <LocalityGrid
        title={`${service.name} — Pune Areas We Cover`}
        serviceSlug={service.slug}
      />

      {reviews.length ? (
        <TestimonialCarousel
          title={`Recent ${service.shortName} reviews from Pune`}
          limit={6}
        />
      ) : null}

      {faqItems.length ? (
        <FAQAccordion
          title={`${service.name} FAQs`}
          items={faqItems}
        />
      ) : null}

      <section className="container mx-auto py-12">
        <h2 className="font-primary text-2xl font-bold text-brand-700">
          Related services
        </h2>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {SERVICES.filter((s) => s.slug !== service.slug)
            .slice(0, 4)
            .map((s) => (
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
    </>
  );
}
