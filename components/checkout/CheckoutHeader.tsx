import { CheckoutSession } from "@/lib/checkout/types";

interface Props {
  checkout: CheckoutSession;
}

export default function CheckoutHeader({ checkout }: Props) {
  const amount = new Intl.NumberFormat("en-NG").format(checkout.amount);

  return (
    <header className="flex items-center justify-between border-b border-gray-100 px-6 py-7 sm:px-10">
      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-sm bg-[#08a9f5]">
        {checkout.merchant.logoUrl ? (
          <img
            src={checkout.merchant.logoUrl}
            alt={checkout.merchant.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="space-y-1">
            <div className="h-1.5 w-7 rounded bg-black" />
            <div className="h-1.5 w-5 rounded bg-black" />
            <div className="h-1.5 w-7 rounded bg-black" />
            <div className="h-1.5 w-4 rounded bg-black" />
          </div>
        )}
      </div>

      <div className="text-right">
        <p className="text-base text-gray-500 sm:text-xl">
          {checkout.merchant.name}
        </p>

        <p className="mt-1 text-base text-gray-500 sm:text-xl">
          Pay{" "}
          <span className="font-bold text-[#22ae60]">
            {checkout.currency} {amount}
          </span>
        </p>
      </div>
    </header>
  );
}
