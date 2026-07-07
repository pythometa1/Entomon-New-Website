import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  FlaskConical,
  Home,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { LocalityGrid } from "@/components/LocalityGrid";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTASection } from "@/components/CTASection";
import { BookingForm } from "@/components/BookingForm";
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

  const title = `${service.name} in Pune — Entomon`;
  const description = `Govt-licensed ${service.name.toLowerCase()} in Pune. ${service.tagline}. Free inspection. Call ${SITE.phoneDisplay}.`;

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
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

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

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand text-white">
        <div
          aria-hidden
          className="absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
        />
        <div className="relative container mx-auto py-20 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm">
                <div className="relative h-8 w-8">
                  <Image src={service.icon} alt="" aria-hidden fill sizes="32px" className="object-contain" />
                </div>
                <span className="font-medium">{service.name}</span>
              </div>
              <h1 className="mt-5 font-primary text-4xl font-bold text-balance sm:text-5xl">
                {service.name} Services in Pune
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-white/90">
                {service.tagline}
              </p>
              <p className="mt-3 max-w-2xl text-white/75">
                Entomon&apos;s {service.shortName.toLowerCase()} treatment in
                Pune uses {service.treatmentMethod.toLowerCase()} with
                CIB&amp;RC-registered formulations safe for residential use.
                If pests return within your service window, we come back and
                re-treat at no extra charge.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-brand-700 hover:opacity-90"
                >
                  Book inspection <ArrowRight size={16} />
                </Link>
                <a
                  href={whatsappLink(
                    `Hi Entomon, I need ${service.name} in Pune. Please share a quote.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium hover:bg-white/10"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
                <a
                  href={telLink}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium hover:bg-white/10"
                >
                  <Phone size={16} /> Call
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative mx-auto h-48 w-48 rounded-3xl bg-white/[0.06] p-4 ring-1 ring-white/10 backdrop-blur-sm sm:h-56 sm:w-56">
                <Image
                  src={service.icon}
                  alt={service.name}
                  fill
                  sizes="224px"
                  className="object-contain p-4"
                />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                <FactCard
                  icon={
                    service.segments.includes("commercial") &&
                    !service.segments.includes("residential")
                      ? Building2
                      : Home
                  }
                  label="Best for"
                  value={service.segments
                    .map((s) => s[0].toUpperCase() + s.slice(1))
                    .join(" & ")}
                />
                <FactCard icon={Clock} label="Duration" value={`${service.durationMinutes} min`} />
                <FactCard icon={FlaskConical} label="Chemicals" value="CIB&RC-approved, low-odour" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signs */}
      <section className="container mx-auto py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
              Signs to watch for
            </p>
            <h2 className="mt-3 font-primary text-3xl font-bold text-brand-700">
              How to spot {service.pestType.toLowerCase()} infestation
            </h2>
            <p className="mt-4 text-body/70">
              Any one of these signs means it&apos;s time to book an
              inspection. Early treatment saves time, damage and money.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.commonSigns.map((sign) => (
              <li key={sign} className="bento-card flex items-start gap-3 p-5">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-500" />
                <span className="text-sm text-body">{sign}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="bg-cream py-16">
        <div className="container mx-auto">
          <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
            Our process
          </p>
          <h2 className="mt-3 font-primary text-3xl font-bold text-brand-700">
            How the treatment works
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <li key={step} className="bento-card p-6">
                <div className="font-primary text-3xl font-bold text-accent">
                  0{i + 1}
                </div>
                <p className="mt-3 text-sm text-body/80">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Chemicals, documentation & quick quote */}
      <section className="container mx-auto py-16">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="grid gap-4">
            <div className="bento-card p-8">
              <FlaskConical size={24} className="text-brand-700" />
              <h3 className="mt-4 font-primary text-xl font-semibold text-body">
                Chemicals used
              </h3>
              <p className="mt-2 text-sm text-body/70">
                All actives are CIB&amp;RC-registered, professional-grade
                formulations approved for residential application.
              </p>
            </div>
            <div className="bento-card p-8">
              <FileCheck2 size={24} className="text-brand-700" />
              <h3 className="mt-4 font-primary text-xl font-semibold text-body">
                Documentation
              </h3>
              <p className="mt-2 text-sm text-body/70">
                A detailed treatment report is shared after every visit — you
                can pass it on to owners, lenders or auditors as needed.
              </p>
            </div>
          </div>
          <BookingForm defaultService={service.name} />
        </div>
      </section>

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
        <section className="container mx-auto max-w-4xl pb-16">
          <h2 className="font-primary text-3xl font-bold text-brand-700">
            {service.name} FAQs
          </h2>
          <div className="mt-6">
            <FAQAccordion items={faqItems} bare />
          </div>
        </section>
      ) : null}

      {/* Related services */}
      <section className="container mx-auto pb-8">
        <h2 className="font-primary text-2xl font-bold text-brand-700">
          Other services you might need
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="bento-card group p-6">
              <div className="relative h-14 w-14">
                <Image src={o.icon} alt="" aria-hidden fill sizes="56px" className="object-contain" />
              </div>
              <h3 className="mt-3 font-primary text-lg font-semibold text-body">{o.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-body/70">{o.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                Read more <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CTASection title={`Ready to book ${service.name.toLowerCase()}?`} />
    </>
  );
}

function FactCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-accent">
        <Icon size={16} />
        {label}
      </div>
      <p className="mt-2 font-medium">{value}</p>
    </div>
  );
}
