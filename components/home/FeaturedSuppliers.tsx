import Link from "next/link";

import { suppliers } from "@/data/suppliers";
import { SupplierCard } from "@/components/supplier/SupplierCard";
import { Button } from "@/components/ui/button";

export function FeaturedSuppliers() {
  const featured = suppliers.slice(0, 6);

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="container">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <h2 className="section-heading">Featured Suppliers</h2>
            <p className="section-subheading">
              A snapshot of verified suppliers active on VendorDeals right now.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/suppliers">View All Suppliers</Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((supplier, idx) => (
            <SupplierCard key={supplier.id} supplier={supplier} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
