import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Layout from "@/components/Layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fabrication Workflow AI Assistant",
  description: "AI-powered workflow assistant for metal fabrication manufacturing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
