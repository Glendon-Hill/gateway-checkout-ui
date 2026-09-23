/* eslint-disable @next/next/no-img-element */

import { CheckoutSession } from "@/lib/checkout/types";

interface Props {
  checkout: CheckoutSession;
}

export default function CheckoutHeader({ checkout }: Props) {
  const amount = new Intl.NumberFormat("en-NG").format(checkout.amount);

  return (
    <header className="flex items-center justify-between border-b border-[#f3ede2] bg-white px-5 py-4 sm:px-6">
      {/* Coffee Brown Merchant Block */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#4a3728]">
        {checkout.logoUrl ? (
          <img
            src={checkout.logoUrl}
            alt={checkout.merchantName}
            className="h-full w-full object-cover"
          />
        ) : (
          /* Custom Stallion (Horse) Drawing Vector */
          <svg
            className="h-6 w-6 text-[#fbf8f3]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Main structural torso and curved architectural hindquarters */}
            <path d="M3 19c2-1 4-1 6-2 2-1 4-3 5-4.5 1-1.5 2-2 3.5-2.5h2" />
            {/* Proudly arched stallion mane, neck line, and back posture curve */}
            <path d="M12 9c0-1.5-1-3-2.5-4-1.5-1-2.5-1-3-1-.5 0 .5 2 0 3.5S5 9.5 5.5 11c.5 1.5 2 2.5 3.5 3" />
            {/* Expressive profile head, strong muzzle, and proud ear positioning */}
            <path d="M9.5 4l.5-1.5L11 4.5" />
            <path d="M6.5 4c-.5.5-1.5 1.5-1 2.5.3.6 1 .5 1.5 0" />
            {/* Elevated, active front leg mapping an athletic stallion gallop gait */}
            <path d="M9 17l1 4h1" />
            <path d="M13.5 14.5l1.5 3.5h1" />
            {/* Dynamic, free-flowing powerful horse tail movement accent lines */}
            <path d="M3 13c-.5 1.5-.5 3 0 4.5" />
          </svg>
        )}
      </div>

      <div className="text-right">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          {checkout.merchantName}
        </p>

        <p className="mt-0.5 text-sm font-medium text-gray-600">
          Pay{" "}
          <span className="font-bold text-[#644c38]">
            {checkout.currency} {amount}
          </span>
        </p>
      </div>
    </header>
  );
}
