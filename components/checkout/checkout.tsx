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
        <div className="py-20 text-center">
          <Spinner />
          <p className="mt-4 text-sm text-gray-500">Loading checkout...</p>
        </div>
      </CheckoutShell>
    );
  }

  return (
    <CheckoutShell>
      <CheckoutHeader checkout={checkout} />

      <div className="px-6 py-12 sm:px-10 sm:py-16">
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
          <div className="py-20 text-center">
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

function CheckoutShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#343a3d] px-4 py-8 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-240 overflow-hidden rounded-lg bg-white shadow-2xl">
        {children}
      </div>

      <div className="mt-6 text-center text-sm text-gray-300">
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
