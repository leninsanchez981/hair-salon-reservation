import { Inject, Injectable } from '@nestjs/common';
import { RESERVATION_REPOSITORY } from '../../reservations.tokens.js';
import type { ReservationRepository } from '../ports/reservation.repository.js';

@Injectable()
export class GetAllReservationsUseCase {
  constructor(
    @Inject(RESERVATION_REPOSITORY)
    private readonly repository: ReservationRepository,
  ) {}

  execute() {
    return this.repository.findAll();
  }
}
