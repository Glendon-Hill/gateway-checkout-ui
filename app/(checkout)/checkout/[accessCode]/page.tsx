import Checkout from "@/components/checkout/Checkout";

interface CheckoutPageProps {
  params: Promise<{
    accessCode: string;
  }>;
}

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { accessCode } = await params;

  return <Checkout accessCode={accessCode} />;
}





