import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "QioAI - 发现最好的AI工具",
    template: "%s | QioAI",
  },
  description: "专业AI工具导航站，收录ChatGPT、Midjourney、Claude、Kimi等顶级AI工具，包含详细评测、免费使用指南和副业变现教程。",
  keywords: ["AI工具", "ChatGPT", "Midjourney", "Claude", "AI副业", "AI教程", "AI绘画", "AI对话"],
  authors: [{ name: "QioAI" }],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "QioAI",
  },
  robots: {
    index: true,
    follow: true,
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
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
