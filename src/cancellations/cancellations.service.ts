import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCancellationDto } from './dto/create-cancellation.dto.js';
import { UpdateCancellationDto } from './dto/update-cancellation.dto.js';

@Injectable()
export class CancellationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCancellationDto) {
    const reservation = await this.prisma.reservation.findFirst({
      where: { id: dto.reservationId, deletedAt: null },
      select: { id: true, status: true },
    });
    if (!reservation) throw new NotFoundException('La reserva no existe');
    if (reservation.status === 'CANCELLED') {
      throw new ConflictException('La reserva ya estÃ¡ cancelada');
    }

    try {
      return await this.prisma.$transaction(async (tx) => {
        const cancellation = await tx.reservationCancellation.create({
          data: {
            reservationId: dto.reservationId,
            reason: dto.reason,
            resolutionType: dto.resolutionType,
            resolutionDetails: dto.resolutionDetails,
          },
          select: {
            id: true,
            reservationId: true,
            reason: true,
            resolutionType: true,
            resolutionDetails: true,
            createdAt: true,
          },
        });
        await tx.reservation.update({
          where: { id: dto.reservationId },
          data: { status: 'CANCELLED' },
        });
        if (dto.resolutionType === 'REFUND') {
          await tx.payment.updateMany({
            where: { reservationId: dto.reservationId, paymentStatus: 'PAID' },
            data: { paymentStatus: 'REFUNDED' },
          });
        }
        return cancellation;
      });
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
        throw new ConflictException('La reserva ya tiene una cancelaciÃ³n registrada');
      }
      throw error;
    }
  }

  findAll() {
    return this.prisma.reservationCancellation.findMany({
      select: {
        id: true,
        reservationId: true,
        reason: true,
        resolutionType: true,
        resolutionDetails: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.reservationCancellation.findUnique({
      where: { id },
      select: {
        id: true,
        reservationId: true,
        reason: true,
        resolutionType: true,
        resolutionDetails: true,
        createdAt: true,
      },
    });
    if (!item) throw new NotFoundException(`No existe la cancelaciÃ³n con ID ${id}`);
    return item;
  }

  async update(id: number, dto: UpdateCancellationDto) {
    await this.findOne(id);
    return this.prisma.reservationCancellation.update({
      where: { id },
      data: { resolutionDetails: dto.resolutionDetails },
      select: { id: true, reservationId: true, resolutionDetails: true },
    });
  }
}
