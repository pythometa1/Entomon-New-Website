import Link from "next/link";
import { SITE, telLink } from "@/data/site";

export default function NotFound() {
  return (
    <section className="container mx-auto py-20 text-center">
      <p className="font-primary text-sm font-bold text-brand-500 uppercase tracking-wider">
        404
      </p>
      <h1 className="mt-2 font-primary text-3xl sm:text-4xl font-bold text-brand-700">
        Page not found
      </h1>
      <p className="mt-4 text-lg text-body/80 max-w-xl mx-auto">
        The link you followed may be broken, or the page may have been moved.
        Try our homepage, browse Pune localities, or call{" "}
        <a href={telLink} className="text-brand-700 font-semibold underline">
          {SITE.phoneDisplay}
        </a>{" "}
        for help.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 font-semibold text-white shadow-primary hover:bg-brand-700 transition"
        >
          Back to home
        </Link>
        <Link
          href="/pune"
          className="inline-flex items-center gap-2 rounded-full border-2 border-brand-500 bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-cream transition"
        >
          Pune service areas
        </Link>
      </div>
    </section>
  );
}
