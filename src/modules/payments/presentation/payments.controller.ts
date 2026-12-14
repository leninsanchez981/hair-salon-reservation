import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';

import { GetAllPaymentsUseCase } from '../application/use-cases/get-all-payments.use-case.js';
import { GetPaymentByIdUseCase } from '../application/use-cases/get-payment-by-id.use-case.js';
import { GetPaymentsByReservationUseCase } from '../application/use-cases/get-payments-by-reservation.use-case.js';
import { ConfirmPaymentUseCase } from '../application/use-cases/confirm-payment.use-case.js';
import { CreateBalancePaymentUseCase } from '../application/use-cases/create-balance-payment.use-case.js';
import { RefundReservationUseCase } from '../application/use-cases/refund-reservation.use-case.js';

@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly getAllPayments: GetAllPaymentsUseCase,
    private readonly getPaymentById: GetPaymentByIdUseCase,
    private readonly getPaymentsByReservation: GetPaymentsByReservationUseCase,
    private readonly confirmPayment: ConfirmPaymentUseCase,
    private readonly createBalancePayment: CreateBalancePaymentUseCase,
    private readonly refundReservation: RefundReservationUseCase,
  ) {}

  @Get()
  findAll() {
    return this.getAllPayments.execute();
  }

  @Get('reservation/:reservationId')
  findByReservation(
    @Param('reservationId', ParseIntPipe) reservationId: number,
  ) {
    return this.getPaymentsByReservation.execute(reservationId);
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.getPaymentById.execute(id);
  }

  @Patch(':id/confirm')
  confirm(@Param('id', ParseIntPipe) id: number) {
    return this.confirmPayment.execute(id);
  }

  @Post('reservation/:reservationId/balance')
  createBalance(
    @Param('reservationId', ParseIntPipe) reservationId: number,
  ) {
    return this.createBalancePayment.execute(reservationId);
  }

  @Post('reservation/:reservationId/refund')
  refund(
    @Param('reservationId', ParseIntPipe) reservationId: number,
  ) {
    return this.refundReservation.execute(reservationId);
  }
}
