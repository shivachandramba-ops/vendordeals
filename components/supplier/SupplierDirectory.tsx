"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { PackageSearch, ChevronLeft, ChevronRight } from "lucide-react";

import { suppliers } from "@/data/suppliers";
import { SupplierCard } from "@/components/supplier/SupplierCard";
import { SupplierFilters } from "@/components/supplier/SupplierFilters";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 6;

export function SupplierDirectory() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category") ?? "all";

  const [search, setSearch] = React.useState(initialQuery);
  const [category, setCategory] = React.useState(initialCategory);
  const [location, setLocation] = React.useState("all");
  const [page, setPage] = React.useState(1);

  const locations = React.useMemo(
    () => Array.from(new Set(suppliers.map((s) => s.state))).sort(),
    []
  );

  const filtered = React.useMemo(() => {
    return suppliers.filter((s) => {
      const matchesSearch =
        search.trim() === "" ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.categories.some((c) => c.toLowerCase().includes(search.toLowerCase())) ||
        s.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        s.categories.some((c) => c.toLowerCase() === category.toLowerCase());

      const matchesLocation = location === "all" || s.state === location;

      return matchesSearch && matchesCategory && matchesLocation;
    });
  }, [search, category, location]);

  // Reset to page 1 whenever filters change.
  React.useEffect(() => {
    setPage(1);
  }, [search, category, location]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <SupplierFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        location={location}
        onLocationChange={setLocation}
        locations={locations}
      />

      <p className="mt-4 text-sm text-slate-500">
        Showing {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-
        {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} suppliers
      </p>

      {paginated.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-16 flex flex-col items-center gap-3 text-center"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <PackageSearch className="h-8 w-8" />
          </span>
          <h3 className="text-lg font-semibold text-slate-900">No suppliers found</h3>
          <p className="max-w-sm text-sm text-slate-500">
            Try adjusting your search term or filters to find more suppliers.
          </p>
        </motion.div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((supplier, idx) => (
            <SupplierCard key={supplier.id} supplier={supplier} index={idx} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <Button
              key={i}
              variant={page === i + 1 ? "default" : "outline"}
              size="icon"
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </Button>
          ))}
          <Button
            variant="outline"
            size="icon"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
