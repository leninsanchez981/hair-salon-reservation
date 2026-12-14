import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { ReservationsController } from './presentation/reservations.controller.js';
import { PrismaReservationRepository } from './infrastructure/prisma-reservation.repository.js';
import { RESERVATION_REPOSITORY } from './reservations.tokens.js';
import { CreateReservationUseCase } from './application/use-cases/create-reservation.use-case.js';
import { GetAllReservationsUseCase } from './application/use-cases/get-all-reservations.use-case.js';
import { GetReservationByIdUseCase } from './application/use-cases/get-reservation-by-id.use-case.js';

@Module({
  controllers: [ReservationsController],
  providers: [
    PrismaService,
    PrismaReservationRepository,
    {
      provide: RESERVATION_REPOSITORY,
      useExisting: PrismaReservationRepository,
    },
    CreateReservationUseCase,
    GetAllReservationsUseCase,
    GetReservationByIdUseCase,
  ],
})
export class ReservationsModule {}
