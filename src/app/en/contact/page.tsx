import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Guangzhou Wuji Technology Co., Ltd. — business partnership, product distribution, and technology export.",
};

const platformUrl =
  "https://www.it-dragon.com:8443/Enterprise/ServletControl?_NAME_=qy.information.home";

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-gray-500 mb-12">
        We welcome partnership inquiries and look forward to working with you to advance Digital TCM.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="p-6 rounded-2xl bg-white border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">Company Information</h2>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-gray-500">Company</dt>
              <dd className="font-medium">Guangzhou Wuji Technology Co., Ltd.</dd>
            </div>
            <div>
              <dt className="text-gray-500">Research Institute</dt>
              <dd className="font-medium">Guangzhou Planck Life Frequency Research Institute</dd>
            </div>
            <div>
              <dt className="text-gray-500">Big-Data Platform</dt>
              <dd className="font-medium">
                <a
                  href={platformUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1a8a6e] underline break-all"
                >
                  www.it-dragon.com:8443/Enterprise/ServletControl?_NAME_=qy.information.home
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Trademark</dt>
              <dd className="font-medium">Pingren @ i Yu Shi® (Class 44)</dd>
            </div>
          </dl>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">Partners</h2>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-gray-500">Strategic Partnership</dt>
              <dd className="font-medium">Yishentong Digital TCM (Shenzhen)</dd>
            </div>
            <div>
              <dt className="text-gray-500">Demonstration Base</dt>
              <dd className="font-medium">Ganzhou Zhongkang Xinglin</dd>
            </div>
            <div>
              <dt className="text-gray-500">Technology Export</dt>
              <dd className="font-medium">Hong Kong Runsheng Tang</dd>
            </div>
            <div>
              <dt className="text-gray-500">Overseas Cooperation</dt>
              <dd className="font-medium">Daoling Doctor, U.S. (listed company)</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="p-8 rounded-2xl bg-[#0d5e4a]/5 text-center mb-8">
        <h2 className="text-xl font-semibold mb-2">Business Partnership Inquiries</h2>
        <p className="text-gray-600 text-sm mb-4">
          All forms of Digital TCM collaboration are welcome: product distribution, technology
          export, and joint project development.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
          <a
            href="mailto:bd@wjkj-prys.com"
            className="text-[#0d5e4a] font-medium hover:underline"
          >
            📧 bd@wjkj-prys.com
          </a>
          <span className="text-gray-300">|</span>
          <span className="text-gray-500">📍 Guangzhou</span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 text-xs leading-relaxed text-gray-500">
        <h2 className="text-sm font-semibold text-gray-600 mb-2">Disclaimer</h2>
        <p>
          The content and products on this website are provided solely for health monitoring, health
          assessment, and wellness-management reference. They do not constitute medical diagnosis or
          treatment advice and cannot replace in-person physician consultation, prescription, or
          medication. Data and analysis results are for reference only; if you feel unwell or have
          health concerns, please consult a qualified medical institution or licensed physician in
          time. Products that have not obtained the corresponding medical device registration
          certificate are not claimed to diagnose or treat any disease.
        </p>
      </div>
    </div>
  );
}
