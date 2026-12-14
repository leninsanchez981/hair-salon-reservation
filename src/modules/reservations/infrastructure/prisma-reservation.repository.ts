import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service.js';
import type { ReservationRepository } from '../application/ports/reservation.repository.js';
import type { CreateReservationDto } from '../application/dto/create-reservation.dto.js';

@Injectable()
export class PrismaReservationRepository implements ReservationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateReservationDto) {
    const startAt = new Date(data.startAt);

    if (Number.isNaN(startAt.getTime()) || startAt <= new Date()) {
      throw new BadRequestException(
        'La fecha de reserva debe ser válida y futura',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findFirst({
        where: { id: data.userId, deletedAt: null },
      });

      if (!user) {
        throw new NotFoundException('Usuario no encontrado o inactivo');
      }

      const employee = await tx.employee.findFirst({
        where: {
          id: data.employeeId,
          active: true,
          deletedAt: null,
        },
      });

      if (!employee) {
        throw new NotFoundException('Empleado no encontrado o inactivo');
      }

      const service = await tx.service.findFirst({
        where: {
          id: data.serviceId,
          active: true,
          deletedAt: null,
        },
      });

      if (!service) {
        throw new NotFoundException('Servicio no encontrado o inactivo');
      }

      const employeeService = await tx.employeeService.findUnique({
        where: {
          employeeId_serviceId: {
            employeeId: data.employeeId,
            serviceId: data.serviceId,
          },
        },
      });

      if (!employeeService) {
        throw new BadRequestException(
          'El empleado no ofrece este servicio',
        );
      }

      const duration = service.durationMinutes;
      const endAt = new Date(startAt.getTime() + duration * 60_000);

      // Día ISO: lunes = 1, domingo = 7.
      const dayOfWeek = ((startAt.getUTCDay() + 6) % 7) + 1;

      const schedule = await tx.schedule.findFirst({
        where: {
          employeeId: data.employeeId,
          dayOfWeek,
          active: true,
          deletedAt: null,
        },
      });

      if (!schedule) {
        throw new BadRequestException(
          'El empleado no tiene horario disponible ese día',
        );
      }

      const startMinutes =
        startAt.getUTCHours() * 60 + startAt.getUTCMinutes();

      const scheduleStart =
        schedule.startTime.getUTCHours() * 60 +
        schedule.startTime.getUTCMinutes();

      const scheduleEnd =
        schedule.endTime.getUTCHours() * 60 +
        schedule.endTime.getUTCMinutes();

      if (
        startMinutes < scheduleStart ||
        startMinutes + duration > scheduleEnd
      ) {
        throw new BadRequestException(
          'La reserva está fuera del horario del empleado',
        );
      }

      const conflict = await tx.reservation.findFirst({
        where: {
          employeeId: data.employeeId,
          deletedAt: null,
          status: { not: 'CANCELLED' },
          startAt: { lt: endAt },
          endAt: { gt: startAt },
        },
      });

      if (conflict) {
        throw new ConflictException(
          'El empleado ya tiene una reserva en ese horario',
        );
      }

      const totalAmount = Number(service.price);
      const deposit = Number((totalAmount * 0.10).toFixed(2));

      // Crear reserva.
      const reservation = await tx.reservation.create({
        data: {
          userId: data.userId,
          employeeId: data.employeeId,
          serviceId: data.serviceId,
          startAt,
          endAt,
          totalAmount,
          status: 'PENDING',
        },
      });

      // Registrar depósito del 10 %.
      await tx.payment.create({
        data: {
          reservationId: reservation.id,
          amount: deposit,
          paymentType: 'DEPOSIT',
          paymentStatus: 'PENDING',
        },
      });

      // Registrar auditoría automáticamente.
      await tx.auditLog.create({
        data: {
          userId: data.userId,
          actorType: 'USER',
          tableName: 'reservations',
          recordId: reservation.id,
          action: 'INSERT',
          newValues: {
            userId: reservation.userId,
            employeeId: reservation.employeeId,
            serviceId: reservation.serviceId,
            startAt: reservation.startAt.toISOString(),
            endAt: reservation.endAt.toISOString(),
            status: reservation.status,
            totalAmount: totalAmount,
            deposit: deposit,
          },
        },
      });

      // Devolver reserva sin exponer la contraseña del usuario.
      return tx.reservation.findUnique({
        where: { id: reservation.id },
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              email: true,
              phone: true,
            },
          },
          employee: true,
          service: true,
          payments: true,
        },
      });
    });
  }

  findAll() {
    return this.prisma.reservation.findMany({
      where: { deletedAt: null },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
          },
        },
      },
      orderBy: { startAt: 'asc' },
    });
  }

  findById(id: number) {
    return this.prisma.reservation.findFirst({
      where: { id, deletedAt: null },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
          },
        },
      },
    });
  }
}
