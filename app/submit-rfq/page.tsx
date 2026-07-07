import { Metadata } from "next";

import { RFQForm } from "@/components/rfq/RFQForm";

export const metadata: Metadata = {
  title: "Submit RFQ — Get Quotes from Verified Suppliers",
  description:
    "Submit your product requirement and receive competitive quotations from verified suppliers across India, free of cost.",
};

export default function SubmitRFQPage() {
  return (
    <section className="gradient-hero py-16 sm:py-20">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h1 className="section-heading">Submit Your Requirement</h1>
          <p className="section-subheading mx-auto">
            Fill in the details below and start receiving quotations from
            verified suppliers within 24-48 hours.
          </p>
        </div>
        <RFQForm />
      </div>
    </section>
  );
}
