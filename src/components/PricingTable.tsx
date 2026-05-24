import { SERVICES } from "@/data/loader";

interface PricingTableProps {
  title?: string;
  caption?: string;
  localityName?: string;
}

/**
 * Native <table> markup — eligible for Google Featured Snippet pulls.
 * Rows = services, Columns = BHK / property size.
 */
export function PricingTable({
  title,
  caption,
  localityName,
}: PricingTableProps) {
  const headingText =
    title ?? `Pest Control Prices in ${localityName ?? "Pune"}`;
  const captionText =
    caption ??
    "All prices in INR. Exclusive of 18% GST. Free callback within warranty period.";

  return (
    <section className="container mx-auto py-12">
      <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-2">
        {headingText}
      </h2>
      <p className="text-sm text-body/70 mb-4">{captionText}</p>
      <div className="overflow-x-auto rounded-lg border border-brand-100 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-brand-50 text-brand-700">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Service</th>
              <th className="text-right px-4 py-3 font-semibold">1 BHK</th>
              <th className="text-right px-4 py-3 font-semibold">2 BHK</th>
              <th className="text-right px-4 py-3 font-semibold">3 BHK</th>
              <th className="text-right px-4 py-3 font-semibold">4+ BHK</th>
              <th className="text-right px-4 py-3 font-semibold">Warranty</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-100">
            {SERVICES.map((s) => {
              const p = s.priceFrom;
              return (
                <tr key={s.slug} className="hover:bg-brand-50/40">
                  <td className="px-4 py-3 font-semibold text-body">
                    {s.name}
                  </td>
                  <td className="px-4 py-3 text-right">
                    ₹{p.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right">
                    ₹{Math.round(p * 1.6).toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right">
                    ₹{Math.round(p * 2.2).toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right">Custom</td>
                  <td className="px-4 py-3 text-right">
                    {s.warrantyMonths >= 12
                      ? `${s.warrantyMonths / 12} year${
                          s.warrantyMonths === 12 ? "" : "s"
                        }`
                      : s.warrantyMonths > 0
                      ? `${s.warrantyMonths} months`
                      : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
