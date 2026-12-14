import { Inject, Injectable } from '@nestjs/common';
import { CANCELLATION_REPOSITORY } from '../../cancellations.tokens.js';
import type { CancellationRepository } from '../ports/cancellation.repository.js';
import type { CreateCancellationDto } from '../dto/create-cancellation.dto.js';

@Injectable()
export class CreateCancellationUseCase {
  constructor(
    @Inject(CANCELLATION_REPOSITORY)
    private readonly repository: CancellationRepository,
  ) {}

  execute(reservationId: number, data: CreateCancellationDto) {
    return this.repository.create(reservationId, data);
  }
}
