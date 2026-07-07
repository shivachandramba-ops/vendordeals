"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle2, UploadCloud, AlertCircle } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { categories } from "@/data/categories";
import { submitRFQ } from "@/lib/api";
import { RFQFormData } from "@/lib/types";

// ---------------------------------------------------------------
// Validation schema — mirrors RFQFormData from lib/types.ts
// ---------------------------------------------------------------
const rfqSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Your name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(15, "Enter a valid phone number"),
  productName: z.string().min(2, "Product name is required"),
  category: z.string().min(1, "Please select a category"),
  quantity: z.string().min(1, "Quantity is required"),
  unit: z.string().min(1, "Please select a unit"),
  budget: z.string().optional(),
  deliveryLocation: z.string().min(2, "Delivery location is required"),
  requiredByDate: z.string().min(1, "Please select a date"),
  description: z.string().min(10, "Please provide a bit more detail (min 10 characters)"),
  termsAccepted: z.literal(true, {
    errorMap: () => ({ message: "You must accept the terms to continue" }),
  }),
});

type RFQFormValues = z.infer<typeof rfqSchema>;

const UNITS = ["Pieces", "Boxes", "Kg", "Tons", "Meters", "Liters", "Sets"];

export function RFQForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [fileName, setFileName] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RFQFormValues>({
    resolver: zodResolver(rfqSchema),
    defaultValues: {
      category: "",
      unit: "",
    },
  });

  const category = watch("category");
  const unit = watch("unit");

  async function onSubmit(values: RFQFormValues) {
    setIsSubmitting(true);
    try {
      const payload: RFQFormData = { ...values };
      const response = await submitRFQ(payload);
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
              Your RFQ has been submitted successfully.
            </h2>
            <p className="text-sm text-slate-600">
              Verified suppliers matching your requirement will start sending
              you quotations shortly. We&apos;ll notify you by email and phone.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="outline">
              Submit Another Requirement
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
          {/* Company & contact details */}
          <fieldset className="space-y-5">
            <legend className="mb-1 text-sm font-semibold uppercase tracking-wide text-primary-600">
              Your Details
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="companyName">Company Name</Label>
                <Input id="companyName" placeholder="Acme Pvt Ltd" error={!!errors.companyName} {...register("companyName")} />
                {errors.companyName && <FieldError message={errors.companyName.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contactName">Name</Label>
                <Input id="contactName" placeholder="Your full name" error={!!errors.contactName} {...register("contactName")} />
                {errors.contactName && <FieldError message={errors.contactName.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@company.com" error={!!errors.email} {...register("email")} />
                {errors.email && <FieldError message={errors.email.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="+91 98765 43210" error={!!errors.phone} {...register("phone")} />
                {errors.phone && <FieldError message={errors.phone.message} />}
              </div>
            </div>
          </fieldset>

          {/* Requirement details */}
          <fieldset className="space-y-5">
            <legend className="mb-1 text-sm font-semibold uppercase tracking-wide text-primary-600">
              Requirement Details
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="productName">Product Name</Label>
                <Input id="productName" placeholder="e.g. Corrugated Boxes" error={!!errors.productName} {...register("productName")} />
                {errors.productName && <FieldError message={errors.productName.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={(v) => setValue("category", v, { shouldValidate: true })}>
                  <SelectTrigger id="category" error={!!errors.category}>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.id} value={c.name}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && <FieldError message={errors.category.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" placeholder="e.g. 5000" error={!!errors.quantity} {...register("quantity")} />
                {errors.quantity && <FieldError message={errors.quantity.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="unit">Unit</Label>
                <Select value={unit} onValueChange={(v) => setValue("unit", v, { shouldValidate: true })}>
                  <SelectTrigger id="unit" error={!!errors.unit}>
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {UNITS.map((u) => (
                      <SelectItem key={u} value={u}>
                        {u}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.unit && <FieldError message={errors.unit.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="budget">Budget (Optional)</Label>
                <Input id="budget" placeholder="e.g. ₹50,000" {...register("budget")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="deliveryLocation">Delivery Location</Label>
                <Input id="deliveryLocation" placeholder="City, State" error={!!errors.deliveryLocation} {...register("deliveryLocation")} />
                {errors.deliveryLocation && <FieldError message={errors.deliveryLocation.message} />}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="requiredByDate">Required By Date</Label>
                <Input id="requiredByDate" type="date" error={!!errors.requiredByDate} {...register("requiredByDate")} />
                {errors.requiredByDate && <FieldError message={errors.requiredByDate.message} />}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Share specifications, quality requirements, or any other details suppliers should know."
                error={!!errors.description}
                {...register("description")}
              />
              {errors.description && <FieldError message={errors.description.message} />}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="file">Attach Reference File (Optional)</Label>
              <label
                htmlFor="file"
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center transition-colors hover:border-primary-300 hover:bg-primary-50"
              >
                <UploadCloud className="h-6 w-6 text-slate-400" />
                <span className="text-sm text-slate-600">
                  {fileName ?? "Click to upload drawing, spec sheet, or sample image"}
                </span>
                <input
                  id="file"
                  type="file"
                  className="sr-only"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                />
              </label>
            </div>
          </fieldset>

          {/* Terms */}
          <div className="flex items-start gap-3">
            <Checkbox
              id="termsAccepted"
              onCheckedChange={(checked) =>
                setValue("termsAccepted", (checked === true) as true, { shouldValidate: true })
              }
            />
            <Label htmlFor="termsAccepted" className="cursor-pointer font-normal text-slate-600">
              I agree to the Terms of Service and Privacy Policy, and consent to being
              contacted by matched suppliers.
            </Label>
          </div>
          {errors.termsAccepted && <FieldError message={errors.termsAccepted.message} />}

          <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit RFQ"}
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
