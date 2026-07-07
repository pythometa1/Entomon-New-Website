"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE, telLink } from "@/data/site";
import { SERVICES } from "@/data/loader";

const TOP_LOCALITIES = [
  "baner",
  "aundh",
  "kothrud",
  "hinjewadi",
  "wakad",
  "viman-nagar",
  "kharadi",
  "hadapsar",
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-lg shadow-primary border-b border-brand-100"
            : "bg-white/95 backdrop-blur border-b border-transparent"
        }`}
      >
      <div className="container mx-auto flex items-center justify-between py-3">
        <Link href="/" className="flex items-center" aria-label={`${SITE.name} home`}>
          <Image
            src="/images/Navbar/logo.png"
            alt={`${SITE.name} logo`}
            width={4000}
            height={1000}
            priority
            className="h-16 w-auto sm:h-20 md:h-24"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-2 text-base font-bold text-black">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="rounded-full px-4 py-2 hover:bg-cream hover:text-brand-700 transition">
              Services
            </button>
            {servicesOpen ? (
              <div className="absolute left-0 top-full pt-2">
                <ul className="bg-white shadow-elegant border border-brand-100 rounded-2xl py-2 min-w-[220px] overflow-hidden">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="block px-4 py-2 hover:bg-cream hover:text-brand-700 transition"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <Link
            href="/residential"
            className="rounded-full px-4 py-2 hover:bg-cream hover:text-brand-700 transition"
          >
            Residential
          </Link>
          <Link
            href="/commercial"
            className="rounded-full px-4 py-2 hover:bg-cream hover:text-brand-700 transition"
          >
            Commercial
          </Link>
          <Link
            href="/pune"
            className="rounded-full px-4 py-2 hover:bg-cream hover:text-brand-700 transition"
          >
            Pune Areas
          </Link>
          <Link
            href="/blog"
            className="rounded-full px-4 py-2 hover:bg-cream hover:text-brand-700 transition"
          >
            Blog
          </Link>
          <Link
            href="/about"
            className="rounded-full px-4 py-2 hover:bg-cream hover:text-brand-700 transition"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="rounded-full px-4 py-2 hover:bg-cream hover:text-brand-700 transition"
          >
            Contact
          </Link>

          <a
            href={telLink}
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2 font-semibold text-white shadow-primary transition hover:bg-brand-700"
          >
            <Phone size={16} /> Call
          </a>
        </nav>

        <button
          className="md:hidden p-2 rounded-full text-brand-700 hover:bg-cream"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </div>
      </header>

      {open ? (
        <div className="md:hidden fixed inset-0 z-50">
          <button
            aria-label="Close menu"
            className="absolute inset-0 bg-body/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-elegant overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-brand-100">
              <span className="font-primary font-bold text-brand-700">
                Menu
              </span>
              <button
                className="p-2 rounded-full text-brand-700 hover:bg-cream"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
            <ul className="px-5 py-4 space-y-4 text-base font-bold text-black">
              <li>
                <span className="block font-semibold text-brand-700 mb-2">
                  Services
                </span>
                <ul className="pl-1 space-y-1">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="block rounded-xl px-3 py-2 text-body/80 hover:bg-cream hover:text-brand-700"
                        onClick={() => setOpen(false)}
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <Link
                  href="/residential"
                  className="block rounded-xl px-3 py-2 hover:bg-cream"
                  onClick={() => setOpen(false)}
                >
                  Residential
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial"
                  className="block rounded-xl px-3 py-2 hover:bg-cream"
                  onClick={() => setOpen(false)}
                >
                  Commercial
                </Link>
              </li>
              <li>
                <span className="block font-semibold text-brand-700 mb-2">
                  Pune Areas
                </span>
                <ul className="pl-1 grid grid-cols-2 gap-1">
                  {TOP_LOCALITIES.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={`/pune/${slug}`}
                        className="block rounded-xl px-3 py-2 text-body/80 hover:bg-cream hover:text-brand-700 capitalize"
                        onClick={() => setOpen(false)}
                      >
                        {slug.replace(/-/g, " ")}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/pune"
                      className="block rounded-xl px-3 py-2 text-brand-700 font-semibold"
                      onClick={() => setOpen(false)}
                    >
                      All areas →
                    </Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="block rounded-xl px-3 py-2 hover:bg-cream"
                  onClick={() => setOpen(false)}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="block rounded-xl px-3 py-2 hover:bg-cream"
                  onClick={() => setOpen(false)}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="block rounded-xl px-3 py-2 hover:bg-cream"
                  onClick={() => setOpen(false)}
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={telLink}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 font-semibold text-white shadow-primary"
                >
                  <Phone size={16} /> {SITE.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
