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

export const metadata: Metadata = {
  title: "Elyass Hafidi | Full-Stack Engineer",
  description:
    "A modern futuristic developer portfolio built with Next.js, showcasing full-stack development, AI, and cybersecurity expertise.",
  keywords: [
    "developer",
    "portfolio",
    "full-stack",
    "next.js",
    "react",
    "typescript",
  ],
  openGraph: {
    title: "Elyass Hafidi",
    description: "Full-Stack Developer & AI Engineer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-[#060814] text-[#D8E7FF] antialiased">
        {children}
      </body>
    </html>
  );
}
