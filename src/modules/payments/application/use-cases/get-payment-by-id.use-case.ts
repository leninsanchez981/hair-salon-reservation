import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PAYMENT_REPOSITORY } from '../../payments.tokens.js';
import type { PaymentRepository } from '../ports/payment.repository.js';

@Injectable()
export class GetPaymentByIdUseCase {
  constructor(
    @Inject(PAYMENT_REPOSITORY)
    private readonly repository: PaymentRepository,
  ) {}

  async execute(id: number) {
    const payment = await this.repository.findById(id);
    if (!payment) {
      throw new NotFoundException('Pago no encontrado');
    }
    return payment;
  }
}
