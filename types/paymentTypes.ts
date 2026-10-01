export type PaymentStatus =
  | "INITIALIZED"
  | "PENDING"
  | "PROCESSING"
  | "SUCCESS"
  | "FAILED";

export type SimulationResult = "success" | "failure";

export interface Payment {
  accessCode: string;
  amount: number;
  currency: string;
  merchantName: string;
  environment: string;
  status: PaymentStatus;
}

export interface InitiatePaymentRequest {
  accessCode: string;
  phoneNumber: string;
  amount: number;
  simulatedResult?: SimulationResult;
}

export interface InitiatePaymentResponse {
  reference: string;
  status: PaymentStatus;
  message: string;
}
