import type { Metadata } from "next";
import "./globals.css";

const BASE_URL = "https://qio-ai.top";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "QioAI - 发现最好的AI工具",
    template: "%s | QioAI",
  },
  description:
    "专业AI工具导航站，收录ChatGPT、Midjourney、Claude、Kimi等顶级AI工具，包含详细评测、免费使用指南和副业变现教程。",
  keywords: [
    "AI工具",
    "ChatGPT",
    "Midjourney",
    "Claude",
    "AI副业",
    "AI教程",
    "AI绘画",
    "AI对话",
  ],
  authors: [{ name: "QioAI", url: BASE_URL }],
  creator: "QioAI",
  publisher: "QioAI",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: BASE_URL,
    siteName: "QioAI",
    title: "QioAI - 发现最好的AI工具",
    description:
      "专业AI工具导航站，收录ChatGPT、Midjourney、Claude、Kimi等顶级AI工具，包含详细评测、免费使用指南和副业变现教程。",
    images: [
      {
        url: `${BASE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "QioAI - AI工具导航站",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QioAI - 发现最好的AI工具",
    description:
      "专业AI工具导航站，收录ChatGPT、Midjourney、Claude等顶级AI工具。",
    site: "@QioAI",
    creator: "@QioAI",
    images: [`${BASE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code-placeholder",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={BASE_URL} />
        <meta property="og:image" content={`${BASE_URL}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:image" content={`${BASE_URL}/og-image.png`} />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
