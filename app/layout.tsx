import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./homeEntrance.css";
import "./introEntrance.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skinstric",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <Nav />
        {children}
      </body>
    </html>
  );
}
