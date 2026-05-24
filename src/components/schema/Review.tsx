import { SITE } from "@/data/site";
import type { Review } from "@/data/loader";
import { JsonLd } from "./JsonLd";

interface ReviewSchemaProps {
  reviews: Review[];
}

export function ReviewListSchema({ reviews }: ReviewSchemaProps) {
  if (!reviews.length) return null;
  return (
    <>
      {reviews.map((r, idx) => (
        <JsonLd
          key={`${r.author}-${idx}`}
          data={{
            "@context": "https://schema.org",
            "@type": "Review",
            itemReviewed: {
              "@type": "LocalBusiness",
              name: SITE.name,
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: r.rating,
              bestRating: 5,
              worstRating: 1,
            },
            author: { "@type": "Person", name: r.author },
            datePublished: r.date,
            reviewBody: r.body,
          }}
        />
      ))}
    </>
  );
}
