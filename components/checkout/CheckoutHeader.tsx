import { CheckoutSession } from "@/lib/checkout/types";

interface Props {
  checkout: CheckoutSession;
}

export default function CheckoutHeader({ checkout }: Props) {
  const amount = new Intl.NumberFormat("en-NG").format(checkout.amount);

  return (
    <header className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#08a9f5]">
        {checkout.merchant.logoUrl ? (
          <img
            src={checkout.merchant.logoUrl}
            alt={checkout.merchant.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="space-y-0.5">
            <div className="h-1 w-5 rounded bg-black" />
            <div className="h-1 w-3.5 rounded bg-black" />
            <div className="h-1 w-5 rounded bg-black" />
            <div className="h-1 w-2.5 rounded bg-black" />
          </div>
        )}
      </div>

      <div className="text-right">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
          {checkout.merchant.name}
        </p>

        <p className="mt-0.5 text-sm text-gray-500">
          Pay{" "}
          <span className="font-bold text-[#22ae60]">
            {checkout.currency} {amount}
          </span>
        </p>
      </div>
    </header>
  );
}
