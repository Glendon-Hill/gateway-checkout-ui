export default function CheckoutPending({
  phoneNumber,
}: {
  phoneNumber: string;
}) {
  const masked =
    phoneNumber.length > 7 ? `${phoneNumber.slice(0, 7)}••••` : phoneNumber;

  return (
    <div className="mx-auto max-w-130 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
        <PhoneIcon />
      </div>

      <h1 className="mt-6 text-2xl font-semibold text-gray-900">
        Check your phone
      </h1>

      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
        We&apos;ve sent a payment confirmation request to{" "}
        <strong className="text-gray-700">{masked}</strong>.
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Approve the transaction on your phone to complete your payment.
      </p>

      <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-400">
        <Spinner />
        Waiting for confirmation...
      </div>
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
      className="h-9 w-9 text-blue-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.33 1.78.62 2.63a2 2 0 01-.45 2.11L8 9.73a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0122 16.92z" />
    </svg>
  );
}
