import { Star } from "lucide-react";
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
  title = "What our Pune customers say",
  limit = 8,
}: TestimonialCarouselProps) {
  const list = REVIEWS.slice(0, limit);
  if (!list.length) return null;

  return (
    <section className="container mx-auto py-12">
      <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-6">
        {title}
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
        {list.map((r) => (
          <article
            key={`${r.author}-${r.date}`}
            className="snap-start min-w-[280px] sm:min-w-[320px] flex-shrink-0 bg-white rounded-lg border border-brand-100 p-4 shadow-primary"
          >
            <div className="flex items-center gap-1 text-yellow-500">
              {Array.from({ length: r.rating }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" stroke="none" />
              ))}
            </div>
            <p className="mt-2 text-sm text-body/80 leading-relaxed">
              “{r.body}”
            </p>
            <footer className="mt-3 text-xs">
              <span className="font-semibold text-brand-700">{r.author}</span>
              <span className="text-body/60">
                {" "}
                · {new Date(r.date).toLocaleDateString("en-IN", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
