import type { Metadata } from "next";
import { Award, Handshake, HeartHandshake, Leaf, ShieldCheck, Users } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { StatCounter } from "@/components/StatCounter";
import { LocalBusinessSchema } from "@/components/schema/LocalBusiness";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `About ${SITE.legalName} | Pune's Trusted Pest Control Since ${SITE.founded}`,
  description: `Founded in ${SITE.founded}, ${SITE.legalName} is a govt-licensed pest control company serving all of Pune with CIB&RC-registered treatments and a real re-service guarantee.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Licensed & audited",
    body: "We work only with CIB&RC-approved chemicals and government-issued licenses. Documentation on request.",
  },
  {
    icon: Leaf,
    title: "Safer by default",
    body: "Low-odour, low-exposure formulations designed to be safe for children, pets and food-prep areas.",
  },
  {
    icon: Handshake,
    title: "Honest scope",
    body: "A written plan before we start. No pressure, no upsells, no surprises on the invoice.",
  },
  {
    icon: HeartHandshake,
    title: "Follow-ups we honour",
    body: "If pests return within your service window, we come back — free — until they don't.",
  },
];

export default function AboutPage() {
  return (
    <>
      <LocalBusinessSchema />

      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
      />

      <PageHero
        eyebrow="About us"
        title="Built on a simple standard: do it once, do it right."
        subtitle={`Entomon started in ${SITE.founded} because Pune deserved better than fear-selling and hidden costs. Today we serve ${SITE.stats.treatmentsCompleted.toLocaleString("en-IN")}+ homes, restaurants, offices and builders across the city.`}
      />

      <section className="container mx-auto max-w-4xl py-16">
        <div className="max-w-none">
          <p className="text-lg leading-relaxed text-body">
            Pest control in India is a crowded market — and honestly, most of
            it is average. Un-licensed technicians, banned chemicals, service
            promises that vanish the moment you call back.
          </p>
          <p className="mt-4 text-body/70">
            We built {SITE.name} to be the opposite. Every treatment comes
            with a written scope, licensed chemicals, and a follow-up
            commitment you can actually count on. Every technician is
            trained, background-verified and equipped with modern gear. And
            every job — from a studio apartment to a large society — gets the
            same attention.
          </p>
          <p className="mt-4 text-body/70">
            We&apos;re small enough to care, and big enough to show up the
            same day.
          </p>
        </div>
      </section>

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
          <StatCounter value={28} suffix="+" label="Neighborhoods covered" />
          <StatCounter value={5} suffix="/5" label="Google rating" />
        </div>
      </section>

      <section className="container mx-auto py-20">
        <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
          What we stand for
        </p>
        <h2 className="mt-3 max-w-2xl font-primary text-3xl font-bold text-balance sm:text-4xl text-brand-700">
          Values you can measure, not just read.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="bento-card p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500 text-white">
                <v.icon size={20} />
              </span>
              <h3 className="mt-5 font-primary text-lg font-semibold text-body">
                {v.title}
              </h3>
              <p className="mt-2 text-sm text-body/70">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto pb-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="bento-card p-6">
            <Award size={24} className="text-accent" />
            <h3 className="mt-3 font-primary text-lg font-semibold text-body">
              Government licensed
            </h3>
            <p className="mt-2 text-sm text-body/70">
              Registered pest control operator with valid state license —
              displayed on every invoice.
            </p>
          </div>
          <div className="bento-card p-6">
            <ShieldCheck size={24} className="text-accent" />
            <h3 className="mt-3 font-primary text-lg font-semibold text-body">
              CIB&amp;RC-approved
            </h3>
            <p className="mt-2 text-sm text-body/70">
              Only formulations approved by the Central Insecticides Board
              &amp; Registration Committee.
            </p>
          </div>
          <div className="bento-card p-6">
            <Users size={24} className="text-accent" />
            <h3 className="mt-3 font-primary text-lg font-semibold text-body">
              Trained team
            </h3>
            <p className="mt-2 text-sm text-body/70">
              Background-verified, uniformed technicians with continuous
              product and safety training.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
