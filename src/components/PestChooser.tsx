"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import { SERVICES } from "@/data/loader";
import { whatsappLink } from "@/data/site";

export function PestChooser() {
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const filtered = SERVICES.filter((s) =>
    s.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  const active = SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-primary">
      <div className="grid gap-0 lg:grid-cols-[1.15fr_1fr]">
        {/* Left — pest grid */}
        <div className="border-b border-brand-100 p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
            Step 1
          </p>
          <h3 className="mt-2 font-primary text-2xl font-bold sm:text-3xl">
            Choose your pest
          </h3>
          <p className="mt-2 text-sm text-body/70">
            Tap the pest you&apos;re dealing with — we&apos;ll show the exact
            treatment and take you to the right service page.
          </p>

          <label className="mt-5 flex items-center gap-2 rounded-full border border-brand-100 bg-white px-4 py-2.5">
            <Search size={16} className="text-body/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: termite, cockroach, ant…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-body/50"
              aria-label="Search pests"
            />
          </label>

          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-4">
            {filtered.map((s) => {
              const isActive = active.slug === s.slug;
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setActiveSlug(s.slug)}
                  onMouseEnter={() => setActiveSlug(s.slug)}
                  aria-pressed={isActive}
                  className={`group flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition ${
                    isActive
                      ? "border-brand-500 bg-brand-500/5 shadow-primary"
                      : "border-brand-100 bg-white hover:border-brand-500/40 hover:bg-cream"
                  }`}
                >
                  <div className="relative h-14 w-14">
                    <Image
                      src={s.icon}
                      alt=""
                      aria-hidden
                      fill
                      sizes="56px"
                      className={`object-contain transition ${
                        isActive ? "scale-110" : "group-hover:scale-105"
                      }`}
                    />
                  </div>
                  <span className="line-clamp-2 text-[11px] font-medium leading-tight text-body">
                    {s.name.replace(" Control", "").replace(" Treatment", "")}
                  </span>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <p className="col-span-full text-sm text-body/70">
                No match. Try &quot;mosquito&quot;, &quot;rat&quot; or &quot;bed
                bug&quot;.
              </p>
            )}
          </div>
        </div>

        {/* Right — live preview */}
        <div className="relative bg-gradient-emerald p-6 text-white sm:p-8">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/25 blur-3xl" />
          <p className="font-primary text-xs uppercase tracking-[0.2em] text-accent">
            Step 2 · Recommended treatment
          </p>
          <div className="relative mt-6 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="mx-auto grid h-32 w-32 place-items-center rounded-3xl bg-white/[0.08] p-3 ring-1 ring-white/15 sm:h-36 sm:w-36">
              <div className="relative h-full w-full">
                <Image
                  key={active.slug}
                  src={active.icon}
                  alt={active.name}
                  fill
                  sizes="144px"
                  className="object-contain"
                />
              </div>
            </div>
            <div>
              <h4 className="font-primary text-2xl font-bold">{active.name}</h4>
              <p className="mt-1 text-sm text-white/80">{active.tagline}</p>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
              <dt className="text-[11px] uppercase tracking-widest text-accent">
                Best for
              </dt>
              <dd className="mt-1 font-primary font-semibold capitalize">
                {active.segments.join(" · ")}
              </dd>
            </div>
            <div className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
              <dt className="text-[11px] uppercase tracking-widest text-accent">
                Duration
              </dt>
              <dd className="mt-1 font-primary font-semibold">
                {active.durationMinutes} min
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/services/${active.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-brand-700 hover:opacity-90"
            >
              View treatment
              <ArrowRight size={16} />
            </Link>
            <a
              href={whatsappLink(
                `Hi Entomon, I need ${active.name} in Pune. Please share a quote.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium hover:bg-white/10"
            >
              Book inspection
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
