"use client";

import { useState } from "react";
import { Loader2, Smartphone } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { SimulationResult } from "@/types/paymentTypes";

interface Props {
  amount: number;
  currency: string;
  environment: string;
  loading: boolean;
  onSubmit: (phoneNumber: string, simulationResult?: SimulationResult) => void;
}

export function CheckoutForm({
  amount,
  currency,
  environment,
  loading,
  onSubmit,
}: Props) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [simulationResult, setSimulationResult] =
    useState<SimulationResult>("success");

  const formattedAmount = new Intl.NumberFormat("en-NG").format(amount);

  const hasValidPhoneLength = /^\d{10}$/.test(phoneNumber);

  const hasSimulation =
    environment === "SANDBOX" ? simulationResult !== null : true;
  const isValid = hasValidPhoneLength && hasSimulation;

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid) return;
    onSubmit(`+234${phoneNumber}`, simulationResult);
  }

  return (
    <div className="mx-auto max-w-md w-full">
      <h1 className="text-center text-lg font-semibold text-foreground">
        Enter your phone number to proceed
      </h1>

      <form onSubmit={submit} className="mt-5 space-y-1">
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="text-xs font-bold uppercase tracking-wide text-[#398bd1]"
          >
            Phone Number
          </label>

          <div className="flex h-11 overflow-hidden rounded-lg border-2 border-[#4ca3f0] bg-white transition focus-within:ring-2 focus-within:ring-[#4ca3f0]/10">
            <div className="flex items-center border-r border-gray-200 bg-gray-50 px-3 text-sm text-gray-600 font-semibold">
              +234
            </div>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10} // Prevents typing beyond the required 10 digits
              value={phoneNumber}
              onChange={(e) =>
                setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              disabled={loading}
              placeholder="801 234 5678"
              className="w-full border-0 px-3 text-base text-gray-700 outline-none placeholder:text-gray-400"
            />
          </div>

          <p className="mt-1 text-[11px] text-muted-foreground">
            Enter the phone number registered with your mobile network
          </p>

          {environment === "SANDBOX" && (
            <ToggleGroup
              multiple={false}
              value={[simulationResult]}
              onValueChange={(value) => {
                // Base UI returns an empty array if clicking the already active item
                if (value && value.length > 0) {
                  setSimulationResult(value[0] as SimulationResult);
                }
              }}
              className="w-full rounded-lg border bg-muted p-0.5"
            >
              <ToggleGroupItem
                value="success"
                className="flex-1 text-xs font-semibold data-pressed:bg-background data-pressed:text-emerald-700"
              >
                Simulate Success
              </ToggleGroupItem>

              <ToggleGroupItem
                value="failure"
                className="flex-1 text-xs font-semibold data-pressed:bg-background data-pressed:text-rose-700"
              >
                Simulate Failure
              </ToggleGroupItem>
            </ToggleGroup>
          )}

          <div className="mt-4 rounded-lg bg-white border border-[#f3ede2] p-3 shadow-sm">
            <div className="flex gap-2.5 items-center">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#fbf8f3] border border-[#e6dccb]">
                <span className="text-[#4a3728] text-xs">
                  <Smartphone className="h-3.5 w-3.5 text-[#4a3728]" />
                </span>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800">
                  Approve on your phone
                </p>
                <p className="text-[11px] leading-4 text-gray-500">
                  You&apos;ll receive a USSD confirmation request after
                  continuing
                </p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={!isValid || loading}
            className="mt-5 flex h-12 w-full items-center justify-center rounded-lg bg-[#70c58c] text-base font-bold text-white transition hover:bg-[#5dbb7c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}

            {loading ? "Processing..." : `Pay ${currency} ${formattedAmount}`}
          </button>
        </div>
      </form>
    </div>
  );
}
