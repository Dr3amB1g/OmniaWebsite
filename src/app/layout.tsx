import type { Metadata, Viewport } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { DevToolsBlocker } from "@/components/DevToolsBlocker";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#6366F1",
};

export const metadata: Metadata = {
  title: "OMNIA - Your Gaming Command Center",
  description: "Unify 13+ gaming platforms, monitor hardware in real-time, and optimize your PC for peak performance. Built for gamers who demand more.",
  keywords: ["gaming", "PC gaming", "game launcher", "hardware monitor", "Steam", "Epic Games", "performance optimizer"],
  authors: [{ name: "OMNIA" }],
  openGraph: {
    title: "OMNIA - Your Gaming Command Center",
    description: "13 platforms. Real-time monitoring. One beautiful app.",
    type: "website",
    url: "https://theomniaapp.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "OMNIA - Your Gaming Command Center",
    description: "13 platforms. Real-time monitoring. One beautiful app.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${orbitron.variable} font-sans antialiased`}>
        <DevToolsBlocker />
        <div className="noise" />
        {children}
      </body>
    </html>
  );
}
