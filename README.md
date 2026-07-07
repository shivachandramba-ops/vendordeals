# VendorDeals.in — B2B RFQ Marketplace (MVP)

A modern, mobile-first B2B RFQ marketplace MVP built with Next.js App
Router, TypeScript, Tailwind CSS, shadcn/ui-style primitives, Framer
Motion, and React Hook Form + Zod.

## Pages

1. **Home** (`/`) — Hero, search, categories, how it works, benefits,
   featured suppliers, testimonials, FAQ.
2. **Submit RFQ** (`/submit-rfq`) — Buyer requirement form with full
   validation and success state.
3. **Become a Supplier** (`/become-supplier`) — Supplier registration
   form with benefits section and success state.
4. **Supplier Directory** (`/suppliers`) — Searchable, filterable,
   paginated supplier directory.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/                     Next.js App Router pages
  layout.tsx             Root layout (fonts, nav, footer, SEO metadata)
  page.tsx               Home page
  submit-rfq/page.tsx    Submit RFQ page
  become-supplier/page.tsx
  suppliers/page.tsx
components/
  ui/                    shadcn/ui-style primitives (Button, Input, Card...)
  layout/                Navbar, Footer
  home/                  Home page sections
  rfq/                   RFQForm
  supplier/              SupplierCard, SupplierForm, SupplierDirectory, SupplierFilters
data/                    Dummy JSON-like data (categories, suppliers, testimonials, FAQs)
lib/
  types.ts               Shared TypeScript types / API payload shapes
  api.ts                 Placeholder API functions: submitRFQ(), registerSupplier(), sendRFQToSupplier()
  utils.ts               cn() class merge helper
```

## Connecting a real backend later

All form submissions flow through `lib/api.ts`. To connect Supabase,
Postgres via API routes, n8n webhooks, Razorpay, or WhatsApp APIs,
you only need to edit the function bodies in that file — no component
code needs to change.

Example with Supabase:

```ts
export async function submitRFQ(data: RFQFormData) {
  const { data: row, error } = await supabase.from("rfqs").insert([data]).select().single();
  if (error) return { success: false, message: error.message };
  return { success: true, message: "RFQ submitted", rfqId: row.id };
}
```

## Notes

- All data in `data/` is dummy/mock data for demonstration.
- Supplier logos and avatars are generated via DiceBear (no real brand IP).
- Forms log their payload to the console via `submitRFQ()` /
  `registerSupplier()` so you can see the exact JSON shape ready for
  API integration.
