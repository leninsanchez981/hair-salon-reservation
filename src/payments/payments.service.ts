import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePaymentDto } from './dto/create-payment.dto.js';
import { UpdatePaymentDto } from './dto/update-payment.dto.js';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePaymentDto) {
    const reservation = await this.prisma.reservation.findFirst({
      where: { id: dto.reservationId, deletedAt: null },
      select: { id: true, status: true, totalAmount: true },
    });
    if (!reservation) throw new NotFoundException('La reserva no existe');
    if (reservation.status === 'CANCELLED') {
      throw new BadRequestException('No se puede registrar un pago para una reserva cancelada');
    }
    if (dto.paymentType === 'REFUND') {
      throw new BadRequestException('Los reembolsos deben gestionarse mediante el flujo de cancelaciÃ³n');
    }
    return this.prisma.payment.create({
      data: {
        reservationId: dto.reservationId,
        amount: dto.amount,
        paymentType: dto.paymentType,
        paymentStatus: 'PENDING',
      },
      select: {
        id: true,
        reservationId: true,
        amount: true,
        paymentType: true,
        paymentStatus: true,
        createdAt: true,
      },
    });
  }

  findAll() {
    return this.prisma.payment.findMany({
      select: {
        id: true,
        reservationId: true,
        amount: true,
        paymentType: true,
        paymentStatus: true,
        paidAt: true,
        createdAt: true,
        reservation: { select: { id: true, startAt: true, status: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
      select: {
        id: true,
        reservationId: true,
        amount: true,
        paymentType: true,
        paymentStatus: true,
        paidAt: true,
        createdAt: true,
      },
    });
    if (!payment) throw new NotFoundException(`No existe el pago con ID ${id}`);
    return payment;
  }

  async update(id: number, dto: UpdatePaymentDto) {
    const current = await this.findOne(id);
    if (current.paymentStatus === 'REFUNDED' && dto.paymentStatus !== 'REFUNDED') {
      throw new BadRequestException('Un pago reembolsado no puede reactivarse');
    }
    return this.prisma.payment.update({
      where: { id },
      data: {
        paymentStatus: dto.paymentStatus,
        paidAt: dto.paymentStatus === 'PAID' ? new Date() : current.paidAt,
      },
      select: {
        id: true,
        reservationId: true,
        amount: true,
        paymentType: true,
        paymentStatus: true,
        paidAt: true,
      },
    });
  }
}
