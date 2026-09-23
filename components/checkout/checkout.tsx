"use client";

import { useEffect, useState } from "react";

import { CheckoutSession, CheckoutStatus } from "@/lib/checkout/types";

import CheckoutShell from "./CheckoutShell";
import CheckoutForm from "./CheckoutForm";
import CheckoutHeader from "./CheckoutHeader";
import CheckoutPending from "./CheckoutPending";
import CheckoutResult from "./CheckoutResult";

import { getCheckout } from "@/lib/checkout/api";

const ENV = process.env.NEXT_PUBLIC_CHECKOUT_ENV ?? "development";

export default function Checkout({ accessCode }: { accessCode: string }) {

  const [checkout, setCheckout] = useState<CheckoutSession | null>(null);
  const [status, setStatus] = useState<CheckoutStatus>("IDLE");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /*
   * Load checkout session
   */
  useEffect(() => {
    async function loadCheckout() {
      try {
        const data = await getCheckout(accessCode);
        setCheckout(data);
      } catch (error) {
        console.error(error);
        setStatus("FAILED");
        setMessage("Unable to load this checkout session.");
      }
    }
    loadCheckout();
  }, [accessCode]);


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
      {/* Mobile Padding Adjustment */}
      <div className="flex flex-1 flex-col justify-center bg-[#fbf8f3] px-4 py-6 sm:px-10">
        {status === "IDLE" && (
          <CheckoutForm
            amount={checkout.amount}
            currency={checkout.currency}
            environment={ENV}
            loading={isSubmitting}
            onSubmit={console.log}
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
            accessCode={accessCode}
          />
        )}
      </div>
    </CheckoutShell>
  );
}

function Spinner() {
  return (
    <svg className="h-8 w-8 animate-spin" viewBox="0 0 24 24" fill="none">
      {/* Soft Beige Background Ring Track */}
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="#e6dccb"
        strokeWidth="3"
        opacity="0.6"
      />
      {/* Rich Coffee Brown Active Spinner Edge */}
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="#4a3728"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
