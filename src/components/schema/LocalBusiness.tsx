import { SITE } from "@/data/site";
import type { Locality } from "@/data/loader";
import { JsonLd } from "./JsonLd";

interface LocalBusinessSchemaProps {
  locality?: Locality;
  rating?: number;
  reviewCount?: number;
}

/**
 * Emits a LocalBusiness (PestControl) schema. If `locality` is supplied, the
 * geo coordinates and area served are tightened to that Pune locality so Google
 * understands the page targets a specific neighborhood.
 */
export function LocalBusinessSchema({
  locality,
  rating = SITE.googleRating,
  reviewCount = SITE.reviewCount,
}: LocalBusinessSchemaProps = {}) {
  const geo = locality
    ? { lat: locality.lat, lng: locality.lng }
    : SITE.geo;

  const areaServed = locality
    ? [
        {
          "@type": "City",
          name: `${locality.name}, ${SITE.address.city}`,
        },
        ...locality.nearbyAreas.map((slug) => ({
          "@type": "Place",
          name: slug
            .replace(/-/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase()),
        })),
      ]
    : SITE.serviceArea.map((city) => ({ "@type": "City", name: city }));

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "PestControl",
        "@id": `${SITE.url}#business`,
        name: SITE.name,
        legalName: SITE.legalName,
        url: SITE.url,
        image: `${SITE.url}/logo.webp`,
        logo: `${SITE.url}/logo.webp`,
        telephone: SITE.phone,
        email: SITE.email,
        priceRange: SITE.priceRange,
        currenciesAccepted: SITE.currency,
        paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "08:00",
            closes: "21:00",
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address.street,
          addressLocality: SITE.address.city,
          addressRegion: SITE.address.state,
          postalCode: SITE.address.pincode,
          addressCountry: SITE.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: geo.lat,
          longitude: geo.lng,
        },
        areaServed,
        aggregateRating:
          reviewCount > 0
            ? {
                "@type": "AggregateRating",
                ratingValue: rating,
                reviewCount,
                bestRating: 5,
                worstRating: 1,
              }
            : undefined,
        sameAs: [
          SITE.social.facebook,
          SITE.social.instagram,
          SITE.social.youtube,
        ],
      }}
    />
  );
}
