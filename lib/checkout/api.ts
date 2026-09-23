import axiosInstance from "../axios";

export async function getCheckout(accessCode: string) {
  const response = await axiosInstance.get(`/checkout/${accessCode}`);
  return response.data;
}

export interface InitiatePaymentPayload {
  accessCode: string;
  phoneNumber: string;
}

export interface PaymentResponse {
  status: "SUCCESS" | "FAILED" | "PENDING";
  message: string;
  reference?: string;
}

/**
 * Initiates the payment workflow for a given checkout session
 */
export async function initiatePayment(
  payload: InitiatePaymentPayload,
): Promise<PaymentResponse> {
  const response = await axiosInstance.post(
    `/checkout/${payload.accessCode}/pay`,
    {
      phoneNumber: payload.phoneNumber,
    },
  );

  return response.data;
}
