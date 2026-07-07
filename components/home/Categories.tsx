"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Package,
  Printer,
  Factory,
  Armchair,
  HardHat,
  Cpu,
  UtensilsCrossed,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

import { categories } from "@/data/categories";

const ICON_MAP: Record<string, LucideIcon> = {
  Package,
  Printer,
  Factory,
  Armchair,
  HardHat,
  Cpu,
  UtensilsCrossed,
  Briefcase,
};

export function Categories() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">Popular Categories</h2>
          <p className="section-subheading mx-auto">
            Browse suppliers by industry and find exactly what your business needs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] ?? Package;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  href={`/suppliers?category=${category.slug}`}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-semibold text-slate-900">{category.name}</span>
                  <span className="text-xs text-slate-500">
                    {category.supplierCount}+ suppliers
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
