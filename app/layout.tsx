import type { Metadata } from "next";

import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://vendordeals.in"),
  title: {
    default: "VendorDeals.in | B2B RFQ Marketplace",
    template: "%s | VendorDeals.in",
  },
  description:
    "VendorDeals.in helps buyers submit product requirements and receive quotations from multiple verified suppliers across India.",
  keywords: [
    "RFQ marketplace",
    "B2B suppliers India",
    "request for quotation",
    "supplier directory",
    "wholesale suppliers",
  ],
  openGraph: {
    title: "VendorDeals.in | B2B RFQ Marketplace",
    description:
      "Submit your requirement once and receive quotations from multiple verified suppliers.",
    url: "https://vendordeals.in",
    siteName: "VendorDeals.in",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
