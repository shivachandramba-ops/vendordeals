"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, MapPin, Clock, Star } from "lucide-react";

import { Supplier } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SupplierCardProps {
  supplier: Supplier;
  index?: number;
}

export function SupplierCard({ supplier, index = 0 }: SupplierCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.06 }}
      className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="flex items-start gap-3">
        <Image
          src={supplier.logo}
          alt={`${supplier.name} logo`}
          width={48}
          height={48}
          className="h-12 w-12 shrink-0 rounded-xl border border-slate-100 object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-semibold text-slate-900">{supplier.name}</h3>
            {supplier.verified && (
              <BadgeCheck className="h-4 w-4 shrink-0 text-primary-600" aria-label="Verified supplier" />
            )}
          </div>
          <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5" />
            {supplier.location}
          </div>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 text-sm text-slate-600">{supplier.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {supplier.categories.map((cat) => (
          <Badge key={cat} variant="outline">
            {cat}
          </Badge>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {supplier.rating} ({supplier.reviewCount})
        </span>
        <span>{supplier.yearsInBusiness} yrs in business</span>
      </div>

      <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600">
        <Clock className="h-3.5 w-3.5" />
        Responds {supplier.responseTime.toLowerCase()}
      </div>

      <div className="mt-5 flex gap-2">
        <Button asChild variant="outline" size="sm" className="flex-1">
          <Link href={`/suppliers?supplier=${supplier.id}`}>View Profile</Link>
        </Button>
        <Button asChild size="sm" className="flex-1">
          <Link href={`/submit-rfq?supplier=${supplier.id}`}>Send RFQ</Link>
        </Button>
      </div>
    </motion.div>
  );
}
