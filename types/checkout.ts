export type CheckoutStatus =
  | "IDLE"
  | "PROCESSING"
  | "PENDING"
  | "SUCCESS"
  | "FAILED";

export interface CheckoutRequest {
  phoneNumber: string;
}

export interface CheckoutResponse {
  success: boolean;
  status: "PENDING" | "SUCCESS" | "FAILED";
  reference: string;
  message: string;
}
