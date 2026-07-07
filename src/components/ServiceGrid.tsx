import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, getServicesBySegment } from "@/data/loader";

interface ServiceGridProps {
  limit?: number;
  segment?: "residential" | "commercial";
}

export function ServiceGrid({ limit, segment }: ServiceGridProps) {
  const filtered = segment ? getServicesBySegment(segment) : SERVICES;
  const list = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          className="bento-card group relative flex flex-col justify-between overflow-hidden p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="relative h-24 w-24 shrink-0 rounded-2xl bg-gradient-to-br from-cream to-cream/40 p-2 ring-1 ring-brand-100/60 transition group-hover:scale-105">
              <Image
                src={s.icon}
                alt={s.name}
                fill
                sizes="96px"
                className="object-contain p-2"
              />
            </div>
            <ArrowUpRight
              size={20}
              className="text-body/50 transition group-hover:text-brand-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </div>
          <div className="mt-6">
            <h3 className="font-primary text-lg font-semibold text-body">
              {s.name}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm text-body/70">
              {s.tagline}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
