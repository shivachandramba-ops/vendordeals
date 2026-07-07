import { Metadata } from "next";
import { Suspense } from "react";

import { SupplierDirectory } from "@/components/supplier/SupplierDirectory";

export const metadata: Metadata = {
  title: "Supplier Directory — Browse Verified Suppliers",
  description:
    "Browse and filter verified suppliers across packaging, printing, industrial, furniture, construction and more.",
};

export default function SuppliersPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container">
        <div className="mb-8 text-center">
          <h1 className="section-heading">Supplier Directory</h1>
          <p className="section-subheading mx-auto">
            Search and filter through our network of verified suppliers.
          </p>
        </div>

        <Suspense fallback={<div className="text-center text-sm text-slate-500">Loading suppliers...</div>}>
          <SupplierDirectory />
        </Suspense>
      </div>
    </section>
  );
}
