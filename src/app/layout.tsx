import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "doxia.ai — Predict what will happen. Understand why.",
  description:
    "Simulate any population. Interview any agent. Calibrate with real data. The predictive population intelligence platform.",
  openGraph: {
    title: "doxia.ai — Predictive Population Intelligence",
    description:
      "Simulate populations, interview agents, calibrate with reality. $1.1B+ category. Open methodology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
