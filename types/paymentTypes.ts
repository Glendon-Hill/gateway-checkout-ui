export interface Payment {
  accessCode: string;
  amount: number;
  currency: string;
  merchantName: string;
  environment: string;
}

export type PaymentStatus =
  | "IDLE"
  | "PENDING"
  | "PROCESSING"
  | "SUCCESS"
  | "FAILED";

export interface InitiatePaymentRequest {
  accessCode: string;
  phoneNumber: string;
  amount: number;
  simulatedResult?: string;
}

export interface InitiatePaymentResponse {
  reference: string;
  status: PaymentStatus;
  message: string;
}
