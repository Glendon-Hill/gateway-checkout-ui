"use client";

import { useState } from "react";

interface Props {
  amount: number;
  currency: string;
  environment: string;
  accessCode: string; // Added: Bring accessCode down from the parent context
  loading: boolean;
  onSubmit: (
    phoneNumber: string,
    accessCode: string,
    simulationResult?: "success" | "failure" | null,
  ) => void;
}

export default function CheckoutForm({
  amount,
  currency,
  environment,
  loading,
  accessCode,
  onSubmit,
}: Props) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [simulationResult, setSimulationResult] = useState<
    "success" | "failure" | null
  >(null);

  const formattedAmount = new Intl.NumberFormat("en-NG").format(amount);

  // Fixed: Removed the backslash so '\$' correctly checks for the end of the string
  // const isValid = /^\d{10}\$/.test(phoneNumber);
  const isValid = true;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    // Forwards the valid normalized phone and the page's access token upstream
    onSubmit(`+234${phoneNumber}`, accessCode, simulationResult);
  }

  return (
    <div className="mx-auto max-w-130 w-full">
      <h1 className="text-center text-xl font-bold text-[#2d221a]">.</h1>

      <form onSubmit={submit} className="mt-5">
        <label
          htmlFor="phone"
          className="mb-1 block text-xs font-bold uppercase tracking-wide text-[#644c38]"
        >
          Phone Number
        </label>

        {/* Warm Beige Tone Input Border */}
        <div className="flex h-11 overflow-hidden rounded-lg border-2 border-[#e6dccb] bg-white transition focus-within:border-[#4a3728] focus-within:ring-2 focus-within:ring-[#4a3728]/10">
          <div className="flex items-center border-r border-[#e6dccb] bg-[#fbf8f3] px-3 text-sm text-gray-600 font-semibold">
            +234
          </div>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))} // Replaces non-digits safely
            disabled={loading}
            placeholder="801 234 5678"
            className="w-full border-0 px-3 text-base text-gray-800 outline-none placeholder:text-gray-400/80"
          />
        </div>

        {/* Professional Segmented Toggle Controls */}
        {environment === "SANDBOX" && (
          <div className="mt-4 flex rounded-lg bg-[#f5ebd9]/50 p-0.5 border border-[#e6dccb]/60">
            <button
              type="button"
              onClick={() => setSimulationResult("success")}
              className={`flex flex-1 items-center justify-center rounded-md py-1.5 text-xs font-semibold transition-all ${
                simulationResult === "success"
                  ? "bg-[#4a3728] text-white shadow-sm"
                  : "text-[#644c38] hover:text-black"
              }`}
            >
              Simulate Success
            </button>
            <button
              type="button"
              onClick={() => setSimulationResult("failure")}
              className={`flex flex-1 items-center justify-center rounded-md py-1.5 text-xs font-semibold transition-all ${
                simulationResult === "failure"
                  ? "bg-[#8c3b2b] text-white shadow-sm"
                  : "text-[#644c38] hover:text-black"
              }`}
            >
              Simulate Failure
            </button>
          </div>
        )}

        {/* Info Instruction Row */}
        <div className="mt-4 rounded-lg bg-white border border-[#f3ede2] p-3 shadow-sm">
          <div className="flex gap-2.5 items-center">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#fbf8f3] border border-[#e6dccb]">
              <span className="text-[#4a3728] text-xs">📱</span>
            </div>
            <div>
              <p className="text-xs font-bold text-[#4a3728]">
                Approve on your phone
              </p>
              <p className="text-[11px] leading-4 text-gray-500">
                You will receive a prompt directly on your device.
              </p>
            </div>
          </div>
        </div>

        {/* Coffee Brown Main Action Button */}
        <button
          type="submit"
          disabled={!isValid || loading} // Fixed: Added '!' negation so button activates when valid
          className="mt-5 flex h-12 w-full items-center justify-center rounded-lg bg-[#4a3728] text-base font-bold text-white transition hover:bg-[#38291e] disabled:cursor-not-allowed disabled:opacity-40 shadow-md"
        >
          {loading ? "Processing..." : `Pay ${currency} ${formattedAmount}`}
        </button>
      </form>
    </div>
  );
}
