import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreateCancellationUseCase } from '../application/use-cases/create-cancellation.use-case.js';
import { CreateCancellationDto } from '../application/dto/create-cancellation.dto.js';

@Controller('cancellations')
export class CancellationsController {
  constructor(
    private readonly createCancellation: CreateCancellationUseCase,
  ) {}

  @Post(':reservationId')
  create(
    @Param('reservationId', ParseIntPipe) reservationId: number,
    @Body() data: CreateCancellationDto,
  ) {
    return this.createCancellation.execute(reservationId, data);
  }
}
