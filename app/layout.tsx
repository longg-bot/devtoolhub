import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DevToolHub - 免费在线开发工具 & 技术资源站",
    template: "%s | DevToolHub",
  },
  description:
    "提供免费在线开发工具：JSON格式化、Base64编解码、代码格式化、正则测试等。同时分享高质量编程教程与技术文章。",
  keywords: [
    "在线工具",
    "JSON格式化",
    "Base64",
    "代码格式化",
    "开发工具",
    "编程教程",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "https://devtoolhub.com" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
