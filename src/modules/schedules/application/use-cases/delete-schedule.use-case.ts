import { Inject, Injectable } from '@nestjs/common';
import type { ScheduleRepository } from '../ports/schedule.repository.js';
import { SCHEDULE_REPOSITORY } from '../../schedules.tokens.js';
import { GetScheduleByIdUseCase } from './get-schedule-by-id.use-case.js';

@Injectable()
export class DeleteScheduleUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly repository: ScheduleRepository,
    private readonly getScheduleById: GetScheduleByIdUseCase,
  ) {}

  async execute(id: number) {
    await this.getScheduleById.execute(id);
    await this.repository.softDelete(id);
    return { message: 'Horario desactivado correctamente' };
  }
}

