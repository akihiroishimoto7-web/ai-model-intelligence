import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const description =
  "主要AI企業と基盤モデルの競争状況を、性能・配布力・企業導入・研究開発・計算資源・安全性・エコシステムの観点から定点観測する研究水準のダッシュボード。";

export const metadata: Metadata = {
  metadataBase: new URL("https://ai-model-intelligence.vercel.app"),
  title: {
    default: "AI Model Intelligence｜AIモデル・インテリジェンス",
    template: "%s｜AI Model Intelligence",
  },
  description,
  keywords: [
    "AIモデル",
    "LLM比較",
    "基盤モデル",
    "生成AI",
    "OpenAI",
    "Anthropic",
    "Google DeepMind",
    "Meta AI",
    "xAI",
    "DeepSeek",
    "Mistral",
    "AIベンチマーク",
  ],
  openGraph: {
    title: "AI Model Intelligence｜AIモデル・インテリジェンス",
    description,
    type: "website",
    siteName: "AI Model Intelligence",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Model Intelligence｜AIモデル・インテリジェンス",
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-white font-sans text-ink antialiased">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-16">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
