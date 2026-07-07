import servicesJson from "./services.json";
import localitiesJson from "./localities.json";
import faqsJson from "./faqs.json";
import reviewsJson from "./reviews.json";
import teamJson from "./team.json";

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  pestType: string;
  treatmentMethod: string;
  durationMinutes: number;
  icon: string;
  tagline: string;
  metaKeywords: string[];
  commonSigns: string[];
  process: string[];
  segments: ("residential" | "commercial")[];
}

export interface Locality {
  slug: string;
  name: string;
  pincode: string;
  lat: number;
  lng: number;
  landmarks: string[];
  nearbyAreas: string[];
  commonPestIssues: string[];
  blurb: string;
}

export interface FaqEntry {
  scope: "general" | "service" | "locality";
  service?: string;
  question: string;
  answer: string;
}

export interface Review {
  author: string;
  rating: number;
  date: string;
  service: string;
  locality: string;
  body: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photo: string;
  certifications?: string[];
}

const services = servicesJson as Service[];
const localities = localitiesJson as Locality[];
const faqs = faqsJson as Record<string, FaqEntry>;
const reviews = reviewsJson as Review[];
const team = teamJson as TeamMember[];

export const SERVICES = services;
export const LOCALITIES = localities;
export const REVIEWS = reviews;
export const TEAM = team;

export const SERVICES_BY_SLUG: Record<string, Service> = Object.fromEntries(
  services.map((s) => [s.slug, s])
);

export const LOCALITIES_BY_SLUG: Record<string, Locality> = Object.fromEntries(
  localities.map((l) => [l.slug, l])
);

export function getService(slug: string): Service | undefined {
  return SERVICES_BY_SLUG[slug];
}

export function getLocality(slug: string): Locality | undefined {
  return LOCALITIES_BY_SLUG[slug];
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}

export function getAllLocalitySlugs(): string[] {
  return localities.map((l) => l.slug);
}

export function getServicesBySegment(
  segment: "residential" | "commercial"
): Service[] {
  return services.filter((s) => s.segments.includes(segment));
}

/**
 * Resolve a FAQ entry, substituting locality/service tokens like {locality},
 * {nearbyAreas}, {localityBlurb}, {service}.
 */
export function resolveFaq(
  id: string,
  ctx: { locality?: Locality; service?: Service } = {}
): { question: string; answer: string } | null {
  const entry = faqs[id];
  if (!entry) return null;

  const replace = (text: string) => {
    let out = text;
    if (ctx.locality) {
      out = out
        .replaceAll("{locality}", ctx.locality.name)
        .replaceAll("{pincode}", ctx.locality.pincode)
        .replaceAll(
          "{nearbyAreas}",
          ctx.locality.nearbyAreas
            .map(
              (slug) =>
                LOCALITIES_BY_SLUG[slug]?.name ??
                slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
            )
            .join(", ")
        )
        .replaceAll("{localityBlurb}", ctx.locality.blurb);
    }
    if (ctx.service) {
      out = out.replaceAll("{service}", ctx.service.name);
    }
    return out;
  };

  return { question: replace(entry.question), answer: replace(entry.answer) };
}

export function getGeneralFaqs(): FaqEntry[] {
  return Object.values(faqs).filter((f) => f.scope === "general");
}

export function getServiceFaqs(serviceSlug: string): FaqEntry[] {
  return Object.values(faqs).filter(
    (f) => f.scope === "service" && f.service === serviceSlug
  );
}

export function getLocalityFaqIds(): string[] {
  return Object.entries(faqs)
    .filter(([, f]) => f.scope === "locality")
    .map(([id]) => id);
}

export function getReviewsForLocality(localitySlug: string): Review[] {
  return reviews.filter((r) => r.locality === localitySlug);
}

export function getReviewsForService(serviceSlug: string): Review[] {
  return reviews.filter((r) => r.service === serviceSlug);
}

export function averageRating(): number {
  if (reviews.length === 0) return 0;
  return (
    Math.round(
      (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10
    ) / 10
  );
}
