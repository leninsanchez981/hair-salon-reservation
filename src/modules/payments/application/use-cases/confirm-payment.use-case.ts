import { Inject, Injectable } from '@nestjs/common';
import { PAYMENT_REPOSITORY } from '../../payments.tokens.js';
import type { PaymentRepository } from '../ports/payment.repository.js';

@Injectable()
export class ConfirmPaymentUseCase {
  constructor(
    @Inject(PAYMENT_REPOSITORY)
    private readonly repository: PaymentRepository,
  ) {}

  execute(id: number) {
    return this.repository.confirmPayment(id);
  }
}
