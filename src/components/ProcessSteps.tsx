const DEFAULT_STEPS = [
  "Free on-site inspection to identify the pest and the extent of infestation",
  "A written treatment plan explaining the method and chemicals we'll use — no surprises",
  "Safe, CIB&RC-approved treatment carried out by trained technicians",
  "Free re-service if pests return within your service window",
];

interface ProcessStepsProps {
  title?: string;
  subtitle?: string;
  steps?: string[];
}

export function ProcessSteps({
  title = "How Our Process Works",
  subtitle = "One inspection, one written plan, no hidden costs.",
  steps = DEFAULT_STEPS,
}: ProcessStepsProps) {
  return (
    <section className="container mx-auto py-12">
      <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-2">
        {title}
      </h2>
      <p className="text-sm text-body/70 mb-6">{subtitle}</p>

      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, idx) => (
          <li key={idx} className="bento-card p-5">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-emerald text-white font-primary font-bold text-sm">
              {idx + 1}
            </span>
            <p className="mt-3 text-sm text-body/80 leading-relaxed">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
