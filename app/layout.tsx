import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hemanth-portfolio117-4sop.vercel.app"),
  title: "Hemanth Atthuluri | Computer Science Student & Developer",
  description:
    "Computer Science student at NIAT and BITS Pilani building full-stack products, AI projects, and practical software.",
  openGraph: {
    title: "Hemanth Atthuluri | Computer Science Student & Developer",
    description:
      "Explore Hemanth's full-stack projects, AI experiments, education, and experience.",
    url: "https://hemanth-portfolio117-4sop.vercel.app",
    siteName: "Hemanth Atthuluri Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemanth Atthuluri | Computer Science Student & Developer",
    description:
      "Full-stack projects, AI experiments, education, and experience.",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

