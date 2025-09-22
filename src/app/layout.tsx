import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { TopBar } from "@/components/TopBar";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-arabic-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "أذكاري | عداد الذكر وأذكار الصباح والمساء والأدعية",
    template: "%s | أذكاري",
  },
  description:
    "موقع بسيط لحساب عدد مرات الذكر، مع أذكار الصباح والمساء، ومكتبة أدعية مقسّمة مع بحث.",
  metadataBase: new URL("https://example.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "أذكاري | عداد الذكر وأذكار الصباح والمساء والأدعية",
    description:
      "عداد للذكر مع أذكار الصباح والمساء ومكتبة أدعية مقسّمة مع البحث.",
    url: "https://example.com",
    siteName: "أذكاري",
    locale: "ar",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.variable} antialiased`}>
        <TopBar />
        {children}
      </body>
    </html>
  );
}
