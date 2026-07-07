import { Clock, ShieldCheck, Sparkles, Star } from "lucide-react";
import { averageRating, REVIEWS } from "@/data/loader";
import { SITE } from "@/data/site";

export function TrustBar() {
  const rating = REVIEWS.length ? averageRating() : SITE.googleRating;

  const items = [
    { icon: ShieldCheck, label: "Govt-licensed" },
    { icon: Sparkles, label: "CIB&RC-approved chemicals" },
    { icon: Star, label: `${rating}/5 on Google` },
    { icon: Clock, label: "Same-day service" },
  ];

  return (
    <div className="container mx-auto -mt-8 relative z-10">
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-primary sm:grid-cols-4 sm:p-6">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream text-brand-700">
              <it.icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-body">{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
