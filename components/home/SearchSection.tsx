"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const PLACEHOLDERS = [
  "Corrugated Boxes",
  "Paper Cups",
  "Packaging Materials",
  "Printing Services",
  "Machinery",
];

export function SearchSection() {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [placeholderIndex, setPlaceholderIndex] = React.useState(0);

  // Rotate the placeholder text every 2.5s for a lively feel.
  React.useEffect(() => {
    const id = setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % PLACEHOLDERS.length);
    }, 2500);
    return () => clearInterval(id);
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    // MVP: route straight to the supplier directory with the query as a param.
    router.push(`/suppliers${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  }

  return (
    <section className="relative z-10 -mt-6 pb-10">
      <div className="container">
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-2xl flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-card-hover sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search e.g. ${PLACEHOLDERS[placeholderIndex]}`}
              className="h-12 border-none pl-11 shadow-none focus-visible:ring-0"
            />
          </div>
          <Button type="submit" size="lg" className="h-12">
            Search Suppliers
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
