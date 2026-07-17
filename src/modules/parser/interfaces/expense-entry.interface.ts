import { PaymentMethod } from '../enums/payment-method.enum';

export interface ExpenseEntry {
  description: string;
  amount: number;
  paymentMethod: PaymentMethod;
  installments: number;
  occurredAt: Date;
}
