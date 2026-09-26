"use client";

interface CheckoutPendingProps {
  phoneNumber: string;
}

export default function CheckoutPending({ phoneNumber }: CheckoutPendingProps) {
  return (
    <div className="mx-auto max-w-130 w-full text-center py-8 animate-fadeIn">
      {/* Animated Pulsing Sonar Ring */}
      <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f5ebd9]/60">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4a3728]/10 opacity-75"></span>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4a3728] text-xl shadow-md">
          📱
        </div>
      </div>

      {/* Main Messaging Header */}
      <h2 className="mt-6 text-xl font-bold text-[#2d221a]">
        Check Your Phone
      </h2>
      <p className="mt-2 text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">
        We sent an interactive secure USSD payment prompt to{" "}
        <span className="font-semibold text-gray-800">{phoneNumber}</span>.
      </p>

      {/* Structured Customer Guide Instructions */}
      <div className="mt-8 max-w-sm mx-auto rounded-xl bg-white border border-[#f3ede2] p-5 shadow-sm text-left">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#644c38] mb-3">
          Follow these quick steps:
        </h4>
        <ul className="space-y-3.5 text-xs text-gray-600">
          <li className="flex gap-3">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fbf8f3] border border-[#e6dccb] font-bold text-[#4a3728]">
              1
            </span>
            <p className="leading-5">
              Unlock your phone screen to view the network push notification
              overlay.
            </p>
          </li>
          <li className="flex gap-3">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fbf8f3] border border-[#e6dccb] font-bold text-[#4a3728]">
              2
            </span>
            <p className="leading-5">
              Input your secure authorization wallet/bank transaction pin code
              confirmation.
            </p>
          </li>
          <li className="flex gap-3">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fbf8f3] border border-[#e6dccb] font-bold text-[#4a3728]">
              3
            </span>
            <p className="leading-5">
              Keep this browser window open. The screen updates automatically
              upon receiving validation feedback from the carrier network
              infrastructure.
            </p>
          </li>
        </ul>
      </div>

      {/* Dynamic Expiry Footer Information */}
      <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">
        <svg
          className="h-4 w-4 animate-spin text-[#4a3728]/60"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeWidth="3"
            opacity="0.2"
          />
          <path
            d="M21 12a9 9 0 0 0-9-9"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span>Waiting for your approval...</span>
      </div>
    </div>
  );
}
