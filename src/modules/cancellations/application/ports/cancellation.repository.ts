import type { CreateCancellationDto } from '../dto/create-cancellation.dto.js';

export interface CancellationRepository {
  create(reservationId: number, data: CreateCancellationDto): Promise<unknown>;
}
