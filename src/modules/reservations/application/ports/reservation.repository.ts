import type { CreateReservationDto } from '../dto/create-reservation.dto.js';

export interface ReservationRepository {
  create(data: CreateReservationDto): Promise<unknown>;
  findAll(): Promise<unknown[]>;
  findById(id: number): Promise<unknown | null>;
}
