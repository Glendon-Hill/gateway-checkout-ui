export type CheckoutEnvironment = "development" | "staging" | "production";

export type CheckoutStatus =
  | "IDLE"
  | "PROCESSING"
  | "PENDING"
  | "SUCCESS"
  | "FAILED";

export interface Merchant {
  name: string;
  logoUrl?: string;
}

export interface CheckoutSession {
  reference: string;
  amount: number;
  currency: string;

  merchant: Merchant;

  status: "PENDING" | "SUCCESS" | "FAILED";

  customer?: {
    phoneNumber?: string;
  };

  redirectUrl?: string;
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
