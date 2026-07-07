import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SITE, telLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Thank you — Entomon Pune",
  description: "Your request has been received. We will call you back shortly.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <section className="container mx-auto py-20 text-center">
      <CheckCircle2 className="mx-auto text-brand-500" size={72} />
      <h1 className="mt-6 font-primary text-3xl sm:text-4xl font-bold text-brand-700">
        Thank you — we got your request
      </h1>
      <p className="mt-4 text-lg text-body/80 max-w-xl mx-auto">
        Our team will call you back within 30 minutes during business hours
        (08:00–21:00 IST). For immediate assistance, call us directly at{" "}
        <a href={telLink} className="font-semibold text-brand-700 underline">
          {SITE.phoneDisplay}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 font-semibold text-white shadow-primary hover:bg-brand-700 transition"
        >
          Back to home
        </Link>
        <Link
          href="/pune"
          className="inline-flex items-center gap-2 rounded-full border-2 border-brand-500 bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-cream transition"
        >
          Browse Pune areas
        </Link>
      </div>
    </section>
  );
}
