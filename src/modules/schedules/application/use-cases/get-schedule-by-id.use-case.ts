import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ScheduleRepository } from '../ports/schedule.repository.js';
import { SCHEDULE_REPOSITORY } from '../../schedules.tokens.js';

@Injectable()
export class GetScheduleByIdUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly repository: ScheduleRepository,
  ) {}

  async execute(id: number) {
    const schedule = await this.repository.findById(id);

    if (!schedule) {
      throw new NotFoundException('Horario no encontrado');
    }

    return schedule;
  }
}

