"use client";

import { motion } from "framer-motion";
import { Clock, PiggyBank, ShieldCheck, Gift } from "lucide-react";

const BENEFITS = [
  { icon: Clock, title: "Save Time", description: "One submission reaches multiple suppliers instantly." },
  { icon: PiggyBank, title: "Compare Prices", description: "Get competitive quotes and negotiate with confidence." },
  { icon: ShieldCheck, title: "Verified Suppliers", description: "Every supplier is checked before they can respond." },
  { icon: Gift, title: "Free RFQ", description: "Submitting requirements costs nothing, always." },
];

export function Benefits() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="section-heading">Why Buyers Choose VendorDeals</h2>
            <p className="section-subheading">
              Built to remove the friction from sourcing — so you spend less
              time chasing suppliers and more time growing your business.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((benefit, idx) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-card"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <benefit.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">{benefit.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
