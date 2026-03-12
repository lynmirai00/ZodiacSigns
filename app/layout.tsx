import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "星座占い | Zodiac Fortune",
  description: "生年月日から星座を判定し、あなたの運命を読み解きます",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-midnight text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
