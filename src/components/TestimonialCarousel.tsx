"use client";

import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useState } from "react";
import { REVIEWS } from "@/data/loader";

interface TestimonialCarouselProps {
  title?: string;
  limit?: number;
}

/**
 * Visible-only review carousel. Review schema is emitted from the
 * LocalBusinessSchema's `review` array instead — Google's 2019 policy
 * disallows self-serving standalone Review JSON-LD aimed at one's own
 * LocalBusiness, so we embed reviews inside the business markup.
 */
export function TestimonialCarousel({
  title,
  limit = 8,
}: TestimonialCarouselProps) {
  const list = REVIEWS.slice(0, limit);
  const [i, setI] = useState(0);
  const total = list.length;
  if (!total) return null;
  const t = list[i];

  return (
    <section className="container mx-auto py-12">
      {title ? (
        <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-6">
          {title}
        </h2>
      ) : null}

      <div className="relative overflow-hidden rounded-3xl border border-brand-100 bg-white p-8 sm:p-12">
        <Quote className="absolute right-6 top-6 h-16 w-16 text-accent/30" fill="currentColor" strokeWidth={0} />
        <div className="relative">
          <div className="flex gap-1 text-accent">
            {Array.from({ length: t.rating }).map((_, idx) => (
              <Star key={idx} size={20} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <p className="mt-6 max-w-3xl font-primary text-xl leading-relaxed text-body text-balance sm:text-2xl">
            &ldquo;{t.body}&rdquo;
          </p>
          <div className="mt-6">
            <p className="font-semibold text-body">{t.author}</p>
            <p className="text-sm text-body/60">
              {t.locality
                ? t.locality.charAt(0).toUpperCase() + t.locality.slice(1).replace(/-/g, " ")
                : ""}
            </p>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-1.5">
            {list.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Go to testimonial ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === i ? "w-8 bg-brand-500" : "w-1.5 bg-brand-100"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              aria-label="Previous"
              onClick={() => setI((v) => (v - 1 + total) % total)}
              className="grid h-10 w-10 place-items-center rounded-full border border-brand-100 hover:bg-cream"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              aria-label="Next"
              onClick={() => setI((v) => (v + 1) % total)}
              className="grid h-10 w-10 place-items-center rounded-full border border-brand-100 hover:bg-cream"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
