import { Metadata } from "next";

import { Hero } from "@/components/home/Hero";
import { SearchSection } from "@/components/home/SearchSection";
import { Categories } from "@/components/home/Categories";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Benefits } from "@/components/home/Benefits";
import { FeaturedSuppliers } from "@/components/home/FeaturedSuppliers";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";

export const metadata: Metadata = {
  title: "VendorDeals.in | Find Trusted Suppliers & Get the Best Quotes",
  description:
    "Submit your requirement once and receive quotations from multiple verified suppliers across packaging, printing, industrial, furniture and more.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <SearchSection />
      <Categories />
      <HowItWorks />
      <Benefits />
      <FeaturedSuppliers />
      <Testimonials />
      <FAQ />
    </>
  );
}
