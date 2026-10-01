"use client";

interface CheckoutResultProps {
  success: boolean;
  message: string;
  accessCode: string;
  callbackUrl?: string | null;
}

export function CheckoutResult({
  success,
  message,
  accessCode,
  callbackUrl,
}: CheckoutResultProps) {
  function handleReturn() {
    if (callbackUrl) {
      // Direct redirection to the secure merchant domain window
      window.location.href = callbackUrl;
    } else {
      // Standard safe programmatic fallback
      window.close();
    }
  }

  return (
    <div className="mx-auto max-w-130 w-full text-center py-6 animate-fadeIn">
      {/* Dynamic Status Icon Circle */}
      <div
        className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border shadow-sm ${
          success
            ? "bg-green-50 border-green-200 text-green-600"
            : "bg-[#8c3b2b]/5 border-[#8c3b2b]/20 text-[#8c3b2b]"
        }`}
      >
        {success ? (
          <svg
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        ) : (
          <svg
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        )}
      </div>

      <h2 className="mt-5 text-xl font-bold text-[#2d221a]">
        {success ? "Payment Successful" : "Payment Failed"}
      </h2>

      <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
        {message}
      </p>

      {/* Audit Meta Block Row */}
      <div className="mt-6 rounded-lg bg-white border border-[#f3ede2] p-4 text-left shadow-sm max-w-xs mx-auto text-xs">
        <div className="flex justify-between py-1 border-b border-gray-50">
          <span className="text-gray-400 font-medium">Session Code</span>
          <span className="font-mono text-gray-700 font-bold uppercase">
            {accessCode}
          </span>
        </div>
        <div className="flex justify-between py-1 pt-2">
          <span className="text-gray-400 font-medium">Status Flag</span>
          <span
            className={`font-semibold ${success ? "text-green-600" : "text-[#8c3b2b]"}`}
          >
            {success ? "COMPLETED" : "TERMINATED"}
          </span>
        </div>
      </div>

      {/* Directing & Action Row */}
      <div className="mt-8">
        {success ? (
          <button
            onClick={handleReturn} // Redirects seamlessly to your domain configuration route
            className="inline-flex items-center justify-center rounded-lg bg-[#4a3728] px-6 h-11 text-sm font-bold text-white transition hover:bg-[#38291e] shadow-md"
          >
            Return to Merchant Website
          </button>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-center max-w-xs mx-auto">
            <button
              onClick={() => window.location.reload()}
              className="w-full flex-1 inline-flex items-center justify-center rounded-lg border-2 border-[#e6dccb] bg-white h-11 text-sm font-bold text-[#644c38] transition hover:bg-[#fbf8f3]"
            >
              Try Again
            </button>
            {callbackUrl && (
              <button
                onClick={handleReturn}
                className="w-full flex-1 inline-flex items-center justify-center rounded-lg text-xs font-semibold text-gray-400 hover:text-gray-600 transition"
              >
                Cancel & Return
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
