import axiosInstance from "@/lib/axios";
import { Payment, InitiatePaymentRequest, InitiatePaymentResponse } from "@/types/paymentTypes";


export async function getPayment(accessCode: string): Promise<Payment> {
  const { data } = await axiosInstance.get<Payment>(`/checkout/${accessCode}`);
  return data;
}

export async function getInitializedMockPayment(): Promise<Payment> {
  return {
    accessCode: "123456",
    amount: 2345.0,
    currency: "USD",
    merchantName: "Apple",
    environment: "LIVE",
    status: "INITIALIZED",
  };
}

/**
 * Initiates the payment intent for a given checkout session
 */
export async function initiatePayment(
  payload: InitiatePaymentRequest,
): Promise<InitiatePaymentResponse> {
  const { data } = await axiosInstance.post(`/checkout/pay`, payload);
  return data;
}

export async function getPaymentStatus(accessCode: string) {
  const { data } = await axiosInstance.get(`/checkout/status/${accessCode}`);
  return data;
}
