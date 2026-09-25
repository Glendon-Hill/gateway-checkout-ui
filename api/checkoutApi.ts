import axiosInstance from "@/lib/axios";

import {
  InitiatePaymentRequest,
  InitiatePaymentResponse,
  Payment,
} from "@/types/paymentTypes";

export async function getPayment(accessCode: string): Promise<Payment> {
  const { data } = await axiosInstance.get<Payment>(`/checkout/${accessCode}`);
  return data;
}

/**
 * Initiates the payment workflow for a given checkout session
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
