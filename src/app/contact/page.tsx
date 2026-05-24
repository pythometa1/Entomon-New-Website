import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { BookingForm } from "@/components/BookingForm";
import { SITE, telLink, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Entomon Pune | Free Quote in 2 Minutes",
  description: `Get in touch with Entomon Pest Solutions, Pune. Call ${SITE.phoneDisplay}, email ${SITE.email}, or fill the form for a free same-day quote.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />

      <section className="container mx-auto pt-8 pb-12 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h1 className="font-primary text-3xl sm:text-4xl font-bold text-brand-700">
            Talk to Entomon Pune
          </h1>
          <p className="mt-4 text-lg text-body/80 max-w-prose">
            Tell us your pest issue and we&apos;ll get back with a free quote
            and a same-day inspection slot. Calls and WhatsApp messages are
            usually answered within 10 minutes between 08:00–21:00 IST.
          </p>

          <dl className="mt-8 space-y-4 text-body/80">
            <div className="flex items-start gap-3">
              <Phone className="text-brand-500 mt-0.5" size={20} />
              <div>
                <dt className="text-xs uppercase tracking-wide text-body/50">
                  Phone &amp; WhatsApp
                </dt>
                <dd>
                  <a
                    href={telLink}
                    className="font-semibold text-brand-700 hover:underline"
                  >
                    {SITE.phoneDisplay}
                  </a>{" "}
                  ·{" "}
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-700 underline"
                  >
                    WhatsApp
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="text-brand-500 mt-0.5" size={20} />
              <div>
                <dt className="text-xs uppercase tracking-wide text-body/50">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-semibold text-brand-700 hover:underline break-all"
                  >
                    {SITE.email}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="text-brand-500 mt-0.5" size={20} />
              <div>
                <dt className="text-xs uppercase tracking-wide text-body/50">
                  Office
                </dt>
                <dd className="font-semibold text-brand-700">
                  {SITE.address.street}, {SITE.address.city}{" "}
                  {SITE.address.pincode}
                </dd>
              </div>
            </div>
          </dl>

          <p className="mt-6 text-sm text-body/60">
            Service area: All of Pune and Pimpri-Chinchwad, including 60+
            localities from Hinjewadi and Wakad in the west, Kharadi and
            Viman Nagar in the east, to Katraj and Kondhwa in the south.
          </p>
        </div>

        <BookingForm />
      </section>
    </>
  );
}
