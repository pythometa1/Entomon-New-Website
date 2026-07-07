import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { SERVICES, LOCALITIES } from "@/data/loader";

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16} {...props}>
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={16} height={16} {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16} {...props}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.546 12 3.546 12 3.546s-7.505 0-9.377.504A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.546 15.568V8.432L15.818 12l-6.272 3.568z" />
  </svg>
);

const FOOTER_LOCALITY_COUNT = 5;

export function Footer() {
  const footerLocalities = LOCALITIES.slice(0, FOOTER_LOCALITY_COUNT);
  return (
    <footer className="bg-brand text-white mt-12">
      <div className="container mx-auto py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 text-sm">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-white/10 p-2 ring-1 ring-white/15">
              <Image
                src="/images/Navbar/logo-mark.png"
                alt=""
                aria-hidden
                width={415}
                height={415}
                className="h-full w-full object-contain"
              />
            </span>
            <h2 className="font-primary text-xl font-bold text-white">
              {SITE.legalName}
            </h2>
          </div>
          <p className="mt-2 text-white/70 max-w-md">
            Govt-licensed pest control in Pune since {SITE.founded}. Termite,
            cockroach, bed bug, mosquito, rodent and sanitization services —
            with a real re-service guarantee if pests come back.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <a
              href={SITE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="p-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition"
            >
              <FacebookIcon />
            </a>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition"
            >
              <InstagramIcon />
            </a>
            <a
              href={SITE.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="p-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition"
            >
              <YoutubeIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-accent">Services</h3>
          <ul className="mt-3 space-y-2 text-white/80">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="hover:text-white transition"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-accent">Pune Areas</h3>
          <ul className="mt-3 space-y-2 text-white/80">
            {footerLocalities.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/pune/${l.slug}`}
                  className="hover:text-white transition"
                >
                  {l.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/pune"
                className="text-accent font-semibold hover:underline"
              >
                All 60+ areas →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-accent">Contact</h3>
          <ul className="mt-3 space-y-3 text-white/80">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
              <span>
                {SITE.address.street}, {SITE.address.city} {SITE.address.pincode}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-accent" />
              <a
                href={`tel:${SITE.phone}`}
                className="hover:text-white transition"
              >
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-accent" />
              <a
                href={`mailto:${SITE.email}`}
                className="hover:text-white transition break-all"
              >
                {SITE.email}
              </a>
            </li>
          </ul>
          <ul className="mt-4 space-y-1 text-xs text-white/60">
            <li>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Get a Free Quote
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {SITE.legalName} — Govt-Licensed Pest
        Control in Pune
      </div>
    </footer>
  );
}
