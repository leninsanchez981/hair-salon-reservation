import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import type { PaymentRepository } from '../application/ports/payment.repository.js';

@Injectable()
export class PrismaPaymentRepository implements PaymentRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.payment.findMany({
      include: { reservation: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  findById(id: number) {
    return this.prisma.payment.findUnique({
      where: { id },
      include: { reservation: true },
    });
  }

  findByReservationId(reservationId: number) {
    return this.prisma.payment.findMany({
      where: { reservationId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async confirmPayment(id: number) {
    return this.prisma.$transaction(async (tx) => {
      const payment = await tx.payment.findUnique({
        where: { id },
      });

      if (!payment) {
        throw new NotFoundException('Pago no encontrado');
      }

      if (payment.paymentStatus !== 'PENDING') {
        throw new BadRequestException(
          'Solo se pueden confirmar pagos pendientes',
        );
      }

      const updated = await tx.payment.update({
        where: { id },
        data: {
          paymentStatus: 'PAID',
          paidAt: new Date(),
        },
      });

      if (payment.paymentType === 'DEPOSIT') {
        await tx.reservation.update({
          where: { id: payment.reservationId },
          data: { status: 'CONFIRMED' },
        });
      }

      return updated;
    });
  }

  async createBalancePayment(reservationId: number) {
    return this.prisma.$transaction(async (tx) => {
      const reservation = await tx.reservation.findFirst({
        where: {
          id: reservationId,
          deletedAt: null,
          status: { not: 'CANCELLED' },
        },
        include: { payments: true },
      });

      if (!reservation) {
        throw new NotFoundException('Reserva no encontrada o cancelada');
      }

      const paid = reservation.payments
        .filter(
          (payment) =>
            payment.paymentStatus === 'PAID' &&
            payment.paymentType !== 'REFUND',
        )
        .reduce((sum, payment) => sum + Number(payment.amount), 0);

      const balance = Number(
        (Number(reservation.totalAmount) - paid).toFixed(2),
      );

      if (balance <= 0) {
        throw new BadRequestException(
          'La reserva ya se encuentra pagada completamente',
        );
      }

      return tx.payment.create({
        data: {
          reservationId,
          amount: balance,
          paymentType: 'BALANCE',
          paymentStatus: 'PENDING',
        },
      });
    });
  }

  async refundReservation(reservationId: number) {
    return this.prisma.$transaction(async (tx) => {
      const reservation = await tx.reservation.findFirst({
        where: { id: reservationId, deletedAt: null },
        include: { payments: true },
      });

      if (!reservation) {
        throw new NotFoundException('Reserva no encontrada');
      }

      const paidPayments = reservation.payments.filter(
        (payment) =>
          payment.paymentStatus === 'PAID' &&
          payment.paymentType !== 'REFUND',
      );

      const refundAmount = Number(
        paidPayments
          .reduce((sum, payment) => sum + Number(payment.amount), 0)
          .toFixed(2),
      );

      if (refundAmount <= 0) {
        throw new BadRequestException(
          'No existen pagos confirmados para reembolsar',
        );
      }

      await tx.payment.updateMany({
        where: {
          id: { in: paidPayments.map((payment) => payment.id) },
        },
        data: { paymentStatus: 'REFUNDED' },
      });

      return tx.payment.create({
        data: {
          reservationId,
          amount: refundAmount,
          paymentType: 'REFUND',
          paymentStatus: 'REFUNDED',
          paidAt: new Date(),
        },
      });
    });
  }
}
