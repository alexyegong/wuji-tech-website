import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description: "Product series of the Digital TCM entropy-reduction system.",
};

const products = [
  {
    name: "Smart Cushion",
    price: "¥980",
    yearly: "¥365 / year",
    tag: "Home",
    desc: "A smart cushion built with high-precision biosensors that monitors posture, heart rate, skin-surface temperature and other health data in real time. AI analysis generates personalized wellness recommendations. Ideal for everyday home use.",
    features: [
      "High-precision biosensors",
      "Real-time health monitoring",
      "AI constitution analysis",
      "Personalized wellness recommendations",
    ],
  },
  {
    name: "TCM Watch",
    price: "¥2,000",
    yearly: "First-year service included",
    tag: "Wearable",
    desc: "An all-day wearable health-monitoring device that combines TCM pulse-diagnosis theory with modern sensor technology, tracking health status around the clock and raising timely alerts on anomalies.",
    features: [
      "24-hour health monitoring",
      "TCM pulse-diagnosis analysis",
      "Anomaly alerts",
      "Cloud health reports",
    ],
  },
  {
    name: "Standalone Band",
    price: "¥5,000 ~ ¥19,800",
    yearly: "Pro version",
    tag: "Institutional",
    desc: "A professional health-monitoring device for rehabilitation centers, clubs, nursing homes and similar institutions. It provides in-depth health-data analysis, supports rotation across multiple users, and offers strong value for money.",
    features: [
      "Professional-grade sensors",
      "Multi-user rotation",
      "In-depth data analysis",
      "Institutional management console",
    ],
  },
  {
    name: "Four-Band Linked System",
    price: "¥19,800",
    yearly: "Technical service fee included",
    tag: "Clinical",
    desc: "A professional-grade system for clinics, rehabilitation centers and critical-care bases. Four bands monitor simultaneously, supporting multi-dimensional fused data analysis; a technical service fee of ¥10,000 per patient applies.",
    features: [
      "Synchronized monitoring on four bands",
      "Multi-dimensional data fusion",
      "Expert remote consultation",
      "Dedicated technical service",
    ],
  },
];

export default function Products() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Products</h1>
      <p className="text-gray-500 mb-12 max-w-2xl">
        Four-tiered scenarios spanning home use, wearable carry, institutional care and clinical
        settings, meeting the health-management needs of different user groups.
      </p>

      <div className="space-y-8">
        {products.map((p) => (
          <div key={p.name} className="p-8 rounded-2xl bg-white border border-gray-100">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-[#0d5e4a]/10 text-[#0d5e4a]">
                    {p.tag}
                  </span>
                  <span className="text-xs px-2 py-1 rounded-full bg-[#c8a96e]/10 text-[#c8a96e]">
                    {p.yearly}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold mb-2">{p.name}</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{p.desc}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {p.features.map((f) => (
                    <li key={f} className="text-sm text-gray-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0d5e4a] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-right shrink-0">
                <div className="text-3xl font-bold text-[#0d5e4a]">{p.price}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
