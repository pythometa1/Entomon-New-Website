import { Award, ShieldCheck, Sparkles, Star } from "lucide-react";
import { SITE } from "@/data/site";
import { averageRating, REVIEWS } from "@/data/loader";

export function TrustBar() {
  const rating = REVIEWS.length ? averageRating() : SITE.googleRating;
  return (
    <section
      aria-label="Trust indicators"
      className="bg-brand-50 border-y border-brand-100 py-6"
    >
      <div className="container mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <Stat
          icon={<Award className="text-brand-500" size={24} />}
          value={`${SITE.yearsInBusiness}+`}
          label="Years in Pune"
        />
        <Stat
          icon={<Sparkles className="text-brand-500" size={24} />}
          value={`${SITE.stats.treatmentsCompleted.toLocaleString("en-IN")}+`}
          label="Treatments done"
        />
        <Stat
          icon={<Star className="text-brand-500" size={24} />}
          value={`${rating} / 5`}
          label="Google rating"
        />
        <Stat
          icon={<ShieldCheck className="text-brand-500" size={24} />}
          value="Govt-licensed"
          label="CIB&RC-approved chemicals"
        />
      </div>
    </section>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      {icon}
      <div className="font-primary text-lg sm:text-xl font-bold text-brand-700">
        {value}
      </div>
      <div className="text-xs text-body/70">{label}</div>
    </div>
  );
}
