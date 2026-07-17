import { PaymentMethod } from './enums/payment-method.enum';
import { ParserService } from './parser.service';

describe('ParserService', () => {
  let parserService: ParserService;

  beforeEach(() => {
    parserService = new ParserService();
  });

  it('should parse a debit card expense', () => {
    const result = parserService.parse('Mercado 185,90 débito');

    expect(result).toEqual(
      expect.objectContaining({
        description: 'Mercado',
        amount: 185.9,
        paymentMethod: PaymentMethod.DEBIT_CARD,
        installments: 1,
      }),
    );

    expect(result?.occurredAt).toBeInstanceOf(Date);
  });

  it('should parse a credit card expense with installments', () => {
    const result = parserService.parse('Gasolina 120 cartão 2x');

    expect(result).toEqual(
      expect.objectContaining({
        description: 'Gasolina',
        amount: 120,
        paymentMethod: PaymentMethod.CREDIT_CARD,
        installments: 2,
      }),
    );
  });

  it('should parse a Brazilian currency value', () => {
    const result = parserService.parse(
      'Material escritório R$ 1.250,50 crédito 4x',
    );

    expect(result).toEqual(
      expect.objectContaining({
        description: 'Material escritório',
        amount: 1250.5,
        paymentMethod: PaymentMethod.CREDIT_CARD,
        installments: 4,
      }),
    );
  });

  it('should parse a PIX expense', () => {
    const result = parserService.parse('Internet 99,90 pix');

    expect(result).toEqual(
      expect.objectContaining({
        description: 'Internet',
        amount: 99.9,
        paymentMethod: PaymentMethod.PIX,
        installments: 1,
      }),
    );
  });

  it('should return null when amount is missing', () => {
    expect(parserService.parse('Mercado débito')).toBeNull();
  });

  it('should return null when payment method is missing', () => {
    expect(parserService.parse('Mercado 185,90')).toBeNull();
  });

  it('should return null when description is missing', () => {
    expect(parserService.parse('185,90 débito')).toBeNull();
  });

  it('should reject installments for PIX', () => {
    expect(parserService.parse('Mercado 100 pix 3x')).toBeNull();
  });

  it('should return null for an empty message', () => {
    expect(parserService.parse('   ')).toBeNull();
  });
});
