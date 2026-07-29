import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import "./globals.css";
import "./homeEntrance.css";
import "./introEntrance.css";
import "./uploadEntrance.css";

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
