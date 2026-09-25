"use client";

import { useEffect, useState } from "react";

import CheckoutShell from "./CheckoutShell";
import CheckoutForm from "./CheckoutForm";
import CheckoutHeader from "./CheckoutHeader";
import CheckoutPending from "./CheckoutPending";
import CheckoutResult from "./CheckoutResult";

import {
  InitiatePaymentRequest,
  Payment,
  PaymentStatus,
} from "@/types/paymentTypes";
import {
  getPayment,
  getPaymentStatus,
  initiatePayment,
} from "@/api/checkoutApi";

export default function Checkout({ accessCode }: { accessCode: string }) {
  const [payment, setPayment] = useState<Payment | null>(null);

  // 1. Core State Machine Tracker
  const [status, setStatus] = useState<PaymentStatus>("IDLE");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /*
   * Load checkout session details
   */
  useEffect(() => {
    async function loadPayment() {
      try {
        const data = await getPayment(accessCode);
        setPayment(data);
      } catch {
        setStatus("FAILED");
        setMessage("Unable to load this checkout session.");
      }
    }
    loadPayment();
  }, [accessCode]);

  /*
   * 2. Live Polling Routine for Async/Pending Status Checkers
   */
  useEffect(() => {
    if (status !== "PROCESSING") return;

    // Sets up a clean background check to ask the server if the user approved the push yet
    const pollInterval = setInterval(async () => {
      try {
        const data = await getPaymentStatus(accessCode);
        const currentStatus = data.status; // e.g., "SUCCESS", "FAILED", "PROCESSING"

        if (currentStatus === "SUCCESSFUL") {
          setStatus("SUCCESS");
          setMessage("Transaction completed successfully.");
          clearInterval(pollInterval);
        } else if (currentStatus === "FAILED") {
          setStatus("FAILED");
          setMessage("Transaction declined or timed out.");
          clearInterval(pollInterval);
        }
      } catch (pollError) {
        // Fail silently during background checks to keep UI running smoothly
        console.error("Status check failed", pollError);
      }
    }, 4000); // Polls safely every 4 seconds

    return () => clearInterval(pollInterval); // Clean teardown on unmount
  }, [status, accessCode]);

  /*
   * 3. Send Payment Request
   */
  async function handlePaymentSubmit(
    formattedPhone: string,
    code: string,
    simulationResult?: "success" | "failure" | null,
  ) {
    if (!payment) return;

    setIsSubmitting(true);
    setStatus("PENDING");
    setPhoneNumber(formattedPhone);

    try {
      // Build clean conditional payload
      const payload: InitiatePaymentRequest = {
        accessCode: code,
        amount: payment.amount,
        phoneNumber: formattedPhone,
      };

      // Completely omits the parameter from the request payload if LIVE
      if (payment.environment === "SANDBOX" && simulationResult) {
        payload.simulatedResult = simulationResult;
      }

      const data = await initiatePayment(payload);

      setMessage(data.message);

      // Handle the 3 terminal states cleanly
      if (data.status === "SUCCESS") {
        setStatus("SUCCESS");
      } else if (data.status === "FAILED") {
        setStatus("FAILED");
      } else if (data.status === "PENDING") {
        setStatus("PENDING");
      } else {
        setStatus("PROCESSING");
      }
    } catch {
      setStatus("FAILED");
      // Axios native error extraction handles status ranges automatically
      const errorMsg = "An error occurred during checkout";
      setMessage(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!payment) {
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
      <CheckoutHeader payment={payment} />

      <div className="flex flex-1 flex-col justify-center bg-[#fbf8f3] px-4 py-6 sm:px-10">
        {/* STATE 1: IDLE - Render entry input form */}
        {status === "IDLE" && (
          <CheckoutForm
            amount={payment.amount}
            currency={payment.currency}
            environment={payment.environment}
            accessCode={payment.accessCode}
            loading={isSubmitting}
            onSubmit={handlePaymentSubmit}
          />
        )}

        {/* STATE 2: PROCESSING - Show loading overlay spinner */}
        {status === "PROCESSING" && (
          <div className="py-12 text-center">
            <Spinner />
            <h2 className="mt-5 text-lg font-semibold text-gray-800">
              Processing payment
            </h2>
            <p className="mt-2 text-sm text-gray-500">Please wait...</p>
          </div>
        )}

        {/* STATE 3: PENDING - Prompt user to interact with USSD overlay */}
        {status === "PENDING" && <CheckoutPending phoneNumber={phoneNumber} />}

        {/* STATE 4 & 5: SUCCESS / FAILED - Show definitive end screen receipt */}
        {(status === "SUCCESS" || status === "FAILED") && (
          <CheckoutResult
            success={status === "SUCCESS"}
            message={message}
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
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="#e6dccb"
        strokeWidth="3"
        opacity="0.6"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="#4a3728"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
