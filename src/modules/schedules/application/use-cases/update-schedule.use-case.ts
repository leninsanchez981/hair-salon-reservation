import {
  Inject,
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { UpdateScheduleDto } from '../dto/update-schedule.dto.js';
import type { ScheduleRepository } from '../ports/schedule.repository.js';
import { SCHEDULE_REPOSITORY } from '../../schedules.tokens.js';
import { GetScheduleByIdUseCase } from './get-schedule-by-id.use-case.js';

@Injectable()
export class UpdateScheduleUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly repository: ScheduleRepository,
    private readonly getScheduleById: GetScheduleByIdUseCase,
  ) {}

  async execute(id: number, data: UpdateScheduleDto) {
    const current = await this.getScheduleById.execute(id);
    const startTime = data.startTime ?? current.startTime;
    const endTime = data.endTime ?? current.endTime;

    if (startTime >= endTime) {
      throw new BadRequestException(
        'La hora de inicio debe ser anterior a la hora de finalización',
      );
    }

    return this.repository.update(id, data);
  }
}

