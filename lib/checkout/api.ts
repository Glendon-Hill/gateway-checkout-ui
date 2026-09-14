import {
  CheckoutSession,
  CheckoutStatusResponse,
  InitiatePaymentRequest,
  InitiatePaymentResponse,
} from "./types";

const API_URL = process.env.NEXT_PUBLIC_CHECKOUT_API_URL ?? "/api";

export async function getCheckout(reference: string): Promise<CheckoutSession> {
  // const response = await fetch(`${API_URL}/checkout/${reference}`, {
  //   method: "GET",
  //   cache: "no-store",
  // });

  // if (!response.ok) {
  //   throw new Error("Unable to load checkout");
  // }

  // return response.json();

  return {
    reference: "vas_ck_123456",
    amount: 1000,
    currency: "NGN",
    merchant: {
      name: "Qalac",
      logoUrl: "",
    },
    status: "PENDING",
    redirectUrl: "https://merchant.com/payment/callback",
  };
}

export async function initiatePayment(
  request: InitiatePaymentRequest,
): Promise<InitiatePaymentResponse> {
  const response = await fetch(`${API_URL}/checkout/${request.reference}/pay`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      phoneNumber: request.phoneNumber,
    }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);

    throw new Error(body?.message ?? "Unable to initiate payment");
  }

  return response.json();
}

export async function getPaymentStatus(
  reference: string,
): Promise<CheckoutStatusResponse> {
  const response = await fetch(`${API_URL}/checkout/${reference}/status`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to retrieve transaction status");
  }

  return response.json();
}
