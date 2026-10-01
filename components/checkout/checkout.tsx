"use client";

import { useEffect, useState } from "react";

import Spinner from "../spinner/Spinner";

import {
  InitiatePaymentRequest,
  Payment,
  PaymentStatus,
  SimulationResult,
} from "@/types/paymentTypes";

import {
  getInitializedMockPayment,
  getPayment,
  initiatePayment,
} from "@/api/checkoutApi";

import { CheckoutShell } from "./CheckoutShell";
import { CheckoutResult } from "./CheckoutResult";
import { CheckoutPending } from "./CheckoutPending";
import { CheckoutHeader } from "./CheckoutHeader";
import { CheckoutForm } from "./CheckoutForm";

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
    async function loadPayment() {
      try {
        // const data = await getPayment(accessCode);
        const data = await getInitializedMockPayment();

        setPayment(data);
        setStatus(data.status);
      } catch {
        setStatus("FAILED");
        setMessage("Unable to load this checkout session.");
        alert("Cannot load session");
      }
    }
    loadPayment();
  }, [accessCode]);

  /*
   * Live Server-Sent Events (SSE) with Auto-Reconnection
   */
  useEffect(() => {
    const shouldStream = status === "PROCESSING" || status === "PENDING";
    if (!shouldStream) return;

    let eventSource: EventSource | null = null;
    let reconnectTimeout: NodeJS.Timeout;

    function connectToStream() {
      eventSource = new EventSource(
        `http://localhost:8000/api/checkout/status/${accessCode}`,
      );

      // Listen for the payment status changes broadcasted from Redis -> Spring Boot -> Client
      eventSource.addEventListener("PAYMENT_UPDATE", (event) => {
        try {
          const data = JSON.parse(event.data); // Expects { status, message }

          setStatus(data.status);
          setMessage(data.message);

          // Close stream cleanly on final states
          if (data.status === "SUCCESS" || data.status === "FAILED") {
            eventSource?.close();
          }
        } catch (error) {
          console.error("Failed to parse SSE payload", error);
        }
      });

      // Handle unexpected connection drops (e.g., lock screen, tunnel timeouts)
      eventSource.onerror = () => {
        console.warn(
          "SSE stream disconnected. Attempting to reconnect automatically...",
        );
        eventSource?.close();

        // Retry connection every 3 seconds until a final state is caught or page unmounts
        reconnectTimeout = setTimeout(() => {
          connectToStream();
        }, 3000);
      };
    }

    connectToStream();

    // Cleanup completely on unmount
    return () => {
      if (eventSource) eventSource.close();
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
    };
  }, [status, accessCode]);

  /*
   * Send Payment Request
   */
  async function handlePaymentSubmit(
    formattedPhone: string,
    simulationResult?: SimulationResult,
  ) {
    if (!payment) return;
    setIsSubmitting(true);
    setMessage("");

    try {
      const payload: InitiatePaymentRequest = {
        accessCode: payment.accessCode,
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
