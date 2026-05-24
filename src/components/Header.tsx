"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur shadow-primary border-b border-brand-100">
      <div className="container mx-auto flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/Navbar/logo.webp"
            alt={`${SITE.name} logo`}
            width={44}
            height={44}
            priority
            className="rounded-full"
          />
          <span className="font-primary text-base sm:text-lg font-bold text-brand-700">
            {SITE.name}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-body">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="hover:text-brand-700 transition">
              Services
            </button>
            {servicesOpen ? (
              <div className="absolute left-0 top-full pt-2">
                <ul className="bg-white shadow-primary border border-brand-100 rounded-md py-2 min-w-[220px]">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="block px-4 py-2 hover:bg-brand-50 hover:text-brand-700 transition"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <Link href="/pune" className="hover:text-brand-700 transition">
            Pune Areas
          </Link>
          <Link href="/blog" className="hover:text-brand-700 transition">
            Blog
          </Link>
          <Link href="/about" className="hover:text-brand-700 transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-brand-700 transition">
            Contact
          </Link>

          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-4 py-2 font-semibold text-white shadow-primary transition hover:bg-brand-700"
          >
            <Phone size={16} /> Call
          </a>
        </nav>

        <button
          className="md:hidden p-2 rounded-md text-brand-700 hover:bg-brand-50"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open ? (
        <div className="md:hidden border-t border-brand-100 bg-white">
          <ul className="container mx-auto py-4 space-y-3 text-sm font-medium">
            <li>
              <span className="block font-semibold text-brand-700 mb-1">
                Services
              </span>
              <ul className="pl-3 space-y-1">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="block py-1 text-body/80 hover:text-brand-700"
                      onClick={() => setOpen(false)}
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <span className="block font-semibold text-brand-700 mb-1">
                Pune Areas
              </span>
              <ul className="pl-3 grid grid-cols-2 gap-1">
                {TOP_LOCALITIES.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/pune/${slug}`}
                      className="block py-1 text-body/80 hover:text-brand-700 capitalize"
                      onClick={() => setOpen(false)}
                    >
                      {slug.replace(/-/g, " ")}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/pune"
                    className="block py-1 text-brand-700 font-semibold"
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
                className="block py-1"
                onClick={() => setOpen(false)}
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="block py-1"
                onClick={() => setOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="block py-1"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
            </li>
            <li>
              <a
                href={telLink}
                className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-4 py-2 font-semibold text-white shadow-primary"
              >
                <Phone size={16} /> {SITE.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
