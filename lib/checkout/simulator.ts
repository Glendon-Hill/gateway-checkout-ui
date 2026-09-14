import {
  CheckoutSession,
  InitiatePaymentResponse,
  CheckoutStatusResponse,
} from "./types";

const simulations = new Map<
  string,
  {
    status: "PENDING" | "SUCCESS" | "FAILED";
    message: string;
    createdAt: number;
  }
>();

export function getSimulatedCheckout(reference: string): CheckoutSession {
  return {
    reference,
    amount: 1000,
    currency: "NGN",

    merchant: {
      name: "officialqalac@gmail.com",
    },

    status: "PENDING",

    redirectUrl: "http://localhost:3000",
  };
}

export async function simulatePayment(
  reference: string,
  phoneNumber: string,
  result: "success" | "failure",
): Promise<InitiatePaymentResponse> {
  console.log(`[SIMULATOR] Payment initiated`, {
    reference,
    phoneNumber,
    result,
  });

  const finalStatus = result === "success" ? "SUCCESS" : "FAILED";

  simulations.set(reference, {
    status: "PENDING",
    message: "USSD confirmation request sent to your phone.",
    createdAt: Date.now(),
  });

  // Simulate provider processing.
  setTimeout(() => {
    simulations.set(reference, {
      status: finalStatus,
      message:
        finalStatus === "SUCCESS"
          ? "Transaction completed successfully."
          : "Transaction was declined.",
      createdAt: Date.now(),
    });
  }, 5000);

  return {
    reference,
    status: "PENDING",
    message: "A confirmation request has been sent to your phone.",
  };
}

export function getSimulationStatus(reference: string): CheckoutStatusResponse {
  const transaction = simulations.get(reference);

  if (!transaction) {
    return {
      reference,
      status: "PENDING",
      message: "Waiting for transaction confirmation.",
    };
  }

  return {
    reference,
    status: transaction.status,
    message: transaction.message,
  };
}
