import { Inject, Injectable } from '@nestjs/common';
import { RESERVATION_REPOSITORY } from '../../reservations.tokens.js';
import type { ReservationRepository } from '../ports/reservation.repository.js';
import type { CreateReservationDto } from '../dto/create-reservation.dto.js';

@Injectable()
export class CreateReservationUseCase {
  constructor(
    @Inject(RESERVATION_REPOSITORY)
    private readonly repository: ReservationRepository,
  ) {}

  execute(data: CreateReservationDto) {
    return this.repository.create(data);
  }
}
