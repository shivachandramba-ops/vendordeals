"use client";

import { motion } from "framer-motion";
import { FileText, Send, MessagesSquare, Trophy } from "lucide-react";

const STEPS = [
  {
    icon: FileText,
    title: "Submit Requirement",
    description: "Tell us what you need — product, quantity, and delivery details.",
  },
  {
    icon: Send,
    title: "Suppliers Receive RFQ",
    description: "Your requirement is instantly shared with relevant verified suppliers.",
  },
  {
    icon: MessagesSquare,
    title: "Receive Multiple Quotes",
    description: "Get competitive quotations directly from interested suppliers.",
  },
  {
    icon: Trophy,
    title: "Choose Best Supplier",
    description: "Compare pricing, ratings and response time to pick the right fit.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">How It Works</h2>
          <p className="section-subheading mx-auto">
            Four simple steps between your requirement and the right supplier.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-card"
            >
              <span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white shadow-soft">
                {idx + 1}
              </span>
              <span className="mt-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                <step.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
