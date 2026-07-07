import {
  RFQApiResponse,
  RFQFormData,
  SupplierApiResponse,
  SupplierRegistrationData,
} from "./types";

/**
 * ---------------------------------------------------------------
 * API LAYER (Placeholder / MVP)
 * ---------------------------------------------------------------
 * These functions are intentionally isolated so that swapping the
 * implementation for real network calls (Supabase, Postgres via
 * a Next.js API route, n8n webhook, etc.) requires touching ONLY
 * this file. Every form in the app calls these functions instead
 * of talking to fetch()/axios directly.
 *
 * Future wiring example:
 *
 *   export async function submitRFQ(data: RFQFormData) {
 *     const res = await fetch("/api/rfq", {
 *       method: "POST",
 *       headers: { "Content-Type": "application/json" },
 *       body: JSON.stringify(data),
 *     });
 *     return res.json();
 *   }
 *
 * Or directly with Supabase:
 *
 *   const { data, error } = await supabase.from("rfqs").insert([data]);
 *
 * ---------------------------------------------------------------
 */

// Simulates network latency so loading states can be demoed in the UI.
function simulateNetworkDelay(ms = 1200) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Submits a buyer's RFQ. Currently logs the payload to the console
 * and resolves with a mock success response. Replace the body with
 * a real API/Supabase call when the backend is ready.
 */
export async function submitRFQ(
  data: RFQFormData
): Promise<RFQApiResponse> {
  // eslint-disable-next-line no-console
  console.log("submitRFQ() payload ready for API integration:", {
    ...data,
    file: data.file?.[0]?.name ?? null,
  });

  await simulateNetworkDelay();

  return {
    success: true,
    message: "Your RFQ has been submitted successfully.",
    rfqId: `RFQ-${Date.now()}`,
  };
}

/**
 * Registers a new supplier. Currently logs the payload to the
 * console and resolves with a mock success response.
 */
export async function registerSupplier(
  data: SupplierRegistrationData
): Promise<SupplierApiResponse> {
  // eslint-disable-next-line no-console
  console.log("registerSupplier() payload ready for API integration:", data);

  await simulateNetworkDelay();

  return {
    success: true,
    message: "Your supplier profile has been submitted for verification.",
    supplierId: `SUP-${Date.now()}`,
  };
}

/**
 * Sends an RFQ to a specific supplier from the directory page.
 * Placeholder for future "quick RFQ" / WhatsApp integration.
 */
export async function sendRFQToSupplier(
  supplierId: string,
  message: string
): Promise<RFQApiResponse> {
  // eslint-disable-next-line no-console
  console.log("sendRFQToSupplier()", { supplierId, message });

  await simulateNetworkDelay(800);

  return {
    success: true,
    message: "Your inquiry has been sent to the supplier.",
  };
}
