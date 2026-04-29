import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NuGuNaAi · 누구나 작가가 되는 시대",
  description:
    "당신의 글이 책이 됩니다. 원고 한 편 + ₩4,000으로 표지·일러스트·EPUB까지 완성하는 AI 출간 도구.",
  keywords: ["전자책", "출판", "AI", "작가", "자가출판", "NuGuNaAi", "마지막 프롬프트"],
  openGraph: {
    title: "NuGuNaAi · 누구나 작가가 되는 시대",
    description: "원고 한 편 + ₩4,000으로 EPUB 한 권 — 첫 책 『마지막 프롬프트』 공개.",
    images: ["/book/cover.png"],
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
