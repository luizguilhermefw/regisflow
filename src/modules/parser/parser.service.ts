import { Injectable } from '@nestjs/common';

import { PaymentMethod } from './enums/payment-method.enum';
import { ExpenseEntry } from './interfaces/expense-entry.interface';

interface AmountMatch {
  amount: number;
  rawValue: string;
}

interface PaymentMethodMatch {
  paymentMethod: PaymentMethod;
  rawValue: string;
}

@Injectable()
export class ParserService {
  parse(message: string): ExpenseEntry | null {
    const normalizedMessage = this.normalizeMessage(message);

    if (!normalizedMessage) {
      return null;
    }

    const amountMatch = this.extractAmount(normalizedMessage);
    const paymentMethodMatch = this.extractPaymentMethod(normalizedMessage);

    if (!amountMatch || !paymentMethodMatch) {
      return null;
    }

    const installments = this.extractInstallments(normalizedMessage);

    if (
      installments > 1 &&
      paymentMethodMatch.paymentMethod !== PaymentMethod.CREDIT_CARD
    ) {
      return null;
    }

    const description = this.extractDescription(
      normalizedMessage,
      amountMatch.rawValue,
      paymentMethodMatch.rawValue,
    );

    if (!description) {
      return null;
    }

    return {
      description,
      amount: amountMatch.amount,
      paymentMethod: paymentMethodMatch.paymentMethod,
      installments,
      occurredAt: new Date(),
    };
  }

  private normalizeMessage(message: string): string {
    return message.trim().replace(/\s+/g, ' ');
  }

  private extractAmount(message: string): AmountMatch | null {
    const match = message.match(
      /(?:R\$\s*)?(\d{1,3}(?:\.\d{3})*,\d{1,2}|\d+(?:[.,]\d{1,2})?)/i,
    );

    if (!match?.[0] || !match[1]) {
      return null;
    }

    const normalizedAmount = match[1].includes(',')
      ? match[1].replace(/\./g, '').replace(',', '.')
      : match[1];

    const amount = Number(normalizedAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return null;
    }

    return {
      amount,
      rawValue: match[0],
    };
  }

  private extractPaymentMethod(message: string): PaymentMethodMatch | null {
    const paymentMethods: Array<{
      pattern: RegExp;
      paymentMethod: PaymentMethod;
    }> = [
      {
        pattern: /\bpix\b/i,
        paymentMethod: PaymentMethod.PIX,
      },
      {
        pattern: /\b(?:dinheiro|esp[eé]cie)\b/i,
        paymentMethod: PaymentMethod.CASH,
      },
      {
        pattern: /\b(?:d[eé]bito|debito)\b/i,
        paymentMethod: PaymentMethod.DEBIT_CARD,
      },
      {
        pattern: /\b(?:cr[eé]dito|credito|cart[aã]o)\b/i,
        paymentMethod: PaymentMethod.CREDIT_CARD,
      },
    ];

    for (const item of paymentMethods) {
      const match = message.match(item.pattern);

      if (match?.[0]) {
        return {
          paymentMethod: item.paymentMethod,
          rawValue: match[0],
        };
      }
    }

    return null;
  }

  private extractInstallments(message: string): number {
    const match = message.match(/\b(\d{1,2})\s*x\b/i);

    if (!match?.[1]) {
      return 1;
    }

    const installments = Number(match[1]);

    return installments > 0 ? installments : 1;
  }

  private extractDescription(
    message: string,
    rawAmount: string,
    rawPaymentMethod: string,
  ): string {
    return message
      .replace(rawAmount, ' ')
      .replace(rawPaymentMethod, ' ')
      .replace(/\b\d{1,2}\s*x\b/i, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
}
