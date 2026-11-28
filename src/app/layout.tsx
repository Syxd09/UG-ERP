import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/providers/session-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#020617",
};

export const metadata: Metadata = {
  title: "Ultimate Graphics — Billing Management System",
  description:
    "Complete billing, GST invoices, quotations, proforma and payment tracking for Ultimate Graphics Signage & Fabrication.",
  icons: {
    icon: "/logos/app-icon-192.png",
    apple: "/logos/app-icon-192.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-slate-50 text-slate-900`}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}

