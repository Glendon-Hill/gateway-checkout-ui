import Checkout from "@/components/checkout/Checkout";

interface CheckoutPageProps {
  params: Promise<{
    reference: string;
  }>;
}

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { reference } = await params;

  return <Checkout reference={reference} />;
}
