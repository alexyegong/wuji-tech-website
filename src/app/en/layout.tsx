import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Wuji Technology — Digital TCM Entropy-Reduction System",
    template: "%s | Wuji Technology",
  },
  description:
    "Guangzhou Wuji Technology Co., Ltd., a pioneer in Digital TCM. Three-Dimensional Framework: Material · Information-Energy · Consciousness, infusing living systems with negative entropy. Our big-data platform covers over 4.35 million people.",
  authors: [{ name: "Wuji Technology" }],
  keywords: [
    "Digital TCM",
    "Entropy-reduction system",
    "Three-Dimensional Framework",
    "Wuji Technology",
    "Planck Research Institute",
    "TCM AI",
    "Frequency therapy",
    "Biosensors",
  ],
  openGraph: {
    title: "Wuji Technology — Digital TCM Entropy-Reduction System",
    description:
      "Infusing living systems with negative entropy, returning from disorder to order. Three-Dimensional Framework × digital technology × TCM wisdom.",
    type: "website",
    locale: "en_US",
    siteName: "Wuji Technology",
    images: [
      {
        url: "https://wjkj-prys.com/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Wuji Technology — Digital TCM Entropy-Reduction System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wuji Technology — Digital TCM Entropy-Reduction System",
    description: "Infusing living systems with negative entropy, returning from disorder to order.",
    images: ["https://wjkj-prys.com/og-image.svg"],
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
