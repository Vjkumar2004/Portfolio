import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vijayakumar M — Portfolio",
  description: "Aspiring Software Developer | Java & Web Development Enthusiast",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth scroll-pt-16">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <div aria-hidden className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-[#0b1020] dark:via-[#0c1224] dark:to-[#0b1020]" />
          <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="absolute -bottom-40 left-[-10%] h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-3xl" />
        </div>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
