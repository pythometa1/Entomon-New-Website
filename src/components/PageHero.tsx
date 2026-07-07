import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div
        aria-hidden
        className="absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -left-24 -bottom-24 h-96 w-96 rounded-full bg-white/5 blur-3xl"
      />

      <div className="relative container mx-auto py-20 sm:py-24">
        {eyebrow ? (
          <p className="font-primary text-xs uppercase tracking-[0.24em] text-accent">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="mt-4 max-w-3xl font-primary text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
          {title}
        </h1>

        {subtitle ? (
          <p className="mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
            {subtitle}
          </p>
        ) : null}

        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
