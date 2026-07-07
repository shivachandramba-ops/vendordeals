"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { registerSupplier } from "@/lib/api";
import { SupplierRegistrationData } from "@/lib/types";

const supplierSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  ownerName: z.string().min(2, "Owner name is required"),
  gstNumber: z.string().optional(),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid phone number").max(15, "Enter a valid phone number"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  products: z.string().min(2, "Please list at least one product"),
  website: z.string().optional(),
  yearsInBusiness: z.string().min(1, "Required"),
  description: z.string().min(10, "Please provide a bit more detail (min 10 characters)"),
});

type SupplierFormValues = z.infer<typeof supplierSchema>;

export function SupplierForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierSchema),
  });

  async function onSubmit(values: SupplierFormValues) {
    setIsSubmitting(true);
    try {
      const payload: SupplierRegistrationData = { ...values };
      const response = await registerSupplier(payload);
      if (response.success) {
        setSubmitted(true);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="mx-auto max-w-xl text-center">
          <CardContent className="flex flex-col items-center gap-4 p-10">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </span>
            <h2 className="text-2xl font-bold text-slate-900">
              Thanks! Your supplier profile is under review.
            </h2>
            <p className="text-sm text-slate-600">
              Our team will verify your business details and activate your
              profile within 24-48 hours. You&apos;ll start receiving buyer RFQs
              right after approval.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="outline">
              Register Another Business
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <Card className="mx-auto max-w-3xl">
      <CardContent className="p-6 sm:p-10">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
          <fieldset className="space-y-5">
            <legend className="mb-1 text-sm font-semibold uppercase tracking-wide text-primary-600">
              Business Details
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="businessName">Business Name</Label>
                <Input id="businessName" placeholder="Acme Industries" error={!!errors.businessName} {...register("businessName")} />
                {errors.businessName && <FieldError message={errors.businessName.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ownerName">Owner Name</Label>
                <Input id="ownerName" placeholder="Full name" error={!!errors.ownerName} {...register("ownerName")} />
                {errors.ownerName && <FieldError message={errors.ownerName.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                <Input id="gstNumber" placeholder="22AAAAA0000A1Z5" {...register("gstNumber")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="yearsInBusiness">Years in Business</Label>
                <Input id="yearsInBusiness" placeholder="e.g. 5" error={!!errors.yearsInBusiness} {...register("yearsInBusiness")} />
                {errors.yearsInBusiness && <FieldError message={errors.yearsInBusiness.message} />}
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-5">
            <legend className="mb-1 text-sm font-semibold uppercase tracking-wide text-primary-600">
              Contact Details
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@business.com" error={!!errors.email} {...register("email")} />
                {errors.email && <FieldError message={errors.email.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="+91 98765 43210" error={!!errors.phone} {...register("phone")} />
                {errors.phone && <FieldError message={errors.phone.message} />}
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="Street, area, landmark" error={!!errors.address} {...register("address")} />
                {errors.address && <FieldError message={errors.address.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="City" error={!!errors.city} {...register("city")} />
                {errors.city && <FieldError message={errors.city.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="state">State</Label>
                <Input id="state" placeholder="State" error={!!errors.state} {...register("state")} />
                {errors.state && <FieldError message={errors.state.message} />}
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="website">Website (Optional)</Label>
                <Input id="website" placeholder="https://yourbusiness.com" {...register("website")} />
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-5">
            <legend className="mb-1 text-sm font-semibold uppercase tracking-wide text-primary-600">
              Products & Description
            </legend>
            <div className="space-y-1.5">
              <Label htmlFor="products">Products</Label>
              <Input id="products" placeholder="e.g. Corrugated boxes, paper cups" error={!!errors.products} {...register("products")} />
              {errors.products && <FieldError message={errors.products.message} />}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Tell buyers about your business, manufacturing capacity, and specialties."
                error={!!errors.description}
                {...register("description")}
              />
              {errors.description && <FieldError message={errors.description.message} />}
            </div>
          </fieldset>

          <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Register as Supplier"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="flex items-center gap-1 text-xs text-destructive">
      <AlertCircle className="h-3.5 w-3.5" />
      {message}
    </p>
  );
}
