import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BreadcrumbSchema, type BreadcrumbItem } from "@/components/schema/Breadcrumb";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  emitSchema?: boolean;
}

export function Breadcrumb({ items, emitSchema = true }: BreadcrumbProps) {
  return (
    <>
      {emitSchema ? <BreadcrumbSchema items={items} /> : null}
      <nav
        aria-label="Breadcrumb"
        className="container mx-auto pt-4 text-xs text-body/60"
      >
        <ol className="flex items-center flex-wrap gap-1">
          {items.map((item, idx) => {
            const last = idx === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1">
                {last ? (
                  <span className="font-semibold text-brand-700">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:text-brand-700">
                    {item.name}
                  </Link>
                )}
                {!last ? (
                  <ChevronRight size={12} className="text-body/40" />
                ) : null}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
