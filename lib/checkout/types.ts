export type CheckoutEnvironment = "development" | "staging" | "production";

export type CheckoutStatus =
  | "IDLE"
  | "PROCESSING"
  | "PENDING"
  | "SUCCESS"
  | "FAILED";

export interface CheckoutSession {
  accessCode: string;
  amount: number;
  currency: string;
  merchantName: string; // Adjusted to match JSON
  reference: string;
  status: string;
  type: string;
  logoUrl?: string; 
}

export interface InitiatePaymentRequest {
  reference: string;
  phoneNumber: string;
}

export interface InitiatePaymentResponse {
  reference: string;
  status: "PENDING" | "SUCCESS" | "FAILED";
  message: string;
}

export interface CheckoutStatusResponse {
  reference: string;
  status: "PENDING" | "SUCCESS" | "FAILED";
  message?: string;
}
