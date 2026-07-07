import { Metadata } from "next";
import { Users, TrendingUp, Globe2, HeartHandshake } from "lucide-react";

import { SupplierForm } from "@/components/supplier/SupplierForm";

export const metadata: Metadata = {
  title: "Become a Supplier — Grow Your Business with VendorDeals",
  description:
    "Register your business on VendorDeals.in to receive verified buyer inquiries and grow your sales.",
};

const BENEFITS = [
  { icon: Users, text: "Receive verified buyer inquiries" },
  { icon: TrendingUp, text: "Increase sales" },
  { icon: Globe2, text: "Expand your business" },
  { icon: HeartHandshake, text: "Build trust with a verified badge" },
];

export default function BecomeSupplierPage() {
  return (
    <section className="gradient-hero py-16 sm:py-20">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h1 className="section-heading">Grow Your Business with VendorDeals</h1>
          <p className="section-subheading mx-auto">
            Join thousands of verified suppliers receiving qualified buyer
            requirements every day.
          </p>
        </div>

        <div className="mx-auto mb-12 grid max-w-3xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <div
              key={b.text}
              className="flex flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-card"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <b.icon className="h-5 w-5" />
              </span>
              <p className="text-sm font-medium text-slate-700">{b.text}</p>
            </div>
          ))}
        </div>

        <SupplierForm />
      </div>
    </section>
  );
}
