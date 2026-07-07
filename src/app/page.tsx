import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SITE, telLink, whatsappLink } from "@/data/site";
import { TrustBar } from "@/components/TrustBar";
import { ServiceGrid } from "@/components/ServiceGrid";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTASection } from "@/components/CTASection";
import { StatCounter } from "@/components/StatCounter";
import { Reveal } from "@/components/Reveal";
import { LocalBusinessSchema } from "@/components/schema/LocalBusiness";
import { getGeneralFaqs } from "@/data/loader";

const differentiators = [
  {
    title: "Transparent process",
    body: "Written scope, chemicals used, and service commitments — before we start.",
  },
  {
    title: "Licensed & audited",
    body: "Government license, CIB&RC-approved formulations, ISO-aligned SOPs.",
  },
  {
    title: "Free re-service",
    body: "If pests return within your service window, we come back — no extra charge.",
  },
  {
    title: "No hidden costs",
    body: "One inspection, one plan, one price. No push, no upsell.",
  },
];

export default function Home() {
  const faqItems = getGeneralFaqs().map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  return (
    <>
      <LocalBusinessSchema />

      {/* HERO — split layout: content box + fully visible photo */}
      <section className="relative min-h-[560px] overflow-hidden bg-brand text-white">
        {/* Full-bleed photo, left-weighted, fading behind the content box */}
        <div className="absolute inset-0">
          <Image
            src="/images/photos/hero-society.jpg"
            alt="Entomon technician treating a Pune property"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, transparent 30%, oklch(0.31 0.06 165 / 0.55) 50%, oklch(0.31 0.06 165 / 0.92) 68%, oklch(0.31 0.06 165 / 0.98) 85%)",
            }}
          />
        </div>

        <div className="relative container mx-auto flex min-h-[560px] items-center py-14 sm:py-20">
          <div className="grid w-full lg:grid-cols-2">
            <div />
            {/* Content box — frosted glass over the photo */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                Pune&apos;s premium pest control
              </span>
              <h1 className="mt-5 font-primary text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
                Trusted pest control, done{" "}
                <span className="text-accent">right the first time.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base text-white/80 sm:text-lg">
                Govt-licensed treatments for homes and businesses across Pune —
                termite, cockroach, bed bug, mosquito, rodent and more, with
                same-day service.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-brand-700 shadow-elegant hover:opacity-90"
                >
                  Book free inspection
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white shadow-elegant hover:opacity-90"
                >
                  <MessageCircle size={16} />
                  WhatsApp us
                </a>
                <a
                  href={telLink}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium hover:bg-white/10"
                >
                  <Phone size={16} />
                  Call us
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-accent" />
                  Govt-licensed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-accent" />
                  Free re-service window
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Real work gallery */}
      <section className="container mx-auto pt-20">
        <Reveal className="mb-10 max-w-2xl">
          <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
            Real work, real Pune homes
          </p>
          <h2 className="mt-3 font-primary text-3xl font-bold text-balance sm:text-4xl text-brand-700">
            From high-rise societies to standalone bungalows.
          </h2>
          <p className="mt-3 text-body/70">
            Uniformed technicians, tamper-proof equipment, written reports —
            the same standard whether we&apos;re treating a 2BHK kitchen or
            fogging a 40-tower gated community.
          </p>
        </Reveal>
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-6 sm:grid-rows-2 sm:h-[520px]">
            <div className="group relative overflow-hidden rounded-3xl sm:col-span-4 sm:row-span-2">
              <Image
                src="/images/photos/action-fogging.jpg"
                alt="Mosquito fogging in a Pune residential society"
                fill
                sizes="(max-width: 640px) 100vw, 66vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <p className="font-primary text-lg font-semibold text-white">
                  Society mosquito fogging
                </p>
                <p className="text-sm text-white/80">
                  Monthly AMC across Pune societies
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl sm:col-span-2">
              <Image
                src="/images/photos/action-kitchen.jpg"
                alt="Cockroach gel bait application in a modern kitchen"
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <p className="font-primary text-sm font-semibold text-white">
                  Kitchen gel-baiting
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl sm:col-span-2">
              <Image
                src="/images/photos/action-termite.jpg"
                alt="Termite mud-tube inspection at a Pune home"
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <p className="font-primary text-sm font-semibold text-white">
                  Termite inspection
                </p>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="group relative overflow-hidden rounded-3xl">
              <Image
                src="/images/photos/action-bedbug.jpg"
                alt="Bed bug mattress treatment"
                width={1280}
                height={960}
                className="h-56 w-full object-cover sm:h-72 transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <p className="font-primary text-base font-semibold text-white">
                  Bed bug — 2-round therapy
                </p>
                <p className="text-xs text-white/80">
                  Mattress, headboard &amp; seams
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl">
              <Image
                src="/images/photos/family-handover.jpg"
                alt="Entomon technician handing over service certificate to family"
                width={1280}
                height={960}
                className="h-56 w-full object-cover sm:h-72 transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <p className="font-primary text-base font-semibold text-white">
                  Written service certificate
                </p>
                <p className="text-xs text-white/80">
                  Handed over on every visit
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Services bento */}
      <section className="container mx-auto py-20">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
              Services
            </p>
            <h2 className="mt-3 font-primary text-3xl font-bold text-balance sm:text-4xl text-brand-700">
              Every pest, one specialist team.
            </h2>
            <p className="mt-3 text-body/70">
              Nine specialised treatments — residential, commercial and
              pre-construction. Explore what fits your problem.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <ServiceGrid limit={6} />
        </Reveal>
      </section>

      {/* Stats */}
      <section className="bg-cream py-16">
        <div className="container mx-auto grid grid-cols-2 gap-8 sm:grid-cols-4">
          <StatCounter
            value={SITE.yearsInBusiness}
            suffix="+"
            label="Years serving Pune"
          />
          <StatCounter
            value={SITE.stats.treatmentsCompleted}
            suffix="+"
            label="Treatments delivered"
          />
          <StatCounter value={5} suffix="/5" label="Google rating" />
          <StatCounter value={96} suffix="%" label="Return-customer rate" />
        </div>
      </section>

      {/* Why us / differentiators */}
      <section className="container mx-auto py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
              Why Entomon
            </p>
            <h2 className="mt-3 font-primary text-3xl font-bold text-balance sm:text-4xl text-brand-700">
              A different standard for pest control in India.
            </h2>
            <p className="mt-4 text-body/70">
              Most companies sell fear and hidden costs. We sell a written
              plan, licensed chemicals, and a follow-up commitment you can
              actually count on.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delayMs={i * 80}>
                <div className="bento-card h-full p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-white">
                    <CheckCircle2 size={20} />
                  </span>
                  <h3 className="mt-5 font-primary text-lg font-semibold text-body">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-sm text-body/70">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="container mx-auto pb-8">
        <Reveal>
          <TestimonialCarousel />
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="container mx-auto max-w-4xl py-20">
        <Reveal>
          <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent text-center">
            Frequently asked
          </p>
          <h2 className="mt-3 text-center font-primary text-3xl font-bold text-balance sm:text-4xl text-brand-700">
            Questions we love answering.
          </h2>
        </Reveal>
        <div className="mt-10">
          <FAQAccordion items={faqItems} bare />
        </div>
      </section>

      <CTASection />
    </>
  );
}
