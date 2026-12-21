import type { Metadata } from "next";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "@fontsource-variable/noto-sans-sc/wght.css";
import "@fontsource-variable/noto-sans-hk/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIMSUM AI 实验室",
  description: "AI 友好的粤语语料库系统与服务真实环境的 AI Agent 系统",
  keywords: ["粤语", "AI", "人工智能", "Cantonese", "LLM", "Safty"],
  authors: [{ name: "DIMSUM AI Labs" }],
  robots: "index, follow",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" data-theme="dark">
      <body className="antialiased bg-black">
        {children}
      </body>
    </html>
  );
}
