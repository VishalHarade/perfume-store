import type { Metadata } from "next";
import { Lato, Mulish } from "next/font/google";
import "./globals.css";

const mulish = Mulish({ variable: "--font-mulish", subsets: ["latin"] });
const lato = Lato({ variable: "--font-lato", subsets: ["latin"], weight: ["400", "700", "900"] });

export const metadata: Metadata = {
  title: "Maison Aura – Perfumes From Around The World",
  description: "Authentic perfumes, decants, attars and combos delivered to your door.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${mulish.variable} ${lato.variable} antialiased`}>{children}</body>
    </html>
  );
}
