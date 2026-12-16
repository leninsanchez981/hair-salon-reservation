import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';
import { UpdateReservationDto } from './dto/update-reservation.dto.js';

@Injectable()
export class ReservationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateReservationDto) {
    const startAt = new Date(dto.startAt);
    if (Number.isNaN(startAt.getTime()) || startAt <= new Date()) {
      throw new BadRequestException('La fecha de la reserva debe ser vÃ¡lida y futura');
    }

    const [user, employee, service, assignment] = await Promise.all([
      this.prisma.user.findFirst({
        where: { id: dto.userId, deletedAt: null },
        select: { id: true },
      }),
      this.prisma.employee.findFirst({
        where: { id: dto.employeeId, deletedAt: null, active: true },
        select: { id: true },
      }),
      this.prisma.service.findFirst({
        where: { id: dto.serviceId, deletedAt: null, active: true },
        select: { id: true, price: true, durationMinutes: true },
      }),
      this.prisma.employeeService.findUnique({
        where: {
          employeeId_serviceId: {
            employeeId: dto.employeeId,
            serviceId: dto.serviceId,
          },
        },
        select: { employeeId: true },
      }),
    ]);

    if (!user) throw new NotFoundException('El cliente no existe o estÃ¡ desactivado');
    if (!employee) throw new NotFoundException('El empleado no existe o estÃ¡ inactivo');
    if (!service) throw new NotFoundException('El servicio no existe o estÃ¡ inactivo');
    if (!assignment) {
      throw new BadRequestException('El empleado no tiene asignado ese servicio');
    }

    const endAt = new Date(startAt.getTime() + service.durationMinutes * 60_000);
    const overlap = await this.prisma.reservation.findFirst({
      where: {
        employeeId: dto.employeeId,
        deletedAt: null,
        status: { in: ['PENDING', 'CONFIRMED'] },
        startAt: { lt: endAt },
        endAt: { gt: startAt },
      },
      select: { id: true },
    });
    if (overlap) {
      throw new BadRequestException('El empleado ya tiene una reserva en ese horario');
    }

    return this.prisma.reservation.create({
      data: {
        userId: dto.userId,
        employeeId: dto.employeeId,
        serviceId: dto.serviceId,
        startAt,
        endAt,
        totalAmount: service.price,
      },
      select: {
        id: true,
        userId: true,
        employeeId: true,
        serviceId: true,
        startAt: true,
        endAt: true,
        status: true,
        totalAmount: true,
        createdAt: true,
      },
    });
  }

  findAll() {
    return this.prisma.reservation.findMany({
      where: { deletedAt: null },
      select: {
        id: true,
        startAt: true,
        endAt: true,
        status: true,
        totalAmount: true,
        user: { select: { id: true, fullName: true, email: true } },
        employee: { select: { id: true, fullName: true } },
        service: { select: { id: true, name: true, durationMinutes: true } },
      },
      orderBy: { startAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const reservation = await this.prisma.reservation.findFirst({
      where: { id, deletedAt: null },
      select: {
        id: true,
        userId: true,
        employeeId: true,
        serviceId: true,
        startAt: true,
        endAt: true,
        status: true,
        totalAmount: true,
        createdAt: true,
        updatedAt: true,
        payments: true,
        cancellation: true,
      },
    });
    if (!reservation) {
      throw new NotFoundException(`No existe la reserva con ID ${id}`);
    }
    return reservation;
  }

  async update(id: number, dto: UpdateReservationDto) {
    const current = await this.findOne(id);
    if (current.status === 'CANCELLED' && dto.status && dto.status !== 'CANCELLED') {
      throw new BadRequestException('No se puede reactivar una reserva cancelada');
    }
    if (dto.status === 'CANCELLED') {
      throw new BadRequestException('Utiliza el endpoint de cancelaciones para cancelar una reserva');
    }
    return this.prisma.reservation.update({
      where: { id },
      data: dto,
      select: {
        id: true,
        status: true,
        startAt: true,
        endAt: true,
        totalAmount: true,
        updatedAt: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.reservation.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
    return { message: 'Reserva archivada correctamente', id };
  }
}
