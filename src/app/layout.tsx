import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nutrient Interactions Quiz | على الله حكايتنا",
  description: "Nutrient Interactions Exam Questions & Answers - Prepared by Amr Rakha",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
