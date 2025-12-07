import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Background from "@/components/background";
import Header from "@/components/Header";
import Scroller from "@/components/Scroller";
import BlackFade from "@/components/BlackFade";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Thomas - Portfolio",
  description: "Portfolio website of Thomas Birk",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="nb">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased`}
      >
        <Header />
        <Scroller>
          <>
            <main className="top-0">{children}</main>
            <BlackFade />
          </>
        </Scroller>
        <Background />
      </body>
    </html>
  );
}
