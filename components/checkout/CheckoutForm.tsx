"use client";

import { useState } from "react";

interface Props {
  amount: number;
  currency: string;
  environment: string;
  loading: boolean;
  onSubmit: (
    phoneNumber: string,
    simulationResult: "success" | "failure",
  ) => void;
}

export default function CheckoutForm({
  amount,
  currency,
  environment,
  loading,
  onSubmit,
}: Props) {
  const [phoneNumber, setPhoneNumber] = useState("");

  const [simulationResult, setSimulationResult] = useState<
    "success" | "failure"
  >("success");

  const formattedAmount = new Intl.NumberFormat("en-NG").format(amount);

  function submit(event: React.FormEvent) {
    event.preventDefault();

    const phone = phoneNumber.replace(/\s/g, "").replace(/^0/, "");

    if (!/^[789][01]\d{8}$/.test(phone)) {
      return;
    }

    onSubmit(`+234${phone}`, simulationResult);
  }

  const isValid = /^[789][01]\d{8}$/.test(
    phoneNumber.replace(/\s/g, "").replace(/^0/, ""),
  );

  return (
    <div className="mx-auto max-w-155">
      <h1 className="text-center text-xl font-semibold text-[#344054] sm:text-[25px]">
        Enter your phone number to proceed
      </h1>

      <form onSubmit={submit} className="mt-10 sm:mt-12">
        <label
          htmlFor="phone"
          className="mb-2 block text-sm font-medium uppercase tracking-wide text-[#398bd1]"
        >
          Phone Number
        </label>

        <div className="flex overflow-hidden rounded-lg border-2 border-[#4ca3f0] bg-white transition focus-within:ring-2 focus-within:ring-[#4ca3f0]/20">
          <div className="flex items-center border-r border-gray-200 bg-gray-50 px-4 text-sm text-gray-600 sm:px-5 sm:text-base">
            +234
          </div>

          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="801 234 5678"
            value={phoneNumber}
            disabled={loading}
            onChange={(event) => setPhoneNumber(event.target.value)}
            className="h-20 w-full border-0 px-4 text-xl text-gray-700 outline-none placeholder:text-gray-400 sm:h-23 sm:text-2xl"
          />
        </div>

        <p className="mt-2 text-xs text-gray-400">
          Enter the phone number registered with your mobile network.
        </p>

        {environment !== "production" && (
          <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-amber-900">
              {environment} environment
            </p>

            <p className="mt-1 text-xs text-amber-700">
              This checkout uses the transaction simulator.
            </p>

            <div className="mt-3 flex gap-3">
              <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm">
                <input
                  type="radio"
                  checked={simulationResult === "success"}
                  onChange={() => setSimulationResult("success")}
                />
                Success
              </label>

              <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm">
                <input
                  type="radio"
                  checked={simulationResult === "failure"}
                  onChange={() => setSimulationResult("failure")}
                />
                Failure
              </label>
            </div>
          </div>
        )}

        <div className="mt-6 rounded-lg bg-gray-50 p-4">
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100">
              <PhoneIcon />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-800">
                Approve on your phone
              </p>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                You&apos;ll receive a USSD confirmation request after
                continuing.
              </p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={!isValid || loading}
          className="mt-7 flex h-20 w-full items-center justify-center rounded-lg bg-[#70c58c] text-xl font-bold text-white transition hover:bg-[#5dbb7c] disabled:cursor-not-allowed disabled:opacity-50 sm:h-21 sm:text-[25px]"
        >
          {loading ? (
            <span className="flex items-center gap-3">
              <Spinner />
              Processing...
            </span>
          ) : (
            `Pay ${currency} ${formattedAmount}`
          )}
        </button>

        <div className="mt-6 text-center text-sm text-gray-400">
          🔒 Secured by <strong>YourVAS</strong>
        </div>
      </form>
    </div>
  );
}

function Spinner() {
  return (
    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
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

function PhoneIcon() {
  return (
    <svg
      className="h-4 w-4 text-emerald-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.33 1.78.62 2.63a2 2 0 01-.45 2.11L8 9.73a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0122 16.92z" />
    </svg>
  );
}
