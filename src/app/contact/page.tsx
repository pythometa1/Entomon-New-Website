import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";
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

      <PageHero
        eyebrow="Contact"
        title="Book a free inspection."
        subtitle="Call, WhatsApp or fill in this quick form. A certified inspector visits, assesses your space, and shares a plan — no pressure to buy."
      />

      <section className="container mx-auto py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <a href={telLink} className="bento-card flex items-start gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500 text-white">
                <Phone size={20} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-body/50">
                  Call
                </p>
                <p className="mt-1 font-primary text-lg font-semibold text-body">
                  {SITE.phoneDisplay}
                </p>
                <p className="text-xs text-body/50">Mon–Sat · 8:00 AM – 8:00 PM</p>
              </div>
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card flex items-start gap-4 p-6"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-brand-700">
                <MessageCircle size={20} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-body/50">
                  WhatsApp
                </p>
                <p className="mt-1 font-primary text-lg font-semibold text-body">
                  Instant chat
                </p>
                <p className="text-xs text-body/50">Typical reply in 5 min</p>
              </div>
            </a>
            <a href={`mailto:${SITE.email}`} className="bento-card flex items-start gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cream text-brand-700">
                <Mail size={20} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-body/50">
                  Email
                </p>
                <p className="mt-1 font-primary text-lg font-semibold text-body break-all">
                  {SITE.email}
                </p>
              </div>
            </a>
            <div className="bento-card flex items-start gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cream text-brand-700">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-body/50">
                  Office
                </p>
                <p className="mt-1 font-medium text-body">
                  {SITE.address.street}, {SITE.address.city}{" "}
                  {SITE.address.pincode}
                </p>
              </div>
            </div>
            <p className="text-sm text-body/60">
              Service area: All of Pune and Pimpri-Chinchwad, including 60+
              localities from Hinjewadi and Wakad in the west, Kharadi and
              Viman Nagar in the east, to Katraj and Kondhwa in the south.
            </p>
          </div>

          <BookingForm />
        </div>
      </section>
    </>
  );
}
