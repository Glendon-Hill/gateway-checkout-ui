"use client";

import { SubmitEvent, useState } from "react";
import { initiateCheckout } from "@/lib/checkout-api";
import { simulateCheckout, SimulationResult } from "@/lib/checkout-simulator";
import { CheckoutStatus, CheckoutResponse } from "@/types/checkout";

const APP_ENV = process.env.NEXT_PUBLIC_APP_ENV ?? "development";

const isProduction = APP_ENV === "production";

export default function Checkout() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [status, setStatus] = useState<CheckoutStatus>("IDLE");
  const [simulationResult, setSimulationResult] =
    useState<SimulationResult>("success");
  const [transaction, setTransaction] = useState<CheckoutResponse | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setTransaction(null);

    const normalizedPhone = phoneNumber.replace(/\s/g, "");

    if (!normalizedPhone) {
      setError("Enter your phone number.");
      return;
    }

    if (!/^(\+234|0)[789][01]\d{8}$/.test(normalizedPhone)) {
      setError("Enter a valid Nigerian phone number.");
      return;
    }

    setStatus("PROCESSING");

    try {
      let response: CheckoutResponse;

      if (isProduction) {
        response = await initiateCheckout({
          phoneNumber: normalizedPhone,
        });
      } else {
        response = await simulateCheckout(normalizedPhone, simulationResult);
      }

      setTransaction(response);

      if (response.status === "SUCCESS") {
        setStatus("SUCCESS");
      } else if (response.status === "FAILED") {
        setStatus("FAILED");
      } else {
        setStatus("PENDING");
      }
    } catch (err) {
      console.error(err);

      setError(err instanceof Error ? err.message : "Something went wrong.");

      setStatus("FAILED");
    }
  }

  function resetCheckout() {
    setPhoneNumber("");
    setStatus("IDLE");
    setTransaction(null);
    setError("");
  }

  if (status === "SUCCESS") {
    return (
      <SuccessState
        reference={transaction?.reference}
        message={transaction?.message}
        onDone={resetCheckout}
      />
    );
  }

  if (status === "FAILED") {
    return (
      <FailedState
        reference={transaction?.reference}
        message={transaction?.message ?? error}
        onRetry={resetCheckout}
      />
    );
  }

  if (status === "PENDING") {
    return <PendingState reference={transaction?.reference} />;
  }

  const processing = status === "PROCESSING";

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5">
          {/* Header */}
          <div className="border-b border-gray-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0BAF8F] text-white font-bold">
                V
              </div>

              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  Complete your payment
                </h1>

                <p className="text-sm text-gray-500">
                  Enter your phone number to continue
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-6">
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Phone number
              </label>

              <div className="flex overflow-hidden rounded-xl border border-gray-300 bg-white transition focus-within:border-[#0BAF8F] focus-within:ring-2 focus-within:ring-[#0BAF8F]/20">
                <div className="flex items-center border-r border-gray-200 bg-gray-50 px-3 text-sm text-gray-600">
                  🇳🇬 +234
                </div>

                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="801 234 5678"
                  value={phoneNumber}
                  onChange={(event) => setPhoneNumber(event.target.value)}
                  disabled={processing}
                  className="w-full border-0 px-4 py-3.5 text-gray-900 outline-none placeholder:text-gray-400"
                />
              </div>

              {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            </div>

            {/* Development / staging controls */}
            {!isProduction && (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <div className="mb-3">
                  <p className="text-sm font-semibold text-amber-900">
                    {APP_ENV} mode
                  </p>

                  <p className="mt-1 text-xs text-amber-700">
                    No real transaction will be processed.
                  </p>
                </div>

                <div className="flex gap-3">
                  <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm">
                    <input
                      type="radio"
                      name="simulation"
                      value="success"
                      checked={simulationResult === "success"}
                      onChange={() => setSimulationResult("success")}
                    />
                    Success
                  </label>

                  <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm">
                    <input
                      type="radio"
                      name="simulation"
                      value="failure"
                      checked={simulationResult === "failure"}
                      onChange={() => setSimulationResult("failure")}
                    />
                    Failure
                  </label>
                </div>
              </div>
            )}

            {/* Checkout button */}
            <button
              type="submit"
              disabled={processing}
              className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#0BAF8F] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#099d80] focus:outline-none focus:ring-2 focus:ring-[#0BAF8F] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {processing ? (
                <>
                  <Spinner />
                  Processing...
                </>
              ) : (
                "Checkout"
              )}
            </button>

            {/* Security */}
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
              <LockIcon />
              Secure transaction
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <svg className="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.3"
      />

      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      className="h-3.5 w-3.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="5" y="10" width="14" height="10" rx="2" />

      <path d="M8 10V7a4 4 0 018 0v3" />
    </svg>
  );
}

function SuccessState({
  reference,
  message,
  onDone,
}: {
  reference?: string;
  message?: string;
  onDone: () => void;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl ring-1 ring-black/5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <svg
            className="h-8 w-8 text-emerald-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M5 12l4 4L19 7" />
          </svg>
        </div>

        <h2 className="mt-5 text-xl font-semibold text-gray-900">
          Payment successful
        </h2>

        <p className="mt-2 text-sm text-gray-500">{message}</p>

        {reference && (
          <div className="mt-5 rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
            Reference
            <div className="mt-1 font-mono text-gray-800">{reference}</div>
          </div>
        )}

        <button
          onClick={onDone}
          className="mt-6 w-full rounded-xl bg-[#0BAF8F] px-4 py-3 text-sm font-semibold text-white hover:bg-[#099d80]"
        >
          Done
        </button>
      </div>
    </div>
  );
}

function FailedState({
  reference,
  message,
  onRetry,
}: {
  reference?: string;
  message?: string;
  onRetry: () => void;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl ring-1 ring-black/5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <svg
            className="h-8 w-8 text-red-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M7 7l10 10M17 7L7 17" />
          </svg>
        </div>

        <h2 className="mt-5 text-xl font-semibold text-gray-900">
          Payment failed
        </h2>

        <p className="mt-2 text-sm text-gray-500">{message}</p>

        {reference && (
          <div className="mt-5 rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
            Reference
            <div className="mt-1 font-mono text-gray-800">{reference}</div>
          </div>
        )}

        <button
          onClick={onRetry}
          className="mt-6 w-full rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

function PendingState({ reference }: { reference?: string }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl ring-1 ring-black/5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
          <Spinner />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-gray-900">
          Confirm the transaction
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          A confirmation request has been sent to your phone. Approve it to
          complete your payment.
        </p>

        {reference && (
          <div className="mt-5 rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
            Reference
            <div className="mt-1 font-mono text-gray-800">{reference}</div>
          </div>
        )}
      </div>
    </div>
  );
}
