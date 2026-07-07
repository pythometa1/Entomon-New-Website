import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustBar } from "@/components/TrustBar";
import { PageHero } from "@/components/PageHero";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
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

  const title = `${service.name} in ${locality.name}, Pune | Book Today`;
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

      <PageHero
        eyebrow={`${locality.name}, Pune ${locality.pincode}`}
        title={`${service.name} in ${locality.name}, Pune`}
      >
        <div className="mt-8 grid md:grid-cols-[1fr_180px] gap-8 items-start text-left">
          <div>
            <p className="text-lg text-white/90">{locality.blurb}</p>
            <p className="mt-3 text-white/75">
              For {service.name.toLowerCase()} in {locality.name}, Entomon uses{" "}
              {service.treatmentMethod.toLowerCase()} with CIB&amp;RC-registered
              actives safe for residential use. If pests return within your
              service window, we come back and re-treat at no extra charge —
              the same guarantee every {locality.name} client gets.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={telLink}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-brand-700 shadow-elegant hover:bg-cream transition"
              >
                Call {SITE.phoneDisplay}
              </a>
              <a
                href={whatsappLink(
                  `Hi Entomon, I need ${service.name} in ${locality.name}, Pune. Please share a quote.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-5 py-3 font-semibold text-white hover:bg-white/10 transition"
              >
                WhatsApp Quote for {locality.name}
              </a>
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-3xl p-3 text-center">
            <Image
              src={service.icon}
              alt={`${service.name} in ${locality.name}`}
              width={140}
              height={140}
              className="mx-auto"
            />
            <div className="mt-2 text-xs text-white/70">Guarantee</div>
            <div className="font-primary text-lg font-bold text-white">
              Free re-service
            </div>
          </div>
        </div>
      </PageHero>

      <TrustBar />

      <Reveal>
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
                  <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-emerald text-white font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      {nearbyLocalities.length ? (
        <Reveal>
          <section className="container mx-auto py-12">
            <h2 className="font-primary text-2xl font-bold text-brand-700">
              {service.name} in areas near {locality.name}
            </h2>
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-sm">
              {nearbyLocalities.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/pune/${l.slug}/${service.slug}`}
                    className="bento-card block px-3 py-2"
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
        </Reveal>
      ) : null}

      <Reveal>
        <TestimonialCarousel
          title={`Recent ${service.shortName} reviews from Pune`}
          limit={6}
        />
      </Reveal>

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
                className="bento-card block px-3 py-2"
              >
                <div className="font-semibold text-brand-700">
                  {s.shortName} in {locality.name}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CTASection
        title={`Book ${service.name.toLowerCase()} in ${locality.name} today`}
      />
    </>
  );
}
