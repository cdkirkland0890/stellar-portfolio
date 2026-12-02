import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Corey Kirkland — Web Designer",
  description:
    "Thoughtful, distinctive websites shaped around the people and ideas behind them.",
  openGraph: {
    title: "Corey Kirkland — Web Designer",
    description:
      "Thoughtful, distinctive websites shaped around the people and ideas behind them.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Corey Kirkland — Web Designer",
    description:
      "Thoughtful, distinctive websites shaped around the people and ideas behind them.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
