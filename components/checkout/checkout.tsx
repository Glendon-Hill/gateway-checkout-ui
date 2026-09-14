"use client";

import { useEffect, useState } from "react";
import {
  getCheckout,
  getPaymentStatus,
  initiatePayment,
} from "@/lib/checkout/api";
import { CheckoutSession, CheckoutStatus } from "@/lib/checkout/types";
import CheckoutForm from "./CheckoutForm";
import CheckoutHeader from "./CheckoutHeader";
import CheckoutPending from "./CheckoutPending";
import CheckoutResult from "./CheckoutResult";

interface Props {
  reference: string;
}

const ENV = process.env.NEXT_PUBLIC_CHECKOUT_ENV ?? "development";

export default function Checkout({ reference }: Props) {
  const [checkout, setCheckout] = useState<CheckoutSession | null>(null);
  const [status, setStatus] = useState<CheckoutStatus>("IDLE");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");

  /*
   * Load checkout session
   */
  useEffect(() => {
    async function loadCheckout() {
      try {
        const data = await getCheckout(reference);
        setCheckout(data);
        if (data.status === "SUCCESS") {
          setStatus("SUCCESS");
        }
        if (data.status === "FAILED") {
          setStatus("FAILED");
        }
      } catch (error) {
        console.error(error);
        setStatus("FAILED");
        setMessage("Unable to load this checkout session.");
      }
    }
    loadCheckout();
  }, [reference]);

  /*
   * Poll transaction status
   */
  useEffect(() => {
    if (status !== "PENDING") {
      return;
    }

    const interval = setInterval(async () => {
      try {
        const result = await getPaymentStatus(reference);
        setMessage(result.message ?? "");

        if (result.status === "SUCCESS") {
          setStatus("SUCCESS");
          clearInterval(interval);
        }
        if (result.status === "FAILED") {
          setStatus("FAILED");
          clearInterval(interval);
        }
      } catch (error) {
        console.error("Unable to check payment status", error);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [reference, status]);

  async function handleCheckout(
    phone: string,
    simulationResult: "success" | "failure",
  ) {
    setStatus("PROCESSING");
    setMessage("");
    setPhoneNumber(phone);

    try {
      const response = await initiatePayment({
        reference,
        phoneNumber: phone,
      });

      /*
       * In dev/staging we send the simulation
       * result through the API.
       *
       * We need a second request because the normal
       * initiatePayment function only sends the phone.
       */
      if (ENV !== "production") {
        const simulatedResponse = await fetch(
          `/api/checkout/${reference}/pay`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              phoneNumber: phone,
              simulationResult,
            }),
          },
        );

        const simulated = await simulatedResponse.json();

        if (simulated.status === "PENDING") {
          setMessage(simulated.message);
          setStatus("PENDING");
        } else {
          setMessage(simulated.message);
          setStatus(simulated.status);
        }
        return;
      }

      /*
       * Production
       */
      setMessage(response.message);
      if (response.status === "SUCCESS") {
        setStatus("SUCCESS");
      } else if (response.status === "FAILED") {
        setStatus("FAILED");
      } else {
        setStatus("PENDING");
      }
    } catch (error) {
      console.error(error);
      setMessage(
        error instanceof Error ? error.message : "Unable to process payment.",
      );
      setStatus("FAILED");
    }
  }

  if (!checkout) {
    return (
      <CheckoutShell>
        <div className="flex h-full flex-col items-center justify-center py-12 text-center">
          <Spinner />
          <p className="mt-4 text-sm text-gray-500">Loading checkout...</p>
        </div>
      </CheckoutShell>
    );
  }

  return (
    <CheckoutShell>
      <CheckoutHeader checkout={checkout} />
      {/* 
      Mobile Padding Adjustment: 
      Changed heavy padding to 'px-4 py-6 sm:px-10'. This prevents the form 
      from getting squished horizontally on thin viewports (like iPhone SE).
    */}
      <div className="flex flex-1 flex-col justify-center px-4 py-6 sm:px-10">
        {status === "IDLE" && (
          <CheckoutForm
            amount={checkout.amount}
            currency={checkout.currency}
            environment={ENV}
            loading={false}
            onSubmit={handleCheckout}
          />
        )}

        {status === "PROCESSING" && (
          <div className="py-12 text-center">
            <Spinner />
            <h2 className="mt-5 text-lg font-semibold text-gray-800">
              Processing payment
            </h2>
            <p className="mt-2 text-sm text-gray-500">Please wait...</p>
          </div>
        )}

        {status === "PENDING" && <CheckoutPending phoneNumber={phoneNumber} />}

        {(status === "SUCCESS" || status === "FAILED") && (
          <CheckoutResult
            success={status === "SUCCESS"}
            message={
              message ||
              (status === "SUCCESS"
                ? "Transaction completed successfully."
                : "Transaction failed.")
            }
            reference={reference}
            redirectUrl={checkout.redirectUrl}
          />
        )}
      </div>
    </CheckoutShell>
  );
}

// Inside your main checkout layout file (where CheckoutShell lives)

function CheckoutShell({ children }: { children: React.ReactNode }) {
  return (
    // 1. Mobile Fix: Changed absolute padding 'py-8' to 'sm:py-8' so the card can sit edge-to-edge on small phones if needed.
    // Full viewport centering ensures it stays perfectly balanced.
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#343a3d] px-0 sm:px-4 sm:py-8">
      {/* 
        2. Responsiveness Sizing Rules:
        - 'w-full sm:max-w-140': Sets edge-to-edge on mobile, perfectly constrained on larger screens.
        - 'h-screen sm:h-auto sm:min-h-[450px]': Seamlessly expands to a full-screen app view on phones, but defaults to a neat centered card overlay on desktops.
        - 'rounded-none sm:rounded-lg': Removes corners on mobile to maximize native interface space.
      */}
      <div className="flex h-screen w-full flex-col overflow-hidden bg-white shadow-2xl transition-all duration-300 rounded-none sm:h-auto sm:min-h-[450px] sm:max-w-140 sm:rounded-lg">
        {children}
      </div>

      {/* 3. Safe Area Footer: Hidden on mobile views where real estate is tight, displays nicely on desktop. */}
      <div className="hidden mt-6 text-center text-sm text-gray-300 sm:block">
        🔒 Secured by <strong className="text-white">YourVAS</strong>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#70c58c]" />
  );
}
