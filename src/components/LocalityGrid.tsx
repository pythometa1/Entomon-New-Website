import Link from "next/link";
import { MapPin } from "lucide-react";
import { LOCALITIES, type Locality } from "@/data/loader";

interface LocalityGridProps {
  title?: string;
  localities?: Locality[];
  serviceSlug?: string;
}

export function LocalityGrid({
  title = "Pune Areas We Serve",
  localities,
  serviceSlug,
}: LocalityGridProps) {
  const list = localities ?? LOCALITIES;
  return (
    <section className="container mx-auto py-12">
      <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-6">
        {title}
      </h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 text-sm">
        {list.map((l) => {
          const href = serviceSlug
            ? `/pune/${l.slug}/${serviceSlug}`
            : `/pune/${l.slug}`;
          return (
            <li key={l.slug}>
              <Link
                href={href}
                className="group block rounded-md border border-brand-100 bg-white px-3 py-2 transition hover:border-brand-500 hover:bg-brand-50"
              >
                <div className="flex items-center gap-1 font-semibold text-brand-700">
                  <MapPin size={14} className="shrink-0" /> {l.name}
                </div>
                <div className="text-[10px] text-body/50 uppercase tracking-wide">
                  PIN {l.pincode}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
