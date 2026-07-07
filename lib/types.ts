/**
 * Central type definitions for VendorDeals.in
 * These mirror the shape we expect the eventual backend
 * (Supabase/Postgres) tables to take, so the API layer
 * can be swapped in later without changing component code.
 */

export interface Category {
  id: string;
  name: string;
  icon: string; // lucide-react icon name
  supplierCount: number;
  slug: string;
}

export interface Supplier {
  id: string;
  name: string;
  logo: string;
  location: string;
  city: string;
  state: string;
  categories: string[];
  yearsInBusiness: number;
  verified: boolean;
  responseTime: string; // e.g. "Within 2 hours"
  rating: number;
  reviewCount: number;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Payload shape for the Submit RFQ form.
 * This is the exact object that will be POSTed to
 * `/api/rfq` once the backend is connected.
 */
export interface RFQFormData {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  productName: string;
  category: string;
  quantity: string;
  unit: string;
  budget?: string;
  deliveryLocation: string;
  requiredByDate: string;
  description: string;
  file?: FileList;
  termsAccepted: boolean;
}

/**
 * Payload shape for Supplier Registration form.
 * Maps to the future `/api/suppliers/register` endpoint.
 */
export interface SupplierRegistrationData {
  businessName: string;
  ownerName: string;
  gstNumber?: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  products: string;
  website?: string;
  yearsInBusiness: string;
  description: string;
}

export interface RFQApiResponse {
  success: boolean;
  message: string;
  rfqId?: string;
}

export interface SupplierApiResponse {
  success: boolean;
  message: string;
  supplierId?: string;
}
