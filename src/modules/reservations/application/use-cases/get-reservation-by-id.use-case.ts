import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { RESERVATION_REPOSITORY } from '../../reservations.tokens.js';
import type { ReservationRepository } from '../ports/reservation.repository.js';

@Injectable()
export class GetReservationByIdUseCase {
  constructor(
    @Inject(RESERVATION_REPOSITORY)
    private readonly repository: ReservationRepository,
  ) {}

  async execute(id: number) {
    const reservation = await this.repository.findById(id);
    if (!reservation) {
      throw new NotFoundException('Reserva no encontrada');
    }
    return reservation;
  }
}
