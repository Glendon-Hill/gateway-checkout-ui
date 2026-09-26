export default function Spinner({
  className = "h-8 w-8",
}: {
  className?: string;
}) {
  return (
    <svg
      className={`animate-spin block mx-auto ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://w3.org"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="#e6dccb"
        strokeWidth="3"
        opacity="0.6"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="#4a3728"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
