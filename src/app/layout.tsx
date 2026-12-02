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
  title: "Elyass Hafidi | DevOps Engineer",
  description:
    "Portfolio of Elyass Hafidi, DevOps Engineer at CAP Holding, covering CI/CD, cloud infrastructure, containers, and full-stack development.",
  keywords: [
    "devops",
    "developer",
    "portfolio",
    "ci/cd",
    "docker",
    "kubernetes",
    "aws",
    "full-stack",
    "next.js",
    "react",
    "typescript",
  ],
  openGraph: {
    title: "Elyass Hafidi",
    description: "DevOps Engineer at CAP Holding",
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
