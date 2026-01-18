
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ibrahim Ahmed Galib | MERN Stack Developer",
  description: "Portfolio of Ibrahim Ahmed Galib, a MERN Stack Developer based in Dhaka, Bangladesh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#1a1a1a] text-white overflow-x-hidden antialiased`}>
        {children}
      </body>
    </html>
  );
}
