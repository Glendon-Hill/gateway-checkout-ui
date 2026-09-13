import { CheckoutResponse } from "@/types/checkout";

export type SimulationResult = "success" | "failure";

export async function simulateCheckout(
  phoneNumber: string,
  result: SimulationResult,
): Promise<CheckoutResponse> {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const reference = `SIM-${crypto.randomUUID()}`;

  if (result === "success") {
    return {
      success: true,
      status: "SUCCESS",
      reference,
      message: "Transaction completed successfully.",
    };
  }

  return {
    success: false,
    status: "FAILED",
    reference,
    message: "The transaction was declined.",
  };
}
