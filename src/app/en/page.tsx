import Link from "next/link";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return {
    title: {
      absolute: "Wuji Technology — Digital TCM Entropy-Reduction System",
    },
    description:
      "Guangzhou Wuji Technology Co., Ltd. A pioneer in Digital TCM. Three-Dimensional Framework: Material · Information-Energy · Consciousness, infusing living systems with negative entropy.",
  };
}

const engines = [
  {
    step: "01",
    title: "Material · Sensing Layer",
    desc: "High-precision biosensors capture physiological signals in real time, including heart rate, skin-surface temperature, and bioelectricity.",
    icon: "⊚",
  },
  {
    step: "02",
    title: "Information-Energy · Analysis Layer",
    desc: "An AI TCM diagnostic model draws on the Five Elements generating-and-controlling theory to analyze collected data in depth and identify body constitutions and imbalance patterns.",
    icon: "◎",
  },
  {
    step: "03",
    title: "Conscious · Intervention Layer",
    desc: "An expert system generates personalized intervention plans, restoring physiological balance through frequency therapy, meridian regulation, and other means.",
    icon: "◉",
  },
];

const stats = [
  { num: "4.35M+", label: "People Monitored" },
  { num: "122M", label: "Body Sites Assessed" },
  { num: "217M", label: "Risk Data Records" },
  { num: "392", label: "Health Categories" },
];

export default function EnHomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0d5e4a]/5 to-transparent">
        <div className="max-w-6xl mx-auto px-4 pt-24 pb-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0d5e4a]/10 text-[#0d5e4a] text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#0d5e4a] animate-pulse" />
            Digital TCM · Entropy Reduction
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Infusing Living Systems with
            <span className="text-[#0d5e4a]"> Negative Entropy</span>
            <br />
            Returning from Disorder to Order
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Three-Dimensional Framework: Material Sensing → Information-Energy Analysis → Conscious Intervention
            <br />
            Deeply integrating the Chinese philosophy of Yin-Yang and the Five Elements with modern AI technology.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/en/products"
              className="px-8 py-3 rounded-xl bg-[#0d5e4a] text-white font-medium hover:bg-[#0d5e4a]/90 transition-colors"
            >
              Explore Products
            </Link>
            <Link
              href="/en/about"
              className="px-8 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:border-[#0d5e4a] hover:text-[#0d5e4a] transition-colors"
            >
              About Us
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Three-Dimensional Entropy-Reduction Engine
          </h2>
          <p className="text-gray-500 text-center mb-16 max-w-xl mx-auto">
            A three-layer progressive architecture forming a complete closed loop from sensing to intervention.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {engines.map((item) => (
              <div
                key={item.step}
                className="relative p-8 rounded-2xl bg-white border border-gray-100 hover:border-[#c8a96e]/30 hover:shadow-lg transition-all"
              >
                <span className="text-4xl text-[#c8a96e] mb-4 block">{item.icon}</span>
                <span className="text-xs font-mono text-[#c8a96e] tracking-widest">
                  {item.step}
                </span>
                <h3 className="text-xl font-semibold mt-2 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1a1a2e] text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-4 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl md:text-4xl font-bold text-[#c8a96e] mb-2">
                  {s.num}
                </div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
