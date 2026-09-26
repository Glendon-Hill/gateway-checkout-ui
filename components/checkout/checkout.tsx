"use client";

import { useEffect, useState } from "react";
import CheckoutShell from "./CheckoutShell";
import CheckoutForm from "./CheckoutForm";
import CheckoutHeader from "./CheckoutHeader";
import CheckoutPending from "./CheckoutPending";
import CheckoutResult from "./CheckoutResult";
import Spinner from "../spinner/Spinner";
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
  const [status, setStatus] = useState<PaymentStatus>("INITIALIZED");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /*
   * Load checkout session details
   */
  useEffect(() => {
    let isMounted = true;
    async function loadPayment() {
      try {
        const data = await getPayment(accessCode);
        if (isMounted) {
          setPayment(data);
          setStatus(data.status);
        }
      } catch {
        if (isMounted) {
          setStatus("FAILED");
          setMessage("Unable to load this checkout session.");
          alert("Cannot load session");
        }
      }
    }
    loadPayment();
    return () => {
      isMounted = false;
    };
  }, [accessCode]);

  /*
   * Live Polling Routine for Async/Pending Status Checkers
   */
  useEffect(() => {
    // Only start interval if status is actively polling
    const shouldPoll = status === "PROCESSING" || status === "PENDING";
    if (!shouldPoll) return;

    const pollInterval = setInterval(async () => {
      try {
        const data = await getPaymentStatus(accessCode);
        const currentStatus = data.status;

        // Normalized to check against both variations of SUCCESS/SUCCESSFUL
        if (currentStatus === "SUCCESSFUL" || currentStatus === "SUCCESS") {
          setStatus("SUCCESS");
          setMessage("Transaction completed successfully.");
        } else if (currentStatus === "FAILED") {
          setStatus("FAILED");
          setMessage("Transaction declined or timed out.");
        } else if (currentStatus === "PROCESSING") {
          setStatus("PROCESSING");
        } else if (currentStatus === "PENDING") {
          setStatus("PENDING");
        }
      } catch (pollError) {
        console.error("Status check failed", pollError);
      }
    }, 4000);

    return () => clearInterval(pollInterval);
  }, [status, accessCode]);

  /*
   * Send Payment Request
   */
  async function handlePaymentSubmit(
    formattedPhone: string,
    code: string,
    simulationResult?: "success" | "failure" | null,
  ) {
    if (!payment) return;
    setIsSubmitting(true);
    setMessage(""); // Reset previous messages

    try {
      const payload: InitiatePaymentRequest = {
        accessCode: code,
        amount: payment.amount,
        phoneNumber: formattedPhone,
      };

      if (payment.environment === "SANDBOX" && simulationResult) {
        payload.simulatedResult = simulationResult;
      }

      const data = await initiatePayment(payload);
      setMessage(data.message);
      setPhoneNumber(formattedPhone);

      // Explicitly mapping backend response states to frontend machine states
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
      setMessage("An error occurred during checkout");
      alert("Error during checkout");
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
        {/* STATE 1: IDLE */}
        {status === "INITIALIZED" && (
          <CheckoutForm
            amount={payment.amount}
            currency={payment.currency}
            environment={payment.environment}
            accessCode={payment.accessCode}
            loading={isSubmitting}
            onSubmit={handlePaymentSubmit}
          />
        )}

        {/* STATE 2: PROCESSING - Centered loading overlay spinner */}
        {status === "PROCESSING" && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="flex items-center justify-center">
              <Spinner />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-gray-800">
              Processing payment
            </h2>
            <p className="mt-2 text-sm text-gray-500">Please wait...</p>
          </div>
        )}

        {/* STATE 3: PENDING */}
        {status === "PENDING" && (
          <div className="flex flex-col items-center justify-center text-center">
            <CheckoutPending phoneNumber={phoneNumber} />
          </div>
        )}

        {/* STATE 4 & 5: SUCCESS / FAILED */}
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
