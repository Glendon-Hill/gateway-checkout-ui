"use client";

interface Props {
  success: boolean;
  message: string;
  reference: string;
  redirectUrl?: string;
}

export default function CheckoutResult({
  success,
  message,
  reference,
  redirectUrl,
}: Props) {
  function handleContinue() {
    if (redirectUrl) {
      window.location.assign(redirectUrl);
    }
  }

  return (
    <div className="mx-auto max-w-130 text-center">
      <div
        className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${
          success ? "bg-emerald-50" : "bg-red-50"
        }`}
      >
        {success ? <CheckIcon /> : <CloseIcon />}
      </div>

      <h1 className="mt-6 text-2xl font-semibold text-gray-900">
        {success ? "Payment successful" : "Payment failed"}
      </h1>

      <p className="mt-3 text-sm leading-6 text-gray-500">{message}</p>

      <div className="mt-6 rounded-lg bg-gray-50 p-4">
        <p className="text-xs text-gray-400">Transaction reference</p>

        <p className="mt-1 break-all font-mono text-sm text-gray-700">
          {reference}
        </p>
      </div>

      {redirectUrl && (
        <button
          onClick={handleContinue}
          className={`mt-7 w-full rounded-lg px-4 py-4 text-sm font-semibold text-white ${
            success
              ? "bg-[#70c58c] hover:bg-[#5dbb7c]"
              : "bg-gray-900 hover:bg-gray-800"
          }`}
        >
          {success ? "Continue to merchant" : "Return to merchant"}
        </button>
      )}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      className="h-10 w-10 text-emerald-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M5 12l4 4L19 7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      className="h-10 w-10 text-red-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M7 7l10 10M17 7L7 17" />
    </svg>
  );
}
