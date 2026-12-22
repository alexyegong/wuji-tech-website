import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Guangzhou Wuji Technology Co., Ltd. and the Planck Life Frequency Research Institute.",
};

export default function About() {
  const bigDataUrl =
    "https://www.it-dragon.com:8443/Enterprise/ServletControl?_NAME_=qy.information.home";

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">About Wuji Technology</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[#0d5e4a] mb-4">Company Profile</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Guangzhou Wuji Technology Co., Ltd. ("Wuji Technology") is a high-tech enterprise focused
          on the R&amp;D of Digital TCM entropy-reduction systems. Guided by the mission of
          "infusing living systems with negative entropy, returning from disorder to order," the
          company deeply integrates the traditional TCM philosophy of Yin-Yang and the Five
          Elements with modern AI technology to build a complete health-management closed loop
          from sensing to intervention.
        </p>
        <p className="text-gray-700 leading-relaxed">
          We work in close collaboration with the Guangzhou Planck Life Frequency Research Institute,
          sharing R&amp;D resources and our big-data platform to jointly advance the industrial
          adoption of Digital TCM technology.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[#0d5e4a] mb-4">Partners</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-gray-100">
            <h3 className="font-semibold mb-2">Yishentong Digital TCM (Shenzhen)</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Strategic partner. Its "Bioresonance Digital Health Monitoring System" has passed a
              national-level evaluation of scientific and technological achievements and reached an
              internationally advanced level. The technology has been exported to Hong Kong
              Runsheng Tang and the U.S. listed company Daoling Doctor.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-gray-100">
            <h3 className="font-semibold mb-2">Ganzhou Zhongkang Xinglin</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              A demonstration base for the Digital TCM entropy-reduction system. Its product line
              covers scenarios from home care to critical-care rehabilitation, and has drawn the
              attention of national AI authorities and the national trade union federation.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[#0d5e4a] mb-4">Big-Data Platform</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Our in-house health big-data platform has monitored more than 4.35 million people, covered
          122 million body sites, accumulated 217 million risk-data records, and spans 392 health
          categories.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Big-data platform:{" "}
          <a
            href={bigDataUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1a8a6e] underline break-all"
          >
            {bigDataUrl}
          </a>
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-[#0d5e4a] mb-4">Core Philosophy</h2>
        <div className="bg-[#0d5e4a]/5 rounded-2xl p-8">
          <blockquote className="text-lg text-[#0d5e4a] font-medium text-center leading-relaxed">
            "Digital TCM entropy reduction — infusing living systems with negative entropy, returning
            from disorder to order."
          </blockquote>
          <div className="flex justify-center gap-6 mt-6 text-sm text-gray-600">
            <span>Yin-Yang Balance</span>
            <span>·</span>
            <span>Five Elements Generation &amp; Control</span>
            <span>·</span>
            <span>Zang-Fu Organ Coordination</span>
          </div>
        </div>
      </section>
    </div>
  );
}
