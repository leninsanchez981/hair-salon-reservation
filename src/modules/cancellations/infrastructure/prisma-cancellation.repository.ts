import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import type { CancellationRepository } from '../application/ports/cancellation.repository.js';
import type { CreateCancellationDto } from '../application/dto/create-cancellation.dto.js';

@Injectable()
export class PrismaCancellationRepository implements CancellationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(reservationId: number, data: CreateCancellationDto) {
    return this.prisma.$transaction(async (tx) => {
      const reservation = await tx.reservation.findFirst({
        where: {
          id: reservationId,
          deletedAt: null,
        },
        include: {
          payments: true,
          cancellation: true,
        },
      });

      if (!reservation) {
        throw new NotFoundException('Reserva no encontrada');
      }

      if (reservation.status === 'CANCELLED') {
        throw new ConflictException('La reserva ya está cancelada');
      }

      if (reservation.status === 'COMPLETED') {
        throw new BadRequestException(
          'No se puede cancelar una reserva completada',
        );
      }

      if (reservation.cancellation) {
        throw new ConflictException(
          'La reserva ya tiene una cancelación registrada',
        );
      }

      const now = new Date();
      const hoursRemaining =
        (reservation.startAt.getTime() - now.getTime()) / 3600000;

      if (hoursRemaining < 2) {
        throw new BadRequestException(
          'La reserva no puede cancelarse con menos de 2 horas de anticipación',
        );
      }

      const cancellation = await tx.reservationCancellation.create({
        data: {
          reservationId,
          reason: data.reason,
          resolutionType: data.resolutionType,
          resolutionDetails: data.resolutionDetails,
        },
      });

     
      await tx.reservation.update({
        where: { id: reservationId },
        data: { status: 'CANCELLED' },
      });

      if (data.resolutionType === 'REFUND') {
        const paidAmount = reservation.payments
          .filter((payment) => payment.paymentStatus === 'PAID')
          .reduce((total, payment) => total + Number(payment.amount), 0);

        if (paidAmount > 0) {
          await tx.payment.create({
            data: {
              reservationId,
              amount: paidAmount,
              paymentType: 'REFUND',
              paymentStatus: 'PENDING',
            },
          });
        }
      }

      return cancellation;
    });
  }
}
