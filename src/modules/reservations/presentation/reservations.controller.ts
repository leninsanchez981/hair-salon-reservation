import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreateReservationDto } from '../application/dto/create-reservation.dto.js';
import { CreateReservationUseCase } from '../application/use-cases/create-reservation.use-case.js';
import { GetAllReservationsUseCase } from '../application/use-cases/get-all-reservations.use-case.js';
import { GetReservationByIdUseCase } from '../application/use-cases/get-reservation-by-id.use-case.js';

@Controller('reservations')
export class ReservationsController {
  constructor(
    private readonly createReservation: CreateReservationUseCase,
    private readonly getAllReservations: GetAllReservationsUseCase,
    private readonly getReservationById: GetReservationByIdUseCase,
  ) {}

  @Post()
  create(@Body() dto: CreateReservationDto) {
    return this.createReservation.execute(dto);
  }

  @Get()
  findAll() {
    return this.getAllReservations.execute();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.getReservationById.execute(id);
  }
}
