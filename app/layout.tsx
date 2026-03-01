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

import { VocabularyProvider } from "@/context/VocabularyContext";

export const metadata: Metadata = {
  title: "Học Từ Mới",
  description: "Ứng dụng học từ vựng cá nhân",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <VocabularyProvider>
          {children}
        </VocabularyProvider>
      </body>
    </html>
  );
}
