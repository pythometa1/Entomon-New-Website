import { SITE } from "@/data/site";
import type { Service, Locality } from "@/data/loader";
import { JsonLd } from "./JsonLd";

interface ServiceSchemaProps {
  service: Service;
  locality?: Locality;
}

export function ServiceSchema({ service, locality }: ServiceSchemaProps) {
  const areaName = locality ? `${locality.name}, Pune` : "Pune";
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: service.name,
        category: "Pest Control",
        name: `${service.name} in ${areaName}`,
        description: service.tagline,
        provider: {
          "@type": "PestControl",
          name: SITE.name,
          telephone: SITE.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: SITE.address.street,
            addressLocality: SITE.address.city,
            addressRegion: SITE.address.state,
            postalCode: SITE.address.pincode,
            addressCountry: SITE.address.country,
          },
        },
        areaServed: {
          "@type": locality ? "Place" : "City",
          name: areaName,
        },
        offers: {
          "@type": "Offer",
          priceCurrency: SITE.currency,
          price: service.priceFrom,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: service.priceFrom,
            priceCurrency: SITE.currency,
            unitText: service.priceUnit,
          },
          availability: "https://schema.org/InStock",
          url: locality
            ? `${SITE.url}/pune/${locality.slug}/${service.slug}`
            : `${SITE.url}/services/${service.slug}`,
        },
      }}
    />
  );
}
