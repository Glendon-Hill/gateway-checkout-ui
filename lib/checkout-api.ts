import { CheckoutRequest, CheckoutResponse } from "@/types/checkout";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function initiateCheckout(
  request: CheckoutRequest,
): Promise<CheckoutResponse> {
  const response = await fetch(`${API_URL}/api/checkout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Unable to initiate transaction");
  }

  return response.json();
}
