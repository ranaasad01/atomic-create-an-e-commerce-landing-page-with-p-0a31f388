import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShopWave — Discover Products You'll Love",
  description:
    "Shop thousands of curated products across electronics, fashion, home, sports, and beauty with fast shipping and hassle-free returns.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className + " bg-white text-slate-900 antialiased"}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
