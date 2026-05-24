import type { Metadata } from "next";
import { Award, Shield, Sparkles } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TrustBar } from "@/components/TrustBar";
import { LocalBusinessSchema } from "@/components/schema/LocalBusiness";
import { SITE, telLink } from "@/data/site";

export const metadata: Metadata = {
  title: `About ${SITE.legalName} | Pune's Trusted Pest Control Since ${SITE.founded}`,
  description: `Founded in ${SITE.founded}, ${SITE.legalName} is a govt-licensed pest control company serving all of Pune with CIB&RC-registered treatments and up to 5-year warranties.`,
  alternates: { canonical: "/about" },
};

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

      <section className="container mx-auto pt-8 pb-12">
        <h1 className="font-primary text-3xl sm:text-4xl font-bold text-brand-700">
          About {SITE.legalName}
        </h1>
        <p className="mt-4 text-lg text-body/80 max-w-3xl">
          {SITE.legalName} is a govt-licensed pest control company headquartered
          at {SITE.address.street}, {SITE.address.city} {SITE.address.pincode}.
          Founded in {SITE.founded}, we&apos;ve completed{" "}
          {SITE.stats.treatmentsCompleted.toLocaleString("en-IN")}+ treatments
          across {SITE.serviceArea.join(", ")} and the surrounding belt — for
          homes, housing societies, restaurants, hotels, hospitals,
          manufacturing units, and warehouses.
        </p>
      </section>

      <TrustBar />

      <section className="container mx-auto py-12 grid md:grid-cols-3 gap-6">
        <article className="bg-white border border-brand-100 rounded-lg p-5">
          <Award className="text-brand-500" size={28} />
          <h2 className="mt-3 font-primary text-lg font-bold text-brand-700">
            Govt-licensed &amp; insured
          </h2>
          <p className="mt-2 text-sm text-body/80">
            All actives we use are registered with the Central Insecticides
            Board &amp; Registration Committee (CIB&amp;RC). Our technicians
            carry valid licences and the business carries third-party
            liability insurance.
          </p>
        </article>
        <article className="bg-white border border-brand-100 rounded-lg p-5">
          <Shield className="text-brand-500" size={28} />
          <h2 className="mt-3 font-primary text-lg font-bold text-brand-700">
            5-year termite warranty
          </h2>
          <p className="mt-2 text-sm text-body/80">
            Termite treatments carry a 5-year warranty. Cockroach, bed-bug,
            rodent and ant treatments include a 90-day free-callback
            guarantee. Warranty cards are issued on the day of treatment.
          </p>
        </article>
        <article className="bg-white border border-brand-100 rounded-lg p-5">
          <Sparkles className="text-brand-500" size={28} />
          <h2 className="mt-3 font-primary text-lg font-bold text-brand-700">
            Eco-safer chemistry
          </h2>
          <p className="mt-2 text-sm text-body/80">
            We default to gel-bait and water-based residual sprays — odourless,
            no need to vacate, and safe around children and pets after the
            recommended drying time.
          </p>
        </article>
      </section>

      <section className="container mx-auto pb-16">
        <h2 className="font-primary text-2xl font-bold text-brand-700">
          Industries we serve in Pune
        </h2>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
          {[
            "Residential apartments & societies",
            "Bungalows & gated villas",
            "Restaurants & cafés",
            "Hotels & serviced apartments",
            "Hospitals & clinics",
            "Schools & colleges",
            "Office spaces & IT parks",
            "Manufacturing & MIDC units",
            "Warehouses & cold storage",
            "Retail stores & malls",
          ].map((seg) => (
            <li
              key={seg}
              className="rounded-md border border-brand-100 bg-white px-3 py-2 text-body/80"
            >
              {seg}
            </li>
          ))}
        </ul>
      </section>

      <section className="container mx-auto pb-16">
        <h2 className="font-primary text-2xl font-bold text-brand-700">
          Talk to us
        </h2>
        <p className="mt-2 text-body/80">
          Call{" "}
          <a href={telLink} className="text-brand-700 font-semibold underline">
            {SITE.phoneDisplay}
          </a>{" "}
          for a free same-day inspection across Pune and Pimpri-Chinchwad.
        </p>
      </section>
    </>
  );
}
