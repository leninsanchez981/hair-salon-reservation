import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

import { PaymentsController } from './presentation/payments.controller.js';
import { PrismaPaymentRepository } from './infrastructure/prisma-payment.repository.js';
import { PAYMENT_REPOSITORY } from './payments.tokens.js';

import { GetAllPaymentsUseCase } from './application/use-cases/get-all-payments.use-case.js';
import { GetPaymentByIdUseCase } from './application/use-cases/get-payment-by-id.use-case.js';
import { GetPaymentsByReservationUseCase } from './application/use-cases/get-payments-by-reservation.use-case.js';
import { ConfirmPaymentUseCase } from './application/use-cases/confirm-payment.use-case.js';
import { CreateBalancePaymentUseCase } from './application/use-cases/create-balance-payment.use-case.js';
import { RefundReservationUseCase } from './application/use-cases/refund-reservation.use-case.js';

@Module({
  controllers: [PaymentsController],
  providers: [
    PrismaService,
    PrismaPaymentRepository,
    {
      provide: PAYMENT_REPOSITORY,
      useExisting: PrismaPaymentRepository,
    },
    GetAllPaymentsUseCase,
    GetPaymentByIdUseCase,
    GetPaymentsByReservationUseCase,
    ConfirmPaymentUseCase,
    CreateBalancePaymentUseCase,
    RefundReservationUseCase,
  ],
})
export class PaymentsModule {}
