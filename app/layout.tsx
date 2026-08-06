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
    <html lang="en" className="h-full">
      <body className="flex h-full min-h-full flex-col">
        <Nav />
        {children}
      </body>
    </html>
  );
}
