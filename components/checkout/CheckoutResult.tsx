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
        className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
          success ? "bg-emerald-50" : "bg-red-50"
        }`}
      >
        {success ? <CheckIcon /> : <CloseIcon />}
      </div>

      <h1 className="mt-4 text-xl font-semibold text-gray-900">
        {success ? "Payment successful" : "Payment failed"}
      </h1>

      <p className="mt-2 text-sm leading-6 text-gray-500">{message}</p>

      <div className="mt-4 rounded-lg bg-gray-50 p-3">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
          Transaction reference
        </p>

        <p className="mt-0.5 break-all font-mono text-xm text-gray-700">
          {reference}
        </p>
      </div>

      {redirectUrl && (
        <button
          onClick={handleContinue}
          className={`mt-5 flex h-11 w-full items-center justify-center rounded-lg px-4 text-base font-semibold text-white transition ${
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
      className="h-6 w-6 text-emerald-600"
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
      className="h-6 w-6 text-red-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M7 7l10 10M17 7L7 17" />
    </svg>
  );
}
