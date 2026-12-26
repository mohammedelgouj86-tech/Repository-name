import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ميزون رويال المغرب | Maison Royale Maroc - العطور الملكية الفاخرة",
  description: "اكتشف أرقى العطور الشرقية والفرنسية والخليجية بتوقيع مغربي أصيل. عود معتق، عنبر أطلسي، وورد ملكي مع توصيل سريع لجميع مدن المغرب والدفع عند الاستلام.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0b0b0b] text-[#f4e8c1] selection:bg-[#d4af37] selection:text-black">
        {children}
      </body>
    </html>
  );
}
